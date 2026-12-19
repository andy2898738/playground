(()=>{var _c=1,ah=2,_n=3,Bn=0,St=1,un=2;var Jn=100;var Ha=204,Fa=205;var Gs=0,oh=1,lh=2,Nn=0,ch=1,hh=2,uh=3,dh=4,ph=5,mh=6;var yc=300,Fi=301,zi=302,za=303,Ga=304,Vs=306,xn=1e3,$t=1001,Va=1002,At=1003,qo=1004;var ia=1005;var Zt=1006,fh=1007;var hs=1008;var ni=1009;var Io=1012,xc=1013,Dn=1014,Un=1015,fr=1016,Mc=1017,bc=1018,ii=1020;var sn=1023;var ri=1026,Gi=1027;var Ec=1029;var Sc=1031,Tc=1033,ra=33776,sa=33777,aa=33778,oa=33779,Yo=35840,Zo=35841,$o=35842,Ko=35843,wc=36196,Jo=37492,Qo=37496,el=37808,tl=37809,nl=37810,il=37811,rl=37812,sl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,pl=37821,la=36492,ml=36494,fl=36495;var gl=36284,vl=36285,_l=36286;var us=2300,ds=2301,ca=2302,yl=2400,xl=2401,Ml=2402;var Rc=3e3,si=3001;var an="",Qe="srgb",Mn="srgb-linear",Do="display-p3",ks="display-p3-linear",ps="linear",it="srgb",ms="rec709",fs="p3";var vi=7680;var bl=35044;var El="300 es",ka=1035,Vi=2e3,gs=2001,Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sl=1234567,Oi=Math.PI/180,gr=180/Math.PI;function di(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(bt[255&r]+bt[r>>8&255]+bt[r>>16&255]+bt[r>>24&255]+"-"+bt[255&e]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[63&t|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[255&n]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function ut(r,e,t){return Math.max(e,Math.min(t,r))}function Wa(r,e){return(r%e+e)%e}function cr(r,e,t){return(1-t)*r+t*e}function Xa(r){return(r&r-1)==0&&r!==0}function vs(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ui(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function wt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ft={DEG2RAD:Oi,RAD2DEG:gr,generateUUID:di,clamp:ut,euclideanModulo:Wa,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:cr,damp:function(r,e,t,n){return cr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Wa(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Sl=r);let e=Sl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Oi},radToDeg:function(r){return r*gr},isPowerOfTwo:Xa,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:vs,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),p=a((e-n)/2),m=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*d,c*p,o*l);break;case"YZY":r.set(c*p,o*h,c*d,o*l);break;case"ZXZ":r.set(c*d,c*p,o*h,o*l);break;case"XZX":r.set(o*h,c*f,c*m,o*l);break;case"YXY":r.set(c*m,o*h,c*f,o*l);break;case"ZYZ":r.set(c*f,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:wt,denormalize:Ui},he=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],m=n[5],f=n[8],v=i[0],u=i[3],y=i[6],_=i[1],g=i[4],E=i[7],x=i[2],b=i[5],M=i[8];return s[0]=a*v+o*_+c*x,s[3]=a*u+o*g+c*b,s[6]=a*y+o*E+c*M,s[1]=l*v+h*_+d*x,s[4]=l*u+h*g+d*b,s[7]=l*y+h*E+d*M,s[2]=p*v+m*_+f*x,s[5]=p*u+m*g+f*b,s[8]=p*y+m*E+f*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,p=o*c-h*s,m=l*s-a*c,f=t*d+n*p+i*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(i*l-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=p*v,e[4]=(h*t-i*c)*v,e[5]=(i*s-o*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ha.makeScale(e,t)),this}rotate(e){return this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ha=new je;function Ac(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function _s(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gh(){let r=_s("canvas");return r.style.display="block",r}var Tl={};function hr(r){r in Tl||(Tl[r]=!0,console.warn(r))}var wl=new je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rl=new je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ur={[Mn]:{transfer:ps,primaries:ms,toReference:r=>r,fromReference:r=>r},[Qe]:{transfer:it,primaries:ms,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[ks]:{transfer:ps,primaries:fs,toReference:r=>r.applyMatrix3(Rl),fromReference:r=>r.applyMatrix3(wl)},[Do]:{transfer:it,primaries:fs,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Rl),fromReference:r=>r.applyMatrix3(wl).convertLinearToSRGB()}},vh=new Set([Mn,ks]),Je={enabled:!0,_workingColorSpace:Mn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!vh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Ur[e].toReference;return(0,Ur[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Ur[r].primaries},getTransfer:function(r){return r===an?ps:Ur[r].transfer}};function Bi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ua(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var _i,ys=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_i===void 0&&(_i=_s("canvas")),_i.width=e.width,_i.height=e.height;let n=_i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Bi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Bi(t[n]/255)):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_h=0,xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=di(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(da(i[a].image)):s.push(da(i[a]))}else s=da(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function da(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ys.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yh=0,Ht=class r extends Hn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=di(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===si?Qe:an),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case $t:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case $t:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Qe?si:Rc}set encoding(e){hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===si?Qe:an}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=yc,Ht.DEFAULT_ANISOTROPY=1;var ht=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],d=c[8],p=c[1],m=c[5],f=c[9],v=c[2],u=c[6],y=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-v)<.01&&Math.abs(f-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(f+u)<.1&&Math.abs(l+m+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(l+1)/2,E=(m+1)/2,x=(y+1)/2,b=(h+p)/4,M=(d+v)/4,I=(f+u)/4;return g>E&&g>x?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=b/n,s=M/n):E>x?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=b/i,s=I/i):x<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(x),n=M/s,i=I/s),this.set(n,i,s,t),this}let _=Math.sqrt((u-f)*(u-f)+(d-v)*(d-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(u-f)/_,this.y=(d-v)/_,this.z=(p-h)/_,this.w=Math.acos((l+m+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends Hn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(hr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===si?Qe:an),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ms=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=$t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qa=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=$t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],p=s[a+0],m=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=p,e[t+1]=m,e[t+2]=f,void(e[t+3]=v);if(d!==v||c!==p||l!==m||h!==f){let u=1-o,y=c*p+l*m+h*f+d*v,_=y>=0?1:-1,g=1-y*y;if(g>Number.EPSILON){let x=Math.sqrt(g),b=Math.atan2(x,y*_);u=Math.sin(u*b)/x,o=Math.sin(o*b)/x}let E=o*_;if(c=c*u+p*E,l=l*u+m*E,h=h*u+f*E,d=d*u+v*E,u===1-o){let x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],p=s[a+1],m=s[a+2],f=s[a+3];return e[t]=o*f+h*d+c*m-l*p,e[t+1]=c*f+h*p+l*d-o*m,e[t+2]=l*f+h*m+o*p-c*d,e[t+3]=h*f-o*d-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(s/2),p=c(n/2),m=c(i/2),f=c(s/2);switch(a){case"XYZ":this._x=p*h*d+l*m*f,this._y=l*m*d-p*h*f,this._z=l*h*f+p*m*d,this._w=l*h*d-p*m*f;break;case"YXZ":this._x=p*h*d+l*m*f,this._y=l*m*d-p*h*f,this._z=l*h*f-p*m*d,this._w=l*h*d+p*m*f;break;case"ZXY":this._x=p*h*d-l*m*f,this._y=l*m*d+p*h*f,this._z=l*h*f+p*m*d,this._w=l*h*d-p*m*f;break;case"ZYX":this._x=p*h*d-l*m*f,this._y=l*m*d+p*h*f,this._z=l*h*f-p*m*d,this._w=l*h*d+p*m*f;break;case"YZX":this._x=p*h*d+l*m*f,this._y=l*m*d+p*h*f,this._z=l*h*f-p*m*d,this._w=l*h*d-p*m*f;break;case"XZY":this._x=p*h*d-l*m*f,this._y=l*m*d-p*h*f,this._z=l*h*f+p*m*d,this._w=l*h*d+p*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(s-l)*m,this._z=(a-i)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(s-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-i)/m,this._x=(s+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Al.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=i+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pa.copy(this).projectOnVector(e),this.sub(pa)}reflect(e){return this.sub(pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new R,Al=new on,Jt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jt):jt.fromBufferAttribute(s,a),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),Or.subVectors(this.max,nr),yi.subVectors(e.a,nr),xi.subVectors(e.b,nr),Mi.subVectors(e.c,nr),An.subVectors(xi,yi),Cn.subVectors(Mi,xi),qn.subVectors(yi,Mi);let t=[0,-An.z,An.y,0,-Cn.z,Cn.y,0,-qn.z,qn.y,An.z,0,-An.x,Cn.z,0,-Cn.x,qn.z,0,-qn.x,-An.y,An.x,0,-Cn.y,Cn.x,0,-qn.y,qn.x,0];return!!ma(t,yi,xi,Mi,Or)&&(t=[1,0,0,0,1,0,0,0,1],!!ma(t,yi,xi,Mi,Or)&&(Br.crossVectors(An,Cn),t=[Br.x,Br.y,Br.z],ma(t,yi,xi,Mi,Or)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(jt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pn=[new R,new R,new R,new R,new R,new R,new R,new R],jt=new R,Nr=new Jt,yi=new R,xi=new R,Mi=new R,An=new R,Cn=new R,qn=new R,nr=new R,Or=new R,Br=new R,Yn=new R;function ma(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Yn.fromArray(r,s);let o=i.x*Math.abs(Yn.x)+i.y*Math.abs(Yn.y)+i.z*Math.abs(Yn.z),c=e.dot(Yn),l=t.dot(Yn),h=n.dot(Yn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var xh=new Jt,ir=new R,fa=new R,Qt=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(ir,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(fa)),this.expandByPoint(ir.copy(e.center).sub(fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mn=new R,ga=new R,Hr=new R,Pn=new R,va=new R,Fr=new R,_a=new R,ki=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ga.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Pn.copy(this.origin).sub(ga);let s=.5*e.distanceTo(t),a=-this.direction.dot(Hr),o=Pn.dot(this.direction),c=-Pn.dot(Hr),l=Pn.lengthSq(),h=Math.abs(1-a*a),d,p,m,f;if(h>0)if(d=a*c-o,p=a*o-c,f=s*h,d>=0)if(p>=-f)if(p<=f){let v=1/h;d*=v,p*=v,m=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;else p<=-f?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-c),s),m=-d*d+p*(p+2*c)+l):p<=f?(d=0,p=Math.min(Math.max(-s,-c),s),m=p*(p+2*c)+l):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-c),s),m=-d*d+p*(p+2*c)+l);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ga).addScaledVector(Hr,p),m}intersectSphere(e,t){mn.subVectors(e.center,this.origin);let n=mn.dot(this.direction),i=mn.dot(mn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,n,i,s){va.subVectors(t,e),Fr.subVectors(n,e),_a.crossVectors(va,Fr);let a,o=this.direction.dot(_a);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Pn.subVectors(this.origin,e);let c=a*this.direction.dot(Fr.crossVectors(Pn,Fr));if(c<0)return null;let l=a*this.direction.dot(va.cross(Pn));if(l<0||c+l>o)return null;let h=-a*Pn.dot(_a);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class r{constructor(e,t,n,i,s,a,o,c,l,h,d,p,m,f,v,u){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,d,p,m,f,v,u)}set(e,t,n,i,s,a,o,c,l,h,d,p,m,f,v,u){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=i,y[1]=s,y[5]=a,y[9]=o,y[13]=c,y[2]=l,y[6]=h,y[10]=d,y[14]=p,y[3]=m,y[7]=f,y[11]=v,y[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/bi.setFromMatrixColumn(e,0).length(),s=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=a*h,m=a*d,f=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=m+f*l,t[5]=p-v*l,t[9]=-o*c,t[2]=v-p*l,t[6]=f+m*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*h,m=c*d,f=l*h,v=l*d;t[0]=p+v*o,t[4]=f*o-m,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-f,t[6]=v+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*h,m=c*d,f=l*h,v=l*d;t[0]=p-v*o,t[4]=-a*d,t[8]=f+m*o,t[1]=m+f*o,t[5]=a*h,t[9]=v-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*h,m=a*d,f=o*h,v=o*d;t[0]=c*h,t[4]=f*l-m,t[8]=p*l+v,t[1]=c*d,t[5]=v*l+p,t[9]=m*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,m=a*l,f=o*c,v=o*l;t[0]=c*h,t[4]=v-p*d,t[8]=f*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*d+f,t[10]=p-v*d}else if(e.order==="XZY"){let p=a*c,m=a*l,f=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=p*d+v,t[5]=a*h,t[9]=m*d-f,t[2]=f*d-m,t[6]=o*h,t[10]=v*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mh,e,bh)}lookAt(e,t,n){let i=this.elements;return Dt.subVectors(e,t),Dt.lengthSq()===0&&(Dt.z=1),Dt.normalize(),Ln.crossVectors(n,Dt),Ln.lengthSq()===0&&(Math.abs(n.z)===1?Dt.x+=1e-4:Dt.z+=1e-4,Dt.normalize(),Ln.crossVectors(n,Dt)),Ln.normalize(),zr.crossVectors(Dt,Ln),i[0]=Ln.x,i[4]=zr.x,i[8]=Dt.x,i[1]=Ln.y,i[5]=zr.y,i[9]=Dt.y,i[2]=Ln.z,i[6]=zr.z,i[10]=Dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],m=n[13],f=n[2],v=n[6],u=n[10],y=n[14],_=n[3],g=n[7],E=n[11],x=n[15],b=i[0],M=i[4],I=i[8],S=i[12],L=i[1],U=i[5],T=i[9],z=i[13],G=i[2],J=i[6],pe=i[10],te=i[14],X=i[3],K=i[7],j=i[11],ne=i[15];return s[0]=a*b+o*L+c*G+l*X,s[4]=a*M+o*U+c*J+l*K,s[8]=a*I+o*T+c*pe+l*j,s[12]=a*S+o*z+c*te+l*ne,s[1]=h*b+d*L+p*G+m*X,s[5]=h*M+d*U+p*J+m*K,s[9]=h*I+d*T+p*pe+m*j,s[13]=h*S+d*z+p*te+m*ne,s[2]=f*b+v*L+u*G+y*X,s[6]=f*M+v*U+u*J+y*K,s[10]=f*I+v*T+u*pe+y*j,s[14]=f*S+v*z+u*te+y*ne,s[3]=_*b+g*L+E*G+x*X,s[7]=_*M+g*U+E*J+x*K,s[11]=_*I+g*T+E*pe+x*j,s[15]=_*S+g*z+E*te+x*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],p=e[10],m=e[14];return e[3]*(+s*c*d-i*l*d-s*o*p+n*l*p+i*o*m-n*c*m)+e[7]*(+t*c*m-t*l*p+s*a*p-i*a*m+i*l*h-s*c*h)+e[11]*(+t*l*d-t*o*m-s*a*d+n*a*m+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*d+t*o*p+i*a*d-n*a*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],p=e[10],m=e[11],f=e[12],v=e[13],u=e[14],y=e[15],_=d*u*l-v*p*l+v*c*m-o*u*m-d*c*y+o*p*y,g=f*p*l-h*u*l-f*c*m+a*u*m+h*c*y-a*p*y,E=h*v*l-f*d*l+f*o*m-a*v*m-h*o*y+a*d*y,x=f*d*c-h*v*c-f*o*p+a*v*p+h*o*u-a*d*u,b=t*_+n*g+i*E+s*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/b;return e[0]=_*M,e[1]=(v*p*s-d*u*s-v*i*m+n*u*m+d*i*y-n*p*y)*M,e[2]=(o*u*s-v*c*s+v*i*l-n*u*l-o*i*y+n*c*y)*M,e[3]=(d*c*s-o*p*s-d*i*l+n*p*l+o*i*m-n*c*m)*M,e[4]=g*M,e[5]=(h*u*s-f*p*s+f*i*m-t*u*m-h*i*y+t*p*y)*M,e[6]=(f*c*s-a*u*s-f*i*l+t*u*l+a*i*y-t*c*y)*M,e[7]=(a*p*s-h*c*s+h*i*l-t*p*l-a*i*m+t*c*m)*M,e[8]=E*M,e[9]=(f*d*s-h*v*s-f*n*m+t*v*m+h*n*y-t*d*y)*M,e[10]=(a*v*s-f*o*s+f*n*l-t*v*l-a*n*y+t*o*y)*M,e[11]=(h*o*s-a*d*s-h*n*l+t*d*l+a*n*m-t*o*m)*M,e[12]=x*M,e[13]=(h*v*i-f*d*i+f*n*p-t*v*p-h*n*u+t*d*u)*M,e[14]=(f*o*i-a*v*i-f*n*c+t*v*c+a*n*u-t*o*u)*M,e[15]=(a*d*i-h*o*i+h*n*c-t*d*c-a*n*p+t*o*p)*M,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,p=s*l,m=s*h,f=s*d,v=a*h,u=a*d,y=o*d,_=c*l,g=c*h,E=c*d,x=n.x,b=n.y,M=n.z;return i[0]=(1-(v+y))*x,i[1]=(m+E)*x,i[2]=(f-g)*x,i[3]=0,i[4]=(m-E)*b,i[5]=(1-(p+y))*b,i[6]=(u+_)*b,i[7]=0,i[8]=(f+g)*M,i[9]=(u-_)*M,i[10]=(1-(p+v))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=bi.set(i[0],i[1],i[2]).length(),a=bi.set(i[4],i[5],i[6]).length(),o=bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],qt.copy(this);let c=1/s,l=1/a,h=1/o;return qt.elements[0]*=c,qt.elements[1]*=c,qt.elements[2]*=c,qt.elements[4]*=l,qt.elements[5]*=l,qt.elements[6]*=l,qt.elements[8]*=h,qt.elements[9]*=h,qt.elements[10]*=h,t.setFromRotationMatrix(qt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let c=this.elements,l=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),m,f;if(o===Vi)m=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==gs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),f=-a*s/(a-s)}return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let c=this.elements,l=1/(t-e),h=1/(n-i),d=1/(a-s),p=(t+e)*l,m=(n+i)*h,f,v;if(o===Vi)f=(a+s)*d,v=-2*d;else{if(o!==gs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,v=-1*d}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bi=new R,qt=new We,Mh=new R(0,0,0),bh=new R(1,1,1),Ln=new R,zr=new R,Dt=new R,Cl=new We,Pl=new on,bs=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],p=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bs.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Eh=0,Ll=new R,Ei=new on,fn=new We,Gr=new R,rr=new R,Sh=new R,Th=new on,Il=new R(1,0,0),Dl=new R(0,1,0),Ul=new R(0,0,1),wh={type:"added"},Rh={type:"removed"},xt=class r extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new bs,n=new on,i=new R(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new je}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Dl,e)}rotateZ(e){return this.rotateOnAxis(Ul,e)}translateOnAxis(e,t){return Ll.copy(e).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Dl,e)}translateZ(e){return this.translateOnAxis(Ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(rr,Gr,this.up):fn.lookAt(Gr,rr,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(fn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Sh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),p=a(e.skeletons),m=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};xt.DEFAULT_UP=new R(0,1,0),xt.DEFAULT_MATRIX_AUTO_UPDATE=!0,xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=new R,gn=new R,ya=new R,vn=new R,Si=new R,Ti=new R,Nl=new R,xa=new R,Ma=new R,ba=new R,Vr=!1,ti=class r{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yt.subVectors(e,t),i.cross(Yt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Yt.subVectors(i,t),gn.subVectors(n,t),ya.subVectors(e,t);let a=Yt.dot(Yt),o=Yt.dot(gn),c=Yt.dot(ya),l=gn.dot(gn),h=gn.dot(ya),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let p=1/d,m=(l*c-o*h)*p,f=(a*h-o*c)*p;return s.set(1-m-f,f,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vn)!==null&&vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getUV(e,t,n,i,s,a,o,c){return Vr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vr=!0),this.getInterpolation(e,t,n,i,s,a,o,c)}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(o,vn.z),c)}static isFrontFacing(e,t,n,i){return Yt.subVectors(n,t),gn.subVectors(e,t),Yt.cross(gn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yt.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),.5*Yt.cross(gn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Vr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Si.subVectors(i,n),Ti.subVectors(s,n),xa.subVectors(e,n);let c=Si.dot(xa),l=Ti.dot(xa);if(c<=0&&l<=0)return t.copy(n);Ma.subVectors(e,i);let h=Si.dot(Ma),d=Ti.dot(Ma);if(h>=0&&d<=h)return t.copy(i);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Si,a);ba.subVectors(e,s);let m=Si.dot(ba),f=Ti.dot(ba);if(f>=0&&m<=f)return t.copy(s);let v=m*l-c*f;if(v<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(Ti,o);let u=h*f-m*d;if(u<=0&&d-h>=0&&m-f>=0)return Nl.subVectors(s,i),o=(d-h)/(d-h+(m-f)),t.copy(i).addScaledVector(Nl,o);let y=1/(u+v+p);return a=v*y,o=p*y,t.copy(n).addScaledVector(Si,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Ea(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=Wa(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ea(a,s,e+1/3),this.g=Ea(a,s,e),this.b=Ea(a,s,e-1/3)}return Je.toWorkingColorSpace(this,i),this}setStyle(e,t=Qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qe){let n=Cc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qe){return Je.fromWorkingColorSpace(Et.copy(this),e),65536*Math.round(ut(255*Et.r,0,255))+256*Math.round(ut(255*Et.g,0,255))+Math.round(ut(255*Et.b,0,255))}getHexString(e=Qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Et.copy(this),t);let n=Et.r,i=Et.g,s=Et.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Qe){Je.fromWorkingColorSpace(Et.copy(this),e);let t=Et.r,n=Et.g,i=Et.b;return e!==Qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(kr);let n=cr(In.h,kr.h,t),i=cr(In.s,kr.s,t),s=cr(In.l,kr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new Le;Le.NAMES=Cc;var Ah=0,En=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=di(),this.name="",this.type="Material",this.blending=1,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Fa,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ha&&(n.blendSrc=this.blendSrc),this.blendDst!==Fa&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ze=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Gs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fd=Ch();function Ch(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(8388608&l)==0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var ct=new R,Wr=new he,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix3(e),this.setXY(t,Wr.x,Wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}};var Ss=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ts=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ue=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Ph=0,Bt=new We,Sa=new xt,wi=new R,Ut=new Jt,sr=new Jt,_t=new R,et=class r extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ac(e)?Ts:Ss)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bt.makeRotationFromQuaternion(e),this.applyMatrix4(Bt),this}rotateX(e){return Bt.makeRotationX(e),this.applyMatrix4(Bt),this}rotateY(e){return Bt.makeRotationY(e),this.applyMatrix4(Bt),this}rotateZ(e){return Bt.makeRotationZ(e),this.applyMatrix4(Bt),this}translate(e,t,n){return Bt.makeTranslation(e,t,n),this.applyMatrix4(Bt),this}scale(e,t,n){return Bt.makeScale(e,t,n),this.applyMatrix4(Bt),this}lookAt(e){return Sa.lookAt(e),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ue(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ut.setFromBufferAttribute(s),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(Ut.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(Ut.min,sr.min),Ut.expandByPoint(_t),_t.addVectors(Ut.max,sr.max),Ut.expandByPoint(_t)):(Ut.expandByPoint(sr.min),Ut.expandByPoint(sr.max))}Ut.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)_t.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(_t));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)_t.fromBufferAttribute(o,l),c&&(wi.fromBufferAttribute(e,l),_t.add(wi)),i=Math.max(i,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let L=0;L<o;L++)l[L]=new R,h[L]=new R;let d=new R,p=new R,m=new R,f=new he,v=new he,u=new he,y=new R,_=new R;function g(L,U,T){d.fromArray(i,3*L),p.fromArray(i,3*U),m.fromArray(i,3*T),f.fromArray(a,2*L),v.fromArray(a,2*U),u.fromArray(a,2*T),p.sub(d),m.sub(d),v.sub(f),u.sub(f);let z=1/(v.x*u.y-u.x*v.y);isFinite(z)&&(y.copy(p).multiplyScalar(u.y).addScaledVector(m,-v.y).multiplyScalar(z),_.copy(m).multiplyScalar(v.x).addScaledVector(p,-u.x).multiplyScalar(z),l[L].add(y),l[U].add(y),l[T].add(y),h[L].add(_),h[U].add(_),h[T].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let L=0,U=E.length;L<U;++L){let T=E[L],z=T.start;for(let G=z,J=z+T.count;G<J;G+=3)g(n[G+0],n[G+1],n[G+2])}let x=new R,b=new R,M=new R,I=new R;function S(L){M.fromArray(s,3*L),I.copy(M);let U=l[L];x.copy(U),x.sub(M.multiplyScalar(M.dot(U))).normalize(),b.crossVectors(I,U);let T=b.dot(h[L])<0?-1:1;c[4*L]=x.x,c[4*L+1]=x.y,c[4*L+2]=x.z,c[4*L+3]=T}for(let L=0,U=E.length;L<U;++L){let T=E[L],z=T.start;for(let G=z,J=z+T.count;G<J;G+=3)S(n[G+0]),S(n[G+1]),S(n[G+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let i=new R,s=new R,a=new R,o=new R,c=new R,l=new R,h=new R,d=new R;if(e)for(let p=0,m=e.count;p<m;p+=3){let f=e.getX(p+0),v=e.getX(p+1),u=e.getX(p+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,u),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,f),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,u),o.add(h),c.add(h),l.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(u,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h),m=0,f=0;for(let v=0,u=c.length;v<u;v++){m=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let y=0;y<h;y++)p[f++]=l[m++]}return new Nt(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let p=e(l[h],n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let m=l[d];h.push(m.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ol=new We,Zn=new ki,Xr=new Qt,Bl=new R,Ri=new R,Ai=new R,Ci=new R,Ta=new R,jr=new R,qr=new he,Yr=new he,Zr=new he,Hl=new R,Fl=new R,zl=new R,$r=new R,Kr=new R,oe=class extends xt{constructor(e=new et,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){jr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],d=s[c];h!==0&&(Ta.fromBufferAttribute(d,e),a?jr.addScaledVector(Ta,h):jr.addScaledVector(Ta.sub(t),h))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Zn.copy(e.ray).recast(e.near),Xr.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Xr,Bl)===null||Zn.origin.distanceToSquared(Bl)>(e.far-e.near)**2))return;Ol.copy(s).invert(),Zn.copy(e.ray).applyMatrix4(Ol),n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Zn)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let u=p[f],y=a[u.materialIndex];for(let _=Math.max(u.start,m.start),g=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));_<g;_+=3)i=Jr(this,y,e,n,l,h,d,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let f=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);f<v;f+=3)i=Jr(this,a,e,n,l,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let u=p[f],y=a[u.materialIndex];for(let _=Math.max(u.start,m.start),g=Math.min(c.count,Math.min(u.start+u.count,m.start+m.count));_<g;_+=3)i=Jr(this,y,e,n,l,h,d,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=u.materialIndex,t.push(i))}else for(let f=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);f<v;f+=3)i=Jr(this,a,e,n,l,h,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Jr(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Ri),r.getVertexPosition(c,Ai),r.getVertexPosition(l,Ci);let h=(function(d,p,m,f,v,u,y,_){let g;if(g=p.side===St?f.intersectTriangle(y,u,v,!0,_):f.intersectTriangle(v,u,y,p.side===Bn,_),g===null)return null;Kr.copy(_),Kr.applyMatrix4(d.matrixWorld);let E=m.ray.origin.distanceTo(Kr);return E<m.near||E>m.far?null:{distance:E,point:Kr.clone(),object:d}})(r,e,t,n,Ri,Ai,Ci,$r);if(h){i&&(qr.fromBufferAttribute(i,o),Yr.fromBufferAttribute(i,c),Zr.fromBufferAttribute(i,l),h.uv=ti.getInterpolation($r,Ri,Ai,Ci,qr,Yr,Zr,new he)),s&&(qr.fromBufferAttribute(s,o),Yr.fromBufferAttribute(s,c),Zr.fromBufferAttribute(s,l),h.uv1=ti.getInterpolation($r,Ri,Ai,Ci,qr,Yr,Zr,new he),h.uv2=h.uv1),a&&(Hl.fromBufferAttribute(a,o),Fl.fromBufferAttribute(a,c),zl.fromBufferAttribute(a,l),h.normal=ti.getInterpolation($r,Ri,Ai,Ci,Hl,Fl,zl,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new R,materialIndex:0};ti.getNormal(Ri,Ai,Ci,d.normal),h.face=d}return h}var Ce=class r extends et{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],p=0,m=0;function f(v,u,y,_,g,E,x,b,M,I,S){let L=E/M,U=x/I,T=E/2,z=x/2,G=b/2,J=M+1,pe=I+1,te=0,X=0,K=new R;for(let j=0;j<pe;j++){let ne=j*U-z;for(let ge=0;ge<J;ge++){let C=ge*L-T;K[v]=C*_,K[u]=ne*g,K[y]=G,l.push(K.x,K.y,K.z),K[v]=0,K[u]=0,K[y]=b>0?1:-1,h.push(K.x,K.y,K.z),d.push(ge/M),d.push(1-j/I),te+=1}}for(let j=0;j<I;j++)for(let ne=0;ne<M;ne++){let ge=p+ne+J*j,C=p+ne+J*(j+1),P=p+(ne+1)+J*(j+1),q=p+(ne+1)+J*j;c.push(ge,C,q),c.push(C,P,q),X+=6}o.addGroup(m,X,S),m+=X,p+=te}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Rt(r){let e={};for(let t=0;t<r.length;t++){let n=Wi(r[t]);for(let i in n)e[i]=n[i]}return e}function Pc(r){return r.getRenderTarget()===null?r.outputColorSpace:Je.workingColorSpace}var Lh={clone:Wi,merge:Rt},Sn=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vr=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yt=class extends vr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*gr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Oi*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*gr*Math.atan(Math.tan(.5*Oi*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Oi*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pi=-90,Ya=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(Pi,1,e,t);i.layers=this.layers,this.add(i);let s=new yt(Pi,1,e,t);s.layers=this.layers,this.add(s);let a=new yt(Pi,1,e,t);a.layers=this.layers,this.add(a);let o=new yt(Pi,1,e,t);o.layers=this.layers,this.add(o);let c=new yt(Pi,1,e,t);c.layers=this.layers,this.add(c);let l=new yt(Pi,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==gs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,p,m),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},ws=class extends Ht{constructor(e,t,n,i,s,a,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Fi,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Za=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(hr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===si?Qe:an),this.texture=new ws(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ce(5,5,5),s=new Sn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:St,blending:0});s.uniforms.tEquirect.value=t;let a=new oe(i,s),o=t.minFilter;return t.minFilter===hs&&(t.minFilter=Zt),new Ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},wa=new R,Ih=new R,Dh=new je,yn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wa.subVectors(n,t).cross(Ih.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dh.getNormalMatrix(e),i=this.coplanarPoint(wa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$n=new Qt,Qr=new R,Xi=class{constructor(e=new yn,t=new yn,n=new yn,i=new yn,s=new yn,a=new yn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],d=i[6],p=i[7],m=i[8],f=i[9],v=i[10],u=i[11],y=i[12],_=i[13],g=i[14],E=i[15];if(n[0].setComponents(c-s,p-l,u-m,E-y).normalize(),n[1].setComponents(c+s,p+l,u+m,E+y).normalize(),n[2].setComponents(c+a,p+h,u+f,E+_).normalize(),n[3].setComponents(c-a,p-h,u-f,E-_).normalize(),n[4].setComponents(c-o,p-d,u-v,E-g).normalize(),t===Vi)n[5].setComponents(c+o,p+d,u+v,E+g).normalize();else{if(t!==gs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,v,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){return $n.center.set(0,0,0),$n.radius=.7071067811865476,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Qr.x=i.normal.x>0?e.max.x:e.min.x,Qr.y=i.normal.y>0?e.max.y:e.min.y,Qr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lc(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Uh(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,c){let l=o.array,h=o.usage,d=l.byteLength,p=r.createBuffer(),m;if(r.bindBuffer(c,p),r.bufferData(c,l,h),o.onUploadCallback(),l instanceof Float32Array)m=r.FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");m=r.HALF_FLOAT}else m=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=r.SHORT;else if(l instanceof Uint32Array)m=r.UNSIGNED_INT;else if(l instanceof Int32Array)m=r.INT;else if(l instanceof Int8Array)m=r.BYTE;else if(l instanceof Uint8Array)m=r.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);m=r.UNSIGNED_BYTE}return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,l){let h=c.array,d=c._updateRange,p=c.updateRanges;if(r.bindBuffer(l,o),d.count===-1&&p.length===0&&r.bufferSubData(l,0,h),p.length!==0){for(let m=0,f=p.length;m<f;m++){let v=p[m];t?r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count):r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h.subarray(v.start,v.start+v.count))}c.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var ln=class r extends et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,p=t/c,m=[],f=[],v=[],u=[];for(let y=0;y<h;y++){let _=y*p-a;for(let g=0;g<l;g++){let E=g*d-s;f.push(E,-_,0),v.push(0,0,1),u.push(g/o),u.push(1-y/c)}}for(let y=0;y<c;y++)for(let _=0;_<o;_++){let g=_+l*y,E=_+l*(y+1),x=_+1+l*(y+1),b=_+1+l*y;m.push(g,E,b),m.push(E,x,b)}this.setIndex(m),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ke={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},_e={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},rn={basic:{uniforms:Rt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Rt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Le(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Rt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Rt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Rt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Le(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Rt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Rt([_e.points,_e.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Rt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Rt([_e.common,_e.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Rt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Rt([_e.sprite,_e.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Rt([_e.common,_e.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Rt([_e.lights,_e.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};rn.physical={uniforms:Rt([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var es={r:0,b:0,g:0};function Nh(r,e,t,n,i,s,a){let o=new Le(0),c,l,h=s===!0?0:1,d=null,p=0,m=null;function f(v,u){v.getRGB(es,Pc(r)),n.buffers.color.setClear(es.r,es.g,es.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(v,u=1){o.set(v),h=u,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,f(o,h)},render:function(v,u){let y=!1,_=u.isScene===!0?u.background:null;_&&_.isTexture&&(_=(u.backgroundBlurriness>0?t:e).get(_)),_===null?f(o,h):_&&_.isColor&&(f(_,1),y=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Vs)?(l===void 0&&(l=new oe(new Ce(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Wi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,x,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=Je.getTransfer(_.colorSpace)!==it,d===_&&p===_.version&&m===r.toneMapping||(l.material.needsUpdate=!0,d=_,p=_.version,m=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new oe(new ln(2,2),new Sn({name:"BackgroundMaterial",uniforms:Wi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=Je.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),d===_&&p===_.version&&m===r.toneMapping||(c.material.needsUpdate=!0,d=_,p=_.version,m=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}}}function Oh(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=m(null),l=c,h=!1;function d(x){return n.isWebGL2?r.bindVertexArray(x):s.bindVertexArrayOES(x)}function p(x){return n.isWebGL2?r.deleteVertexArray(x):s.deleteVertexArrayOES(x)}function m(x){let b=[],M=[],I=[];for(let S=0;S<i;S++)b[S]=0,M[S]=0,I[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:M,attributeDivisors:I,object:x,attributes:{},index:null}}function f(){let x=l.newAttributes;for(let b=0,M=x.length;b<M;b++)x[b]=0}function v(x){u(x,0)}function u(x,b){let M=l.newAttributes,I=l.enabledAttributes,S=l.attributeDivisors;M[x]=1,I[x]===0&&(r.enableVertexAttribArray(x),I[x]=1),S[x]!==b&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](x,b),S[x]=b)}function y(){let x=l.newAttributes,b=l.enabledAttributes;for(let M=0,I=b.length;M<I;M++)b[M]!==x[M]&&(r.disableVertexAttribArray(M),b[M]=0)}function _(x,b,M,I,S,L,U){U===!0?r.vertexAttribIPointer(x,b,M,S,L):r.vertexAttribPointer(x,b,M,I,S,L)}function g(){E(),h=!0,l!==c&&(l=c,d(l.object))}function E(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(x,b,M,I,S){let L=!1;if(a){let U=(function(T,z,G){let J=G.wireframe===!0,pe=o[T.id];pe===void 0&&(pe={},o[T.id]=pe);let te=pe[z.id];te===void 0&&(te={},pe[z.id]=te);let X=te[J];return X===void 0&&(X=m(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),te[J]=X),X})(I,M,b);l!==U&&(l=U,d(l.object)),L=(function(T,z,G,J){let pe=l.attributes,te=z.attributes,X=0,K=G.getAttributes();for(let j in K)if(K[j].location>=0){let ne=pe[j],ge=te[j];if(ge===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(ge=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(ge=T.instanceColor)),ne===void 0||ne.attribute!==ge||ge&&ne.data!==ge.data)return!0;X++}return l.attributesNum!==X||l.index!==J})(x,I,M,S),L&&(function(T,z,G,J){let pe={},te=z.attributes,X=0,K=G.getAttributes();for(let j in K)if(K[j].location>=0){let ne=te[j];ne===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor));let ge={};ge.attribute=ne,ne&&ne.data&&(ge.data=ne.data),pe[j]=ge,X++}l.attributes=pe,l.attributesNum=X,l.index=J})(x,I,M,S)}else{let U=b.wireframe===!0;l.geometry===I.id&&l.program===M.id&&l.wireframe===U||(l.geometry=I.id,l.program=M.id,l.wireframe=U,L=!0)}S!==null&&t.update(S,r.ELEMENT_ARRAY_BUFFER),(L||h)&&(h=!1,(function(U,T,z,G){if(n.isWebGL2===!1&&(U.isInstancedMesh||G.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let J=G.attributes,pe=z.getAttributes(),te=T.defaultAttributeValues;for(let X in pe){let K=pe[X];if(K.location>=0){let j=J[X];if(j===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){let ne=j.normalized,ge=j.itemSize,C=t.get(j);if(C===void 0)continue;let P=C.buffer,q=C.type,se=C.bytesPerElement,H=n.isWebGL2===!0&&(q===r.INT||q===r.UNSIGNED_INT||j.gpuType===xc);if(j.isInterleavedBufferAttribute){let ie=j.data,k=ie.stride,W=j.offset;if(ie.isInstancedInterleavedBuffer){for(let Z=0;Z<K.locationSize;Z++)u(K.location+Z,ie.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Z=0;Z<K.locationSize;Z++)v(K.location+Z);r.bindBuffer(r.ARRAY_BUFFER,P);for(let Z=0;Z<K.locationSize;Z++)_(K.location+Z,ge/K.locationSize,q,ne,k*se,(W+ge/K.locationSize*Z)*se,H)}else{if(j.isInstancedBufferAttribute){for(let ie=0;ie<K.locationSize;ie++)u(K.location+ie,j.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ie=0;ie<K.locationSize;ie++)v(K.location+ie);r.bindBuffer(r.ARRAY_BUFFER,P);for(let ie=0;ie<K.locationSize;ie++)_(K.location+ie,ge/K.locationSize,q,ne,ge*se,ge/K.locationSize*ie*se,H)}}else if(te!==void 0){let ne=te[X];if(ne!==void 0)switch(ne.length){case 2:r.vertexAttrib2fv(K.location,ne);break;case 3:r.vertexAttrib3fv(K.location,ne);break;case 4:r.vertexAttrib4fv(K.location,ne);break;default:r.vertexAttrib1fv(K.location,ne)}}}}y()})(x,b,M,I),S!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))},reset:g,resetDefaultState:E,dispose:function(){g();for(let x in o){let b=o[x];for(let M in b){let I=b[M];for(let S in I)p(I[S].object),delete I[S];delete b[M]}delete o[x]}},releaseStatesOfGeometry:function(x){if(o[x.id]===void 0)return;let b=o[x.id];for(let M in b){let I=b[M];for(let S in I)p(I[S].object),delete I[S];delete b[M]}delete o[x.id]},releaseStatesOfProgram:function(x){for(let b in o){let M=o[b];if(M[x.id]===void 0)continue;let I=M[x.id];for(let S in I)p(I[S].object),delete I[S];delete M[x.id]}},initAttributes:f,enableAttribute:v,disableUnusedAttributes:y}}function Bh(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,c){if(c===0)return;let l,h;if(i)l=r,h="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",l===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[h](s,a,o,c),t.update(o,s,c)},this.renderMultiDraw=function(a,o,c){if(c===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<c;h++)this.render(a[h],o[h]);else{l.multiDrawArraysWEBGL(s,a,0,o,0,c);let h=0;for(let d=0;d<c;d++)h+=o[d];t.update(h,s,1)}}}function Hh(r,e,t){let n;function i(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=s||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),u=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,g=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:u,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:g,floatVertexTextures:_&&g,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Fh(r){let e=this,t=null,n=0,i=!1,s=!1,a=new yn,o=new je,c={value:null,needsUpdate:!1};function l(h,d,p,m){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=c.value,m!==!0||v===null){let u=p+4*f,y=d.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<u)&&(v=new Float32Array(u));for(let _=0,g=p;_!==f;++_,g+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(v,g),v[g+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,u=r.get(h);if(!i||m===null||m.length===0||s&&!v)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let y=s?0:n,_=4*y,g=u.clippingState||null;c.value=g,g=l(m,d,_,p);for(let E=0;E!==_;++E)g[E]=t[E];u.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}}}function zh(r){let e=new WeakMap;function t(i,s){return s===za?i.mapping=Fi:s===Ga&&(i.mapping=zi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===za||s===Ga){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Za(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Rs=class extends vr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gl=[.125,.215,.35,.446,.526,.582],ar=20,Ra=new Rs,Vl=new Le,Aa=null,Ca=0,Pa=0,Kn=(1+Math.sqrt(5))/2,Li=1/Kn,kl=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Kn,Li),new R(0,Kn,-Li),new R(Li,0,Kn),new R(-Li,0,Kn),new R(Kn,Li,0),new R(-Kn,Li,0)],As=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Aa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Aa,Ca,Pa),e.scissorTest=!1,ts(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Aa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:fr,format:sn,colorSpace:Mn,depthBuffer:!1},i=Wl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,d=a-4+1+Gl.length;for(let p=0;p<d;p++){let m=Math.pow(2,h);c.push(m);let f=1/m;p>a-4?f=Gl[p-a+4-1]:p===0&&(f=0),l.push(f);let v=1/(m-2),u=-v,y=1+v,_=[u,u,y,u,y,y,u,u,y,y,u,y],g=6,E=6,x=3,b=2,M=1,I=new Float32Array(x*E*g),S=new Float32Array(b*E*g),L=new Float32Array(M*E*g);for(let T=0;T<g;T++){let z=T%3*2/3-1,G=T>2?0:-1,J=[z,G,0,z+2/3,G,0,z+2/3,G+1,0,z,G,0,z+2/3,G+1,0,z,G+1,0];I.set(J,x*E*T),S.set(_,b*E*T);let pe=[T,T,T,T,T,T];L.set(pe,M*E*T)}let U=new et;U.setAttribute("position",new Nt(I,x)),U.setAttribute("uv",new Nt(S,b)),U.setAttribute("faceIndex",new Nt(L,M)),o.push(U),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(ar),h=new R(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new oe(this._lodPlanes[0],e);this._renderer.compile(t,Ra)}_sceneToCubeUV(e,t,n,i){let s=new yt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(Vl),c.toneMapping=Nn,c.autoClear=!1;let d=new Ze({name:"PMREM.Background",side:St,depthWrite:!1,depthTest:!1}),p=new oe(new Ce,d),m=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,m=!0):(d.color.copy(Vl),m=!0);for(let v=0;v<6;v++){let u=v%3;u===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):u===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let y=this._cubeSize;ts(i,u*y,v>2?y:0,y,y),c.setRenderTarget(i),m&&c.render(p,s),c.render(e,s)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Fi||e.mapping===zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;ts(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Ra)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=kl[(i-1)%kl.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new oe(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,f=s/m,v=isFinite(s)?1+Math.floor(3*f):ar;v>ar&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let u=[],y=0;for(let E=0;E<ar;++E){let x=E/f,b=Math.exp(-x*x/2);u.push(b),E===0?y+=b:E<v&&(y+=2*b)}for(let E=0;E<u.length;E++)u[E]=u[E]/y;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let g=this._sizeLods[i];ts(t,3*g*(i>_-4?i-_+4:0),4*(this._cubeSize-g),3*g,2*g),c.setRenderTarget(t),c.render(h,Ra)}};function Wl(r,e,t){let n=new bn(r,e,t);return n.texture.mapping=Vs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ts(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Xl(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function jl(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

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
	`}function Gh(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===za||s===Ga,o=s===Fi||s===zi;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let c=e.get(i);return t===null&&(t=new As(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),e.set(i,c),c.texture}if(e.has(i))return e.get(i).texture;{let c=i.image;if(a&&c&&c.height>0||o&&c&&(function(l){let h=0,d=6;for(let p=0;p<d;p++)l[p]!==void 0&&h++;return h===d})(c)){t===null&&(t=new As(r));let l=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,l),i.addEventListener("dispose",n),l.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Vh(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kh(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);for(let d in l.morphAttributes){let p=l.morphAttributes[d];for(let m=0,f=p.length;m<f;m++)e.remove(p[m])}l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,p=0;if(h!==null){let v=h.array;p=h.version;for(let u=0,y=v.length;u<y;u+=3){let _=v[u+0],g=v[u+1],E=v[u+2];l.push(_,g,g,E,E,_)}}else{if(d===void 0)return;{let v=d.array;p=d.version;for(let u=0,y=v.length/3-1;u<y;u+=3){let _=u+0,g=u+1,E=u+2;l.push(_,g,g,E,E,_)}}}let m=new(Ac(l)?Ts:Ss)(l,1);m.version=p;let f=s.get(c);f&&e.remove(f),s.set(c,m)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let d in l)e.update(l[d],r.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let p=h[d];for(let m=0,f=p.length;m<f;m++)e.update(p[m],r.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Wh(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,o=c.bytesPerElement},this.render=function(c,l){r.drawElements(s,l,a,c*o),t.update(l,s,1)},this.renderInstances=function(c,l,h){if(h===0)return;let d,p;if(i)d=r,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[p](s,l,a,c*o,h),t.update(l,s,h)},this.renderMultiDraw=function(c,l,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h;p++)this.render(c[p]/o,l[p]);else{d.multiDrawElementsWEBGL(s,l,0,a,c,0,h);let p=0;for(let m=0;m<h;m++)p+=l[m];t.update(p,s,1)}}}function Xh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function jh(r,e){return r[0]-e[0]}function qh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Yh(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new ht,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,l,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=p!==void 0?p.length:0,f=s.get(l);if(f===void 0||f.count!==m){let z=function(){U.dispose(),s.delete(l),l.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let y=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,E=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],M=0;y===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let I=l.attributes.position.count*M,S=1;I>e.maxTextureSize&&(S=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let L=new Float32Array(I*S*4*m),U=new Ms(L,I,S,m);U.type=Un,U.needsUpdate=!0;let T=4*M;for(let G=0;G<m;G++){let J=E[G],pe=x[G],te=b[G],X=I*S*4*G;for(let K=0;K<J.count;K++){let j=K*T;y===!0&&(a.fromBufferAttribute(J,K),L[X+j+0]=a.x,L[X+j+1]=a.y,L[X+j+2]=a.z,L[X+j+3]=0),_===!0&&(a.fromBufferAttribute(pe,K),L[X+j+4]=a.x,L[X+j+5]=a.y,L[X+j+6]=a.z,L[X+j+7]=0),g===!0&&(a.fromBufferAttribute(te,K),L[X+j+8]=a.x,L[X+j+9]=a.y,L[X+j+10]=a.z,L[X+j+11]=te.itemSize===4?a.w:1)}}f={count:m,texture:U,size:new he(I,S)},s.set(l,f),l.addEventListener("dispose",z)}let v=0;for(let y=0;y<d.length;y++)v+=d[y];let u=l.morphTargetsRelative?1:1-v;h.getUniforms().setValue(r,"morphTargetBaseInfluence",u),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let p=d===void 0?0:d.length,m=n[l.id];if(m===void 0||m.length!==p){m=[];for(let _=0;_<p;_++)m[_]=[_,0];n[l.id]=m}for(let _=0;_<p;_++){let g=m[_];g[0]=_,g[1]=d[_]}m.sort(qh);for(let _=0;_<8;_++)_<p&&m[_][1]?(o[_][0]=m[_][0],o[_][1]=m[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(jh);let f=l.morphAttributes.position,v=l.morphAttributes.normal,u=0;for(let _=0;_<8;_++){let g=o[_],E=g[0],x=g[1];E!==Number.MAX_SAFE_INTEGER&&x?(f&&l.getAttribute("morphTarget"+_)!==f[E]&&l.setAttribute("morphTarget"+_,f[E]),v&&l.getAttribute("morphNormal"+_)!==v[E]&&l.setAttribute("morphNormal"+_,v[E]),i[_]=x,u+=x):(f&&l.hasAttribute("morphTarget"+_)===!0&&l.deleteAttribute("morphTarget"+_),v&&l.hasAttribute("morphNormal"+_)===!0&&l.deleteAttribute("morphNormal"+_),i[_]=0)}let y=l.morphTargetsRelative?1:1-u;h.getUniforms().setValue(r,"morphTargetBaseInfluence",y),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Zh(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var Cs=class extends Ht{constructor(e,t,n,i,s,a,o,c,l,h){if((h=h!==void 0?h:ri)!==ri&&h!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ri&&(n=Dn),n===void 0&&h===Gi&&(n=ii),super(null,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:At,this.minFilter=c!==void 0?c:At,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ic=new Ht,Dc=new Cs(1,1);Dc.compareFunction=515;var Uc=new Ms,Nc=new qa,Oc=new ws,ql=[],Yl=[],Zl=new Float32Array(16),$l=new Float32Array(9),Kl=new Float32Array(4);function Zi(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=ql[i];if(s===void 0&&(s=new Float32Array(i),ql[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function dt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function pt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ws(r,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function $h(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Kh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;r.uniform2fv(this.addr,e),pt(t,e)}}function Jh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dt(t,e))return;r.uniform3fv(this.addr,e),pt(t,e)}}function Qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;r.uniform4fv(this.addr,e),pt(t,e)}}function eu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;Kl.set(n),r.uniformMatrix2fv(this.addr,!1,Kl),pt(t,n)}}function tu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;$l.set(n),r.uniformMatrix3fv(this.addr,!1,$l),pt(t,n)}}function nu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;Zl.set(n),r.uniformMatrix4fv(this.addr,!1,Zl),pt(t,n)}}function iu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ru(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;r.uniform2iv(this.addr,e),pt(t,e)}}function su(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;r.uniform3iv(this.addr,e),pt(t,e)}}function au(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;r.uniform4iv(this.addr,e),pt(t,e)}}function ou(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function lu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;r.uniform2uiv(this.addr,e),pt(t,e)}}function cu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;r.uniform3uiv(this.addr,e),pt(t,e)}}function hu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;r.uniform4uiv(this.addr,e),pt(t,e)}}function uu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Dc:Ic;t.setTexture2D(e||s,i)}function du(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Nc,i)}function pu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Oc,i)}function mu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Uc,i)}function fu(r,e){r.uniform1fv(this.addr,e)}function gu(r,e){let t=Zi(e,this.size,2);r.uniform2fv(this.addr,t)}function vu(r,e){let t=Zi(e,this.size,3);r.uniform3fv(this.addr,t)}function _u(r,e){let t=Zi(e,this.size,4);r.uniform4fv(this.addr,t)}function yu(r,e){let t=Zi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function xu(r,e){let t=Zi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Mu(r,e){let t=Zi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function bu(r,e){r.uniform1iv(this.addr,e)}function Eu(r,e){r.uniform2iv(this.addr,e)}function Su(r,e){r.uniform3iv(this.addr,e)}function Tu(r,e){r.uniform4iv(this.addr,e)}function wu(r,e){r.uniform1uiv(this.addr,e)}function Ru(r,e){r.uniform2uiv(this.addr,e)}function Au(r,e){r.uniform3uiv(this.addr,e)}function Cu(r,e){r.uniform4uiv(this.addr,e)}function Pu(r,e,t){let n=this.cache,i=e.length,s=Ws(t,i);dt(n,s)||(r.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ic,s[a])}function Lu(r,e,t){let n=this.cache,i=e.length,s=Ws(t,i);dt(n,s)||(r.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Nc,s[a])}function Iu(r,e,t){let n=this.cache,i=e.length,s=Ws(t,i);dt(n,s)||(r.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Oc,s[a])}function Du(r,e,t){let n=this.cache,i=e.length,s=Ws(t,i);dt(n,s)||(r.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Uc,s[a])}var $a=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return $h;case 35664:return Kh;case 35665:return Jh;case 35666:return Qh;case 35674:return eu;case 35675:return tu;case 35676:return nu;case 5124:case 35670:return iu;case 35667:case 35671:return ru;case 35668:case 35672:return su;case 35669:case 35673:return au;case 5125:return ou;case 36294:return lu;case 36295:return cu;case 36296:return hu;case 35678:case 36198:case 36298:case 36306:case 35682:return uu;case 35679:case 36299:case 36307:return du;case 35680:case 36300:case 36308:case 36293:return pu;case 36289:case 36303:case 36311:case 36292:return mu}})(t.type)}},Ka=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return fu;case 35664:return gu;case 35665:return vu;case 35666:return _u;case 35674:return yu;case 35675:return xu;case 35676:return Mu;case 5124:case 35670:return bu;case 35667:case 35671:return Eu;case 35668:case 35672:return Su;case 35669:case 35673:return Tu;case 5125:return wu;case 36294:return Ru;case 36295:return Au;case 36296:return Cu;case 35678:case 36198:case 36298:case 36306:case 35682:return Pu;case 35679:case 36299:case 36307:return Lu;case 35680:case 36300:case 36308:case 36293:return Iu;case 36289:case 36303:case 36311:case 36292:return Du}})(t.type)}},Ja=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},La=/(\w+)(\])?(\[|\.)?/g;function Jl(r,e){r.seq.push(e),r.map[e.id]=e}function Uu(r,e,t){let n=r.name,i=n.length;for(La.lastIndex=0;;){let s=La.exec(n),a=La.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){Jl(t,l===void 0?new $a(o,r,e):new Ka(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Ja(o),Jl(t,h)),t=h}}}var Hi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Uu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Ql(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Nu=37297,Ou=0;function ec(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),p=Math.min(c+6,l.length);for(let m=d;m<p;m++){let f=m+1;h.push(`${f===c?">":" "} ${f}: ${l[m]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Bu(r,e){let t=(function(n){let i=Je.getPrimaries(Je.workingColorSpace),s=Je.getPrimaries(n),a;switch(i===s?a="":i===fs&&s===ms?a="LinearDisplayP3ToLinearSRGB":i===ms&&s===fs&&(a="LinearSRGBToLinearDisplayP3"),n){case Mn:case ks:return[a,"LinearTransferOETF"];case Qe:case Do:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Hu(r,e){let t;switch(e){case ch:t="Linear";break;case hh:t="Reinhard";break;case uh:t="OptimizedCineon";break;case dh:t="ACESFilmic";break;case mh:t="AgX";break;case ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ii(r){return r!==""}function tc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(r){return r.replace(Fu,Gu)}var zu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Gu(r,e){let t=ke[e];if(t===void 0){let n=zu.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Qa(t)}var Vu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(r){return r.replace(Vu,ku)}function ku(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function rc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wu(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(T){let z="SHADOWMAP_TYPE_BASIC";return T.shadowMapType===_c?z="SHADOWMAP_TYPE_PCF":T.shadowMapType===ah?z="SHADOWMAP_TYPE_PCF_SOFT":T.shadowMapType===_n&&(z="SHADOWMAP_TYPE_VSM"),z})(t),l=(function(T){let z="ENVMAP_TYPE_CUBE";if(T.envMap)switch(T.envMapMode){case Fi:case zi:z="ENVMAP_TYPE_CUBE";break;case Vs:z="ENVMAP_TYPE_CUBE_UV"}return z})(t),h=(function(T){let z="ENVMAP_MODE_REFLECTION";return T.envMap&&T.envMapMode===zi&&(z="ENVMAP_MODE_REFRACTION"),z})(t),d=(function(T){let z="ENVMAP_BLENDING_NONE";if(T.envMap)switch(T.combine){case Gs:z="ENVMAP_BLENDING_MULTIPLY";break;case oh:z="ENVMAP_BLENDING_MIX";break;case lh:z="ENVMAP_BLENDING_ADD"}return z})(t),p=(function(T){let z=T.envMapCubeUVHeight;if(z===null)return null;let G=Math.log2(z)-2,J=1/z;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:J,maxMip:G}})(t),m=t.isWebGL2?"":(function(T){return[T.extensionDerivatives||T.envMapCubeUVHeight||T.bumpMap||T.normalMapTangentSpace||T.clearcoatNormalMap||T.flatShading||T.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(T.extensionFragDepth||T.logarithmicDepthBuffer)&&T.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",T.extensionDrawBuffers&&T.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(T.extensionShaderTextureLOD||T.envMap||T.transmission)&&T.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ii).join(`
`)})(t),f=(function(T){return[T.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ii).join(`
`)})(t),v=(function(T){let z=[];for(let G in T){let J=T[G];J!==!1&&z.push("#define "+G+" "+J)}return z.join(`
`)})(s),u=i.createProgram(),y,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ii).join(`
`),y.length>0&&(y+=`
`),_=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ii).join(`
`),_.length>0&&(_+=`
`)):(y=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ii).join(`
`),_=[m,rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Nn?Hu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Bu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ii).join(`
`)),a=Qa(a),a=tc(a,t),a=nc(a,t),o=Qa(o),o=tc(o,t),o=nc(o,t),a=ic(a),o=ic(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let E=g+y+a,x=g+_+o,b=Ql(i,i.VERTEX_SHADER,E),M=Ql(i,i.FRAGMENT_SHADER,x);function I(T){if(r.debug.checkShaderErrors){let z=i.getProgramInfoLog(u).trim(),G=i.getShaderInfoLog(b).trim(),J=i.getShaderInfoLog(M).trim(),pe=!0,te=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(pe=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,u,b,M);else{let X=ec(i,b,"vertex"),K=ec(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Program Info Log: `+z+`
`+X+`
`+K)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):G!==""&&J!==""||(te=!1);te&&(T.diagnostics={runnable:pe,programLog:z,vertexShader:{log:G,prefix:y},fragmentShader:{log:J,prefix:_}})}i.deleteShader(b),i.deleteShader(M),S=new Hi(i,u),L=(function(z,G){let J={},pe=z.getProgramParameter(G,z.ACTIVE_ATTRIBUTES);for(let te=0;te<pe;te++){let X=z.getActiveAttrib(G,te),K=X.name,j=1;X.type===z.FLOAT_MAT2&&(j=2),X.type===z.FLOAT_MAT3&&(j=3),X.type===z.FLOAT_MAT4&&(j=4),J[K]={type:X.type,location:z.getAttribLocation(G,K),locationSize:j}}return J})(i,u)}let S,L;i.attachShader(u,b),i.attachShader(u,M),t.index0AttributeName!==void 0?i.bindAttribLocation(u,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u),this.getUniforms=function(){return S===void 0&&I(this),S},this.getAttributes=function(){return L===void 0&&I(this),L};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(u,Nu)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ou++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=b,this.fragmentShader=M,this}var Xu=0,eo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new to(e),t.set(e,n)),n}},to=class{constructor(e){this.id=Xu++,this.code=e,this.usedTimes=0}};function ju(r,e,t,n,i,s,a){let o=new Es,c=new eo,l=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(u){return u===0?"uv":`uv${u}`}return{getParameters:function(u,y,_,g,E){let x=g.fog,b=E.geometry,M=u.isMeshStandardMaterial?g.environment:null,I=(u.isMeshStandardMaterial?t:e).get(u.envMap||M),S=I&&I.mapping===Vs?I.image.height:null,L=f[u.type];u.precision!==null&&(m=i.getMaxPrecision(u.precision),m!==u.precision&&console.warn("THREE.WebGLProgram.getParameters:",u.precision,"not supported, using",m,"instead."));let U=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,T=U!==void 0?U.length:0,z,G,J,pe,te=0;if(b.morphAttributes.position!==void 0&&(te=1),b.morphAttributes.normal!==void 0&&(te=2),b.morphAttributes.color!==void 0&&(te=3),L){let gt=rn[L];z=gt.vertexShader,G=gt.fragmentShader}else z=u.vertexShader,G=u.fragmentShader,c.update(u),J=c.getVertexShaderID(u),pe=c.getFragmentShaderID(u);let X=r.getRenderTarget(),K=E.isInstancedMesh===!0,j=E.isBatchedMesh===!0,ne=!!u.map,ge=!!u.matcap,C=!!I,P=!!u.aoMap,q=!!u.lightMap,se=!!u.bumpMap,H=!!u.normalMap,ie=!!u.displacementMap,k=!!u.emissiveMap,W=!!u.metalnessMap,Z=!!u.roughnessMap,ee=u.anisotropy>0,ae=u.clearcoat>0,A=u.iridescence>0,ce=u.sheen>0,Y=u.transmission>0,Q=ee&&!!u.anisotropyMap,de=ae&&!!u.clearcoatMap,ye=ae&&!!u.clearcoatNormalMap,Me=ae&&!!u.clearcoatRoughnessMap,Se=A&&!!u.iridescenceMap,Be=A&&!!u.iridescenceThicknessMap,xe=ce&&!!u.sheenColorMap,Re=ce&&!!u.sheenRoughnessMap,Ve=!!u.specularMap,ot=!!u.specularColorMap,Ie=!!u.specularIntensityMap,Xe=Y&&!!u.transmissionMap,ze=Y&&!!u.thicknessMap,fi=!!u.gradientMap,dn=!!u.alphaMap,gi=u.alphaTest>0,Ct=!!u.alphaHash,Tt=!!u.extensions,en=!!b.attributes.uv1,re=!!b.attributes.uv2,Vn=!!b.attributes.uv3,wn=Nn;return u.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(wn=r.toneMapping)),{isWebGL2:h,shaderID:L,shaderType:u.type,shaderName:u.name,vertexShader:z,fragmentShader:G,defines:u.defines,customVertexShaderID:J,customFragmentShaderID:pe,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:m,batching:j,instancing:K,instancingColor:K&&E.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:X===null?r.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Mn,map:ne,matcap:ge,envMap:C,envMapMode:C&&I.mapping,envMapCubeUVHeight:S,aoMap:P,lightMap:q,bumpMap:se,normalMap:H,displacementMap:p&&ie,emissiveMap:k,normalMapObjectSpace:H&&u.normalMapType===1,normalMapTangentSpace:H&&u.normalMapType===0,metalnessMap:W,roughnessMap:Z,anisotropy:ee,anisotropyMap:Q,clearcoat:ae,clearcoatMap:de,clearcoatNormalMap:ye,clearcoatRoughnessMap:Me,iridescence:A,iridescenceMap:Se,iridescenceThicknessMap:Be,sheen:ce,sheenColorMap:xe,sheenRoughnessMap:Re,specularMap:Ve,specularColorMap:ot,specularIntensityMap:Ie,transmission:Y,transmissionMap:Xe,thicknessMap:ze,gradientMap:fi,opaque:u.transparent===!1&&u.blending===1,alphaMap:dn,alphaTest:gi,alphaHash:Ct,combine:u.combine,mapUv:ne&&v(u.map.channel),aoMapUv:P&&v(u.aoMap.channel),lightMapUv:q&&v(u.lightMap.channel),bumpMapUv:se&&v(u.bumpMap.channel),normalMapUv:H&&v(u.normalMap.channel),displacementMapUv:ie&&v(u.displacementMap.channel),emissiveMapUv:k&&v(u.emissiveMap.channel),metalnessMapUv:W&&v(u.metalnessMap.channel),roughnessMapUv:Z&&v(u.roughnessMap.channel),anisotropyMapUv:Q&&v(u.anisotropyMap.channel),clearcoatMapUv:de&&v(u.clearcoatMap.channel),clearcoatNormalMapUv:ye&&v(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(u.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(u.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(u.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(u.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(u.sheenRoughnessMap.channel),specularMapUv:Ve&&v(u.specularMap.channel),specularColorMapUv:ot&&v(u.specularColorMap.channel),specularIntensityMapUv:Ie&&v(u.specularIntensityMap.channel),transmissionMapUv:Xe&&v(u.transmissionMap.channel),thicknessMapUv:ze&&v(u.thicknessMap.channel),alphaMapUv:dn&&v(u.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(H||ee),vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,vertexUv1s:en,vertexUv2s:re,vertexUv3s:Vn,pointsUvs:E.isPoints===!0&&!!b.attributes.uv&&(ne||dn),fog:!!x,useFog:u.fog===!0,fogExp2:x&&x.isFogExp2,flatShading:u.flatShading===!0,sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:E.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:te,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:u.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:wn,useLegacyLights:r._useLegacyLights,decodeVideoTexture:ne&&u.map.isVideoTexture===!0&&Je.getTransfer(u.map.colorSpace)===it,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===2,flipSided:u.side===St,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionDerivatives:Tt&&u.extensions.derivatives===!0,extensionFragDepth:Tt&&u.extensions.fragDepth===!0,extensionDrawBuffers:Tt&&u.extensions.drawBuffers===!0,extensionShaderTextureLOD:Tt&&u.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Tt&&u.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()}},getProgramCacheKey:function(u){let y=[];if(u.shaderID?y.push(u.shaderID):(y.push(u.customVertexShaderID),y.push(u.customFragmentShaderID)),u.defines!==void 0)for(let _ in u.defines)y.push(_),y.push(u.defines[_]);return u.isRawShaderMaterial===!1&&((function(_,g){_.push(g.precision),_.push(g.outputColorSpace),_.push(g.envMapMode),_.push(g.envMapCubeUVHeight),_.push(g.mapUv),_.push(g.alphaMapUv),_.push(g.lightMapUv),_.push(g.aoMapUv),_.push(g.bumpMapUv),_.push(g.normalMapUv),_.push(g.displacementMapUv),_.push(g.emissiveMapUv),_.push(g.metalnessMapUv),_.push(g.roughnessMapUv),_.push(g.anisotropyMapUv),_.push(g.clearcoatMapUv),_.push(g.clearcoatNormalMapUv),_.push(g.clearcoatRoughnessMapUv),_.push(g.iridescenceMapUv),_.push(g.iridescenceThicknessMapUv),_.push(g.sheenColorMapUv),_.push(g.sheenRoughnessMapUv),_.push(g.specularMapUv),_.push(g.specularColorMapUv),_.push(g.specularIntensityMapUv),_.push(g.transmissionMapUv),_.push(g.thicknessMapUv),_.push(g.combine),_.push(g.fogExp2),_.push(g.sizeAttenuation),_.push(g.morphTargetsCount),_.push(g.morphAttributeCount),_.push(g.numDirLights),_.push(g.numPointLights),_.push(g.numSpotLights),_.push(g.numSpotLightMaps),_.push(g.numHemiLights),_.push(g.numRectAreaLights),_.push(g.numDirLightShadows),_.push(g.numPointLightShadows),_.push(g.numSpotLightShadows),_.push(g.numSpotLightShadowsWithMaps),_.push(g.numLightProbes),_.push(g.shadowMapType),_.push(g.toneMapping),_.push(g.numClippingPlanes),_.push(g.numClipIntersection),_.push(g.depthPacking)})(y,u),(function(_,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),_.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),_.push(o.mask)})(y,u),y.push(r.outputColorSpace)),y.push(u.customProgramCacheKey),y.join()},getUniforms:function(u){let y=f[u.type],_;if(y){let g=rn[y];_=Lh.clone(g.uniforms)}else _=u.uniforms;return _},acquireProgram:function(u,y){let _;for(let g=0,E=l.length;g<E;g++){let x=l[g];if(x.cacheKey===y){_=x,++_.usedTimes;break}}return _===void 0&&(_=new Wu(r,y,u,s),l.push(_)),_},releaseProgram:function(u){if(--u.usedTimes==0){let y=l.indexOf(u);l[y]=l[l.length-1],l.pop(),u.destroy()}},releaseShaderCache:function(u){c.remove(u)},programs:l,dispose:function(){c.dispose()}}}function qu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Yu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function sc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ac(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,d){let p=r[e];return p===void 0?(p={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:d},r[e]=p):(p.id=a.id,p.object=a,p.geometry=o,p.material=c,p.groupOrder=l,p.renderOrder=a.renderOrder,p.z=h,p.group=d),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,d){let p=s(a,o,c,l,h,d);c.transmission>0?n.push(p):c.transparent===!0?i.push(p):t.push(p)},unshift:function(a,o,c,l,h,d){let p=s(a,o,c,l,h,d);c.transmission>0?n.unshift(p):c.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Yu),n.length>1&&n.sort(o||sc),i.length>1&&i.sort(o||sc)}}}function Zu(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new ac,r.set(e,[i])):t>=n.length?(i=new ac,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function $u(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Le};break;case"SpotLight":t={position:new R,direction:new R,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new R,halfWidth:new R,halfHeight:new R}}return r[e.id]=t,t}}}var Ku=0;function Ju(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Qu(r,e){let t=new $u,n=(function(){let c={};return{get:function(l){if(c[l.id]!==void 0)return c[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return c[l.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let s=new R,a=new We,o=new We;return{setup:function(c,l){let h=0,d=0,p=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let m=0,f=0,v=0,u=0,y=0,_=0,g=0,E=0,x=0,b=0,M=0;c.sort(Ju);let I=l===!0?Math.PI:1;for(let L=0,U=c.length;L<U;L++){let T=c[L],z=T.color,G=T.intensity,J=T.distance,pe=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=z.r*G*I,d+=z.g*G*I,p+=z.b*G*I;else if(T.isLightProbe){for(let te=0;te<9;te++)i.probe[te].addScaledVector(T.sh.coefficients[te],G);M++}else if(T.isDirectionalLight){let te=t.get(T);if(te.color.copy(T.color).multiplyScalar(T.intensity*I),T.castShadow){let X=T.shadow,K=n.get(T);K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=pe,i.directionalShadowMatrix[m]=T.shadow.matrix,_++}i.directional[m]=te,m++}else if(T.isSpotLight){let te=t.get(T);te.position.setFromMatrixPosition(T.matrixWorld),te.color.copy(z).multiplyScalar(G*I),te.distance=J,te.coneCos=Math.cos(T.angle),te.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),te.decay=T.decay,i.spot[v]=te;let X=T.shadow;if(T.map&&(i.spotLightMap[x]=T.map,x++,X.updateMatrices(T),T.castShadow&&b++),i.spotLightMatrix[v]=X.matrix,T.castShadow){let K=n.get(T);K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=pe,E++}v++}else if(T.isRectAreaLight){let te=t.get(T);te.color.copy(z).multiplyScalar(G),te.halfWidth.set(.5*T.width,0,0),te.halfHeight.set(0,.5*T.height,0),i.rectArea[u]=te,u++}else if(T.isPointLight){let te=t.get(T);if(te.color.copy(T.color).multiplyScalar(T.intensity*I),te.distance=T.distance,te.decay=T.decay,T.castShadow){let X=T.shadow,K=n.get(T);K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,i.pointShadow[f]=K,i.pointShadowMap[f]=pe,i.pointShadowMatrix[f]=T.shadow.matrix,g++}i.point[f]=te,f++}else if(T.isHemisphereLight){let te=t.get(T);te.skyColor.copy(T.color).multiplyScalar(G*I),te.groundColor.copy(T.groundColor).multiplyScalar(G*I),i.hemi[y]=te,y++}}u>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let S=i.hash;S.directionalLength===m&&S.pointLength===f&&S.spotLength===v&&S.rectAreaLength===u&&S.hemiLength===y&&S.numDirectionalShadows===_&&S.numPointShadows===g&&S.numSpotShadows===E&&S.numSpotMaps===x&&S.numLightProbes===M||(i.directional.length=m,i.spot.length=v,i.rectArea.length=u,i.point.length=f,i.hemi.length=y,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=E+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=M,S.directionalLength=m,S.pointLength=f,S.spotLength=v,S.rectAreaLength=u,S.hemiLength=y,S.numDirectionalShadows=_,S.numPointShadows=g,S.numSpotShadows=E,S.numSpotMaps=x,S.numLightProbes=M,i.version=Ku++)},setupView:function(c,l){let h=0,d=0,p=0,m=0,f=0,v=l.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let _=c[u];if(_.isDirectionalLight){let g=i.directional[h];g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(v),h++}else if(_.isSpotLight){let g=i.spot[p];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(v),g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(v),p++}else if(_.isRectAreaLight){let g=i.rectArea[m];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(v),o.identity(),a.copy(_.matrixWorld),a.premultiply(v),o.extractRotation(a),g.halfWidth.set(.5*_.width,0,0),g.halfHeight.set(0,.5*_.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(v),d++}else if(_.isHemisphereLight){let g=i.hemi[f];g.direction.setFromMatrixPosition(_.matrixWorld),g.direction.transformDirection(v),f++}}},state:i}}function oc(r,e){let t=new Qu(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function ed(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new oc(r,e),t.set(n,[a])):i>=s.length?(a=new oc(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var no=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},io=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function td(r,e,t){let n=new Xi,i=new he,s=new he,a=new ht,o=new no({depthPacking:3201}),c=new io,l={},h=t.maxTextureSize,d={[Bn]:St,[St]:Bn,2:2},p=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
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
}`}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let f=new et;f.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new oe(f,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let y=this.type;function _(b,M){let I=e.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new bn(i.x,i.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(M,null,I,p,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(M,null,I,m,v,null)}function g(b,M,I,S){let L=null,U=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)L=U;else if(L=I.isPointLight===!0?c:o,r.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let T=L.uuid,z=M.uuid,G=l[T];G===void 0&&(G={},l[T]=G);let J=G[z];J===void 0&&(J=L.clone(),G[z]=J,M.addEventListener("dispose",x)),L=J}return L.visible=M.visible,L.wireframe=M.wireframe,L.side=S===_n?M.shadowSide!==null?M.shadowSide:M.side:M.shadowSide!==null?M.shadowSide:d[M.side],L.alphaMap=M.alphaMap,L.alphaTest=M.alphaTest,L.map=M.map,L.clipShadows=M.clipShadows,L.clippingPlanes=M.clippingPlanes,L.clipIntersection=M.clipIntersection,L.displacementMap=M.displacementMap,L.displacementScale=M.displacementScale,L.displacementBias=M.displacementBias,L.wireframeLinewidth=M.wireframeLinewidth,L.linewidth=M.linewidth,I.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(r.properties.get(L).light=I),L}function E(b,M,I,S,L){if(b.visible===!1)return;if(b.layers.test(M.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===_n)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let T=e.update(b),z=b.material;if(Array.isArray(z)){let G=T.groups;for(let J=0,pe=G.length;J<pe;J++){let te=G[J],X=z[te.materialIndex];if(X&&X.visible){let K=g(b,X,S,L);b.onBeforeShadow(r,b,M,I,T,K,te),r.renderBufferDirect(I,null,T,K,b,te),b.onAfterShadow(r,b,M,I,T,K,te)}}}else if(z.visible){let G=g(b,z,S,L);b.onBeforeShadow(r,b,M,I,T,G,null),r.renderBufferDirect(I,null,T,G,b,null),b.onAfterShadow(r,b,M,I,T,G,null)}}let U=b.children;for(let T=0,z=U.length;T<z;T++)E(U[T],M,I,S,L)}function x(b){b.target.removeEventListener("dispose",x);for(let M in l){let I=l[M],S=b.target.uuid;S in I&&(I[S].dispose(),delete I[S])}}this.render=function(b,M,I){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;let S=r.getRenderTarget(),L=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),T=r.state;T.setBlending(0),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let z=y!==_n&&this.type===_n,G=y===_n&&this.type!==_n;for(let J=0,pe=b.length;J<pe;J++){let te=b[J],X=te.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let K=X.getFrameExtents();if(i.multiply(K),s.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/K.x),i.x=s.x*K.x,X.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/K.y),i.y=s.y*K.y,X.mapSize.y=s.y)),X.map===null||z===!0||G===!0){let ne=this.type!==_n?{minFilter:At,magFilter:At}:{};X.map!==null&&X.map.dispose(),X.map=new bn(i.x,i.y,ne),X.map.texture.name=te.name+".shadowMap",X.camera.updateProjectionMatrix()}r.setRenderTarget(X.map),r.clear();let j=X.getViewportCount();for(let ne=0;ne<j;ne++){let ge=X.getViewport(ne);a.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),T.viewport(a),X.updateMatrices(te,ne),n=X.getFrustum(),E(M,I,X.camera,te,this.type)}X.isPointLightShadow!==!0&&this.type===_n&&_(X,I),X.needsUpdate=!1}y=this.type,u.needsUpdate=!1,r.setRenderTarget(S,L,U)}}function nd(r,e,t){let n=t.isWebGL2,i=new function(){let A=!1,ce=new ht,Y=null,Q=new ht(0,0,0,0);return{setMask:function(de){Y===de||A||(r.colorMask(de,de,de,de),Y=de)},setLocked:function(de){A=de},setClear:function(de,ye,Me,Se,Be){Be===!0&&(de*=Se,ye*=Se,Me*=Se),ce.set(de,ye,Me,Se),Q.equals(ce)===!1&&(r.clearColor(de,ye,Me,Se),Q.copy(ce))},reset:function(){A=!1,Y=null,Q.set(-1,0,0,0)}}},s=new function(){let A=!1,ce=null,Y=null,Q=null;return{setTest:function(de){de?se(r.DEPTH_TEST):H(r.DEPTH_TEST)},setMask:function(de){ce===de||A||(r.depthMask(de),ce=de)},setFunc:function(de){if(Y!==de){switch(de){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Y=de}},setLocked:function(de){A=de},setClear:function(de){Q!==de&&(r.clearDepth(de),Q=de)},reset:function(){A=!1,ce=null,Y=null,Q=null}}},a=new function(){let A=!1,ce=null,Y=null,Q=null,de=null,ye=null,Me=null,Se=null,Be=null;return{setTest:function(xe){A||(xe?se(r.STENCIL_TEST):H(r.STENCIL_TEST))},setMask:function(xe){ce===xe||A||(r.stencilMask(xe),ce=xe)},setFunc:function(xe,Re,Ve){Y===xe&&Q===Re&&de===Ve||(r.stencilFunc(xe,Re,Ve),Y=xe,Q=Re,de=Ve)},setOp:function(xe,Re,Ve){ye===xe&&Me===Re&&Se===Ve||(r.stencilOp(xe,Re,Ve),ye=xe,Me=Re,Se=Ve)},setLocked:function(xe){A=xe},setClear:function(xe){Be!==xe&&(r.clearStencil(xe),Be=xe)},reset:function(){A=!1,ce=null,Y=null,Q=null,de=null,ye=null,Me=null,Se=null,Be=null}}},o=new WeakMap,c=new WeakMap,l={},h={},d=new WeakMap,p=[],m=null,f=!1,v=null,u=null,y=null,_=null,g=null,E=null,x=null,b=new Le(0,0,0),M=0,I=!1,S=null,L=null,U=null,T=null,z=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,pe=0,te=r.getParameter(r.VERSION);te.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(te)[1]),J=pe>=1):te.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),J=pe>=2);let X=null,K={},j=r.getParameter(r.SCISSOR_BOX),ne=r.getParameter(r.VIEWPORT),ge=new ht().fromArray(j),C=new ht().fromArray(ne);function P(A,ce,Y,Q){let de=new Uint8Array(4),ye=r.createTexture();r.bindTexture(A,ye),r.texParameteri(A,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(A,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Me=0;Me<Y;Me++)!n||A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY?r.texImage2D(ce+Me,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage3D(ce,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,de);return ye}let q={};function se(A){l[A]!==!0&&(r.enable(A),l[A]=!0)}function H(A){l[A]!==!1&&(r.disable(A),l[A]=!1)}q[r.TEXTURE_2D]=P(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=P(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(q[r.TEXTURE_2D_ARRAY]=P(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=P(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),se(r.DEPTH_TEST),s.setFunc(3),Z(!1),ee(1),se(r.CULL_FACE),W(0);let ie={[Jn]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)ie[103]=r.MIN,ie[104]=r.MAX;else{let A=e.get("EXT_blend_minmax");A!==null&&(ie[103]=A.MIN_EXT,ie[104]=A.MAX_EXT)}let k={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Ha]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Fa]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function W(A,ce,Y,Q,de,ye,Me,Se,Be,xe){if(A!==0){if(f===!1&&(se(r.BLEND),f=!0),A===5)de=de||ce,ye=ye||Y,Me=Me||Q,ce===u&&de===g||(r.blendEquationSeparate(ie[ce],ie[de]),u=ce,g=de),Y===y&&Q===_&&ye===E&&Me===x||(r.blendFuncSeparate(k[Y],k[Q],k[ye],k[Me]),y=Y,_=Q,E=ye,x=Me),Se.equals(b)!==!1&&Be===M||(r.blendColor(Se.r,Se.g,Se.b,Be),b.copy(Se),M=Be),v=A,I=!1;else if(A!==v||xe!==I){if(u===Jn&&g===Jn||(r.blendEquation(r.FUNC_ADD),u=Jn,g=Jn),xe)switch(A){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}else switch(A){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}y=null,_=null,E=null,x=null,b.set(0,0,0),M=0,v=A,I=xe}}else f===!0&&(H(r.BLEND),f=!1)}function Z(A){S!==A&&(A?r.frontFace(r.CW):r.frontFace(r.CCW),S=A)}function ee(A){A!==0?(se(r.CULL_FACE),A!==L&&(A===1?r.cullFace(r.BACK):A===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):H(r.CULL_FACE),L=A}function ae(A,ce,Y){A?(se(r.POLYGON_OFFSET_FILL),T===ce&&z===Y||(r.polygonOffset(ce,Y),T=ce,z=Y)):H(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:se,disable:H,bindFramebuffer:function(A,ce){return h[A]!==ce&&(r.bindFramebuffer(A,ce),h[A]=ce,n&&(A===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ce),A===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ce)),!0)},drawBuffers:function(A,ce){let Y=p,Q=!1;if(A)if(Y=d.get(ce),Y===void 0&&(Y=[],d.set(ce,Y)),A.isWebGLMultipleRenderTargets){let de=A.texture;if(Y.length!==de.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ye=0,Me=de.length;ye<Me;ye++)Y[ye]=r.COLOR_ATTACHMENT0+ye;Y.length=de.length,Q=!0}}else Y[0]!==r.COLOR_ATTACHMENT0&&(Y[0]=r.COLOR_ATTACHMENT0,Q=!0);else Y[0]!==r.BACK&&(Y[0]=r.BACK,Q=!0);Q&&(t.isWebGL2?r.drawBuffers(Y):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y))},useProgram:function(A){return m!==A&&(r.useProgram(A),m=A,!0)},setBlending:W,setMaterial:function(A,ce){A.side===2?H(r.CULL_FACE):se(r.CULL_FACE);let Y=A.side===St;ce&&(Y=!Y),Z(Y),A.blending===1&&A.transparent===!1?W(0):W(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),s.setFunc(A.depthFunc),s.setTest(A.depthTest),s.setMask(A.depthWrite),i.setMask(A.colorWrite);let Q=A.stencilWrite;a.setTest(Q),Q&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ae(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?se(r.SAMPLE_ALPHA_TO_COVERAGE):H(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Z,setCullFace:ee,setLineWidth:function(A){A!==U&&(J&&r.lineWidth(A),U=A)},setPolygonOffset:ae,setScissorTest:function(A){A?se(r.SCISSOR_TEST):H(r.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=r.TEXTURE0+G-1),X!==A&&(r.activeTexture(A),X=A)},bindTexture:function(A,ce,Y){Y===void 0&&(Y=X===null?r.TEXTURE0+G-1:X);let Q=K[Y];Q===void 0&&(Q={type:void 0,texture:void 0},K[Y]=Q),Q.type===A&&Q.texture===ce||(X!==Y&&(r.activeTexture(Y),X=Y),r.bindTexture(A,ce||q[A]),Q.type=A,Q.texture=ce)},unbindTexture:function(){let A=K[X];A!==void 0&&A.type!==void 0&&(r.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},updateUBOMapping:function(A,ce){let Y=c.get(ce);Y===void 0&&(Y=new WeakMap,c.set(ce,Y));let Q=Y.get(A);Q===void 0&&(Q=r.getUniformBlockIndex(ce,A.name),Y.set(A,Q))},uniformBlockBinding:function(A,ce){let Y=c.get(ce).get(A);o.get(ce)!==Y&&(r.uniformBlockBinding(ce,Y,A.__bindingPointIndex),o.set(ce,Y))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},scissor:function(A){ge.equals(A)===!1&&(r.scissor(A.x,A.y,A.z,A.w),ge.copy(A))},viewport:function(A){C.equals(A)===!1&&(r.viewport(A.x,A.y,A.z,A.w),C.copy(A))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),l={},X=null,K={},h={},d=new WeakMap,p=[],m=null,f=!1,v=null,u=null,y=null,_=null,g=null,E=null,x=null,b=new Le(0,0,0),M=0,I=!1,S=null,L=null,U=null,T=null,z=null,ge.set(0,0,r.canvas.width,r.canvas.height),C.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function id(r,e,t,n,i,s,a){let o=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,P){return m?new OffscreenCanvas(C,P):_s("canvas")}function v(C,P,q,se){let H=1;if((C.width>se||C.height>se)&&(H=se/Math.max(C.width,C.height)),H<1||P===!0){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let ie=P?vs:Math.floor,k=ie(H*C.width),W=ie(H*C.height);d===void 0&&(d=f(k,W));let Z=q?f(k,W):d;return Z.width=k,Z.height=W,Z.getContext("2d").drawImage(C,0,0,k,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+k+"x"+W+")."),Z}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C}return C}function u(C){return Xa(C.width)&&Xa(C.height)}function y(C,P){return C.generateMipmaps&&P&&C.minFilter!==At&&C.minFilter!==Zt}function _(C){r.generateMipmap(C)}function g(C,P,q,se,H=!1){if(o===!1)return P;if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ie=P;if(P===r.RED&&(q===r.FLOAT&&(ie=r.R32F),q===r.HALF_FLOAT&&(ie=r.R16F),q===r.UNSIGNED_BYTE&&(ie=r.R8)),P===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(ie=r.R8UI),q===r.UNSIGNED_SHORT&&(ie=r.R16UI),q===r.UNSIGNED_INT&&(ie=r.R32UI),q===r.BYTE&&(ie=r.R8I),q===r.SHORT&&(ie=r.R16I),q===r.INT&&(ie=r.R32I)),P===r.RG&&(q===r.FLOAT&&(ie=r.RG32F),q===r.HALF_FLOAT&&(ie=r.RG16F),q===r.UNSIGNED_BYTE&&(ie=r.RG8)),P===r.RGBA){let k=H?ps:Je.getTransfer(se);q===r.FLOAT&&(ie=r.RGBA32F),q===r.HALF_FLOAT&&(ie=r.RGBA16F),q===r.UNSIGNED_BYTE&&(ie=k===it?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(ie=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(ie=r.RGB5_A1)}return ie!==r.R16F&&ie!==r.R32F&&ie!==r.RG16F&&ie!==r.RG32F&&ie!==r.RGBA16F&&ie!==r.RGBA32F||e.get("EXT_color_buffer_float"),ie}function E(C,P,q){return y(C,q)===!0||C.isFramebufferTexture&&C.minFilter!==At&&C.minFilter!==Zt?Math.log2(Math.max(P.width,P.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?P.mipmaps.length:1}function x(C){return C===At||C===qo||C===ia?r.NEAREST:r.LINEAR}function b(C){let P=C.target;P.removeEventListener("dispose",b),(function(q){let se=n.get(q);if(se.__webglInit===void 0)return;let H=q.source,ie=p.get(H);if(ie){let k=ie[se.__cacheKey];k.usedTimes--,k.usedTimes===0&&I(q),Object.keys(ie).length===0&&p.delete(H)}n.remove(q)})(P),P.isVideoTexture&&h.delete(P)}function M(C){let P=C.target;P.removeEventListener("dispose",M),(function(q){let se=q.texture,H=n.get(q),ie=n.get(se);if(ie.__webglTexture!==void 0&&(r.deleteTexture(ie.__webglTexture),a.memory.textures--),q.depthTexture&&q.depthTexture.dispose(),q.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(H.__webglFramebuffer[k]))for(let W=0;W<H.__webglFramebuffer[k].length;W++)r.deleteFramebuffer(H.__webglFramebuffer[k][W]);else r.deleteFramebuffer(H.__webglFramebuffer[k]);H.__webglDepthbuffer&&r.deleteRenderbuffer(H.__webglDepthbuffer[k])}else{if(Array.isArray(H.__webglFramebuffer))for(let k=0;k<H.__webglFramebuffer.length;k++)r.deleteFramebuffer(H.__webglFramebuffer[k]);else r.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&r.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&r.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let k=0;k<H.__webglColorRenderbuffer.length;k++)H.__webglColorRenderbuffer[k]&&r.deleteRenderbuffer(H.__webglColorRenderbuffer[k]);H.__webglDepthRenderbuffer&&r.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(q.isWebGLMultipleRenderTargets)for(let k=0,W=se.length;k<W;k++){let Z=n.get(se[k]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(se[k])}n.remove(se),n.remove(q)})(P)}function I(C){let P=n.get(C);r.deleteTexture(P.__webglTexture);let q=C.source;delete p.get(q)[P.__cacheKey],a.memory.textures--}let S=0;function L(C,P){let q=n.get(C);if(C.isVideoTexture&&(function(se){let H=a.render.frame;h.get(se)!==H&&(h.set(se,H),se.update())})(C),C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){let se=C.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(se.complete!==!1)return void pe(q,C,P);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+P)}let U={[xn]:r.REPEAT,[$t]:r.CLAMP_TO_EDGE,[Va]:r.MIRRORED_REPEAT},T={[At]:r.NEAREST,[qo]:r.NEAREST_MIPMAP_NEAREST,[ia]:r.NEAREST_MIPMAP_LINEAR,[Zt]:r.LINEAR,[fh]:r.LINEAR_MIPMAP_NEAREST,[hs]:r.LINEAR_MIPMAP_LINEAR},z={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function G(C,P,q){if(q?(r.texParameteri(C,r.TEXTURE_WRAP_S,U[P.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,U[P.wrapT]),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,U[P.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,T[P.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,T[P.minFilter])):(r.texParameteri(C,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(C,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),P.wrapS===$t&&P.wrapT===$t||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(C,r.TEXTURE_MAG_FILTER,x(P.magFilter)),r.texParameteri(C,r.TEXTURE_MIN_FILTER,x(P.minFilter)),P.minFilter!==At&&P.minFilter!==Zt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),P.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,z[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(P.magFilter===At||P.minFilter!==ia&&P.minFilter!==hs||P.type===Un&&e.has("OES_texture_float_linear")===!1||o===!1&&P.type===fr&&e.has("OES_texture_half_float_linear")===!1)return;(P.anisotropy>1||n.get(P).__currentAnisotropy)&&(r.texParameterf(C,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy)}}function J(C,P){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,P.addEventListener("dispose",b));let se=P.source,H=p.get(se);H===void 0&&(H={},p.set(se,H));let ie=(function(k){let W=[];return W.push(k.wrapS),W.push(k.wrapT),W.push(k.wrapR||0),W.push(k.magFilter),W.push(k.minFilter),W.push(k.anisotropy),W.push(k.internalFormat),W.push(k.format),W.push(k.type),W.push(k.generateMipmaps),W.push(k.premultiplyAlpha),W.push(k.flipY),W.push(k.unpackAlignment),W.push(k.colorSpace),W.join()})(P);if(ie!==C.__cacheKey){H[ie]===void 0&&(H[ie]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,q=!0),H[ie].usedTimes++;let k=H[C.__cacheKey];k!==void 0&&(H[C.__cacheKey].usedTimes--,k.usedTimes===0&&I(P)),C.__cacheKey=ie,C.__webglTexture=H[ie].texture}return q}function pe(C,P,q){let se=r.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),P.isData3DTexture&&(se=r.TEXTURE_3D);let H=J(C,P),ie=P.source;t.bindTexture(se,C.__webglTexture,r.TEXTURE0+q);let k=n.get(ie);if(ie.version!==k.__version||H===!0){t.activeTexture(r.TEXTURE0+q);let W=Je.getPrimaries(Je.workingColorSpace),Z=P.colorSpace===an?null:Je.getPrimaries(P.colorSpace),ee=P.colorSpace===an||W===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ae=(function(Re){return!o&&(Re.wrapS!==$t||Re.wrapT!==$t||Re.minFilter!==At&&Re.minFilter!==Zt)})(P)&&u(P.image)===!1,A=v(P.image,ae,!1,i.maxTextureSize);A=ge(P,A);let ce=u(A)||o,Y=s.convert(P.format,P.colorSpace),Q,de=s.convert(P.type),ye=g(P.internalFormat,Y,de,P.colorSpace,P.isVideoTexture);G(se,P,ce);let Me=P.mipmaps,Se=o&&P.isVideoTexture!==!0&&ye!==wc,Be=k.__version===void 0||H===!0,xe=E(P,A,ce);if(P.isDepthTexture)ye=r.DEPTH_COMPONENT,o?ye=P.type===Un?r.DEPTH_COMPONENT32F:P.type===Dn?r.DEPTH_COMPONENT24:P.type===ii?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:P.type===Un&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),P.format===ri&&ye===r.DEPTH_COMPONENT&&P.type!==Io&&P.type!==Dn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),P.type=Dn,de=s.convert(P.type)),P.format===Gi&&ye===r.DEPTH_COMPONENT&&(ye=r.DEPTH_STENCIL,P.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),P.type=ii,de=s.convert(P.type))),Be&&(Se?t.texStorage2D(r.TEXTURE_2D,1,ye,A.width,A.height):t.texImage2D(r.TEXTURE_2D,0,ye,A.width,A.height,0,Y,de,null));else if(P.isDataTexture)if(Me.length>0&&ce){Se&&Be&&t.texStorage2D(r.TEXTURE_2D,xe,ye,Me[0].width,Me[0].height);for(let Re=0,Ve=Me.length;Re<Ve;Re++)Q=Me[Re],Se?t.texSubImage2D(r.TEXTURE_2D,Re,0,0,Q.width,Q.height,Y,de,Q.data):t.texImage2D(r.TEXTURE_2D,Re,ye,Q.width,Q.height,0,Y,de,Q.data);P.generateMipmaps=!1}else Se?(Be&&t.texStorage2D(r.TEXTURE_2D,xe,ye,A.width,A.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,Y,de,A.data)):t.texImage2D(r.TEXTURE_2D,0,ye,A.width,A.height,0,Y,de,A.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Se&&Be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ye,Me[0].width,Me[0].height,A.depth);for(let Re=0,Ve=Me.length;Re<Ve;Re++)Q=Me[Re],P.format!==sn?Y!==null?Se?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Re,0,0,0,Q.width,Q.height,A.depth,Y,Q.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Re,ye,Q.width,Q.height,A.depth,0,Q.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage3D(r.TEXTURE_2D_ARRAY,Re,0,0,0,Q.width,Q.height,A.depth,Y,de,Q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Re,ye,Q.width,Q.height,A.depth,0,Y,de,Q.data)}else{Se&&Be&&t.texStorage2D(r.TEXTURE_2D,xe,ye,Me[0].width,Me[0].height);for(let Re=0,Ve=Me.length;Re<Ve;Re++)Q=Me[Re],P.format!==sn?Y!==null?Se?t.compressedTexSubImage2D(r.TEXTURE_2D,Re,0,0,Q.width,Q.height,Y,Q.data):t.compressedTexImage2D(r.TEXTURE_2D,Re,ye,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage2D(r.TEXTURE_2D,Re,0,0,Q.width,Q.height,Y,de,Q.data):t.texImage2D(r.TEXTURE_2D,Re,ye,Q.width,Q.height,0,Y,de,Q.data)}else if(P.isDataArrayTexture)Se?(Be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ye,A.width,A.height,A.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,A.width,A.height,A.depth,Y,de,A.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ye,A.width,A.height,A.depth,0,Y,de,A.data);else if(P.isData3DTexture)Se?(Be&&t.texStorage3D(r.TEXTURE_3D,xe,ye,A.width,A.height,A.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,A.width,A.height,A.depth,Y,de,A.data)):t.texImage3D(r.TEXTURE_3D,0,ye,A.width,A.height,A.depth,0,Y,de,A.data);else if(P.isFramebufferTexture){if(Be)if(Se)t.texStorage2D(r.TEXTURE_2D,xe,ye,A.width,A.height);else{let Re=A.width,Ve=A.height;for(let ot=0;ot<xe;ot++)t.texImage2D(r.TEXTURE_2D,ot,ye,Re,Ve,0,Y,de,null),Re>>=1,Ve>>=1}}else if(Me.length>0&&ce){Se&&Be&&t.texStorage2D(r.TEXTURE_2D,xe,ye,Me[0].width,Me[0].height);for(let Re=0,Ve=Me.length;Re<Ve;Re++)Q=Me[Re],Se?t.texSubImage2D(r.TEXTURE_2D,Re,0,0,Y,de,Q):t.texImage2D(r.TEXTURE_2D,Re,ye,Y,de,Q);P.generateMipmaps=!1}else Se?(Be&&t.texStorage2D(r.TEXTURE_2D,xe,ye,A.width,A.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,Y,de,A)):t.texImage2D(r.TEXTURE_2D,0,ye,Y,de,A);y(P,ce)&&_(se),k.__version=ie.version,P.onUpdate&&P.onUpdate(P)}C.__version=P.version}function te(C,P,q,se,H,ie){let k=s.convert(q.format,q.colorSpace),W=s.convert(q.type),Z=g(q.internalFormat,k,W,q.colorSpace);if(!n.get(P).__hasExternalTextures){let ee=Math.max(1,P.width>>ie),ae=Math.max(1,P.height>>ie);H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?t.texImage3D(H,ie,Z,ee,ae,P.depth,0,k,W,null):t.texImage2D(H,ie,Z,ee,ae,0,k,W,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),ne(P)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,H,n.get(q).__webglTexture,0,j(P)):(H===r.TEXTURE_2D||H>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,H,n.get(q).__webglTexture,ie),t.bindFramebuffer(r.FRAMEBUFFER,null)}function X(C,P,q){if(r.bindRenderbuffer(r.RENDERBUFFER,C),P.depthBuffer&&!P.stencilBuffer){let se=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(q||ne(P)){let H=P.depthTexture;H&&H.isDepthTexture&&(H.type===Un?se=r.DEPTH_COMPONENT32F:H.type===Dn&&(se=r.DEPTH_COMPONENT24));let ie=j(P);ne(P)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ie,se,P.width,P.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,ie,se,P.width,P.height)}else r.renderbufferStorage(r.RENDERBUFFER,se,P.width,P.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,C)}else if(P.depthBuffer&&P.stencilBuffer){let se=j(P);q&&ne(P)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,se,r.DEPTH24_STENCIL8,P.width,P.height):ne(P)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se,r.DEPTH24_STENCIL8,P.width,P.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,C)}else{let se=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let H=0;H<se.length;H++){let ie=se[H],k=s.convert(ie.format,ie.colorSpace),W=s.convert(ie.type),Z=g(ie.internalFormat,k,W,ie.colorSpace),ee=j(P);q&&ne(P)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,Z,P.width,P.height):ne(P)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,Z,P.width,P.height):r.renderbufferStorage(r.RENDERBUFFER,Z,P.width,P.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function K(C){let P=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!P.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");(function(se,H){if(H&&H.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,se),!H.depthTexture||!H.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(H.depthTexture).__webglTexture&&H.depthTexture.image.width===H.width&&H.depthTexture.image.height===H.height||(H.depthTexture.image.width=H.width,H.depthTexture.image.height=H.height,H.depthTexture.needsUpdate=!0),L(H.depthTexture,0);let ie=n.get(H.depthTexture).__webglTexture,k=j(H);if(H.depthTexture.format===ri)ne(H)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ie,0,k):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ie,0);else{if(H.depthTexture.format!==Gi)throw new Error("Unknown depthTexture format");ne(H)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ie,0,k):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ie,0)}})(P.__webglFramebuffer,C)}else if(q){P.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(r.FRAMEBUFFER,P.__webglFramebuffer[se]),P.__webglDepthbuffer[se]=r.createRenderbuffer(),X(P.__webglDepthbuffer[se],C,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer=r.createRenderbuffer(),X(P.__webglDepthbuffer,C,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function j(C){return Math.min(i.maxSamples,C.samples)}function ne(C){let P=n.get(C);return o&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ge(C,P){let q=C.colorSpace,se=C.format,H=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===ka||q!==Mn&&q!==an&&(Je.getTransfer(q)===it?o===!1?e.has("EXT_sRGB")===!0&&se===sn?(C.format=ka,C.minFilter=Zt,C.generateMipmaps=!1):P=ys.sRGBToLinear(P):se===sn&&H===ni||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),P}this.allocateTextureUnit=function(){let C=S;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),S+=1,C},this.resetTextureUnits=function(){S=0},this.setTexture2D=L,this.setTexture2DArray=function(C,P){let q=n.get(C);C.version>0&&q.__version!==C.version?pe(q,C,P):t.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+P)},this.setTexture3D=function(C,P){let q=n.get(C);C.version>0&&q.__version!==C.version?pe(q,C,P):t.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+P)},this.setTextureCube=function(C,P){let q=n.get(C);C.version>0&&q.__version!==C.version?(function(se,H,ie){if(H.image.length!==6)return;let k=J(se,H),W=H.source;t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture,r.TEXTURE0+ie);let Z=n.get(W);if(W.version!==Z.__version||k===!0){t.activeTexture(r.TEXTURE0+ie);let ee=Je.getPrimaries(Je.workingColorSpace),ae=H.colorSpace===an?null:Je.getPrimaries(H.colorSpace),A=H.colorSpace===an||ee===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,H.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,H.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);let ce=H.isCompressedTexture||H.image[0].isCompressedTexture,Y=H.image[0]&&H.image[0].isDataTexture,Q=[];for(let Ie=0;Ie<6;Ie++)Q[Ie]=ce||Y?Y?H.image[Ie].image:H.image[Ie]:v(H.image[Ie],!1,!0,i.maxCubemapSize),Q[Ie]=ge(H,Q[Ie]);let de=Q[0],ye=u(de)||o,Me=s.convert(H.format,H.colorSpace),Se=s.convert(H.type),Be=g(H.internalFormat,Me,Se,H.colorSpace),xe=o&&H.isVideoTexture!==!0,Re=Z.__version===void 0||k===!0,Ve,ot=E(H,de,ye);if(G(r.TEXTURE_CUBE_MAP,H,ye),ce){xe&&Re&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Be,de.width,de.height);for(let Ie=0;Ie<6;Ie++){Ve=Q[Ie].mipmaps;for(let Xe=0;Xe<Ve.length;Xe++){let ze=Ve[Xe];H.format!==sn?Me!==null?xe?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Xe,0,0,ze.width,ze.height,Me,ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Xe,Be,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Xe,0,0,ze.width,ze.height,Me,Se,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Xe,Be,ze.width,ze.height,0,Me,Se,ze.data)}}}else{Ve=H.mipmaps,xe&&Re&&(Ve.length>0&&ot++,t.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Be,Q[0].width,Q[0].height));for(let Ie=0;Ie<6;Ie++)if(Y){xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Q[Ie].width,Q[Ie].height,Me,Se,Q[Ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Be,Q[Ie].width,Q[Ie].height,0,Me,Se,Q[Ie].data);for(let Xe=0;Xe<Ve.length;Xe++){let ze=Ve[Xe].image[Ie].image;xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Xe+1,0,0,ze.width,ze.height,Me,Se,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Xe+1,Be,ze.width,ze.height,0,Me,Se,ze.data)}}else{xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Me,Se,Q[Ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Be,Me,Se,Q[Ie]);for(let Xe=0;Xe<Ve.length;Xe++){let ze=Ve[Xe];xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Xe+1,0,0,Me,Se,ze.image[Ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Xe+1,Be,Me,Se,ze.image[Ie])}}}y(H,ye)&&_(r.TEXTURE_CUBE_MAP),Z.__version=W.version,H.onUpdate&&H.onUpdate(H)}se.__version=H.version})(q,C,P):t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+P)},this.rebindTextures=function(C,P,q){let se=n.get(C);P!==void 0&&te(se.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&K(C)},this.setupRenderTarget=function(C){let P=C.texture,q=n.get(C),se=n.get(P);C.addEventListener("dispose",M),C.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=P.version,a.memory.textures++);let H=C.isWebGLCubeRenderTarget===!0,ie=C.isWebGLMultipleRenderTargets===!0,k=u(C)||o;if(H){q.__webglFramebuffer=[];for(let W=0;W<6;W++)if(o&&P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer[W]=[];for(let Z=0;Z<P.mipmaps.length;Z++)q.__webglFramebuffer[W][Z]=r.createFramebuffer()}else q.__webglFramebuffer[W]=r.createFramebuffer()}else{if(o&&P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer=[];for(let W=0;W<P.mipmaps.length;W++)q.__webglFramebuffer[W]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(ie)if(i.drawBuffers){let W=C.texture;for(let Z=0,ee=W.length;Z<ee;Z++){let ae=n.get(W[Z]);ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&ne(C)===!1){let W=ie?P:[P];q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Z=0;Z<W.length;Z++){let ee=W[Z];q.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[Z]);let ae=s.convert(ee.format,ee.colorSpace),A=s.convert(ee.type),ce=g(ee.internalFormat,ae,A,ee.colorSpace,C.isXRRenderTarget===!0),Y=j(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,ce,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,q.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),X(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(H){t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),G(r.TEXTURE_CUBE_MAP,P,k);for(let W=0;W<6;W++)if(o&&P.mipmaps&&P.mipmaps.length>0)for(let Z=0;Z<P.mipmaps.length;Z++)te(q.__webglFramebuffer[W][Z],C,P,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,Z);else te(q.__webglFramebuffer[W],C,P,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);y(P,k)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let W=C.texture;for(let Z=0,ee=W.length;Z<ee;Z++){let ae=W[Z],A=n.get(ae);t.bindTexture(r.TEXTURE_2D,A.__webglTexture),G(r.TEXTURE_2D,ae,k),te(q.__webglFramebuffer,C,ae,r.COLOR_ATTACHMENT0+Z,r.TEXTURE_2D,0),y(ae,k)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let W=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?W=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(W,se.__webglTexture),G(W,P,k),o&&P.mipmaps&&P.mipmaps.length>0)for(let Z=0;Z<P.mipmaps.length;Z++)te(q.__webglFramebuffer[Z],C,P,r.COLOR_ATTACHMENT0,W,Z);else te(q.__webglFramebuffer,C,P,r.COLOR_ATTACHMENT0,W,0);y(P,k)&&_(W),t.unbindTexture()}C.depthBuffer&&K(C)},this.updateRenderTargetMipmap=function(C){let P=u(C)||o,q=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let se=0,H=q.length;se<H;se++){let ie=q[se];if(y(ie,P)){let k=C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,W=n.get(ie).__webglTexture;t.bindTexture(k,W),_(k),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(o&&C.samples>0&&ne(C)===!1){let P=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],q=C.width,se=C.height,H=r.COLOR_BUFFER_BIT,ie=[],k=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,W=n.get(C),Z=C.isWebGLMultipleRenderTargets===!0;if(Z)for(let ee=0;ee<P.length;ee++)t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,W.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let ee=0;ee<P.length;ee++){ie.push(r.COLOR_ATTACHMENT0+ee),C.depthBuffer&&ie.push(k);let ae=W.__ignoreDepthValues!==void 0&&W.__ignoreDepthValues;if(ae===!1&&(C.depthBuffer&&(H|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&(H|=r.STENCIL_BUFFER_BIT)),Z&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,W.__webglColorRenderbuffer[ee]),ae===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[k]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[k])),Z){let A=n.get(P[ee]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,A,0)}r.blitFramebuffer(0,0,q,se,0,0,q,se,H,r.NEAREST),l&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Z)for(let ee=0;ee<P.length;ee++){t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let ae=n.get(P[ee]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,W.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.TEXTURE_2D,ae,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ne}function rd(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=Je.getTransfer(s);if(i===ni)return r.UNSIGNED_BYTE;if(i===Mc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Io)return r.UNSIGNED_SHORT;if(i===xc)return r.INT;if(i===Dn)return r.UNSIGNED_INT;if(i===Un)return r.FLOAT;if(i===fr)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===sn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===ri)return r.DEPTH_COMPONENT;if(i===Gi)return r.DEPTH_STENCIL;if(i===ka)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===Ec)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Sc)return r.RG_INTEGER;if(i===Tc)return r.RGBA_INTEGER;if(i===ra||i===sa||i===aa||i===oa)if(o===it){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===ra)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===ra)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===Yo||i===Zo||i===$o||i===Ko){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===Yo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$o)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===wc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===Jo||i===Qo){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===Jo)return o===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Qo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===el||i===tl||i===nl||i===il||i===rl||i===sl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===pl){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===el)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===il)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ll)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===la||i===ml||i===fl){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===la)return o===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===gl||i===vl||i===_l){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===la)return a.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_l)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===ii?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var ro=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sd={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let u=t.getJointPose(v,n),y=this._getHandJoint(l,v);u!==null&&(y.matrix.fromArray(u.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=u.radius),y.visible=u!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,f=.005;l.inputState.pinching&&p>m+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},so=class extends Hn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,m=null,f=null,v=t.getContextAttributes(),u=null,y=null,_=[],g=[],E=new he,x=null,b=new yt;b.layers.enable(1),b.viewport=new ht;let M=new yt;M.layers.enable(2),M.viewport=new ht;let I=[b,M],S=new ro;S.layers.enable(1),S.layers.enable(2);let L=null,U=null;function T(j){let ne=g.indexOf(j.inputSource);if(ne===-1)return;let ge=_[ne];ge!==void 0&&(ge.update(j.inputSource,j.frame,l||a),ge.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){i.removeEventListener("select",T),i.removeEventListener("selectstart",T),i.removeEventListener("selectend",T),i.removeEventListener("squeeze",T),i.removeEventListener("squeezestart",T),i.removeEventListener("squeezeend",T),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",G);for(let j=0;j<_.length;j++){let ne=g[j];ne!==null&&(g[j]=null,_[j].disconnect(ne))}L=null,U=null,e.setRenderTarget(u),m=null,p=null,d=null,i=null,y=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function G(j){for(let ne=0;ne<j.removed.length;ne++){let ge=j.removed[ne],C=g.indexOf(ge);C>=0&&(g[C]=null,_[C].disconnect(ge))}for(let ne=0;ne<j.added.length;ne++){let ge=j.added[ne],C=g.indexOf(ge);if(C===-1){for(let q=0;q<_.length;q++){if(q>=g.length){g.push(ge),C=q;break}if(g[q]===null){g[q]=ge,C=q;break}}if(C===-1)break}let P=_[C];P&&P.connect(ge)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=_[j];return ne===void 0&&(ne=new ur,_[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=_[j];return ne===void 0&&(ne=new ur,_[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=_[j];return ne===void 0&&(ne=new ur,_[j]=ne),ne.getHandSpace()},this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",T),i.addEventListener("selectstart",T),i.addEventListener("selectend",T),i.addEventListener("squeeze",T),i.addEventListener("squeezestart",T),i.addEventListener("squeezeend",T),i.addEventListener("end",z),i.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ne={antialias:i.renderState.layers!==void 0||v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new bn(m.framebufferWidth,m.framebufferHeight,{format:sn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ne=null,ge=null,C=null;v.depth&&(C=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=v.stencil?Gi:ri,ge=v.stencil?ii:Dn);let P={colorFormat:t.RGBA8,depthFormat:C,scaleFactor:s};d=new XRWebGLBinding(i,t),p=d.createProjectionLayer(P),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new bn(p.textureWidth,p.textureHeight,{format:sn,type:ni,depthTexture:new Cs(p.textureWidth,p.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=p.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let J=new R,pe=new R;function te(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;S.near=M.near=b.near=j.near,S.far=M.far=b.far=j.far,L===S.near&&U===S.far||(i.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,U=S.far);let ne=j.parent,ge=S.cameras;te(S,ne);for(let C=0;C<ge.length;C++)te(ge[C],ne);ge.length===2?(function(C,P,q){J.setFromMatrixPosition(P.matrixWorld),pe.setFromMatrixPosition(q.matrixWorld);let se=J.distanceTo(pe),H=P.projectionMatrix.elements,ie=q.projectionMatrix.elements,k=H[14]/(H[10]-1),W=H[14]/(H[10]+1),Z=(H[9]+1)/H[5],ee=(H[9]-1)/H[5],ae=(H[8]-1)/H[0],A=(ie[8]+1)/ie[0],ce=k*ae,Y=k*A,Q=se/(-ae+A),de=Q*-ae;P.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(de),C.translateZ(Q),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert();let ye=k+Q,Me=W+Q,Se=ce-de,Be=Y+(se-de),xe=Z*W/Me*ye,Re=ee*W/Me*ye;C.projectionMatrix.makePerspective(Se,Be,xe,Re,ye,Me),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()})(S,b,M):S.projectionMatrix.copy(b.projectionMatrix),(function(C,P,q){q===null?C.matrix.copy(P.matrixWorld):(C.matrix.copy(q.matrixWorld),C.matrix.invert(),C.matrix.multiply(P.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrixInverse.copy(P.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*gr*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)})(j,S,ne)},this.getCamera=function(){return S},this.getFoveation=function(){if(p!==null||m!==null)return c},this.setFoveation=function(j){c=j,p!==null&&(p.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)};let X=null,K=new Lc;K.setAnimationLoop((function(j,ne){if(h=ne.getViewerPose(l||a),f=ne,h!==null){let ge=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let C=!1;ge.length!==S.cameras.length&&(S.cameras.length=0,C=!0);for(let P=0;P<ge.length;P++){let q=ge[P],se=null;if(m!==null)se=m.getViewport(q);else{let ie=d.getViewSubImage(p,q);se=ie.viewport,P===0&&(e.setRenderTargetTextures(y,ie.colorTexture,p.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(y))}let H=I[P];H===void 0&&(H=new yt,H.layers.enable(P),H.viewport=new ht,I[P]=H),H.matrix.fromArray(q.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(q.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(se.x,se.y,se.width,se.height),P===0&&(S.matrix.copy(H.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),C===!0&&S.cameras.push(H)}}for(let ge=0;ge<_.length;ge++){let C=g[ge],P=_[ge];C!==null&&P!==void 0&&P.update(C,ne,l||a)}X&&X(j,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),f=null})),this.setAnimationLoop=function(j){X=j},this.dispose=function(){}}};function ad(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===St&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===St&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Pc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),e.get(h).envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===St&&l.clearcoatNormalScale.value.negate())),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,d,p){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*p,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function od(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(d,p,m,f){let v=d.value,u=p+"_"+m;if(f[u]===void 0)return f[u]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let y=f[u];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return f[u]=v,!0}else if(y.equals(v)===!1)return y.copy(v),!0}return!1}function l(d){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=48,p.storage=48):d.isMatrix4?(p.boundary=64,p.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),p}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=a.indexOf(p.__bindingPointIndex);a.splice(m,1),r.deleteBuffer(i[p.id]),delete i[p.id],delete s[p.id]}return{bind:function(d,p){let m=p.program;n.uniformBlockBinding(d,m)},update:function(d,p){let m=i[d.id];m===void 0&&((function(u){let y=u.uniforms,_=0,g=16;for(let x=0,b=y.length;x<b;x++){let M=Array.isArray(y[x])?y[x]:[y[x]];for(let I=0,S=M.length;I<S;I++){let L=M[I],U=Array.isArray(L.value)?L.value:[L.value];for(let T=0,z=U.length;T<z;T++){let G=l(U[T]),J=_%g;J!==0&&g-J<G.boundary&&(_+=g-J),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=G.storage}}}let E=_%g;E>0&&(_+=g-E),u.__size=_,u.__cache={}})(d),m=(function(u){let y=(function(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();u.__bindingPointIndex=y;let _=r.createBuffer(),g=u.__size,E=u.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,g,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_})(d),i[d.id]=m,d.addEventListener("dispose",h));let f=p.program;n.updateUBOMapping(d,f);let v=e.render.frame;s[d.id]!==v&&((function(u){let y=i[u.id],_=u.uniforms,g=u.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let E=0,x=_.length;E<x;E++){let b=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,I=b.length;M<I;M++){let S=b[M];if(c(S,E,M,g)===!0){let L=S.__offset,U=Array.isArray(S.value)?S.value:[S.value],T=0;for(let z=0;z<U.length;z++){let G=U[z],J=l(G);typeof G=="number"||typeof G=="boolean"?(S.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,L+T,S.__data)):G.isMatrix3?(S.__data[0]=G.elements[0],S.__data[1]=G.elements[1],S.__data[2]=G.elements[2],S.__data[3]=0,S.__data[4]=G.elements[3],S.__data[5]=G.elements[4],S.__data[6]=G.elements[5],S.__data[7]=0,S.__data[8]=G.elements[6],S.__data[9]=G.elements[7],S.__data[10]=G.elements[8],S.__data[11]=0):(G.toArray(S.__data,T),T+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,S.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=v)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var Fn=class{constructor(e={}){let{canvas:t=gh(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,p;this.isWebGLRenderer=!0,p=n!==null?n.getContextAttributes().alpha:a;let m=new Uint32Array(4),f=new Int32Array(4),v=null,u=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this._useLegacyLights=!1,this.toneMapping=Nn,this.toneMappingExposure=1;let g=this,E=!1,x=0,b=0,M=null,I=-1,S=null,L=new ht,U=new ht,T=null,z=new Le(0),G=0,J=t.width,pe=t.height,te=1,X=null,K=null,j=new ht(0,0,J,pe),ne=new ht(0,0,J,pe),ge=!1,C=new Xi,P=!1,q=!1,se=null,H=new We,ie=new he,k=new R,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Z(){return M===null?te:1}let ee,ae,A,ce,Y,Q,de,ye,Me,Se,Be,xe,Re,Ve,ot,Ie,Xe,ze,fi,dn,gi,Ct,Tt,en,re=n;function Vn(w,O){for(let V=0;V<w.length;V++){let F=w[V],B=t.getContext(F,O);if(B!==null)return B}return null}try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Lr,!1),t.addEventListener("webglcontextrestored",Ki,!1),t.addEventListener("webglcontextcreationerror",Pt,!1),re===null){let O=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&O.shift(),re=Vn(O,w),re===null)throw Vn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&re instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),re.getShaderPrecisionFormat===void 0&&(re.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function wn(){ee=new Vh(re),ae=new Hh(re,ee,e),ee.init(ae),Ct=new rd(re,ee,ae),A=new nd(re,ee,ae),ce=new Xh(re),Y=new qu,Q=new id(re,ee,A,Y,ae,Ct,ce),de=new zh(g),ye=new Gh(g),Me=new Uh(re,ae),Tt=new Oh(re,ee,Me,ae),Se=new kh(re,Me,ce,Tt),Be=new Zh(re,Se,Me,ce),fi=new Yh(re,ae,Q),Ie=new Fh(Y),xe=new ju(g,de,ye,ee,ae,Tt,Ie),Re=new ad(g,Y),Ve=new Zu,ot=new ed(ee,ae),ze=new Nh(g,de,ye,A,Be,p,c),Xe=new td(g,Be,ae),en=new od(re,ce,ae,A),dn=new Bh(re,ee,ce,ae),gi=new Wh(re,ee,ce,ae),ce.programs=xe.programs,g.capabilities=ae,g.extensions=ee,g.properties=Y,g.renderLists=Ve,g.shadowMap=Xe,g.state=A,g.info=ce}wn();let gt=new so(g,re);function Lr(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ki(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=ce.autoReset,O=Xe.enabled,V=Xe.autoUpdate,F=Xe.needsUpdate,B=Xe.type;wn(),ce.autoReset=w,Xe.enabled=O,Xe.autoUpdate=V,Xe.needsUpdate=F,Xe.type=B}function Pt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ji(w){let O=w.target;O.removeEventListener("dispose",Ji),(function(V){(function(F){let B=Y.get(F).programs;B!==void 0&&(B.forEach((function(le){xe.releaseProgram(le)})),F.isShaderMaterial&&xe.releaseShaderCache(F))})(V),Y.remove(V)})(O)}function Ir(w,O,V){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=St,w.needsUpdate=!0,D(w,O,V),w.side=Bn,w.needsUpdate=!0,D(w,O,V),w.side=2):D(w,O,V)}this.xr=gt,this.getContext=function(){return re},this.getContextAttributes=function(){return re.getContextAttributes()},this.forceContextLoss=function(){let w=ee.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ee.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(w){w!==void 0&&(te=w,this.setSize(J,pe,!1))},this.getSize=function(w){return w.set(J,pe)},this.setSize=function(w,O,V=!0){gt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(J=w,pe=O,t.width=Math.floor(w*te),t.height=Math.floor(O*te),V===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O))},this.getDrawingBufferSize=function(w){return w.set(J*te,pe*te).floor()},this.setDrawingBufferSize=function(w,O,V){J=w,pe=O,te=V,t.width=Math.floor(w*V),t.height=Math.floor(O*V),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(j)},this.setViewport=function(w,O,V,F){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,O,V,F),A.viewport(L.copy(j).multiplyScalar(te).floor())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,O,V,F){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,O,V,F),A.scissor(U.copy(ne).multiplyScalar(te).floor())},this.getScissorTest=function(){return ge},this.setScissorTest=function(w){A.setScissorTest(ge=w)},this.setOpaqueSort=function(w){X=w},this.setTransparentSort=function(w){K=w},this.getClearColor=function(w){return w.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(w=!0,O=!0,V=!0){let F=0;if(w){let B=!1;if(M!==null){let le=M.texture.format;B=le===Tc||le===Sc||le===Ec}if(B){let le=M.texture.type,me=le===ni||le===Dn||le===Io||le===ii||le===Mc||le===bc,fe=ze.getClearColor(),ve=ze.getClearAlpha(),be=fe.r,Ae=fe.g,Ee=fe.b;me?(m[0]=be,m[1]=Ae,m[2]=Ee,m[3]=ve,re.clearBufferuiv(re.COLOR,0,m)):(f[0]=be,f[1]=Ae,f[2]=Ee,f[3]=ve,re.clearBufferiv(re.COLOR,0,f))}else F|=re.COLOR_BUFFER_BIT}O&&(F|=re.DEPTH_BUFFER_BIT),V&&(F|=re.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Lr,!1),t.removeEventListener("webglcontextrestored",Ki,!1),t.removeEventListener("webglcontextcreationerror",Pt,!1),Ve.dispose(),ot.dispose(),Y.dispose(),de.dispose(),ye.dispose(),Be.dispose(),Tt.dispose(),en.dispose(),xe.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Wn),gt.removeEventListener("sessionend",Qi),se&&(se.dispose(),se=null),tn.stop()},this.renderBufferDirect=function(w,O,V,F,B,le){O===null&&(O=W);let me=B.isMesh&&B.matrixWorld.determinant()<0,fe=(function(we,Oe,$e,He,Ge){Oe.isScene!==!0&&(Oe=W),Q.resetTextureUnits();let vt=Oe.fog,Qs=He.isMeshStandardMaterial?Oe.environment:null,Kc=M===null?g.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Mn,Dr=(He.isMeshStandardMaterial?ye:de).get(He.envMap||Qs),Jc=He.vertexColors===!0&&!!$e.attributes.color&&$e.attributes.color.itemSize===4,Qc=!!$e.attributes.tangent&&(!!He.normalMap||He.anisotropy>0),eh=!!$e.morphAttributes.position,th=!!$e.morphAttributes.normal,nh=!!$e.morphAttributes.color,ko=Nn;He.toneMapped&&(M!==null&&M.isXRRenderTarget!==!0||(ko=g.toneMapping));let Wo=$e.morphAttributes.position||$e.morphAttributes.normal||$e.morphAttributes.color,ih=Wo!==void 0?Wo.length:0,Ye=Y.get(He),rh=u.state.lights;if(P===!0&&(q===!0||we!==S)){let Ot=we===S&&He.id===I;Ie.setState(He,we,Ot)}let Wt=!1;He.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==rh.state.version||Ye.outputColorSpace!==Kc||Ge.isBatchedMesh&&Ye.batching===!1?Wt=!0:Ge.isBatchedMesh||Ye.batching!==!0?Ge.isInstancedMesh&&Ye.instancing===!1?Wt=!0:Ge.isInstancedMesh||Ye.instancing!==!0?Ge.isSkinnedMesh&&Ye.skinning===!1?Wt=!0:Ge.isSkinnedMesh||Ye.skinning!==!0?Ge.isInstancedMesh&&Ye.instancingColor===!0&&Ge.instanceColor===null||Ge.isInstancedMesh&&Ye.instancingColor===!1&&Ge.instanceColor!==null||Ye.envMap!==Dr||He.fog===!0&&Ye.fog!==vt?Wt=!0:Ye.numClippingPlanes===void 0||Ye.numClippingPlanes===Ie.numPlanes&&Ye.numIntersection===Ie.numIntersection?(Ye.vertexAlphas!==Jc||Ye.vertexTangents!==Qc||Ye.morphTargets!==eh||Ye.morphNormals!==th||Ye.morphColors!==nh||Ye.toneMapping!==ko||ae.isWebGL2===!0&&Ye.morphTargetsCount!==ih)&&(Wt=!0):Wt=!0:Wt=!0:Wt=!0:Wt=!0:(Wt=!0,Ye.__version=He.version);let Xn=Ye.currentProgram;Wt===!0&&(Xn=D(He,Oe,Ge));let Xo=!1,tr=!1,ea=!1,Mt=Xn.getUniforms(),jn=Ye.uniforms;if(A.useProgram(Xn.program)&&(Xo=!0,tr=!0,ea=!0),He.id!==I&&(I=He.id,tr=!0),Xo||S!==we){Mt.setValue(re,"projectionMatrix",we.projectionMatrix),Mt.setValue(re,"viewMatrix",we.matrixWorldInverse);let Ot=Mt.map.cameraPosition;Ot!==void 0&&Ot.setValue(re,k.setFromMatrixPosition(we.matrixWorld)),ae.logarithmicDepthBuffer&&Mt.setValue(re,"logDepthBufFC",2/(Math.log(we.far+1)/Math.LN2)),(He.isMeshPhongMaterial||He.isMeshToonMaterial||He.isMeshLambertMaterial||He.isMeshBasicMaterial||He.isMeshStandardMaterial||He.isShaderMaterial)&&Mt.setValue(re,"isOrthographic",we.isOrthographicCamera===!0),S!==we&&(S=we,tr=!0,ea=!0)}if(Ge.isSkinnedMesh){Mt.setOptional(re,Ge,"bindMatrix"),Mt.setOptional(re,Ge,"bindMatrixInverse");let Ot=Ge.skeleton;Ot&&(ae.floatVertexTextures?(Ot.boneTexture===null&&Ot.computeBoneTexture(),Mt.setValue(re,"boneTexture",Ot.boneTexture,Q)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ge.isBatchedMesh&&(Mt.setOptional(re,Ge,"batchingTexture"),Mt.setValue(re,"batchingTexture",Ge._matricesTexture,Q));let ta=$e.morphAttributes;(ta.position!==void 0||ta.normal!==void 0||ta.color!==void 0&&ae.isWebGL2===!0)&&fi.update(Ge,$e,Xn),(tr||Ye.receiveShadow!==Ge.receiveShadow)&&(Ye.receiveShadow=Ge.receiveShadow,Mt.setValue(re,"receiveShadow",Ge.receiveShadow)),He.isMeshGouraudMaterial&&He.envMap!==null&&(jn.envMap.value=Dr,jn.flipEnvMap.value=Dr.isCubeTexture&&Dr.isRenderTargetTexture===!1?-1:1),tr&&(Mt.setValue(re,"toneMappingExposure",g.toneMappingExposure),Ye.needsLights&&(Xt=ea,(nn=jn).ambientLightColor.needsUpdate=Xt,nn.lightProbe.needsUpdate=Xt,nn.directionalLights.needsUpdate=Xt,nn.directionalLightShadows.needsUpdate=Xt,nn.pointLights.needsUpdate=Xt,nn.pointLightShadows.needsUpdate=Xt,nn.spotLights.needsUpdate=Xt,nn.spotLightShadows.needsUpdate=Xt,nn.rectAreaLights.needsUpdate=Xt,nn.hemisphereLights.needsUpdate=Xt),vt&&He.fog===!0&&Re.refreshFogUniforms(jn,vt),Re.refreshMaterialUniforms(jn,He,te,pe,se),Hi.upload(re,$(Ye),jn,Q));var nn,Xt;if(He.isShaderMaterial&&He.uniformsNeedUpdate===!0&&(Hi.upload(re,$(Ye),jn,Q),He.uniformsNeedUpdate=!1),He.isSpriteMaterial&&Mt.setValue(re,"center",Ge.center),Mt.setValue(re,"modelViewMatrix",Ge.modelViewMatrix),Mt.setValue(re,"normalMatrix",Ge.normalMatrix),Mt.setValue(re,"modelMatrix",Ge.matrixWorld),He.isShaderMaterial||He.isRawShaderMaterial){let Ot=He.uniformsGroups;for(let na=0,sh=Ot.length;na<sh;na++)if(ae.isWebGL2){let jo=Ot[na];en.update(jo,Xn),en.bind(jo,Xn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xn})(w,O,V,F,B);A.setMaterial(F,me);let ve=V.index,be=1;if(F.wireframe===!0){if(ve=Se.getWireframeAttribute(V),ve===void 0)return;be=2}let Ae=V.drawRange,Ee=V.attributes.position,Pe=Ae.start*be,De=(Ae.start+Ae.count)*be;le!==null&&(Pe=Math.max(Pe,le.start*be),De=Math.min(De,(le.start+le.count)*be)),ve!==null?(Pe=Math.max(Pe,0),De=Math.min(De,ve.count)):Ee!=null&&(Pe=Math.max(Pe,0),De=Math.min(De,Ee.count));let Te=De-Pe;if(Te<0||Te===1/0)return;let Fe;Tt.setup(B,F,fe,V,ve);let Ne=dn;if(ve!==null&&(Fe=Me.get(ve),Ne=gi,Ne.setIndex(Fe)),B.isMesh)F.wireframe===!0?(A.setLineWidth(F.wireframeLinewidth*Z()),Ne.setMode(re.LINES)):Ne.setMode(re.TRIANGLES);else if(B.isLine){let we=F.linewidth;we===void 0&&(we=1),A.setLineWidth(we*Z()),B.isLineSegments?Ne.setMode(re.LINES):B.isLineLoop?Ne.setMode(re.LINE_LOOP):Ne.setMode(re.LINE_STRIP)}else B.isPoints?Ne.setMode(re.POINTS):B.isSprite&&Ne.setMode(re.TRIANGLES);if(B.isBatchedMesh)Ne.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)Ne.renderInstances(Pe,Te,B.count);else if(V.isInstancedBufferGeometry){let we=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Oe=Math.min(V.instanceCount,we);Ne.renderInstances(Pe,Te,Oe)}else Ne.render(Pe,Te)},this.compile=function(w,O,V=null){V===null&&(V=w),u=ot.get(V),u.init(),_.push(u),V.traverseVisible((function(B){B.isLight&&B.layers.test(O.layers)&&(u.pushLight(B),B.castShadow&&u.pushShadow(B))})),w!==V&&w.traverseVisible((function(B){B.isLight&&B.layers.test(O.layers)&&(u.pushLight(B),B.castShadow&&u.pushShadow(B))})),u.setupLights(g._useLegacyLights);let F=new Set;return w.traverse((function(B){let le=B.material;if(le)if(Array.isArray(le))for(let me=0;me<le.length;me++){let fe=le[me];Ir(fe,V,B),F.add(fe)}else Ir(le,V,B),F.add(le)})),_.pop(),u=null,F},this.compileAsync=function(w,O,V=null){let F=this.compile(w,O,V);return new Promise((B=>{function le(){F.forEach((function(me){Y.get(me).currentProgram.isReady()&&F.delete(me)})),F.size!==0?setTimeout(le,10):B(w)}ee.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)}))};let kn=null;function Wn(){tn.stop()}function Qi(){tn.start()}let tn=new Lc;function er(w,O,V,F){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||C.intersectsSprite(w)){F&&k.setFromMatrixPosition(w.matrixWorld).applyMatrix4(H);let le=Be.update(w),me=w.material;me.visible&&v.push(w,le,me,V,k.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||C.intersectsObject(w))){let le=Be.update(w),me=w.material;if(F&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),k.copy(w.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),k.copy(le.boundingSphere.center)),k.applyMatrix4(w.matrixWorld).applyMatrix4(H)),Array.isArray(me)){let fe=le.groups;for(let ve=0,be=fe.length;ve<be;ve++){let Ae=fe[ve],Ee=me[Ae.materialIndex];Ee&&Ee.visible&&v.push(w,le,Ee,V,k.z,Ae)}}else me.visible&&v.push(w,le,me,V,k.z,null)}}let B=w.children;for(let le=0,me=B.length;le<me;le++)er(B[le],O,V,F)}function Js(w,O,V,F){let B=w.opaque,le=w.transmissive,me=w.transparent;u.setupLightsView(V),P===!0&&Ie.setGlobalState(g.clippingPlanes,V),le.length>0&&(function(fe,ve,be,Ae){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;let Pe=ae.isWebGL2;se===null&&(se=new bn(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?fr:ni,minFilter:hs,samples:Pe?4:0})),g.getDrawingBufferSize(ie),Pe?se.setSize(ie.x,ie.y):se.setSize(vs(ie.x),vs(ie.y));let De=g.getRenderTarget();g.setRenderTarget(se),g.getClearColor(z),G=g.getClearAlpha(),G<1&&g.setClearColor(16777215,.5),g.clear();let Te=g.toneMapping;g.toneMapping=Nn,Rn(fe,be,Ae),Q.updateMultisampleRenderTarget(se),Q.updateRenderTargetMipmap(se);let Fe=!1;for(let Ne=0,we=ve.length;Ne<we;Ne++){let Oe=ve[Ne],$e=Oe.object,He=Oe.geometry,Ge=Oe.material,vt=Oe.group;if(Ge.side===2&&$e.layers.test(Ae.layers)){let Qs=Ge.side;Ge.side=St,Ge.needsUpdate=!0,N($e,be,Ae,He,Ge,vt),Ge.side=Qs,Ge.needsUpdate=!0,Fe=!0}}Fe===!0&&(Q.updateMultisampleRenderTarget(se),Q.updateRenderTargetMipmap(se)),g.setRenderTarget(De),g.setClearColor(z,G),g.toneMapping=Te})(B,le,O,V),F&&A.viewport(L.copy(F)),B.length>0&&Rn(B,O,V),le.length>0&&Rn(le,O,V),me.length>0&&Rn(me,O,V),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Rn(w,O,V){let F=O.isScene===!0?O.overrideMaterial:null;for(let B=0,le=w.length;B<le;B++){let me=w[B],fe=me.object,ve=me.geometry,be=F===null?me.material:F,Ae=me.group;fe.layers.test(V.layers)&&N(fe,O,V,ve,be,Ae)}}function N(w,O,V,F,B,le){w.onBeforeRender(g,O,V,F,B,le),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(g,O,V,F,w,le),B.transparent===!0&&B.side===2&&B.forceSinglePass===!1?(B.side=St,B.needsUpdate=!0,g.renderBufferDirect(V,O,F,B,w,le),B.side=Bn,B.needsUpdate=!0,g.renderBufferDirect(V,O,F,B,w,le),B.side=2):g.renderBufferDirect(V,O,F,B,w,le),w.onAfterRender(g,O,V,F,B,le)}function D(w,O,V){O.isScene!==!0&&(O=W);let F=Y.get(w),B=u.state.lights,le=u.state.shadowsArray,me=B.state.version,fe=xe.getParameters(w,B.state,le,O,V),ve=xe.getProgramCacheKey(fe),be=F.programs;F.environment=w.isMeshStandardMaterial?O.environment:null,F.fog=O.fog,F.envMap=(w.isMeshStandardMaterial?ye:de).get(w.envMap||F.environment),be===void 0&&(w.addEventListener("dispose",Ji),be=new Map,F.programs=be);let Ae=be.get(ve);if(Ae!==void 0){if(F.currentProgram===Ae&&F.lightsStateVersion===me)return ue(w,fe),Ae}else fe.uniforms=xe.getUniforms(w),w.onBuild(V,fe,g),w.onBeforeCompile(fe,g),Ae=xe.acquireProgram(fe,ve),be.set(ve,Ae),F.uniforms=fe.uniforms;let Ee=F.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Ee.clippingPlanes=Ie.uniform),ue(w,fe),F.needsLights=(function(Pe){return Pe.isMeshLambertMaterial||Pe.isMeshToonMaterial||Pe.isMeshPhongMaterial||Pe.isMeshStandardMaterial||Pe.isShadowMaterial||Pe.isShaderMaterial&&Pe.lights===!0})(w),F.lightsStateVersion=me,F.needsLights&&(Ee.ambientLightColor.value=B.state.ambient,Ee.lightProbe.value=B.state.probe,Ee.directionalLights.value=B.state.directional,Ee.directionalLightShadows.value=B.state.directionalShadow,Ee.spotLights.value=B.state.spot,Ee.spotLightShadows.value=B.state.spotShadow,Ee.rectAreaLights.value=B.state.rectArea,Ee.ltc_1.value=B.state.rectAreaLTC1,Ee.ltc_2.value=B.state.rectAreaLTC2,Ee.pointLights.value=B.state.point,Ee.pointLightShadows.value=B.state.pointShadow,Ee.hemisphereLights.value=B.state.hemi,Ee.directionalShadowMap.value=B.state.directionalShadowMap,Ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ee.spotShadowMap.value=B.state.spotShadowMap,Ee.spotLightMatrix.value=B.state.spotLightMatrix,Ee.spotLightMap.value=B.state.spotLightMap,Ee.pointShadowMap.value=B.state.pointShadowMap,Ee.pointShadowMatrix.value=B.state.pointShadowMatrix),F.currentProgram=Ae,F.uniformsList=null,Ae}function $(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Hi.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function ue(w,O){let V=Y.get(w);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}tn.setAnimationLoop((function(w){kn&&kn(w)})),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(w){kn=w,gt.setAnimationLoop(w),w===null?tn.stop():tn.start()},gt.addEventListener("sessionstart",Wn),gt.addEventListener("sessionend",Qi),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(O),O=gt.getCamera()),w.isScene===!0&&w.onBeforeRender(g,w,O,M),u=ot.get(w,_.length),u.init(),_.push(u),H.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),C.setFromProjectionMatrix(H),q=this.localClippingEnabled,P=Ie.init(this.clippingPlanes,q),v=Ve.get(w,y.length),v.init(),y.push(v),er(w,O,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(X,K),this.info.render.frame++,P===!0&&Ie.beginShadows();let V=u.state.shadowsArray;if(Xe.render(V,w,O),P===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),ze.render(v,w),u.setupLights(g._useLegacyLights),O.isArrayCamera){let F=O.cameras;for(let B=0,le=F.length;B<le;B++){let me=F[B];Js(v,w,me,me.viewport)}}else Js(v,w,O);M!==null&&(Q.updateMultisampleRenderTarget(M),Q.updateRenderTargetMipmap(M)),w.isScene===!0&&w.onAfterRender(g,w,O),Tt.resetDefaultState(),I=-1,S=null,_.pop(),u=_.length>0?_[_.length-1]:null,y.pop(),v=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(w,O,V){Y.get(w.texture).__webglTexture=O,Y.get(w.depthTexture).__webglTexture=V;let F=Y.get(w);F.__hasExternalTextures=!0,F.__hasExternalTextures&&(F.__autoAllocateDepthBuffer=V===void 0,F.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,O){let V=Y.get(w);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,V=0){M=w,x=O,b=V;let F=!0,B=null,le=!1,me=!1;if(w){let fe=Y.get(w);fe.__useDefaultFramebuffer!==void 0?(A.bindFramebuffer(re.FRAMEBUFFER,null),F=!1):fe.__webglFramebuffer===void 0?Q.setupRenderTarget(w):fe.__hasExternalTextures&&Q.rebindTextures(w,Y.get(w.texture).__webglTexture,Y.get(w.depthTexture).__webglTexture);let ve=w.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(me=!0);let be=Y.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(B=Array.isArray(be[O])?be[O][V]:be[O],le=!0):B=ae.isWebGL2&&w.samples>0&&Q.useMultisampledRTT(w)===!1?Y.get(w).__webglMultisampledFramebuffer:Array.isArray(be)?be[V]:be,L.copy(w.viewport),U.copy(w.scissor),T=w.scissorTest}else L.copy(j).multiplyScalar(te).floor(),U.copy(ne).multiplyScalar(te).floor(),T=ge;if(A.bindFramebuffer(re.FRAMEBUFFER,B)&&ae.drawBuffers&&F&&A.drawBuffers(w,B),A.viewport(L),A.scissor(U),A.setScissorTest(T),le){let fe=Y.get(w.texture);re.framebufferTexture2D(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_CUBE_MAP_POSITIVE_X+O,fe.__webglTexture,V)}else if(me){let fe=Y.get(w.texture),ve=O||0;re.framebufferTextureLayer(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,fe.__webglTexture,V||0,ve)}I=-1},this.readRenderTargetPixels=function(w,O,V,F,B,le,me){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(fe=fe[me]),fe){A.bindFramebuffer(re.FRAMEBUFFER,fe);try{let ve=w.texture,be=ve.format,Ae=ve.type;if(be!==sn&&Ct.convert(be)!==re.getParameter(re.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ee=Ae===fr&&(ee.has("EXT_color_buffer_half_float")||ae.isWebGL2&&ee.has("EXT_color_buffer_float"));if(!(Ae===ni||Ct.convert(Ae)===re.getParameter(re.IMPLEMENTATION_COLOR_READ_TYPE)||Ae===Un&&(ae.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float"))||Ee))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");O>=0&&O<=w.width-F&&V>=0&&V<=w.height-B&&re.readPixels(O,V,F,B,Ct.convert(be),Ct.convert(Ae),le)}finally{let ve=M!==null?Y.get(M).__webglFramebuffer:null;A.bindFramebuffer(re.FRAMEBUFFER,ve)}}},this.copyFramebufferToTexture=function(w,O,V=0){let F=Math.pow(2,-V),B=Math.floor(O.image.width*F),le=Math.floor(O.image.height*F);Q.setTexture2D(O,0),re.copyTexSubImage2D(re.TEXTURE_2D,V,0,0,w.x,w.y,B,le),A.unbindTexture()},this.copyTextureToTexture=function(w,O,V,F=0){let B=O.image.width,le=O.image.height,me=Ct.convert(V.format),fe=Ct.convert(V.type);Q.setTexture2D(V,0),re.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,V.flipY),re.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),re.pixelStorei(re.UNPACK_ALIGNMENT,V.unpackAlignment),O.isDataTexture?re.texSubImage2D(re.TEXTURE_2D,F,w.x,w.y,B,le,me,fe,O.image.data):O.isCompressedTexture?re.compressedTexSubImage2D(re.TEXTURE_2D,F,w.x,w.y,O.mipmaps[0].width,O.mipmaps[0].height,me,O.mipmaps[0].data):re.texSubImage2D(re.TEXTURE_2D,F,w.x,w.y,me,fe,O.image),F===0&&V.generateMipmaps&&re.generateMipmap(re.TEXTURE_2D),A.unbindTexture()},this.copyTextureToTexture3D=function(w,O,V,F,B=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let le=w.max.x-w.min.x+1,me=w.max.y-w.min.y+1,fe=w.max.z-w.min.z+1,ve=Ct.convert(F.format),be=Ct.convert(F.type),Ae;if(F.isData3DTexture)Q.setTexture3D(F,0),Ae=re.TEXTURE_3D;else{if(!F.isDataArrayTexture&&!F.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Q.setTexture2DArray(F,0),Ae=re.TEXTURE_2D_ARRAY}re.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,F.flipY),re.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),re.pixelStorei(re.UNPACK_ALIGNMENT,F.unpackAlignment);let Ee=re.getParameter(re.UNPACK_ROW_LENGTH),Pe=re.getParameter(re.UNPACK_IMAGE_HEIGHT),De=re.getParameter(re.UNPACK_SKIP_PIXELS),Te=re.getParameter(re.UNPACK_SKIP_ROWS),Fe=re.getParameter(re.UNPACK_SKIP_IMAGES),Ne=V.isCompressedTexture?V.mipmaps[B]:V.image;re.pixelStorei(re.UNPACK_ROW_LENGTH,Ne.width),re.pixelStorei(re.UNPACK_IMAGE_HEIGHT,Ne.height),re.pixelStorei(re.UNPACK_SKIP_PIXELS,w.min.x),re.pixelStorei(re.UNPACK_SKIP_ROWS,w.min.y),re.pixelStorei(re.UNPACK_SKIP_IMAGES,w.min.z),V.isDataTexture||V.isData3DTexture?re.texSubImage3D(Ae,B,O.x,O.y,O.z,le,me,fe,ve,be,Ne.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),re.compressedTexSubImage3D(Ae,B,O.x,O.y,O.z,le,me,fe,ve,Ne.data)):re.texSubImage3D(Ae,B,O.x,O.y,O.z,le,me,fe,ve,be,Ne),re.pixelStorei(re.UNPACK_ROW_LENGTH,Ee),re.pixelStorei(re.UNPACK_IMAGE_HEIGHT,Pe),re.pixelStorei(re.UNPACK_SKIP_PIXELS,De),re.pixelStorei(re.UNPACK_SKIP_ROWS,Te),re.pixelStorei(re.UNPACK_SKIP_IMAGES,Fe),B===0&&F.generateMipmaps&&re.generateMipmap(Ae),A.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?Q.setTextureCube(w,0):w.isData3DTexture?Q.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Q.setTexture2DArray(w,0):Q.setTexture2D(w,0),A.unbindTexture()},this.resetState=function(){x=0,b=0,M=null,A.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Do?"display-p3":"srgb",t.unpackColorSpace=Je.workingColorSpace===ks?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Qe?si:Rc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===si?Qe:Mn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ao=class extends Fn{};ao.prototype.isWebGL1Renderer=!0;var Ps=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ai=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var zd=new R;var Gd=new R,Vd=new R,kd=new R,Wd=new he,Xd=new he,jd=new We,qd=new R,Yd=new R,Zd=new R,$d=new he,Kd=new he,Jd=new he;var Qd=new R,ep=new R;var tp=new R,np=new ht,ip=new ht,rp=new R,sp=new We,ap=new R,op=new Qt,lp=new We,cp=new ki;var hp=new We,up=new We;var Ls=class extends Nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Di=new We,lc=new We,ns=[],cc=new Jt,ld=new We,or=new oe,lr=new Qt,Is=class extends oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ld)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),cc.copy(e.boundingBox).applyMatrix4(Di),this.boundingBox.union(cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),lr.copy(e.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Di),lc.multiplyMatrices(n,Di),or.matrixWorld=lc,or.raycast(e,ns);for(let a=0,o=ns.length;a<o;a++){let c=ns[a];c.instanceId=s,c.object=this,t.push(c)}ns.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var oo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var dp=new We,pp=new We,mp=new We,fp=new We,gp=new Xi,vp=new Jt,_p=new Qt,yp=new R,xp=new oo,Mp=new oe;var bp=new R,Ep=new R,Sp=new We,Tp=new ki,wp=new Qt;var Rp=new R,Ap=new R;var Cp=new We,Pp=new ki,Lp=new Qt,Ip=new R;var Ft=class extends Ht{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new he:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,i=[],s=[],a=[],o=new R,c=new We;for(let m=0;m<=e;m++){let f=m/e;i[m]=this.getTangentAt(f,new R)}s[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ut(i[m-1].dot(i[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(o,f))}a[m].crossVectors(i[m],s[m])}if(t===!0){let m=Math.acos(ut(s[0].dot(s[e]),-1,1));m/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(i[f],m*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_r=class extends zt{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new he,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,m=l-this.aY;c=p*h-m*d+this.aX,l=p*d+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lo=class extends _r{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function No(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let p=(a-s)/l-(o-s)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+d)+(c-o)/d;p*=h,m*=h,i(a,o,p,m)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var is=new R,Ia=new No,Da=new No,Ua=new No,Gt=class extends zt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(is.subVectors(i[0],i[1]).add(i[0]),o=is);let d=i[l%s],p=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(is.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=is),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(p),m),u=Math.pow(p.distanceToSquared(c),m);v<1e-4&&(v=1),f<1e-4&&(f=v),u<1e-4&&(u=v),Ia.initNonuniformCatmullRom(o.x,d.x,p.x,c.x,f,v,u),Da.initNonuniformCatmullRom(o.y,d.y,p.y,c.y,f,v,u),Ua.initNonuniformCatmullRom(o.z,d.z,p.z,c.z,f,v,u)}else this.curveType==="catmullrom"&&(Ia.initCatmullRom(o.x,d.x,p.x,c.x,this.tension),Da.initCatmullRom(o.y,d.y,p.y,c.y,this.tension),Ua.initCatmullRom(o.z,d.z,p.z,c.z,this.tension));return n.set(Ia.calc(h),Da.calc(h),Ua.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hc(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function dr(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function pr(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Ds=class extends zt{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,i.x,s.x,a.x,o.x),pr(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends zt{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,i.x,s.x,a.x,o.x),pr(e,i.y,s.y,a.y,o.y),pr(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Us=class extends zt{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends zt{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends zt{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(dr(e,i.x,s.x,a.x),dr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends zt{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(dr(e,i.x,s.x,a.x),dr(e,i.y,s.y,a.y),dr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(hc(o,c.x,l.x,h.x,d.x),hc(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},Hs=Object.freeze({__proto__:null,ArcCurve:lo,CatmullRomCurve3:Gt,CubicBezierCurve:Ds,CubicBezierCurve3:co,EllipseCurve:_r,LineCurve:Us,LineCurve3:ho,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:Os,SplineCurve:Bs}),uo=class extends zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Hs[i.type]().fromJSON(i))}return this}},yr=class extends uo{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Us(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ns(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Ds(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new _r(e,t,n,i,s,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oi=class r extends et{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ut(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,d=new R,p=new he,m=new R,f=new R,v=new R,u=0,y=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:u=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,m.x=1*y,m.y=-u,m.z=0*y,v.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:u=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,m.x=1*y,m.y=-u,m.z=0*y,f.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),c.push(m.x,m.y,m.z),v.copy(f)}for(let _=0;_<=t;_++){let g=n+_*h*i,E=Math.sin(g),x=Math.cos(g);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*E,d.y=e[b].y,d.z=e[b].x*x,a.push(d.x,d.y,d.z),p.x=_/t,p.y=b/(e.length-1),o.push(p.x,p.y);let M=c[3*b+0]*E,I=c[3*b+1],S=c[3*b+0]*x;l.push(M,I,S)}}for(let _=0;_<t;_++)for(let g=0;g<e.length-1;g++){let E=g+_*e.length,x=E,b=E+e.length,M=E+e.length+1,I=E+1;s.push(x,b,I),s.push(M,I,b)}this.setIndex(s),this.setAttribute("position",new Ue(a,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},po=class r extends oi{constructor(e=1,t=1,n=4,i=8){let s=new yr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Vt=class r extends et{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new R,h=new he;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let m=n+d/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ke=class r extends et{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],p=[],m=[],f=0,v=[],u=n/2,y=0;function _(g){let E=f,x=new he,b=new R,M=0,I=g===!0?e:t,S=g===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,u*S,0),p.push(0,S,0),m.push(.5,.5),f++;let L=f;for(let U=0;U<=i;U++){let T=U/i*c+o,z=Math.cos(T),G=Math.sin(T);b.x=I*G,b.y=u*S,b.z=I*z,d.push(b.x,b.y,b.z),p.push(0,S,0),x.x=.5*z+.5,x.y=.5*G*S+.5,m.push(x.x,x.y),f++}for(let U=0;U<i;U++){let T=E+U,z=L+U;g===!0?h.push(z,z+1,T):h.push(z+1,z,T),M+=3}l.addGroup(y,M,g===!0?1:2),y+=M}(function(){let g=new R,E=new R,x=0,b=(t-e)/n;for(let M=0;M<=s;M++){let I=[],S=M/s,L=S*(t-e)+e;for(let U=0;U<=i;U++){let T=U/i,z=T*c+o,G=Math.sin(z),J=Math.cos(z);E.x=L*G,E.y=-S*n+u,E.z=L*J,d.push(E.x,E.y,E.z),g.set(G,b,J).normalize(),p.push(g.x,g.y,g.z),m.push(T,1-S),I.push(f++)}v.push(I)}for(let M=0;M<i;M++)for(let I=0;I<s;I++){let S=v[I][M],L=v[I+1][M],U=v[I+1][M+1],T=v[I][M+1];h.push(S,L,T),h.push(L,U,T),x+=6}l.addGroup(y,x,0),y+=x})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(p,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kt=class r extends Ke{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},li=class r extends et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,m,f,v){let u=v+1,y=[];for(let _=0;_<=u;_++){y[_]=[];let g=p.clone().lerp(f,_/u),E=m.clone().lerp(f,_/u),x=u-_;for(let b=0;b<=x;b++)y[_][b]=b===0&&_===u?g:g.clone().lerp(E,b/x)}for(let _=0;_<u;_++)for(let g=0;g<2*(u-_)-1;g++){let E=Math.floor(g/2);g%2==0?(c(y[_][E+1]),c(y[_+1][E]),c(y[_][E])):(c(y[_][E+1]),c(y[_+1][E+1]),c(y[_+1][E]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,m){let f=3*p;m.x=e[f+0],m.y=e[f+1],m.z=e[f+2]}function h(p,m,f,v){v<0&&p.x===1&&(a[m]=p.x-1),f.x===0&&f.z===0&&(a[m]=v/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}(function(p){let m=new R,f=new R,v=new R;for(let u=0;u<t.length;u+=3)l(t[u+0],m),l(t[u+1],f),l(t[u+2],v),o(m,f,v,p)})(i),(function(p){let m=new R;for(let f=0;f<s.length;f+=3)m.x=s[f+0],m.y=s[f+1],m.z=s[f+2],m.normalize().multiplyScalar(p),s[f+0]=m.x,s[f+1]=m.y,s[f+2]=m.z})(n),(function(){let p=new R;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let v=d(p)/2/Math.PI+.5,u=(m=p,Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))/Math.PI+.5);a.push(v,1-u)}var m;(function(){let f=new R,v=new R,u=new R,y=new R,_=new he,g=new he,E=new he;for(let x=0,b=0;x<s.length;x+=9,b+=6){f.set(s[x+0],s[x+1],s[x+2]),v.set(s[x+3],s[x+4],s[x+5]),u.set(s[x+6],s[x+7],s[x+8]),_.set(a[b+0],a[b+1]),g.set(a[b+2],a[b+3]),E.set(a[b+4],a[b+5]),y.copy(f).add(v).add(u).divideScalar(3);let M=d(y);h(_,b+0,f,M),h(g,b+2,v,M),h(E,b+4,u,M)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],u=a[f+2],y=a[f+4],_=Math.max(v,u,y),g=Math.min(v,u,y);_>.9&&g<.1&&(v<.2&&(a[f+0]+=1),u<.2&&(a[f+2]+=1),y<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(s.slice(),3)),this.setAttribute("uv",new Ue(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},xr=class r extends li{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},rs=new R,ss=new R,Na=new R,as=new ti,mo=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Oi*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),p={},m=[];for(let f=0;f<c;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:v,b:u,c:y}=as;if(v.fromBufferAttribute(o,l[0]),u.fromBufferAttribute(o,l[1]),y.fromBufferAttribute(o,l[2]),as.getNormal(Na),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(u.x*i)},${Math.round(u.y*i)},${Math.round(u.z*i)}`,d[2]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let _=0;_<3;_++){let g=(_+1)%3,E=d[_],x=d[g],b=as[h[_]],M=as[h[g]],I=`${E}_${x}`,S=`${x}_${E}`;S in p&&p[S]?(Na.dot(p[S].normal)<=s&&(m.push(b.x,b.y,b.z),m.push(M.x,M.y,M.z)),p[S]=null):I in p||(p[I]={index0:l[_],index1:l[g],normal:Na.clone()})}}for(let f in p)if(p[f]){let{index0:v,index1:u}=p[f];rs.fromBufferAttribute(o,v),ss.fromBufferAttribute(o,u),m.push(rs.x,rs.y,rs.z),m.push(ss.x,ss.y,ss.z)}this.setAttribute("position",new Ue(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ci=class extends yr{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new yr().fromJSON(i))}return this}},cd=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=uc(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,d,p,m;if(n&&(s=(function(f,v,u,y){let _=[],g,E,x,b,M;for(g=0,E=v.length;g<E;g++)x=v[g]*y,b=g<E-1?v[g+1]*y:f.length,M=uc(f,x,b,y,!1),M===M.next&&(M.steiner=!0),_.push(vd(M));for(_.sort(md),g=0;g<_.length;g++)u=fd(_[g],u);return u})(r,e,s,t)),r.length>80*t){o=l=r[0],c=h=r[1];for(let f=t;f<i;f+=t)d=r[f],p=r[f+1],d<o&&(o=d),p<c&&(c=p),d>l&&(l=d),p>h&&(h=p);m=Math.max(l-o,h-c),m=m!==0?32767/m:0}return Mr(s,a,t,o,c,m,0),a};function uc(r,e,t,n,i){let s,a;if(i===(function(o,c,l,h){let d=0;for(let p=c,m=l-h;p<l;p+=h)d+=(o[m]-o[p])*(o[p+1]+o[m+1]),m=p;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=dc(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=dc(s,r[s],r[s+1],a);return a&&Xs(a,a.next)&&(Er(a),a=a.next),a}function hi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Xs(n,n.next)&&st(n.prev,n,n.next)!==0)n=n.next;else{if(Er(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Mr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,p,m){let f=h;do f.z===0&&(f.z=fo(f.x,f.y,d,p,m)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let u,y,_,g,E,x,b,M,I=1;do{for(y=v,v=null,E=null,x=0;y;){for(x++,_=y,b=0,u=0;u<I&&(b++,_=_.nextZ,_);u++);for(M=I;b>0||M>0&&_;)b!==0&&(M===0||!_||y.z<=_.z)?(g=y,y=y.nextZ,b--):(g=_,_=_.nextZ,M--),E?E.nextZ=g:v=g,g.prevZ=E,E=g;y=_}E.nextZ=null,I*=2}while(x>1)})(f)})(r,n,i,s);let o,c,l=r;for(;r.prev!==r.next;)if(o=r.prev,c=r.next,s?ud(r,n,i,s):hd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),Er(r),r=c.next,l=c.next;else if((r=c)===l){a?a===1?Mr(r=dd(hi(r),e,t),e,t,n,i,s,2):a===2&&pd(r,e,t,n,i,s):Mr(hi(r),e,t,n,i,s,1);break}}function hd(r){let e=r.prev,t=r,n=r.next;if(st(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<c?o<l?o:l:c<l?c:l,p=i>s?i>a?i:a:s>a?s:a,m=o>c?o>l?o:l:c>l?c:l,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=m&&Ni(i,o,s,c,a,l,f.x,f.y)&&st(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function ud(r,e,t,n){let i=r.prev,s=r,a=r.next;if(st(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,d=s.y,p=a.y,m=o<c?o<l?o:l:c<l?c:l,f=h<d?h<p?h:p:d<p?d:p,v=o>c?o>l?o:l:c>l?c:l,u=h>d?h>p?h:p:d>p?d:p,y=fo(m,f,e,t,n),_=fo(v,u,e,t,n),g=r.prevZ,E=r.nextZ;for(;g&&g.z>=y&&E&&E.z<=_;){if(g.x>=m&&g.x<=v&&g.y>=f&&g.y<=u&&g!==i&&g!==a&&Ni(o,h,c,d,l,p,g.x,g.y)&&st(g.prev,g,g.next)>=0||(g=g.prevZ,E.x>=m&&E.x<=v&&E.y>=f&&E.y<=u&&E!==i&&E!==a&&Ni(o,h,c,d,l,p,E.x,E.y)&&st(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;g&&g.z>=y;){if(g.x>=m&&g.x<=v&&g.y>=f&&g.y<=u&&g!==i&&g!==a&&Ni(o,h,c,d,l,p,g.x,g.y)&&st(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;E&&E.z<=_;){if(E.x>=m&&E.x<=v&&E.y>=f&&E.y<=u&&E!==i&&E!==a&&Ni(o,h,c,d,l,p,E.x,E.y)&&st(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function dd(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Xs(i,s)&&Bc(i,n,n.next,s)&&br(i,s)&&br(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Er(n),Er(n.next),n=r=s),n=n.next}while(n!==r);return hi(n)}function pd(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_d(a,o)){let c=Hc(a,o);return a=hi(a,a.next),c=hi(c,c.next),Mr(a,e,t,n,i,s,0),void Mr(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function md(r,e){return r.x-e.x}function fd(r,e){let t=(function(i,s){let a,o=s,c=-1/0,l=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let u=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(u<=l&&u>c&&(c=u,a=o.x<o.next.x?o:o.next,u===l))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,p=a.x,m=a.y,f,v=1/0;o=a;do l>=o.x&&o.x>=p&&l!==o.x&&Ni(h<m?l:c,h,p,m,h<m?c:l,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(l-o.x),br(o,i)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&gd(a,o)))&&(a=o,v=f)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=Hc(t,r);return hi(n,n.next),hi(t,t.next)}function gd(r,e){return st(r.prev,r,e.prev)<0&&st(e.next,r,r.next)<0}function fo(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function vd(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ni(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function _d(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Bc(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(br(r,e)&&br(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(st(r.prev,r,e.prev)||st(r,e.prev,e))||Xs(r,e)&&st(r.prev,r,r.next)>0&&st(e.prev,e,e.next)>0)}function st(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Xs(r,e){return r.x===e.x&&r.y===e.y}function Bc(r,e,t,n){let i=ls(st(r,e,t)),s=ls(st(r,e,n)),a=ls(st(t,n,r)),o=ls(st(t,n,e));return i!==s&&a!==o||!(i!==0||!os(r,t,e))||!(s!==0||!os(r,n,e))||!(a!==0||!os(t,r,n))||!(o!==0||!os(t,e,n))}function os(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ls(r){return r>0?1:r<0?-1:0}function br(r,e){return st(r.prev,r,r.next)<0?st(r,e,r.next)>=0&&st(r,r.prev,e)>=0:st(r,e,r.prev)<0||st(r,r.next,e)<0}function Hc(r,e){let t=new go(r.i,r.x,r.y),n=new go(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function dc(r,e,t,n){let i=new go(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Er(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function go(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var On=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];pc(e),mc(n,e);let a=e.length;t.forEach(pc);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,mc(n,t[c]);let o=cd(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function pc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function mc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ji=class r extends et{constructor(e=new ci([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,m=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:yd,g,E,x,b,M,I=!1;y&&(g=y.getSpacedPoints(h),I=!0,p=!1,E=y.computeFrenetFrames(h,!1),x=new R,b=new R,M=new R),p||(u=0,m=0,f=0,v=0);let S=o.extractPoints(l),L=S.shape,U=S.holes;if(!On.isClockWise(L)){L=L.reverse();for(let k=0,W=U.length;k<W;k++){let Z=U[k];On.isClockWise(Z)&&(U[k]=Z.reverse())}}let T=On.triangulateShape(L,U),z=L;for(let k=0,W=U.length;k<W;k++){let Z=U[k];L=L.concat(Z)}function G(k,W,Z){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(W,Z)}let J=L.length,pe=T.length;function te(k,W,Z){let ee,ae,A,ce=k.x-W.x,Y=k.y-W.y,Q=Z.x-k.x,de=Z.y-k.y,ye=ce*ce+Y*Y,Me=ce*de-Y*Q;if(Math.abs(Me)>Number.EPSILON){let Se=Math.sqrt(ye),Be=Math.sqrt(Q*Q+de*de),xe=W.x-Y/Se,Re=W.y+ce/Se,Ve=((Z.x-de/Be-xe)*de-(Z.y+Q/Be-Re)*Q)/(ce*de-Y*Q);ee=xe+ce*Ve-k.x,ae=Re+Y*Ve-k.y;let ot=ee*ee+ae*ae;if(ot<=2)return new he(ee,ae);A=Math.sqrt(ot/2)}else{let Se=!1;ce>Number.EPSILON?Q>Number.EPSILON&&(Se=!0):ce<-Number.EPSILON?Q<-Number.EPSILON&&(Se=!0):Math.sign(Y)===Math.sign(de)&&(Se=!0),Se?(ee=-Y,ae=ce,A=Math.sqrt(ye)):(ee=ce,ae=Y,A=Math.sqrt(ye/2))}return new he(ee/A,ae/A)}let X=[];for(let k=0,W=z.length,Z=W-1,ee=k+1;k<W;k++,Z++,ee++)Z===W&&(Z=0),ee===W&&(ee=0),X[k]=te(z[k],z[Z],z[ee]);let K=[],j,ne=X.concat();for(let k=0,W=U.length;k<W;k++){let Z=U[k];j=[];for(let ee=0,ae=Z.length,A=ae-1,ce=ee+1;ee<ae;ee++,A++,ce++)A===ae&&(A=0),ce===ae&&(ce=0),j[ee]=te(Z[ee],Z[A],Z[ce]);K.push(j),ne=ne.concat(j)}for(let k=0;k<u;k++){let W=k/u,Z=m*Math.cos(W*Math.PI/2),ee=f*Math.sin(W*Math.PI/2)+v;for(let ae=0,A=z.length;ae<A;ae++){let ce=G(z[ae],X[ae],ee);P(ce.x,ce.y,-Z)}for(let ae=0,A=U.length;ae<A;ae++){let ce=U[ae];j=K[ae];for(let Y=0,Q=ce.length;Y<Q;Y++){let de=G(ce[Y],j[Y],ee);P(de.x,de.y,-Z)}}}let ge=f+v;for(let k=0;k<J;k++){let W=p?G(L[k],ne[k],ge):L[k];I?(b.copy(E.normals[0]).multiplyScalar(W.x),x.copy(E.binormals[0]).multiplyScalar(W.y),M.copy(g[0]).add(b).add(x),P(M.x,M.y,M.z)):P(W.x,W.y,0)}for(let k=1;k<=h;k++)for(let W=0;W<J;W++){let Z=p?G(L[W],ne[W],ge):L[W];I?(b.copy(E.normals[k]).multiplyScalar(Z.x),x.copy(E.binormals[k]).multiplyScalar(Z.y),M.copy(g[k]).add(b).add(x),P(M.x,M.y,M.z)):P(Z.x,Z.y,d/h*k)}for(let k=u-1;k>=0;k--){let W=k/u,Z=m*Math.cos(W*Math.PI/2),ee=f*Math.sin(W*Math.PI/2)+v;for(let ae=0,A=z.length;ae<A;ae++){let ce=G(z[ae],X[ae],ee);P(ce.x,ce.y,d+Z)}for(let ae=0,A=U.length;ae<A;ae++){let ce=U[ae];j=K[ae];for(let Y=0,Q=ce.length;Y<Q;Y++){let de=G(ce[Y],j[Y],ee);I?P(de.x,de.y+g[h-1].y,g[h-1].x+Z):P(de.x,de.y,d+Z)}}}function C(k,W){let Z=k.length;for(;--Z>=0;){let ee=Z,ae=Z-1;ae<0&&(ae=k.length-1);for(let A=0,ce=h+2*u;A<ce;A++){let Y=J*A,Q=J*(A+1);se(W+ee+Y,W+ae+Y,W+ae+Q,W+ee+Q)}}}function P(k,W,Z){c.push(k),c.push(W),c.push(Z)}function q(k,W,Z){H(k),H(W),H(Z);let ee=i.length/3,ae=_.generateTopUV(n,i,ee-3,ee-2,ee-1);ie(ae[0]),ie(ae[1]),ie(ae[2])}function se(k,W,Z,ee){H(k),H(W),H(ee),H(W),H(Z),H(ee);let ae=i.length/3,A=_.generateSideWallUV(n,i,ae-6,ae-3,ae-2,ae-1);ie(A[0]),ie(A[1]),ie(A[3]),ie(A[1]),ie(A[2]),ie(A[3])}function H(k){i.push(c[3*k+0]),i.push(c[3*k+1]),i.push(c[3*k+2])}function ie(k){s.push(k.x),s.push(k.y)}(function(){let k=i.length/3;if(p){let W=0,Z=J*W;for(let ee=0;ee<pe;ee++){let ae=T[ee];q(ae[2]+Z,ae[1]+Z,ae[0]+Z)}W=h+2*u,Z=J*W;for(let ee=0;ee<pe;ee++){let ae=T[ee];q(ae[0]+Z,ae[1]+Z,ae[2]+Z)}}else{for(let W=0;W<pe;W++){let Z=T[W];q(Z[2],Z[1],Z[0])}for(let W=0;W<pe;W++){let Z=T[W];q(Z[0]+J*h,Z[1]+J*h,Z[2]+J*h)}}n.addGroup(k,i.length/3-k,0)})(),(function(){let k=i.length/3,W=0;C(z,W),W+=z.length;for(let Z=0,ee=U.length;Z<ee;Z++){let ae=U[Z];C(ae,W),W+=ae.length}n.addGroup(k,i.length/3-k,1)})()}this.setAttribute("position",new Ue(i,3)),this.setAttribute("uv",new Ue(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Hs[i.type]().fromJSON(i)),new r(n,e.options)}},yd={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new he(s,a),new he(o,c),new he(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],d=e[3*n+2],p=e[3*i],m=e[3*i+1],f=e[3*i+2],v=e[3*s],u=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new he(a,1-c),new he(l,1-d),new he(p,1-f),new he(v,1-y)]:[new he(o,1-c),new he(h,1-d),new he(m,1-f),new he(u,1-y)]}},qi=class r extends li{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Sr=class r extends li{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Tr=class r extends et{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],d=e,p=(t-e)/(i=Math.max(1,i)),m=new R,f=new he;for(let v=0;v<=i;v++){for(let u=0;u<=n;u++){let y=s+u/n*a;m.x=d*Math.cos(y),m.y=d*Math.sin(y),c.push(m.x,m.y,m.z),l.push(0,0,1),f.x=(m.x/t+1)/2,f.y=(m.y/t+1)/2,h.push(f.x,f.y)}d+=p}for(let v=0;v<i;v++){let u=v*(n+1);for(let y=0;y<n;y++){let _=y+u,g=_,E=_+n+1,x=_+n+2,b=_+1;o.push(g,E,b),o.push(E,x,b)}}this.setIndex(o),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},vo=class r extends et{constructor(e=new ci([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=i.length/3,p=h.extractPoints(t),m=p.shape,f=p.holes;On.isClockWise(m)===!1&&(m=m.reverse());for(let u=0,y=f.length;u<y;u++){let _=f[u];On.isClockWise(_)===!0&&(f[u]=_.reverse())}let v=On.triangulateShape(m,f);for(let u=0,y=f.length;u<y;u++){let _=f[u];m=m.concat(_)}for(let u=0,y=m.length;u<y;u++){let _=m[u];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let u=0,y=v.length;u<y;u++){let _=v[u],g=_[0]+d,E=_[1]+d,x=_[2]+d;n.push(g,E,x),c+=3}}this.setIndex(n),this.setAttribute("position",new Ue(i,3)),this.setAttribute("normal",new Ue(s,3)),this.setAttribute("uv",new Ue(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},mt=class r extends et{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new R,p=new R,m=[],f=[],v=[],u=[];for(let y=0;y<=n;y++){let _=[],g=y/n,E=0;y===0&&a===0?E=.5/t:y===n&&c===Math.PI&&(E=-.5/t);for(let x=0;x<=t;x++){let b=x/t;d.x=-e*Math.cos(i+b*s)*Math.sin(a+g*o),d.y=e*Math.cos(a+g*o),d.z=e*Math.sin(i+b*s)*Math.sin(a+g*o),f.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),u.push(b+E,1-g),_.push(l++)}h.push(_)}for(let y=0;y<n;y++)for(let _=0;_<t;_++){let g=h[y][_+1],E=h[y][_],x=h[y+1][_],b=h[y+1][_+1];(y!==0||a>0)&&m.push(g,E,b),(y!==n-1||c<Math.PI)&&m.push(E,x,b)}this.setIndex(m),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},_o=class r extends li{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cn=class r extends et{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new R,d=new R,p=new R;for(let m=0;m<=n;m++)for(let f=0;f<=i;f++){let v=f/i*s,u=m/n*Math.PI*2;d.x=(e+t*Math.cos(u))*Math.cos(v),d.y=(e+t*Math.cos(u))*Math.sin(v),d.z=t*Math.sin(u),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(f/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let f=1;f<=i;f++){let v=(i+1)*m+f-1,u=(i+1)*(m-1)+f-1,y=(i+1)*(m-1)+f,_=(i+1)*m+f;a.push(v,u,_),a.push(u,y,_)}this.setIndex(a),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},yo=class r extends et{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],d=new R,p=new R,m=new R,f=new R,v=new R,u=new R,y=new R;for(let g=0;g<=n;++g){let E=g/n*s*Math.PI*2;_(E,s,a,e,m),_(E+.01,s,a,e,f),u.subVectors(f,m),y.addVectors(f,m),v.crossVectors(u,y),y.crossVectors(v,u),v.normalize(),y.normalize();for(let x=0;x<=i;++x){let b=x/i*Math.PI*2,M=-t*Math.cos(b),I=t*Math.sin(b);d.x=m.x+(M*y.x+I*v.x),d.y=m.y+(M*y.y+I*v.y),d.z=m.z+(M*y.z+I*v.z),c.push(d.x,d.y,d.z),p.subVectors(d,m).normalize(),l.push(p.x,p.y,p.z),h.push(g/n),h.push(x/i)}}for(let g=1;g<=n;g++)for(let E=1;E<=i;E++){let x=(i+1)*(g-1)+(E-1),b=(i+1)*g+(E-1),M=(i+1)*g+E,I=(i+1)*(g-1)+E;o.push(x,b,I),o.push(b,M,I)}function _(g,E,x,b,M){let I=Math.cos(g),S=Math.sin(g),L=x/E*g,U=Math.cos(L);M.x=b*(2+U)*.5*I,M.y=b*(2+U)*S*.5,M.z=b*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ui=class r extends et{constructor(e=new Os(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new he,h=new R,d=[],p=[],m=[],f=[];function v(u){h=e.getPointAt(u/t,h);let y=a.normals[u],_=a.binormals[u];for(let g=0;g<=i;g++){let E=g/i*Math.PI*2,x=Math.sin(E),b=-Math.cos(E);c.x=b*y.x+x*_.x,c.y=b*y.y+x*_.y,c.z=b*y.z+x*_.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let u=0;u<t;u++)v(u);v(s===!1?t:0),(function(){for(let u=0;u<=t;u++)for(let y=0;y<=i;y++)l.x=u/t,l.y=y/i,m.push(l.x,l.y)})(),(function(){for(let u=1;u<=t;u++)for(let y=1;y<=i;y++){let _=(i+1)*(u-1)+(y-1),g=(i+1)*u+(y-1),E=(i+1)*u+y,x=(i+1)*(u-1)+y;f.push(_,g,x),f.push(g,E,x)}})()})(),this.setIndex(f),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(p,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Hs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},xo=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],p=d.start;for(let m=p,f=p+d.count;m<f;m+=3)for(let v=0;v<3;v++){let u=o.getX(m+v),y=o.getX(m+(v+1)%3);i.fromBufferAttribute(a,u),s.fromBufferAttribute(a,y),fc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),fc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function fc(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Dp=Object.freeze({__proto__:null,BoxGeometry:Ce,CapsuleGeometry:po,CircleGeometry:Vt,ConeGeometry:kt,CylinderGeometry:Ke,DodecahedronGeometry:xr,EdgesGeometry:mo,ExtrudeGeometry:ji,IcosahedronGeometry:qi,LatheGeometry:oi,OctahedronGeometry:Sr,PlaneGeometry:ln,PolyhedronGeometry:li,RingGeometry:Tr,ShapeGeometry:vo,SphereGeometry:mt,TetrahedronGeometry:_o,TorusGeometry:cn,TorusKnotGeometry:yo,TubeGeometry:ui,WireframeGeometry:xo});var lt=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Fs=class extends En{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Gs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qe=class extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Gs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function cs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function xd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Yi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mo=class extends Yi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case xl:s=e,o=2*t-n;break;case Ml:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xl:a=e,c=2*n-t;break;case Ml:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,f=(n-t)/(i-t),v=f*f,u=v*f,y=-p*u+2*p*v-p*f,_=(1+p)*u+(-1.5-2*p)*v+(-.5+p)*f+1,g=(-1-m)*u+(1.5+m)*v+.5*f,E=m*u-m*v;for(let x=0;x!==o;++x)s[x]=y*a[h+x]+_*a[l+x]+g*a[c+x]+E*a[d+x];return s}},bo=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),d=1-h;for(let p=0;p!==o;++p)s[p]=a[l+p]*d+a[c+p]*h;return s}},Eo=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Kt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case us:t=this.InterpolantFactoryMethodDiscrete;break;case ds:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return us;case this.InterpolantFactoryMethodLinear:return ds;case this.InterpolantFactoryMethodSmooth:return ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&xd(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ca,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,p=h+n;for(let m=0;m!==n;++m){let f=t[h+m];if(f!==t[d+m]||f!==t[p+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Kt.prototype.TimeBufferType=Float32Array,Kt.prototype.ValueBufferType=Float32Array,Kt.prototype.DefaultInterpolation=ds;var Qn=class extends Kt{};Qn.prototype.ValueTypeName="bool",Qn.prototype.ValueBufferType=Array,Qn.prototype.DefaultInterpolation=us,Qn.prototype.InterpolantFactoryMethodLinear=void 0,Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Kt{};So.prototype.ValueTypeName="color";var To=class extends Kt{};To.prototype.ValueTypeName="number";var wo=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)on.slerpFlat(s,0,a,l-o,a,l,c);return s}},mr=class extends Kt{InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion",mr.prototype.DefaultInterpolation=ds,mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Kt{};ei.prototype.ValueTypeName="string",ei.prototype.ValueBufferType=Array,ei.prototype.DefaultInterpolation=us,ei.prototype.InterpolantFactoryMethodLinear=void 0,ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Kt{};Ro.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let m=l[d],f=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null}}},Md=new Ao,Co=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},zs=class extends wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Oa=new We,gc=new R,vc=new R,Po=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(gc),vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vc),t.updateMatrixWorld(),Oa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Up=new We,Np=new R,Op=new R;var Lo=class extends Po{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hn=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Lo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rr=class extends wr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bp=new We,Hp=new We,Fp=new We;var zp=new R,Gp=new on,Vp=new R,kp=new R;var Wp=new R,Xp=new on,jp=new R,qp=new R;var Oo="\\[\\]\\.:\\/",bd=new RegExp("["+Oo+"]","g"),Ba="[^"+Oo+"]",Ed="[^"+Oo.replace("\\.","")+"]",Sd=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ba)+/(WCOD+)?/.source.replace("WCOD",Ed)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ba)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ba)+"$"),Td=["material","materials","bones","map"],rt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Td.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=class{constructor(r,e,t){let n=t||rt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray],rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yp=new Float32Array(1);var Zp=new he;var $p=new R,Kp=new R;var Jp=new R;var Qp=new R,em=new We,tm=new We;var nm=new R,im=new Le,rm=new Le;var sm=new R,am=new R,om=new R;var lm=new R,cm=new vr;var hm=new Jt;var um=new R;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var zn={coral:{id:"coral",name:"\u{1F334} \u73CA\u745A\u6D77\u7063\u74B0\u9053",subtitle:"\u6D77\u5CB8 S \u5F4E \xB7 \u8DE8\u6D77\u7ACB\u4EA4\u6A4B \xB7 \u96D9\u91CD\u9AEE\u593E",laps:2,halfWidth:10,skyColor:6010352,fogColor:10147061,fogNear:110,fogFar:360,roadColor:3093819,shoulderColorA:14870768,shoulderColorB:14251782,groundColor:15127459,waterColor:813972,waypoints:[[0,0,0],[0,0,-76],[38,0,-134],[108,0,-142],[168,0,-104],[172,0,-48],[126,0,-28],[126,0,-4],[168,0,22],[196,3.6,72],[146,7.6,108],[78,7.6,72],[24,2.2,42],[-26,0,74],[22,0,126],[92,0,118],[126,0,166],[64,0,198],[-14,0,168],[-62,0,104],[-42,0,42]],boostPadsS:[.09,.36,.62,.87],itemRowsS:[.05,.24,.46,.66,.84],ramps:[{sStart:.41,sEnd:.44,launchVy:11}],shortcutSpecs:[{sStart:.06,sEnd:.167,side:1,width:5.4,boost:!0}]},volcano:{id:"volcano",name:"\u{1F30B} \u706B\u5C71\u9AEE\u593E\u5F4E",subtitle:"\u4E09\u9023\u9AEE\u593E\u5F4E \xB7 \u7194\u5CA9\u98DB\u8E8D \xB7 \u6377\u5F91\u5929\u6A4B",laps:2,halfWidth:9.2,skyColor:2298898,fogColor:4005400,fogNear:90,fogFar:320,roadColor:2500134,shoulderColorA:14251782,shoulderColorB:1841431,groundColor:2826526,waterColor:12730636,waypoints:[[0,0,0],[0,0,-72],[48,0,-128],[112,0,-132],[130,0,-96],[78,0,-68],[74,0,-40],[124,0,-24],[172,0,-6],[174,0,36],[124,0,50],[122,0,76],[168,0,102],[126,5.6,144],[68,1.4,164],[18,0,120],[-26,0,158],[-86,0,136],[-98,0,74],[-52,0,44],[-32,0,26]],boostPadsS:[.11,.44,.69,.9],itemRowsS:[.08,.27,.49,.7,.88],ramps:[{sStart:.56,sEnd:.6,launchVy:14.5}],shortcutSpecs:[{sStart:.307,sEnd:.5,side:1,width:5,boost:!0}]},sakura:{id:"sakura",name:"\u{1F338} \u6AFB\u82B1\u96D9\u9023\u9AEE\u593E",subtitle:"8\u5B57\u7ACB\u4EA4\u6A4B \xB7 \u56DB\u9023 S \u5F4E \xB7 \u96D9\u9023\u9AEE\u593E",laps:2,halfWidth:9.4,skyColor:9356796,fogColor:13624055,fogNear:105,fogFar:360,roadColor:3621201,shoulderColorA:16020150,shoulderColorB:16317180,groundColor:5078079,waterColor:1929125,waypoints:[[0,0,0],[0,0,-76],[52,0,-134],[124,0,-124],[118,0,-76],[74,0,-60],[82,0,-32],[142,0,-34],[204,0,-82],[246,0,-30],[214,3.5,28],[152,7.6,56],[88,7.2,34],[38,1.8,66],[82,0,114],[148,0,98],[182,0,146],[118,0,182],[54,0,144],[-6,0,168],[-68,0,126],[-76,0,58],[-36,0,26]],boostPadsS:[.08,.34,.59,.84],itemRowsS:[.06,.22,.43,.65,.85],ramps:[{sStart:.47,sEnd:.51,launchVy:13.5}],shortcutSpecs:[{sStart:.153,sEnd:.333,side:-1,width:5.2,boost:!0}]},neon:{id:"neon",name:"\u{1F303} \u9713\u8679\u90FD\u6703\u9AD8\u901F",subtitle:"\u9AD8\u67B6\u8FF4\u65CB \xB7 \u9023\u7E8C\u76F4\u89D2\u7529\u5C3E \xB7 \u96D9\u8DF3\u53F0",laps:2,halfWidth:9.4,skyColor:988970,fogColor:1973067,fogNear:90,fogFar:320,roadColor:1976635,shoulderColorA:2282478,shoulderColorB:15235577,groundColor:988970,waterColor:3223169,waypoints:[[0,0,0],[0,0,-94],[66,0,-138],[154,0,-138],[172,4.2,-78],[226,7.6,-36],[228,4,28],[172,0,52],[164,0,108],[216,0,128],[208,0,166],[168,0,186],[98,4.5,164],[42,0,144],[-14,0,158],[-68,0,118],[-38,0,66],[-64,0,26]],boostPadsS:[.07,.27,.49,.7,.9],itemRowsS:[.06,.21,.42,.63,.85],ramps:[{sStart:.28,sEnd:.32,launchVy:13.5},{sStart:.69,sEnd:.73,launchVy:13.5}],shortcutSpecs:[{sStart:.733,sEnd:.907,side:1,width:5.2,boost:!0}]}};function Bo(r){let e=zn[r]||zn.coral,t=e.waypoints.map(([x,b,M])=>new R(x,b,M)),n=new Gt(t,!0,"centripetal"),i=900,s=[],a=1/0,o=-1/0,c=1/0,l=-1/0;for(let x=0;x<i;x++){let b=x/i,M=n.getPointAt(b);M.y<0&&(M.y=0);let I=n.getTangentAt(b).normalize(),S=new R(-I.z,0,I.x).normalize();M.x<a&&(a=M.x),M.x>o&&(o=M.x),M.z<c&&(c=M.z),M.z>l&&(l=M.z),s.push({idx:x,s:b,point:M,tangent:I,normal:S,halfWidth:e.halfWidth,curvature:0})}for(let x=0;x<i;x++){let b=s[(x-4+i)%i],M=s[(x+4)%i],I=b.tangent.x*M.tangent.z-b.tangent.z*M.tangent.x,S=ft.clamp(b.tangent.dot(M.tangent),-1,1),L=Math.acos(S);s[x].curvature=(I>=0?1:-1)*L}let h=n.getLength(),d=e.boostPadsS.map(x=>{let b=Math.floor(x*i)%i,M=s[b];return{s:x,idx:b,pos:M.point.clone(),tangent:M.tangent.clone(),normal:M.normal.clone(),radius:4}}),p=[];e.itemRowsS&&e.itemRowsS.forEach(x=>{let b=Math.floor(x*i)%i,M=s[b];[-3.6,0,3.6].forEach((I,S)=>{let L=M.point.clone().addScaledVector(M.normal,I);L.y+=1.05,p.push({id:`ib_${b}_${S}`,s:x,pos:L,respawnTimer:0,active:!0})})});let m=22,f={minX:a-m,maxX:o+m,minZ:c-m,maxZ:l+m,spanX:o-a+m*2,spanZ:l-c+m*2};function v(x,b,M=-1){let I=0,S=1/0;if(M>=0&&M<i){for(let J=-55;J<=55;J++){let pe=(M+J+i)%i,te=s[pe].point,X=x-te.x,K=b-te.z,j=X*X+K*K;j<S&&(S=j,I=pe)}if(S>400){S=1/0;for(let J=0;J<i;J++){let pe=s[J].point,te=x-pe.x,X=b-pe.z,K=te*te+X*X;K<S&&(S=K,I=J)}}}else for(let G=0;G<i;G++){let J=s[G].point,pe=x-J.x,te=b-J.z,X=pe*pe+te*te;X<S&&(S=X,I=G)}let L=s[I],U=x-L.point.x,T=b-L.point.z,z=U*L.normal.x+T*L.normal.z;return{idx:I,s:L.s,point:L.point,tangent:L.tangent,normal:L.normal,lateral:z,distSq:S,halfWidth:L.halfWidth,height:L.point.y,curvature:L.curvature}}let u=(e.shortcutSpecs||[]).map(x=>{let b=Math.floor(x.sStart*i)%i,M=Math.floor(x.sEnd*i)%i,I=s[b],S=s[M],L=I.point.clone().addScaledVector(I.normal,x.side*(I.halfWidth-1.2)),U=S.point.clone().addScaledVector(S.normal,x.side*(S.halfWidth-1.2));return L.y+=.05,U.y+=.05,{start:L,end:U,width:x.width||4.8,boost:!!x.boost}});function y(x,b,M){let I=x.end.x-x.start.x,S=x.end.z-x.start.z,L=I*I+S*S;if(L<.01)return null;let U=Math.sqrt(L),T=I/U,z=S/U,G=-z,J=T,pe=b-x.start.x,te=M-x.start.z,X=(pe*I+te*S)/L,K=pe*G+te*J;return{sc:x,t:X,lateral:K,tx:T,tz:z,nx:G,nz:J,len:U}}function _(x,b,M=-1){if(u.length===0)return null;if(M>=0&&M<u.length){let I=y(u[M],x,b);return I&&(I.idx=M),I}for(let I=0;I<u.length;I++){let S=y(u[I],x,b);if(S&&S.t>=-.02&&S.t<=1.02&&Math.abs(S.lateral)<=S.sc.width*.58)return S.idx=I,S}return null}function g(x,b){let M=_(x,b,-1);return M?M.sc:null}function E(x,b=4){let M=Math.floor(x/2),I=x%2,L=((-.012-M*.013)%1+1)%1,U=Math.floor(L*i)%i,T=s[U],z=(I===0?-2.4:2.4)*(b>4?.9:1),G=T.point.clone().addScaledVector(T.normal,z),J=Math.atan2(T.tangent.x,T.tangent.z);return{pos:G,yaw:J,idx:U,s:L}}return{cfg:e,curve:n,samples:s,sampleCount:i,totalLength:h,boostPads:d,itemBoxes:p,shortcuts:u,bounds:f,projectPoint:v,getShortcutInfo:_,isOnShortcut:g,getStartTransform:E}}var tt={baseMaxSpeed:31.5,accel:27,brakeDecel:38,drag:.985,steerRate:1.34,driftSteerRate:2.35,driftGripRate:2.65,driftCounterGripRate:1.75,normalGripRate:11.5,maxSlipRad:.78,miniTurboSpeedBonus:9,miniTurboDuration:1,nitroSpeedBonus:12.5,nitroDuration:2.4,teamNitroSpeedBonus:14.8,teamNitroDuration:3.2,boostPadSpeedBonus:11.5,boostPadDuration:1.15,gravity:32};function Ho(r){for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r}function Fc(r,e,t){return r+Ho(e-r)*Math.min(1,Math.max(0,t))}function Ar({id:r,name:e,kartId:t="formula",isPlayer:n=!1,isAI:i=!1,color:s=3718648,accentColor:a=16707722,startTransform:o,skill:c=1,mode:l="speed",team:h=null}){return{id:r,name:e,kartId:t,isPlayer:n,isAI:i,color:s,accentColor:a,skill:c,mode:l,team:h,pos:o.pos.clone(),vel:new R,yaw:o.yaw,moveYaw:o.yaw,vy:0,grounded:!0,speed:0,steerInput:0,smoothSteer:0,brakeHeld:!1,driftHeld:!1,isDrifting:!1,driftDir:0,driftCharge:0,driftTime:0,slipAngle:0,wheelSpin:0,wheelSteer:0,nitroGauge:0,nitroQueue:l==="speed"?["normal"]:[],nitroSlots:l==="speed"?1:0,itemSlots:[],miniTurboWindow:0,miniTurboTimer:0,nitroTimer:0,isTeamNitro:!1,boostPadTimer:0,shieldTimer:0,spinTimer:0,bubbleTimer:0,invulnTimer:0,trackIdx:o.idx,s:o.s,lastS:o.s,checkpointMask:0,lap:1,finished:!1,finishTimeMs:0,totalProgress:o.s,rank:1,onRampBoosted:!1,_activeShortcut:-1}}function Fo(r){return r.miniTurboWindow<=0?!1:(r.miniTurboWindow=0,r.miniTurboTimer=tt.miniTurboDuration,r.speed=Math.max(r.speed,tt.baseMaxSpeed*r.skill+tt.miniTurboSpeedBonus*.75),!0)}function $i(r,e="normal"){let t=e==="team";r.isTeamNitro=t,r.nitroTimer=t?tt.teamNitroDuration:tt.nitroDuration;let n=t?tt.teamNitroSpeedBonus:tt.nitroSpeedBonus;return r.speed=Math.max(r.speed,tt.baseMaxSpeed*r.skill+n*.7),!0}function zc(r,e){let t=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.pos.copy(t.point),r.pos.y+=.35,r.yaw=Math.atan2(t.tangent.x,t.tangent.z),r.moveYaw=r.yaw,r.vel.set(0,0,0),r.vy=0,r.grounded=!0,r.speed=12,r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0,r.slipAngle=0,r._activeShortcut=-1,r.spinTimer=0,r.bubbleTimer=0,r.invulnTimer=1}function Gc(r,e,t,n={}){let{autoMiniTurbo:i=!1,raceStarted:s=!1,totalLaps:a=2,elapsedMs:o=0,onEvent:c}=n;if(r.miniTurboWindow>0&&(r.miniTurboWindow=Math.max(0,r.miniTurboWindow-t)),r.miniTurboTimer>0&&(r.miniTurboTimer=Math.max(0,r.miniTurboTimer-t)),r.nitroTimer>0&&(r.nitroTimer=Math.max(0,r.nitroTimer-t),r.nitroTimer===0&&(r.isTeamNitro=!1)),r.boostPadTimer>0&&(r.boostPadTimer=Math.max(0,r.boostPadTimer-t)),r.shieldTimer>0&&(r.shieldTimer=Math.max(0,r.shieldTimer-t)),r.invulnTimer>0&&(r.invulnTimer=Math.max(0,r.invulnTimer-t)),!s){r.speed=0;return}let l=r.spinTimer>0,h=r.bubbleTimer>0;l&&(r.spinTimer=Math.max(0,r.spinTimer-t),r.slipAngle+=t*14,r.speed*=Math.pow(.2,t),r.isDrifting=!1),h&&(r.bubbleTimer=Math.max(0,r.bubbleTimer-t),r.speed*=Math.pow(.35,t),r.isDrifting=!1);let d=tt.baseMaxSpeed*(r.isAI?r.skill:1);if(r.nitroTimer>0?d+=r.isTeamNitro?tt.teamNitroSpeedBonus:tt.nitroSpeedBonus:r.boostPadTimer>0?d+=tt.boostPadSpeedBonus:r.miniTurboTimer>0&&(d+=tt.miniTurboSpeedBonus),r.isDrifting&&(d*=.94),h&&(d*=.45),!l&&!h)if(r.brakeHeld)r.speed=Math.max(-8,r.speed-tt.brakeDecel*t);else{let x=r.nitroTimer>0?tt.accel*1.45:tt.accel;r.speed<d?r.speed=Math.min(d,r.speed+x*t):r.speed=ft.lerp(r.speed,d,Math.min(1,t*3.2))}let p=ft.clamp(r.steerInput,-1,1),m=r.isAI?16:12;if(r.smoothSteer=ft.lerp(r.smoothSteer,p,Math.min(1,t*m)),r.wheelSteer=ft.lerp(r.wheelSteer,r.smoothSteer*.48,Math.min(1,t*14)),!l&&!h&&(r.driftHeld&&r.speed>13&&r.grounded?!r.isDrifting&&Math.abs(p)>.12&&(r.isDrifting=!0,r.driftDir=p>0?1:-1,r.driftCharge=0,r.driftTime=0,r.yaw-=r.driftDir*.11):r.isDrifting&&(r.driftCharge>=.22&&(r.miniTurboWindow=1.35,i||r.isAI?Fo(r)&&c&&c("miniTurbo",r):c&&c("miniTurboReady",r)),r.isDrifting=!1,r.driftDir=0,r.driftCharge=0,r.driftTime=0)),!l){let x=ft.clamp(.48+Math.abs(r.speed)/tt.baseMaxSpeed*.46,.48,.94);if(r.isDrifting){r.driftTime+=t;let b=r.smoothSteer*r.driftDir,M;b>=0?M=(.76+.54*b)*r.driftDir:M=(.3+.42*b)*r.driftDir,r.yaw-=M*tt.driftSteerRate*x*t;let I=b<-.15?tt.driftCounterGripRate:tt.driftGripRate;r.moveYaw=Fc(r.moveYaw,r.yaw,t*I);let S=Ho(r.yaw-r.moveYaw);Math.abs(S)>tt.maxSlipRad&&(r.moveYaw=r.yaw-Math.sign(S)*tt.maxSlipRad);let L=Ho(r.yaw-r.moveYaw);r.slipAngle=ft.lerp(r.slipAngle,L*.32-r.driftDir*.12,Math.min(1,t*11));let U=Math.min(.45,Math.abs(L)*.75),T=.68+Math.abs(p)*.25+U;if(r.driftCharge=Math.min(1,r.driftCharge+T*t),r.mode==="speed"){let z=(26+Math.abs(p)*12+U*26)*t;r.nitroQueue.length<2&&(r.nitroGauge+=z,r.nitroGauge>=100&&(r.nitroGauge-=100,r.nitroQueue.push("normal"),r.nitroSlots=r.nitroQueue.length,c&&c("nitroEarned",r))),r.team&&c&&c("teamDriftCharge",r,z*.72)}}else r.yaw-=r.smoothSteer*tt.steerRate*x*t,r.moveYaw=Fc(r.moveYaw,r.yaw,t*tt.normalGripRate),r.slipAngle=ft.lerp(r.slipAngle,0,Math.min(1,t*12))}let f=Math.sin(r.moveYaw)*r.speed,v=Math.cos(r.moveYaw)*r.speed;r.pos.x+=f*t,r.pos.z+=v*t,r.wheelSpin+=r.speed*t*1.4;let u=e.projectPoint(r.pos.x,r.pos.z,r.trackIdx);r.trackIdx=u.idx;let y=e.getShortcutInfo(r.pos.x,r.pos.z,r._activeShortcut);r._activeShortcut>=0?(!y||y.t<-.02||y.t>1.02)&&(r._activeShortcut=-1,y=null):y&&(r._activeShortcut=y.idx);let _=y?y.sc.start.y+(y.sc.end.y-y.sc.start.y)*ft.clamp(y.t,0,1):u.height;if(e.cfg.ramps&&e.cfg.ramps.length>0)for(let x of e.cfg.ramps)u.s>=x.sStart&&u.s<=x.sEnd&&r.grounded&&r.speed>20&&!r.onRampBoosted?(r.vy=x.launchVy,r.grounded=!1,r.onRampBoosted=!0,r.boostPadTimer=Math.max(r.boostPadTimer,.9),c&&c("rampJump",r)):(u.s<x.sStart||u.s>x.sEnd+.04)&&(r.onRampBoosted=!1);if(!r.grounded||r.pos.y>_+.05?(r.vy-=tt.gravity*t,r.pos.y+=r.vy*t,r.pos.y<=_&&(r.pos.y=_,r.vy=0,r.grounded=!0)):(r.pos.y=ft.lerp(r.pos.y,_,Math.min(1,t*18)),r.vy=0,r.grounded=!0),y){let x=y.sc.width*.5-.75;if(Math.abs(y.lateral)>x){let b=y.lateral>0?1:-1,M=Math.abs(y.lateral)-x;r.pos.x-=y.nx*b*M,r.pos.z-=y.nz*b*M,r.speed*=Math.pow(.75,t*4);let S=Math.atan2(y.tx,y.tz)-r.yaw;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;r.yaw+=S*Math.min(1,t*3.5)}}else{let x=u.halfWidth-.95;if(Math.abs(u.lateral)>x){let b=u.lateral>0?1:-1,M=Math.abs(u.lateral)-x;r.pos.x-=u.normal.x*b*M,r.pos.z-=u.normal.z*b*M,r.speed*=Math.pow(.75,t*4);let S=Math.atan2(u.tangent.x,u.tangent.z)-r.yaw;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;r.yaw+=S*Math.min(1,t*3.5)}}for(let x of e.boostPads){let b=r.pos.x-x.pos.x,M=r.pos.z-x.pos.z;b*b+M*M<x.radius*x.radius&&r.grounded&&r.boostPadTimer<.85&&(r.boostPadTimer=tt.boostPadDuration,r.speed=Math.max(r.speed,tt.baseMaxSpeed+tt.boostPadSpeedBonus*.8),r.mode==="speed"&&r.nitroSlots<2&&(r.nitroGauge=Math.min(100,r.nitroGauge+25)),c&&c("boostPad",r))}let g=r.lastS,E=u.s;E>=.2&&E<=.35&&(r.checkpointMask|=1),E>=.45&&E<=.6&&(r.checkpointMask|=2),E>=.7&&E<=.85&&(r.checkpointMask|=4),g>.85&&E<.15&&(r.checkpointMask&7)===7&&(r.checkpointMask=0,r.finished||(r.lap>=a?(r.finished=!0,r.finishTimeMs=o,r.lap=a,c&&c("finish",r)):(r.lap+=1,c&&c("lap",r)))),r.lastS=E,r.s=E,r.totalProgress=r.finished?a+10-r.finishTimeMs*1e-5:r.lap-1+E}function Vc(r){for(let n=0;n<r.length;n++)for(let i=n+1;i<r.length;i++){let s=r[n],a=r[i],o=a.pos.x-s.pos.x,c=a.pos.z-s.pos.z,l=o*o+c*c;if(l>1e-4&&l<4.2025&&Math.abs(s.pos.y-a.pos.y)<1.8){let h=Math.sqrt(l),d=(2.05-h)*.5,p=o/h,m=c/h;s.pos.x-=p*d,s.pos.z-=m*d,a.pos.x+=p*d,a.pos.z+=m*d}}}var zo={banana:{id:"banana",icon:"\u{1F34C}",name:"\u9999\u8549\u76AE"},missile:{id:"missile",icon:"\u{1F680}",name:"\u8FFD\u8E64\u98DB\u5F48"},bubble:{id:"bubble",icon:"\u{1FAE7}",name:"\u6C34\u6CE1"},shield:{id:"shield",icon:"\u{1F6E1}\uFE0F",name:"\u8B77\u76FE"},nitro:{id:"nitro",icon:"\u26A1",name:"\u6C2E\u6C23\u52A0\u901F"}},wd=["banana","shield","nitro","bubble"],Rd=["missile","nitro","bubble","shield","banana"];function Ad(r,e){let t=r<=Math.ceil(e/2)?wd:Rd;return t[Math.floor(Math.random()*t.length)]}function kc(){return{hazards:[],projectiles:[],nextId:1}}function Wc(r,e,t,n){for(let i of r.itemBoxes){if(!i.active){i.respawnTimer-=t,i.respawnTimer<=0&&(i.active=!0);continue}for(let s of e){if(s.mode!=="item"||s.finished)continue;let a=s.pos.x-i.pos.x,o=s.pos.z-i.pos.z,c=s.pos.y+.8-i.pos.y;if(a*a+o*o<4.2&&Math.abs(c)<2.4){if(i.active=!1,i.respawnTimer=4,s.itemSlots.length<2){let l=Ad(s.rank,e.length);s.itemSlots.push(l),n&&n("itemPickup",s,l)}break}}}}function js(r,e,t,n=0,i){if(e.mode!=="item"||e.itemSlots.length===0)return!1;let s=Math.min(n,e.itemSlots.length-1),a=e.itemSlots.splice(s,1)[0];if(!a)return!1;if(a==="nitro")return $i(e),i&&i("nitro",e),!0;if(a==="shield")return e.shieldTimer=4,i&&i("shield",e),!0;if(a==="banana"){let o=-Math.sin(e.yaw)*2.6,c=-Math.cos(e.yaw)*2.6;return r.hazards.push({id:r.nextId++,type:"banana",ownerId:e.id,pos:new R(e.pos.x+o,e.pos.y+.35,e.pos.z+c),ttl:22,graceTimer:.4}),i&&i("itemUse",e,a),!0}if(a==="missile"){let o=[...t].filter(d=>d.id!==e.id&&!d.finished&&!(d.team&&e.team&&d.team===e.team)),c=o.find(d=>d.rank===e.rank-1)||o[0]||null,l=Math.sin(e.yaw)*2.2,h=Math.cos(e.yaw)*2.2;return r.projectiles.push({id:r.nextId++,type:"missile",ownerId:e.id,targetId:c?c.id:null,pos:new R(e.pos.x+l,e.pos.y+.85,e.pos.z+h),yaw:e.yaw,speed:72,ttl:4.5}),i&&i("itemUse",e,a),!0}if(a==="bubble"){let c=[...t].filter(l=>l.id!==e.id&&!l.finished&&!(l.team&&e.team&&l.team===e.team)).sort((l,h)=>l.rank-h.rank)[0];return c&&(c.shieldTimer>0?(c.shieldTimer=0,i&&i("shieldBlock",c)):c.invulnTimer<=0&&(c.bubbleTimer=1.75,c.invulnTimer=1,i&&i("bubbleHit",c,e))),i&&i("itemUse",e,a),!0}return!1}function Xc(r,e,t,n){for(let i=r.hazards.length-1;i>=0;i--){let s=r.hazards[i];if(s.ttl-=t,s.graceTimer>0&&(s.graceTimer-=t),s.ttl<=0){r.hazards.splice(i,1);continue}let a=!1;for(let o of e){if(o.id===s.ownerId&&s.graceTimer>0||o.finished)continue;let c=o.pos.x-s.pos.x,l=o.pos.z-s.pos.z;if(c*c+l*l<2.6&&Math.abs(o.pos.y-s.pos.y)<1.8){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.15,o.invulnTimer=1.2,n&&n("hit",o)),r.hazards.splice(i,1),a=!0;break}}}for(let i=r.projectiles.length-1;i>=0;i--){let s=r.projectiles[i];if(s.ttl-=t,s.ttl<=0){r.projectiles.splice(i,1);continue}let a=e.find(o=>o.id===s.targetId&&!o.finished);if(a){let o=a.pos.x-s.pos.x,c=a.pos.z-s.pos.z,h=Math.atan2(o,c)-s.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;s.yaw+=ft.clamp(h,-4.5*t,4.5*t),s.pos.y=ft.lerp(s.pos.y,a.pos.y+.85,Math.min(1,t*8))}s.pos.x+=Math.sin(s.yaw)*s.speed*t,s.pos.z+=Math.cos(s.yaw)*s.speed*t;for(let o of e){if(o.id===s.ownerId||o.finished)continue;let c=o.pos.x-s.pos.x,l=o.pos.z-s.pos.z;if(c*c+l*l<3.4&&Math.abs(o.pos.y-s.pos.y)<2.2){o.shieldTimer>0?(o.shieldTimer=0,n&&n("shieldBlock",o)):o.invulnTimer<=0&&(o.spinTimer=1.3,o.invulnTimer=1.4,n&&n("hit",o)),r.projectiles.splice(i,1);break}}}}var mi=[{id:"ai_1",name:"\u9583\u96FB\u963F\u8C6A",kartId:"formula",color:16007006,accent:16707722,skill:.99,lane:-2.2},{id:"ai_2",name:"\u6F02\u79FB\u5C0F\u8FA3\u6912",kartId:"banana",color:16436245,accent:3718648,skill:.96,lane:2.2},{id:"ai_3",name:"\u706B\u5C71\u767C\u53D4",kartId:"buggy",color:16347926,accent:16638023,skill:.93,lane:-.8},{id:"ai_4",name:"\u6D77\u7063\u54AA\u54AA",kartId:"bathtub",color:16317180,accent:3718648,skill:.9,lane:1.5},{id:"ai_5",name:"\u6975\u901F\u963F\u54F2",kartId:"formula",color:6514417,accent:16498468,skill:1.01,lane:.5},{id:"ai_6",name:"\u73CA\u745A\u5C0F\u6A58",kartId:"buggy",color:1357990,accent:16638023,skill:.94,lane:-1.6},{id:"ai_7",name:"\u9713\u8679\u51F1\u8482",kartId:"banana",color:15485081,accent:6809849,skill:.97,lane:1.8},{id:"ai_8",name:"\u6D6A\u82B1\u963F\u5B8F",kartId:"bathtub",color:440020,accent:16707722,skill:.91,lane:-.3},{id:"ai_9",name:"\u6AFB\u82B1\u5C0F\u96E8",kartId:"formula",color:11032055,accent:16639626,skill:.95,lane:1}];function jc(r,e,t,n,i,s){if(!r.isAI||r.finished)return;let a=Math.round(14+r.speed*.22),o=(r.trackIdx+a)%e.sampleCount,c=e.samples[o],l=r._laneOffset||0,h=c.point.clone().addScaledVector(c.normal,l);if(t&&t.hazards.length>0)for(let _ of t.hazards){let g=_.pos.x-r.pos.x,E=_.pos.z-r.pos.z;if(g*g+E*E<64){let b=Math.cos(r.yaw),M=-Math.sin(r.yaw),I=g*b+E*M;h.addScaledVector(c.normal,I>0?-3:3);break}}let d=h.x-r.pos.x,p=h.z-r.pos.z,f=Math.atan2(d,p)-r.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;let v=ft.clamp(-f*2.2,-1,1);r.steerInput=v;let u=(r.trackIdx+10)%e.sampleCount,y=Math.abs(e.samples[u].curvature);if(r.driftHeld=y>.14&&Math.abs(v)>.35&&r.speed>24,r.brakeHeld=!1,r.mode==="speed"&&r.nitroSlots>0&&r.nitroTimer<=0&&y<.08){let _=r.nitroQueue&&r.nitroQueue.length>0?r.nitroQueue.shift():"normal";r.nitroSlots=r.nitroQueue?r.nitroQueue.length:Math.max(0,r.nitroSlots-1),$i(r,_),s&&s("nitro",r)}r.mode==="item"&&r.itemSlots.length>0&&(r._aiItemCooldown=(r._aiItemCooldown||0)-i,r._aiItemCooldown<=0&&(r._aiItemCooldown=1.2+Math.random()*1.8,js(t,r,n,0,s)))}var qc=[{id:"formula",name:"\u70C8\u7130 F1 \u5EE0\u8ECA",icon:"\u{1F3CE}\uFE0F",tag:"\u78B3\u7E96\u5C3E\u7FFC \xB7 \u6975\u81F4\u6D41\u7DDA",price:0,color:14427686,accent:1976635},{id:"buggy",name:"\u6C99\u7058\u8D8A\u91CE\u5409\u666E",icon:"\u{1F699}",tag:"\u9632\u6EFE\u7C60 \xB7 \u8D8A\u91CE\u5927\u80CE",price:1500,color:14251782,accent:3359061},{id:"banana",name:"\u9EC3\u91D1\u9999\u8549\u8D85\u8DD1",icon:"\u{1F34C}",tag:"\u9AD8\u5149\u70E4\u6F06 \xB7 \u60E1\u641E\u92FC\u7BA1\u5E95\u76E4",price:3500,color:16436245,accent:7421714},{id:"bathtub",name:"\u7687\u5BB6\u6309\u6469\u6D74\u7F38\u8ECA",icon:"\u{1F6C1}",tag:"\u9676\u74F7\u91C9\u9762 \xB7 \u9285\u88FD\u84EE\u84EC\u982D",price:6800,color:16317180,accent:3718648}];function It(r){return qc.find(e=>e.id===r)||qc[0]}var Gn=new lt({color:6583435,metalness:.82,roughness:.26}),Go=new lt({color:1976635,metalness:.72,roughness:.35}),Cr=new lt({color:15857145,metalness:.96,roughness:.1}),Lt=new lt({color:1579035,metalness:.35,roughness:.42}),Cd=new lt({color:1120295,metalness:.06,roughness:.88}),Yc=new lt({color:2042167,metalness:.05,roughness:.82}),Pd=new lt({color:14870768,metalness:.9,roughness:.18}),Ld=new Tn({color:593174,metalness:.25,roughness:.06,clearcoat:1}),qs=new lt({color:988970,roughness:.78,metalness:.1}),Id=new lt({color:16317180,roughness:.55}),Zc=new Ze({color:16707722}),Dd=new Ze({color:15680580}),Ud=new Ze({color:198418});function $c(r,e,t,n=!1,i=1){let s=new nt,a=new nt;s.add(a);let o=r*.58,c=e*.5,l=[new he(o*.92,-c*.88),new he(r*.86,-c),new he(r,-c*.72),new he(r,c*.72),new he(r*.86,c),new he(o*.92,c*.88)],h=new oi(l,28);h.rotateZ(Math.PI/2);let d=new oe(h,Cd);a.add(d);let p=new cn(r*.76,r*.03,8,28);p.rotateY(Math.PI/2);let m=new oe(p,Yc);if(m.position.x=i*(c*.86),a.add(m),n){let L=new Ce(e*.74,.055,.11);for(let U=0;U<12;U++){let T=U/12*Math.PI*2,z=new oe(L,Yc);z.position.set(0,Math.cos(T)*(r+.015),Math.sin(T)*(r+.015)),z.rotation.x=T,a.add(z)}}let f=new Ke(o,o*.95,e*.74,22,1,!0);f.rotateZ(Math.PI/2),a.add(new oe(f,Go));let v=new cn(o,.032,10,24);v.rotateY(Math.PI/2);let u=new oe(v,Cr);u.position.x=i*(c*.72),a.add(u);let y=i*(c*.56),_=new Ce(.038,o*1.72,.065);for(let L=0;L<5;L++){let U=new oe(_,Pd);U.position.x=y,U.rotation.x=L*Math.PI/5,a.add(U)}let g=new Ke(o*.28,o*.32,.06,14);g.rotateZ(Math.PI/2);let E=new oe(g,Cr);E.position.x=i*(c*.62),a.add(E);let x=-i*(c*.36),b=new Ke(o*.72,o*.72,.025,18);b.rotateZ(Math.PI/2);let M=new oe(b,Gn);M.position.x=x,a.add(M);let I=new lt({color:t,metalness:.45,roughness:.32}),S=new oe(new Ce(.08,o*.44,o*.34),I);return S.position.set(x,o*.28,-o*.28),s.add(S),{pivot:s,tire:a}}function Nd(){let r=new nt,e=new oe(new Ce(.56,.09,.48),qs);e.position.set(0,.05,.02),r.add(e);let t=new oe(new Ce(.52,.54,.1),qs);t.position.set(0,.3,-.22),t.rotation.x=-.2,r.add(t);let n=new oe(new Ce(.3,.18,.09),qs);return n.position.set(0,.62,-.28),n.rotation.x=-.12,r.add(n),[-.26,.26].forEach(i=>{let s=new oe(new Ce(.08,.32,.36),qs);s.position.set(i,.19,-.02),r.add(s)}),r}function Ys(r){let e=new nt,t=new lt({color:r,roughness:.52}),n=new Tn({color:r,metalness:.28,roughness:.14,clearcoat:1,clearcoatRoughness:.06}),i=Nd();i.position.set(0,-.04,-.02),e.add(i);let s=new oe(new Ke(.21,.24,.42,14),t);s.position.set(0,.24,0),s.rotation.x=.08,e.add(s),[-.23,.23].forEach((l,h)=>{let d=new oe(new mt(.095,10,10),t);d.position.set(l,.39,.02),e.add(d);let p=new oe(new Ke(.055,.048,.36,10),t);p.position.set(l*.85,.36,.2),p.rotation.x=Math.PI*.44,p.rotation.z=h===0?-.18:.18,e.add(p);let m=new oe(new mt(.062,10,10),Id);m.position.set(l*.68,.34,.37),e.add(m)});let a=new oe(new mt(.32,22,18),n);a.position.set(0,.66,.01),a.scale.set(.96,1.02,1.05),e.add(a);let o=new oe(new Ce(.28,.05,.14),Lt);o.position.set(0,.78,-.28),o.rotation.x=.25,e.add(o);let c=new oe(new mt(.335,18,12,-Math.PI*.34,Math.PI*.68,Math.PI*.3,Math.PI*.28),Ld);return c.position.set(0,.66,.02),c.rotation.y=Math.PI*.5,e.add(c),e}function Zs(r=.82,e=.34){let t=new nt,n=new oe(new Ke(.032,.038,.44,10),Gn);n.position.set(0,r-.16,e+.14),n.rotation.x=-.62,t.add(n);let i=new oe(new cn(.16,.028,10,20),Lt);i.position.set(0,r,e),i.rotation.x=-.45,t.add(i);let s=new oe(new Ke(.055,.055,.04,12),Go);return s.position.set(0,r,e),s.rotation.x=Math.PI/2-.45,t.add(s),t}function Od(r,e,t=!1){let n=new oe(new Ce(.96,.09,2.04),Lt);n.position.y=.24,r.add(n);let i=new Ke(.042,.042,1.68,10);i.rotateX(Math.PI/2),[-.54,.54].forEach(f=>{let v=new oe(i,Gn);v.position.set(f,.28,0),r.add(v)});let s=new Ke(.028,.028,.62,8);s.rotateZ(Math.PI/2),[-1,1].forEach(f=>{[.82,-.82].forEach(v=>{let u=new oe(s,Go);u.position.set(f*.54,.34,v),r.add(u);let y=new oe(s,Gn);y.position.set(f*.54,.26,v),r.add(y)})});let a=new Ke(.068,.078,.58,14);a.rotateX(Math.PI/2);let o=new Vt(.052,12);o.rotateY(Math.PI),[-.3,.3].forEach(f=>{let v=new oe(a,Cr);v.position.set(f,.4,-1.24),r.add(v);let u=new oe(o,Ud);u.position.set(f,.4,-1.535),r.add(u)});let c=t?.41:.34,l=t?.45:.37,h=t?.34:.28,d=t?.4:.34,p=[[-.86,c,.82,!0,c,h,-1],[.86,c,.82,!0,c,h,1],[-.9,l,-.82,!1,l,d,-1],[.9,l,-.82,!1,l,d,1]],m=[];return p.forEach(([f,v,u,y,_,g,E])=>{let{pivot:x,tire:b}=$c(_,g,e,t,E);x.position.set(f,v,u),r.add(x),m.push({pivot:x,wMesh:b,isFront:y})}),m}function Pr(r,e=3718648){let t=It(r),n=new nt,i=new oe(new Vt(1.48,24),new Ze({color:0,transparent:!0,opacity:.34,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.04,n.add(i);let s=new nt;n.add(s);let a=t.id==="buggy",o=Od(s,t.id==="formula"?15680580:t.color,a),c=new Tn({color:t.id==="formula"&&e!==3718648?e:t.color,metalness:t.id==="formula"?.42:.16,roughness:.18,clearcoat:1,clearcoatRoughness:.06});if(t.id==="formula"){let v=new ci;v.moveTo(-1.18,.28),v.lineTo(.85,.28),v.quadraticCurveTo(1.52,.3,1.72,.36),v.lineTo(1.66,.46),v.quadraticCurveTo(1.05,.58,.52,.62),v.lineTo(.15,.56),v.lineTo(-.35,.56),v.lineTo(-.55,.88),v.quadraticCurveTo(-.88,.86,-1.16,.56),v.closePath();let u=new ji(v,{depth:.68,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:3});u.center(),u.rotateY(-Math.PI/2);let y=new oe(u,c);y.position.set(0,.54,.14),s.add(y),[-.5,.5].forEach((I,S)=>{let L=new oe(new Ce(.28,.28,1.05),c);L.position.set(I,.44,-.08),s.add(L);let U=new oe(new Ce(.24,.22,.06),Lt);U.position.set(I,.44,.46),s.add(U);let T=new oe(new Ce(.025,.08,.92),Cr);T.position.set(I+(S===0?-.145:.145),.46,-.08),s.add(T)});let _=new oe(new Ce(1.76,.055,.34),Lt);_.position.set(0,.24,1.62),s.add(_);let g=new oe(new Ce(1.72,.04,.14),c);g.position.set(0,.29,1.52),g.rotation.x=.25,s.add(g),[-.88,.88].forEach(I=>{let S=new oe(new Ce(.045,.18,.38),Lt);S.position.set(I,.3,1.6),s.add(S)}),[-.24,.24].forEach(I=>{let S=new oe(new Ce(.06,.44,.24),Lt);S.position.set(I,.84,-1.06),s.add(S)});let E=new oe(new Ce(1.68,.065,.36),Lt);E.position.set(0,1.06,-1.08),s.add(E);let x=new oe(new Ce(1.68,.05,.18),c);x.position.set(0,1.13,-1.18),x.rotation.x=.35,s.add(x),[-.84,.84].forEach(I=>{let S=new oe(new Ce(.05,.28,.44),Lt);S.position.set(I,1.04,-1.1),s.add(S)});let b=new oe(new Ce(.14,.08,.04),Dd);b.position.set(0,.44,-1.18),s.add(b),s.add(Zs(.76,.38));let M=Ys(t.color);M.position.set(0,.46,-.14),s.add(M)}else if(t.id==="buggy"){let v=new ci;v.moveTo(-1.05,.3),v.lineTo(1.12,.3),v.lineTo(1.18,.56),v.lineTo(.45,.72),v.lineTo(.12,.58),v.lineTo(-.48,.58),v.lineTo(-.72,.8),v.lineTo(-1.08,.74),v.closePath();let u=new ji(v,{depth:1.02,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});u.center(),u.rotateY(-Math.PI/2);let y=new oe(u,c);y.position.set(0,.56,.04),s.add(y);let _=new oe(new Ce(.76,.22,.06),Lt);_.position.set(0,.54,1.24),s.add(_),[-.32,.32].forEach(I=>{let S=new oe(new Ke(.11,.11,.07,14),Cr);S.rotation.x=Math.PI/2,S.position.set(I,.56,1.23),s.add(S);let L=new oe(new Vt(.085,14),Zc);L.position.set(I,.56,1.27),s.add(L)});let g=new oe(new ui(new Gt([new R(-.56,.36,1.26),new R(-.44,.64,1.36),new R(.44,.64,1.36),new R(.56,.36,1.26)]),18,.042,10,!1),Gn);s.add(g),[-.48,.48].forEach(I=>{let S=new Gt([new R(I,.66,.48),new R(I*.94,1.48,.14),new R(I*.94,1.5,-.34),new R(I,.72,-.96)]);s.add(new oe(new ui(S,22,.042,10,!1),Gn))});let E=new oe(new Ke(.042,.042,.92,10),Gn);E.rotation.z=Math.PI/2,E.position.set(0,1.49,.04),s.add(E),[-.28,0,.28].forEach(I=>{let S=new oe(new Ke(.1,.1,.13,14),Lt);S.rotation.x=Math.PI/2,S.position.set(I,1.59,.06),s.add(S);let L=new oe(new Vt(.085,14),Zc);L.position.set(I,1.59,.13),s.add(L)});let x=new oe(new Ce(.14,.14,.26),Gn);x.position.set(0,.74,-1.06),s.add(x);let b=$c(.34,.22,t.accent,!0,1);b.pivot.rotation.y=Math.PI/2,b.pivot.rotation.x=.18,b.pivot.position.set(0,.86,-1.24),s.add(b.pivot),s.add(Zs(.84,.36));let M=Ys(15357964);M.position.set(0,.56,-.1),s.add(M)}else if(t.id==="banana"){let v=(U,T,z,G,J=1.18,pe=.84)=>{let te=U.computeFrenetFrames(T,!1),X=[],K=[],j=[],ne=new R,ge=new R,C=new R,P=new R;for(let ee=0;ee<=T;ee++){let ae=ee/T;U.getPointAt(ae,ne),ge.copy(te.normals[ee]),C.copy(te.binormals[ee]);let A=Math.max(.001,G(ae));for(let ce=0;ce<=z;ce++){let Y=ce/z*Math.PI*2,Q=Math.cos(Y),de=Math.sin(Y);P.copy(ne).addScaledVector(ge,Q*A*pe).addScaledVector(C,de*A*J),X.push(P.x,P.y,P.z),K.push(ce/z,ae)}}let q=z+1;for(let ee=0;ee<T;ee++)for(let ae=0;ae<z;ae++){let A=ee*q+ae,ce=(ee+1)*q+ae,Y=(ee+1)*q+(ae+1),Q=ee*q+(ae+1);j.push(A,ce,Q,ce,Y,Q)}let se=X.length/3,H=U.getPointAt(0);X.push(H.x,H.y,H.z),K.push(.5,0);for(let ee=0;ee<z;ee++)j.push(se,ee+1,ee);let ie=X.length/3,k=U.getPointAt(1);X.push(k.x,k.y,k.z),K.push(.5,1);let W=T*q;for(let ee=0;ee<z;ee++)j.push(ie,W+ee,W+ee+1);let Z=new et;return Z.setAttribute("position",new Ue(X,3)),Z.setAttribute("uv",new Ue(K,2)),Z.setIndex(j),Z.computeVertexNormals(),Z},u=new oe(new Ce(.84,.24,1.18),Lt);u.position.set(0,.42,-.02),s.add(u);let y=new Gt([new R(0,.42,.42),new R(0,.46,.96),new R(0,.56,1.38),new R(0,.68,1.62)]),_=v(y,22,20,U=>.38*(1-.84*Math.pow(U,1.4)));s.add(new oe(_,c));let g=new Gt([new R(0,.44,-.46),new R(0,.56,-.92),new R(0,.78,-1.26),new R(0,1.04,-1.44)]),E=v(g,22,20,U=>.36*(1-.72*Math.pow(U,1.35)));s.add(new oe(E,c)),[-.46,.46].forEach((U,T)=>{let z=new oe(new Ce(.14,.2,1.22),c);z.position.set(U,.42,-.02),z.rotation.z=T===0?.22:-.22,s.add(z)});let x=new lt({color:4528643,roughness:.68}),b=new oe(new mt(.085,14,12),x);b.scale.set(1,.9,1.5),b.position.set(0,.69,1.63),b.rotation.x=-.35,s.add(b);let M=new Gt([new R(0,1.02,-1.43),new R(0,1.18,-1.52),new R(0,1.3,-1.56)]),I=v(M,10,12,U=>.11*(1-.35*U),1,1);s.add(new oe(I,x)),[-.44,.44].forEach(U=>{let T=new oe(new Ce(.055,.68,.14),Lt);T.position.set(U,.82,-1.08),s.add(T)});let S=new oe(new Ce(1.54,.075,.32),Lt);S.position.set(0,1.16,-1.1),s.add(S),s.add(Zs(.8,.36));let L=Ys(16436245);L.position.set(0,.48,-.08),s.add(L)}else{let v=new Tn({color:16777215,roughness:.07,metalness:.04,clearcoat:1,clearcoatRoughness:.04}),u=new lt({color:16498468,metalness:.92,roughness:.16}),y=new Tn({color:3718648,roughness:.1,clearcoat:1,transparent:!0,opacity:.72}),_=new Tn({color:15792639,roughness:.18,clearcoat:.85,transparent:!0,opacity:.94}),g=[new he(0,.32),new he(.5,.33),new he(.6,.56),new he(.66,.88),new he(.73,.94),new he(.7,.98),new he(.6,.95),new he(.56,.86),new he(.47,.48),new he(0,.46)],E=new oi(g,32),x=new oe(E,v);x.scale.set(1,1,1.48),x.position.set(0,0,.02),s.add(x);let b=new cn(.64,.024,10,32);b.rotateX(Math.PI/2);let M=new oe(b,u);M.scale.set(1,1.48,1),M.position.set(0,.74,.02),s.add(M);let I=new Vt(.54,28);I.rotateX(-Math.PI/2);let S=new oe(I,y);S.scale.set(1,1,1.44),S.position.set(0,.78,.02),s.add(S);let L=new mt(.13,12,10);[[-.24,.84,.48,1.1],[.26,.85,.42,.95],[0,.86,.56,1.2],[-.28,.84,-.36,1],[.28,.85,-.34,.9],[-.14,.88,.34,.75],[.16,.87,-.44,.8]].forEach(([j,ne,ge,C])=>{let P=new oe(L,_);P.position.set(j,ne,ge),P.scale.setScalar(C),s.add(P)});let U=new Gt([new R(0,.95,.96),new R(0,1.34,.96),new R(0,1.42,.76),new R(0,1.3,.66)]);s.add(new oe(new ui(U,18,.036,10,!1),u));let T=new oe(new kt(.13,.16,16),u);T.rotation.x=-Math.PI*.25,T.position.set(0,1.25,.63),s.add(T);let z=new lt({color:16436245,roughness:.35}),G=new lt({color:16347926,roughness:.4}),J=new nt,pe=new oe(new mt(.095,12,10),z);pe.scale.set(.95,.82,1.2),J.add(pe);let te=new oe(new mt(.068,12,10),z);te.position.set(0,.095,.05),J.add(te);let X=new oe(new kt(.03,.06,8),G);X.rotation.x=Math.PI/2,X.position.set(0,.09,.12),J.add(X),J.position.set(.38,1.03,.72),J.rotation.y=-.35,s.add(J),s.add(Zs(.86,.34));let K=Ys(3718648);K.position.set(0,.54,-.1),s.add(K)}let l=new kt(.18,.92,12);l.rotateX(-Math.PI/2);let h=new Ze({color:3718648}),d=new oe(l,h);d.position.set(-.3,.4,-1.96),d.visible=!1,s.add(d);let p=new oe(l,h);p.position.set(.3,.4,-1.96),p.visible=!1,s.add(p);let m=new oe(new mt(1.78,18,14),new Ze({color:2282478,transparent:!0,opacity:.32,wireframe:!0}));m.position.y=.88,m.visible=!1,n.add(m);let f=new oe(new mt(1.88,18,14),new Ze({color:6333946,transparent:!0,opacity:.45}));return f.position.y=1,f.visible=!1,n.add(f),{root:n,bodyGroup:s,wheels:o,flameL:d,flameR:p,flameMat:h,shieldMesh:m,bubbleMesh:f}}var $s=class{constructor(e){this.canvas=e;let t=navigator.maxTouchPoints>0||window.innerWidth<=960;this.renderer=new Fn({canvas:e,antialias:!0,powerPreference:t?"default":"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),this.renderer.outputColorSpace=Qe,this.scene=new ai,this.camera=new yt(62,16/9,.5,820),this.worldGroup=new nt,this.scene.add(this.worldGroup),this.kartMeshes=new Map,this.itemBoxMeshes=[],this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.sparkPool=[],this.skidPool=[],this.skidCursor=0,this.camPos=new R(0,6,12),this.camLook=new R(0,1,0),this.currentFov=62,this._setupLights(),this._initSparkPool(),this._initSkidPool(),this.resize()}_setupLights(){this.hemiLight=new zs(16777215,3359061,1.25),this.scene.add(this.hemiLight),this.dirLight=new hn(16776171,1.45),this.dirLight.position.set(60,110,45),this.scene.add(this.dirLight),this.rimLight=new hn(9684477,.55),this.rimLight.position.set(-50,40,-60),this.scene.add(this.rimLight)}_initSparkPool(){let e=new mt(.16,6,6);for(let t=0;t<40;t++){let n=new Ze({color:16498468,transparent:!0,opacity:.9}),i=new oe(e,n);i.visible=!1,this.scene.add(i),this.sparkPool.push({mesh:i,life:0,vx:0,vy:0,vz:0})}}_initSkidPool(){let e=new ln(.28,1.15);e.rotateX(-Math.PI/2);let t=new Ze({color:593174,transparent:!0,opacity:.48,depthWrite:!1});for(let n=0;n<180;n++){let i=new oe(e,t);i.visible=!1,this.scene.add(i),this.skidPool.push({mesh:i,life:0})}}spawnSkidPair(e){let t=e.yaw+(e.slipAngle||0),n=Math.sin(t),i=Math.cos(t),s=Math.cos(t),a=-Math.sin(t),o=e.moveYaw!==void 0?e.moveYaw:e.yaw;for(let c of[-.72,.72]){let l=this.skidPool[this.skidCursor];this.skidCursor=(this.skidCursor+1)%this.skidPool.length,l.mesh.position.set(e.pos.x-n*.95+s*c,e.pos.y+.045,e.pos.z-i*.95+a*c),l.mesh.rotation.y=o,l.mesh.visible=!0,l.life=2.6}}spawnSpark(e,t){for(let n of this.sparkPool)if(n.life<=0){n.life=.28,n.mesh.position.copy(e),n.mesh.material.color.setHex(t),n.mesh.visible=!0,n.vx=(Math.random()-.5)*6,n.vy=2+Math.random()*4,n.vz=(Math.random()-.5)*6;break}}resize(){let e=this.canvas.clientWidth||window.innerWidth||800,t=this.canvas.clientHeight||window.innerHeight||450;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}clearWorld(){for(;this.worldGroup.children.length>0;){let e=this.worldGroup.children[0];this.worldGroup.remove(e)}this.kartMeshes.clear(),this.itemBoxMeshes=[],this.hazardMeshes.forEach(e=>this.scene.remove(e)),this.hazardMeshes.clear(),this.projectileMeshes.forEach(e=>this.scene.remove(e)),this.projectileMeshes.clear()}buildTrackScene(e,t){this.clearWorld();let n=e.cfg;this.scene.background=new Le(n.skyColor),this.scene.fog=new Ps(n.fogColor,n.fogNear,n.fogFar+80);let i=(e.bounds.minX+e.bounds.maxX)*.5,s=(e.bounds.minZ+e.bounds.maxZ)*.5,a=Math.max(220,Math.max(e.bounds.spanX,e.bounds.spanZ)*.65),{seaTex:o,groundTex:c}=this._createEnvTextures(n),l=new ln(1100,1100),h=new Ze({map:o,color:16777215}),d=new oe(l,h);d.rotation.x=-Math.PI/2,d.position.set(i,-1.6,s),this.worldGroup.add(d);let p=new Vt(a,48),m=new qe({map:c,color:16777215}),f=new oe(p,m);f.rotation.x=-Math.PI/2,f.position.set(i,-.35,s),this.worldGroup.add(f),this._createHorizonBackdrop(n,i,s,Math.max(360,a+115)),this._buildRoadRibbon(e),this._buildElevatedSupports(e),(e.shortcuts||n.shortcuts||[]).forEach(x=>this._buildShortcutBridge(e,x)),this._buildStartGantry(e);let u=this._createBoostPadTexture(),y=new Ce(5.5,.08,6.8),_=new qe({color:1976635}),g=new ln(5,6.3);g.rotateX(-Math.PI/2),g.rotateY(Math.PI);let E=new Ze({map:u,side:un});if(e.boostPads.forEach(x=>{let b=Math.atan2(x.tangent.x,x.tangent.z),M=new nt;M.position.copy(x.pos),M.rotation.y=b;let I=new oe(y,_);I.position.y=.04;let S=new oe(g,E);S.position.y=.09,M.add(I,S),this.worldGroup.add(M)}),t==="item"){let x=this._createItemBoxTexture(),b=new Ce(1.5,1.5,1.5),M=new Sr(.55,0),I=new Ze({color:16707722}),S=new Fs({map:x,color:16777215,emissive:14251782,emissiveIntensity:.25,transparent:!0,opacity:.92});e.itemBoxes.forEach(L=>{let U=new nt;U.position.copy(L.pos);let T=new oe(b,S),z=new oe(M,I);U.add(T,z),this.worldGroup.add(U),this.itemBoxMeshes.push({data:L,mesh:U})})}this._buildScenery(e)}_buildShortcutBridge(e,t){let n=e.cfg.id,i=t.start.distanceTo(t.end);if(i<1)return;let s=t.start.clone().add(t.end).multiplyScalar(.5),a=Math.atan2(t.end.x-t.start.x,t.end.z-t.start.z),o=n==="coral"?{deck:11817737,rail:3718648,post:16707722,strip:2282478}:n==="volcano"?{deck:2696484,rail:16347926,post:4472892,strip:16498468}:n==="sakura"?{deck:5722958,rail:16020150,post:16707722,strip:16361684}:{deck:988970,rail:2282478,post:15235577,strip:15235577},c=new nt;c.position.copy(s),c.rotation.y=a;let l=new Ce(t.width,.42,i),h=new qe({color:o.deck}),d=new oe(l,h);d.position.y=-.18,c.add(d);let p=new Ce(.26,.42,i),m=new Ze({color:o.rail});for(let E of[-1,1]){let x=new oe(p,m);x.position.set(E*(t.width*.5-.14),.18,0),c.add(x)}let f=Math.max(2,Math.floor(i/14)),v=new ln(t.width*.48,3.2),u=new Ze({color:o.strip,side:un});for(let E=0;E<f;E++){let x=-i*.38+E/Math.max(1,f-1)*(i*.76),b=new oe(v,u);b.rotation.x=-Math.PI/2,b.position.set(0,.05,x),c.add(b)}let y=Math.max(2,Math.floor(i/20)),_=new Ce(t.width*.72,.7,1.1),g=new qe({color:o.post});for(let E=0;E<y;E++){let x=-i*.36+E/Math.max(1,y-1)*(i*.72),b=new oe(_,g);b.position.set(0,-.52,x),c.add(b)}this.worldGroup.add(c)}_buildRoadRibbon(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],c=[],l=[],h=[],d=new Le(i.shoulderColorA),p=new Le(i.shoulderColorB);for(let _=0;_<=n;_++){let g=t[_%n],E=g.halfWidth,x=E+1.1,b=g.point.clone().addScaledVector(g.normal,-E),M=g.point.clone().addScaledVector(g.normal,E);s.push(b.x,b.y+.02,b.z),s.push(M.x,M.y+.02,M.z);let I=_*.22;a.push(0,I,1,I);let S=g.point.clone().addScaledVector(g.normal,-x),L=g.point.clone().addScaledVector(g.normal,x);c.push(S.x,S.y-.02,S.z),c.push(L.x,L.y-.02,L.z);let U=Math.floor(_/4)%2===0?d:p;if(l.push(U.r,U.g,U.b,U.r,U.g,U.b),_<n){let T=_*2;o.push(T,T+1,T+2,T+1,T+3,T+2),h.push(T,T+1,T+2,T+1,T+3,T+2)}}let m=new et;m.setAttribute("position",new Ue(s,3)),m.setAttribute("uv",new Ue(a,2)),m.setIndex(o),m.computeVertexNormals();let f=this._createAsphaltTexture(i.roadColor),v=new qe({map:f,color:16777215,side:un});this.worldGroup.add(new oe(m,v));let u=new et;u.setAttribute("position",new Ue(c,3)),u.setAttribute("color",new Ue(l,3)),u.setIndex(h),u.computeVertexNormals();let y=new qe({vertexColors:!0,side:un});this.worldGroup.add(new oe(u,y))}_buildElevatedSupports(e){let t=e.samples,n=t.length,i=e.cfg,s=[],a=[],o=[],c=[],l=[],h=[],d=(f,v,u,y,_,g)=>{let E=f.length/3;f.push(u.x,u.y,u.z,y.x,y.y,y.z,_.x,_.y,_.z,g.x,g.y,g.z),v.push(E,E+1,E+2,E+1,E+3,E+2)};for(let f=0;f<n;f++){let v=t[f],u=t[(f+1)%n],y=Math.max(v.point.y,u.point.y);if(y<=.22)continue;let _=v.halfWidth+1.1,g=u.halfWidth+1.1,E=v.point.clone().addScaledVector(v.normal,-_);E.y-=.02;let x=v.point.clone().addScaledVector(v.normal,_);x.y-=.02;let b=u.point.clone().addScaledVector(u.normal,-g);b.y-=.02;let M=u.point.clone().addScaledVector(u.normal,g);if(M.y-=.02,y<2.4){let I=_+Math.max(1.8,v.point.y*1.35),S=g+Math.max(1.8,u.point.y*1.35),L=v.point.clone().addScaledVector(v.normal,-I);L.y=-.45;let U=v.point.clone().addScaledVector(v.normal,I);U.y=-.45;let T=u.point.clone().addScaledVector(u.normal,-S);T.y=-.45;let z=u.point.clone().addScaledVector(u.normal,S);z.y=-.45,d(s,a,E,L,b,T),d(s,a,U,x,z,M)}else{let S=E.clone();S.y-=.9;let L=x.clone();L.y-=.9;let U=b.clone();U.y-=.9;let T=M.clone();T.y-=.9,d(o,c,E,S,b,U),d(o,c,L,x,T,M),d(o,c,S,L,U,T);let z=E.clone();z.y+=.45;let G=x.clone();G.y+=.45;let J=b.clone();J.y+=.45;let pe=M.clone();pe.y+=.45,d(l,h,z,E,J,b),d(l,h,x,G,M,pe)}}if(s.length>0){let f=new et;f.setAttribute("position",new Ue(s,3)),f.setIndex(a),f.computeVertexNormals();let v=new qe({color:i.groundColor,side:un});this.worldGroup.add(new oe(f,v))}if(o.length>0){let f=new et;f.setAttribute("position",new Ue(o,3)),f.setIndex(c),f.computeVertexNormals();let v=new qe({color:i.id==="neon"?1976635:i.id==="volcano"?4472892:9741240,side:un});this.worldGroup.add(new oe(f,v))}if(l.length>0){let f=new et;f.setAttribute("position",new Ue(l,3)),f.setIndex(h),f.computeVertexNormals();let v=new qe({color:i.shoulderColorA,side:un});this.worldGroup.add(new oe(f,v))}let p=new qe({color:i.id==="neon"?3359061:i.id==="volcano"?2696484:13358561}),m=new qe({color:4674921});for(let f=0;f<n;f+=24){let v=t[f];if(v.point.y<2.4)continue;let u=!1;for(let U=0;U<n;U+=4){if(Math.min(Math.abs(f-U),n-Math.abs(f-U))<40)continue;let T=t[U];if(T.point.y>=v.point.y-1.5)continue;let z=v.point.x-T.point.x,G=v.point.z-T.point.z;if(z*z+G*G<(T.halfWidth+4)**2){u=!0;break}}if(u)continue;let y=Math.atan2(v.tangent.x,v.tangent.z),_=new nt;_.position.set(v.point.x,0,v.point.z),_.rotation.y=y;let g=v.point.y-.9,E=new Ce(v.halfWidth*1.5,.7,1.8),x=new oe(E,p);x.position.y=g-.35,_.add(x);let b=Math.max(1,g-.35+.5),M=new Ce(1.9,b,1.6),I=new oe(M,p);I.position.y=-.5+b*.5,_.add(I);let S=new Ce(3.1,.7,2.8),L=new oe(S,m);L.position.y=-.25,_.add(L),this.worldGroup.add(_)}}_createBoostPadTexture(){let e=document.createElement("canvas");e.width=128,e.height=160;let t=e.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,128,160);for(let i=0;i<3;i++){let s=26+i*44;t.fillStyle=i===0?"#22d3ee":i===1?"#38bdf8":"#fbbf24",t.beginPath(),t.moveTo(18,s+26),t.lineTo(64,s),t.lineTo(110,s+26),t.lineTo(94,s+36),t.lineTo(64,s+16),t.lineTo(34,s+36),t.closePath(),t.fill()}let n=new Ft(e);return n.colorSpace=Qe,n}_createItemBoxTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,128,128);n.addColorStop(0,"#fbbf24"),n.addColorStop(.5,"#f59e0b"),n.addColorStop(1,"#d97706"),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle="#fef08a",t.lineWidth=10,t.strokeRect(5,5,118,118),t.fillStyle="#ffffff",t.font="bold 82px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("?",64,68);let i=new Ft(e);return i.colorSpace=Qe,i}_buildStartGantry(e){let t=e.samples[0],n=Math.atan2(t.tangent.x,t.tangent.z),i=new nt;i.position.copy(t.point),i.rotation.y=n;let s=t.halfWidth+1,a=new qe({color:3359061}),o=new qe({color:14870768}),c=new qe({color:4674921});for(let x of[-1,1]){let b=new oe(new Ce(1.7,.7,1.7),c);b.position.set(x*s,.35,0);let M=new oe(new Ce(.85,6.6,.85),o);M.position.set(x*s,3.3,0);let I=new oe(new Ce(1.05,5.8,.4),a);I.position.set(x*s,3.3,0),i.add(b,M,I)}let l=new oe(new Ce(s*2+1.6,.55,1.1),a);l.position.set(0,6.65,0),i.add(l);let h=document.createElement("canvas");h.width=512,h.height=96;let d=h.getContext("2d");d.fillStyle="#0f172a",d.fillRect(0,0,512,96);for(let x=0;x<512;x+=24)d.fillStyle=x/24%2===0?"#f8fafc":"#1e293b",d.fillRect(x,0,24,16),d.fillRect(x,80,24,16);d.fillStyle="#ef4444",d.fillRect(0,16,512,64),d.fillStyle="#ffffff",d.font="bold 40px sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("START  \u2022  KART ISLAND  \u2022  FINISH",256,50);let p=new Ft(h);p.colorSpace=Qe;let m=new oe(new Ce(s*2+.6,1.35,.72),new qe({map:p}));m.position.set(0,5.95,0),i.add(m);let f=new qe({color:593174}),v=new Ze({color:15680580});for(let x=-2;x<=2;x++){let b=new oe(new Ce(.65,.5,.9),f);b.position.set(x*1.45,5.05,0);let M=new oe(new mt(.16,8,6),v);M.position.set(x*1.45,5.05,.42),i.add(b,M)}let u=document.createElement("canvas");u.width=512,u.height=64;let y=u.getContext("2d");for(let x=0;x<2;x++)for(let b=0;b<16;b++)y.fillStyle=(b+x)%2===0?"#f8fafc":"#0f172a",y.fillRect(b*32,x*32,32,32);let _=new Ft(u);_.colorSpace=Qe;let g=new ln(t.halfWidth*1.94,2.5),E=new oe(g,new Ze({map:_,side:un}));E.rotation.x=-Math.PI/2,E.position.y=.05,i.add(E),this.worldGroup.add(i)}_createEnvTextures(e){let t=e.id,n=(c,l,h)=>{let d=document.createElement("canvas");d.width=c,d.height=c;let p=d.getContext("2d");l(p,c);let m=new Ft(d);return m.wrapS=xn,m.wrapT=xn,m.repeat.set(h,h),m.colorSpace=Qe,m},i=`#${e.waterColor.toString(16).padStart(6,"0")}`,s=`#${e.groundColor.toString(16).padStart(6,"0")}`,a=n(256,(c,l)=>{if(c.fillStyle=i,c.fillRect(0,0,l,l),t==="neon"){c.strokeStyle="rgba(34, 211, 238, 0.28)",c.lineWidth=2;for(let h=0;h<l;h+=32)c.beginPath(),c.moveTo(h,0),c.lineTo(h,l),c.stroke(),c.beginPath(),c.moveTo(0,h),c.lineTo(l,h),c.stroke()}else if(t==="volcano")for(let h=0;h<28;h++)c.fillStyle=h%2===0?"rgba(251, 191, 36, 0.28)":"rgba(124, 45, 18, 0.35)",c.beginPath(),c.ellipse(h*53%l,h*97%l,26,9,h%5*.4,0,Math.PI*2),c.fill();else{c.strokeStyle="rgba(255, 255, 255, 0.22)",c.lineWidth=2.5;for(let h=16;h<l;h+=32){c.beginPath();for(let d=0;d<=l;d+=16){let p=h+Math.sin(d/l*Math.PI*4+h)*4;d===0?c.moveTo(d,p):c.lineTo(d,p)}c.stroke()}}},22),o=n(256,(c,l)=>{if(c.fillStyle=s,c.fillRect(0,0,l,l),t==="coral")for(let h=0;h<90;h++)c.fillStyle=h%3===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.18)",c.fillRect(h*37%l,h*73%l,14,4);else if(t==="sakura")for(let h=0;h<80;h++)c.fillStyle=h%4===0?"rgba(244, 114, 182, 0.35)":"rgba(34, 197, 94, 0.18)",c.beginPath(),c.arc(h*41%l,h*67%l,h%4===0?3.2:8,0,Math.PI*2),c.fill();else if(t==="volcano")for(let h=0;h<70;h++)c.fillStyle=h%5===0?"rgba(249, 115, 22, 0.2)":"rgba(0, 0, 0, 0.22)",c.beginPath(),c.arc(h*59%l,h*83%l,6+h%5*2,0,Math.PI*2),c.fill();else{c.strokeStyle="rgba(139, 92, 246, 0.22)",c.lineWidth=1.5;for(let h=0;h<l;h+=32)c.beginPath(),c.moveTo(h,0),c.lineTo(h,l),c.stroke(),c.beginPath(),c.moveTo(0,h),c.lineTo(l,h),c.stroke()}},16);return{seaTex:a,groundTex:o}}_createHorizonBackdrop(e,t,n,i){let s=e.id,a=2048,o=512,c=document.createElement("canvas");c.width=a,c.height=o;let l=c.getContext("2d"),h=`#${e.skyColor.toString(16).padStart(6,"0")}`,d=`#${e.fogColor.toString(16).padStart(6,"0")}`,p=l.createLinearGradient(0,0,0,o);p.addColorStop(0,h),p.addColorStop(.62,d),p.addColorStop(1,d),l.fillStyle=p,l.fillRect(0,0,a,o);let m=s==="neon"?1480:1020,f=s==="volcano"?260:145,v=s==="volcano"?"rgba(251, 146, 60, 0.7)":s==="neon"?"rgba(224, 242, 254, 0.75)":"rgba(255, 251, 235, 0.85)",u=l.createRadialGradient(m,f,8,m,f,150);if(u.addColorStop(0,v),u.addColorStop(.35,s==="volcano"?"rgba(234, 88, 12, 0.28)":"rgba(255, 255, 255, 0.24)"),u.addColorStop(1,"rgba(255, 255, 255, 0)"),l.fillStyle=u,l.fillRect(m-160,f-160,320,320),s==="coral"||s==="sakura")for(let x=0;x<20;x++){let b=(x*115+25)%a,M=78+x%4*38;l.fillStyle="rgba(148, 163, 184, 0.22)",l.beginPath(),l.ellipse(b,M+8,66,16,0,0,Math.PI*2),l.fill(),l.fillStyle="rgba(255, 255, 255, 0.75)",l.beginPath(),l.ellipse(b,M,62,18,0,0,Math.PI*2),l.ellipse(b-26,M-8,34,15,0,0,Math.PI*2),l.ellipse(b+28,M-10,38,17,0,0,Math.PI*2),l.fill()}if(s==="coral"){l.fillStyle="rgba(12, 107, 148, 0.34)",l.beginPath(),l.moveTo(0,o);for(let x=0;x<=a;x+=64)l.lineTo(x,o-105-Math.sin(x*.008)*38-Math.cos(x*.02)*18);l.lineTo(a,o),l.fill(),l.fillStyle="rgba(21, 128, 61, 0.58)";for(let x=0;x<9;x++){let b=x*240;l.beginPath(),l.moveTo(b,o),l.quadraticCurveTo(b+115,o-110-x%3*32,b+235,o),l.fill()}l.fillStyle="#f8fafc",l.fillRect(460,o-165,18,72),l.fillStyle="#dc2626",l.fillRect(460,o-148,18,14),l.fillRect(460,o-118,18,14),l.fillStyle="#fef08a",l.beginPath(),l.arc(469,o-170,9,0,Math.PI*2),l.fill();for(let x of[210,880,1420,1810])l.fillStyle="rgba(255,255,255,0.85)",l.beginPath(),l.moveTo(x,o-32),l.lineTo(x+12,o-68),l.lineTo(x+24,o-32),l.fill()}else if(s==="volcano")for(let x=0;x<2;x++){l.fillStyle=x===0?"rgba(68, 64, 60, 0.65)":"rgba(28, 25, 23, 0.92)";let b=x===0?180:145;for(let M=0;M<Math.ceil(a/b)+1;M++){let I=M*b-20,S=(x===0?175:135)+M%4*36;l.beginPath(),l.moveTo(I-30,o),l.lineTo(I+b*.45,o-S),l.lineTo(I+b*.58,o-S+12),l.lineTo(I+b+30,o),l.fill(),x===1&&M%3===0&&(l.fillStyle="rgba(249, 115, 22, 0.72)",l.beginPath(),l.ellipse(I+b*.5,o-S+8,16,6,0,0,Math.PI*2),l.fill(),l.fillStyle="rgba(28, 25, 23, 0.92)")}}else if(s==="sakura"){l.fillStyle="rgba(71, 85, 105, 0.35)",l.beginPath(),l.moveTo(0,o);for(let x=0;x<=a;x+=64)l.lineTo(x,o-115-Math.sin(x*.007)*35);l.lineTo(a,o),l.fill(),l.fillStyle="rgba(71, 85, 105, 0.68)",l.beginPath(),l.moveTo(740,o),l.lineTo(960,o-245),l.lineTo(1060,o-245),l.lineTo(1280,o),l.fill(),l.fillStyle="rgba(248, 250, 252, 0.92)",l.beginPath(),l.moveTo(902,o-180),l.lineTo(960,o-245),l.lineTo(1060,o-245),l.lineTo(1118,o-180),l.lineTo(1065,o-195),l.lineTo(1010,o-175),l.lineTo(955,o-195),l.fill(),l.fillStyle="rgba(54, 83, 20, 0.52)";for(let x=0;x<10;x++){let b=x*210;l.beginPath(),l.moveTo(b,o),l.quadraticCurveTo(b+105,o-98-x%2*28,b+215,o),l.fill()}l.fillStyle="rgba(30, 41, 59, 0.72)";for(let x=0;x<4;x++){let b=42-x*6;l.fillRect(420-b*.5,o-95-x*22,b,14)}l.fillRect(418,o-195,4,30)}else{for(let x=0;x<56;x++){let b=x*37,M=95+x*53%190;l.fillStyle=x%2===0?"#090d1a":"#0f172a",l.fillRect(b,o-M,33,M),l.fillStyle=x%3===0?"rgba(34, 211, 238, 0.7)":"rgba(232, 121, 249, 0.65)",l.fillRect(b+4,o-M+8,25,3);for(let I=o-M+18;I<o-14;I+=13)(I+x)%3!==0&&(l.fillStyle=(I+x)%2===0?"rgba(224, 242, 254, 0.45)":"rgba(253, 230, 138, 0.4)",l.fillRect(b+6,I,7,6),l.fillRect(b+20,I,7,6))}l.strokeStyle="rgba(56, 189, 248, 0.65)",l.lineWidth=3,l.beginPath(),l.moveTo(1200,o-180),l.quadraticCurveTo(1450,o-65,1700,o-180),l.stroke(),l.fillStyle="#1e293b",l.fillRect(1194,o-185,12,185),l.fillRect(1694,o-185,12,185)}let y=new Ft(c);y.colorSpace=Qe;let _=new Ke(i,i,175,48,1,!0),g=new Ze({map:y,side:St,fog:!1}),E=new oe(_,g);E.position.set(t,62,n),this.worldGroup.add(E)}_createAsphaltTexture(e){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d"),i=`#${e.toString(16).padStart(6,"0")}`;n.fillStyle=i,n.fillRect(0,0,256,256),n.fillStyle="rgba(0, 0, 0, 0.14)",n.fillRect(54,0,38,256),n.fillRect(164,0,38,256);for(let a=0;a<650;a++){let o=a*73%256,c=a*139%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",n.fillRect(o,c,2,2)}n.fillStyle="rgba(248, 250, 252, 0.72)",n.fillRect(8,0,4,256),n.fillRect(244,0,4,256),n.fillStyle="rgba(248, 250, 252, 0.55)",n.fillRect(126,16,4,96),n.fillRect(126,144,4,96);let s=new Ft(t);return s.wrapS=$t,s.wrapT=xn,s.colorSpace=Qe,s}_createBarkTexture(e="#4a3222"){let t=document.createElement("canvas");t.width=64,t.height=128;let n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,64,128);for(let s=0;s<48;s++)n.fillStyle=s%2===0?"rgba(0,0,0,0.22)":"rgba(255,255,255,0.08)",n.fillRect(s*11%64,s*19%128,3,18+s%14);let i=new Ft(t);return i.wrapS=xn,i.wrapT=xn,i.colorSpace=Qe,i}_buildScenery(e){let t=e.cfg.id,n=t==="coral",i=t==="sakura",s=t==="neon",a=(p,m,f=4.2)=>{for(let u=0;u<e.sampleCount;u+=2){let y=e.samples[u],_=p-y.point.x,g=m-y.point.z,E=y.halfWidth+f;if(_*_+g*g<E*E)return!1}let v=e.shortcuts||[];for(let u of v){let y=u.end.x-u.start.x,_=u.end.z-u.start.z,g=y*y+_*_;if(g<.01)continue;let E=((p-u.start.x)*y+(m-u.start.z)*_)/g;if(E>=-.15&&E<=1.15){let x=u.start.x+y*Math.max(0,Math.min(1,E)),b=u.start.z+_*Math.max(0,Math.min(1,E));if(Math.hypot(p-x,m-b)<u.width*.5+f)return!1}}return!0},o=[];for(let p=0;p<e.sampleCount;p+=12){let m=e.samples[p],f=p%24===0?1:-1,v=m.halfWidth+6.2+p%6,u=m.point.clone().addScaledVector(m.normal,f*v);a(u.x,u.z,4.6)&&o.push({x:u.x,z:u.z,side:f,i:p,yaw:Math.atan2(m.tangent.x,m.tangent.z)})}if(o.length===0)return;let c=new xt,l=new R(0,1,0),h=(p,m,f,v)=>{if(f.length===0)return null;let u=new Is(p,m,f.length);return f.forEach((y,_)=>{v(c,y,_,u),c.updateMatrix(),u.setMatrixAt(_,c.matrix)}),u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),this.worldGroup.add(u),u},d=(p,m,f,v=1)=>{let u=f.clone().sub(m),y=u.length();p.position.copy(m).lerp(f,.5),y>.001&&p.quaternion.setFromUnitVectors(l,u.normalize()),p.scale.set(v,y,v)};if(n){let p=new qe({map:this._createBarkTexture("#6d4c37")}),m=new Ke(.82,1,1,8),f=[],v=[],u=[],y=[],_=[],g=[];o.forEach((S,L)=>{let U=1.05+S.i%3*.14;for(let G=0;G<4;G++){let J=G/4*Math.PI*2+S.i*.2,pe=new R(S.x+Math.cos(J)*.55,-.1,S.z+Math.sin(J)*.55),te=new R(S.x,.85,S.z);f.push({sPt:pe,ePt:te,r:.18})}let T=new R(S.x,-.1,S.z),z=S.side*.11;for(let G=0;G<4;G++){let J=z*(G+.8),pe=new R(T.x+Math.sin(-J)*1.5*U,T.y+Math.cos(J)*1.55*U,T.z+Math.cos(S.i+G)*.12);v.push({sPt:T,ePt:pe,r:(.34-G*.045)*U}),T=pe}for(let G=0;G<9;G++){let J=G/9*Math.PI*2+S.i%5*.25,pe=(2.7+G%2*.45)*U,te=.35+G%3*.18,X=new R(Math.sin(J),.42-te*.5,Math.cos(J)).normalize(),K=T.clone().addScaledVector(X,pe);K.y-=.55*U,u.push({sPt:T,ePt:K,r:.055*U});let j=new R(-X.z,0,X.x).normalize();for(let ne=1;ne<=5;ne++){let ge=ne/5.5,C=T.clone().lerp(K,ge);C.y+=Math.sin(ge*Math.PI)*.35*U;let P=(1.15-Math.abs(ge-.45)*.9)*U;for(let q of[-1,1]){let se=C.clone().addScaledVector(j,q*P).addScaledVector(X,.35*U);se.y-=.38*U,y.push({sPt:C,ePt:se,r:.11*U,col:ne%2===0?1409085:2278750})}}}for(let G=0;G<4;G++){let J=G/4*Math.PI*2;_.push({x:T.x+Math.cos(J)*.34,y:T.y-.28,z:T.z+Math.sin(J)*.34})}if(L%3===0){let G=S.x+S.side*3.2,J=S.z+1.8;a(G,J,3.2)&&(g.push({x:G,y:.2,z:J,sx:1.5,sy:.95,sz:1.3,col:9741240}),g.push({x:G+1.1,y:0,z:J-.6,sx:.9,sy:.65,sz:.9,col:6583435}),g.push({x:G-.8,y:.1,z:J+.9,sx:.75,sy:.55,sz:.8,col:13358561}))}}),h(m,p,f,(S,L)=>d(S,L.sPt,L.ePt,L.r)),h(m,p,v,(S,L)=>d(S,L.sPt,L.ePt,L.r)),h(m,new qe({color:4153874}),u,(S,L)=>d(S,L.sPt,L.ePt,L.r));let E=new kt(1,1,4);E.scale(1,1,.22);let x=new qe({color:16777215}),b=new Le;h(E,x,y,(S,L,U,T)=>{d(S,L.sPt,L.ePt,L.r),T.setColorAt(U,b.setHex(L.col))});let M=new mt(.24,8,6);h(M,new qe({color:6044193}),_,(S,L)=>{S.position.set(L.x,L.y,L.z),S.rotation.set(0,0,0),S.scale.set(1,1.15,1)});let I=new qi(1,1);h(I,new qe({color:16777215}),g,(S,L,U,T)=>{S.position.set(L.x,L.y,L.z),S.rotation.set(.2,U*.7,.1),S.scale.set(L.sx,L.sy,L.sz),T.setColorAt(U,b.setHex(L.col))})}else if(i){let p=new qe({map:this._createBarkTexture("#3f2422")}),m=new Ke(.75,1,1,8),f=[],v=[],u=[],y=137,_=()=>(y=y*16807%2147483647,(y-1)/2147483646),g=[new R(-.95,.58,.36),new R(1.02,.65,-.26),new R(.24,.68,.96),new R(-.3,.72,-.92),new R(.08,.98,.08)];o.forEach((L,U)=>{let T=2.05+L.i%3*.18,z=L.x,G=L.z;for(let X=0;X<4;X++){let K=X/4*Math.PI*2+.4;f.push({sPt:new R(z+Math.cos(K)*.48*T,-.1,G+Math.sin(K)*.48*T),ePt:new R(z,.36*T,G),r:.11*T})}let J=new R(z-.05*T,.75*T,G),pe=new R(z+.12*T,1.32*T,G+.05*T);f.push({sPt:new R(z,-.1,G),ePt:J,r:.23*T}),f.push({sPt:J,ePt:pe,r:.16*T});let te=[];if(g.forEach((X,K)=>{let j=X.clone().normalize(),ne=(K===4?.78:1.06)*T,ge=pe.clone().addScaledVector(j,ne);f.push({sPt:pe,ePt:ge,r:.085*T}),te.push(ge);for(let C=0;C<3;C++){let P=pe.clone().lerp(ge,.55+C*.2),q=K*2.1+C*2.09,se=new R(j.x*.7+Math.cos(q)*.55,.25+(C===1?.32:.08),j.z*.7+Math.sin(q)*.55).normalize(),H=P.clone().addScaledVector(se,(.44+C%2*.14)*T);f.push({sPt:P,ePt:H,r:.036*T}),te.push(H)}}),te.forEach(X=>{for(let K=0;K<5;K++){let j=_()*Math.PI*2,ne=(.08+Math.pow(_(),.75)*.36)*T,ge=(_()-.38)*.26*T,C=(.11+_()*.09)*T;v.push({x:X.x+Math.cos(j)*ne,y:X.y+ge,z:X.z+Math.sin(j)*ne,sc:C,rx:_()*Math.PI,ry:_()*Math.PI,tone:_()})}}),U%3===0){let X=z-L.side*2.2,K=G;a(X,K,2.6)&&u.push({x:X,z:K})}}),h(m,p,f,(L,U)=>d(L,U.sPt,U.ePt,U.r));let E=new xr(1,0),x=new qe({color:16777215}),b=new Le(16020150),M=new Le(16361684),I=new Le(16773623),S=new Le;if(h(E,x,v,(L,U,T,z)=>{L.position.set(U.x,U.y,U.z),L.rotation.set(U.rx,U.ry,0),L.scale.set(U.sc*1.25,U.sc*.78,U.sc*1.25),z.setColorAt(T,S.copy(U.tone<.33?b:U.tone<.72?M:I))}),u.length>0){let L=new qe({color:9741240});h(new Ce(.9,.35,.9),L,u,(U,T)=>{U.position.set(T.x,.05,T.z),U.rotation.set(0,0,0),U.scale.set(1,1,1)}),h(new Ke(.2,.28,1.35,6),L,u,(U,T)=>{U.position.set(T.x,.85,T.z),U.rotation.set(0,0,0),U.scale.set(1,1,1)}),h(new Ce(.55,.55,.55),new Ze({color:16707722}),u,(U,T)=>{U.position.set(T.x,1.75,T.z),U.rotation.set(0,0,0),U.scale.set(1,1,1)}),h(new kt(.85,.5,4),L,u,(U,T)=>{U.position.set(T.x,2.25,T.z),U.rotation.set(0,Math.PI*.25,0),U.scale.set(1,1,1)})}}else if(s){let p=document.createElement("canvas");p.width=128,p.height=256;let m=p.getContext("2d");m.fillStyle="#111827",m.fillRect(0,0,128,256);for(let g=10;g<246;g+=16)for(let E=8;E<120;E+=18){let x=(E*7+g*13)%5!==0;m.fillStyle=x?(E+g)%3===0?"#bae6fd":"#fde68a":"#1f2937",m.fillRect(E,g,10,9)}let f=new Ft(p);f.colorSpace=Qe;let v=new qe({map:f,color:16777215}),u=new qe({color:1976635});h(new Ce(4.8,2.4,4.8),u,o,(g,E)=>{g.position.set(E.x,.8,E.z),g.rotation.set(0,0,0),g.scale.set(1,1,1)}),h(new Ce(3.8,13.5,3.8),v,o,(g,E)=>{let x=.75+E.i%4*.42;g.position.set(E.x,6.2*x+1,E.z),g.rotation.set(0,0,0),g.scale.set(1,x,1)}),h(new Ce(2.4,2.2,2.4),v,o,(g,E)=>{let x=.75+E.i%4*.42;g.position.set(E.x,13*x+2,E.z),g.rotation.set(0,0,0),g.scale.set(1,1,1)}),h(new Ke(.05,.18,3.2,6),new Ze({color:3718648}),o,(g,E)=>{let x=.75+E.i%4*.42;g.position.set(E.x,13*x+4.4,E.z),g.rotation.set(0,0,0),g.scale.set(1,1,1)});let y=o.filter(g=>a(g.x-g.side*2.4,g.z,2.4)),_=new qe({color:6583435});h(new Ke(.1,.14,5.2,6),_,y,(g,E)=>{g.position.set(E.x-E.side*2.4,2.3,E.z),g.rotation.set(0,0,0),g.scale.set(1,1,1)}),h(new Ce(1.1,.18,.35),new Ze({color:14742270}),y,(g,E)=>{g.position.set(E.x-E.side*2.9,4.9,E.z),g.rotation.set(0,0,0),g.scale.set(1,1,1)})}else{let p=new qi(2.4,1),m=new qe({color:16777215}),f=new Le,v=[],u=[],y=[];o.forEach((E,x)=>{if(v.push({x:E.x,y:1,z:E.z,sx:1.1,sy:1.6+E.i%3*.65,sz:1,col:2696484}),a(E.x+1.4,E.z-1.1,2.8)&&v.push({x:E.x+1.4,y:.3,z:E.z-1.1,sx:.75,sy:.9,sz:.8,col:4472892}),x%2===1){let b=E.x-E.side*2,M=E.z+1.6;if(a(b,M,3)){let I=new R(b+.3,3.4,M);u.push({sPt:new R(b,-.2,M),ePt:I,r:.24}),u.push({sPt:I,ePt:new R(b-1.1,4.7,M+.7),r:.1}),u.push({sPt:I,ePt:new R(b+1.3,4.5,M-.6),r:.09})}}if(x%3===0){let b=E.x+E.side*4.2,M=E.z;a(b,M,4.6)&&y.push({x:b,z:M})}}),h(p,m,v,(E,x,b,M)=>{E.position.set(x.x,x.y,x.z),E.rotation.set(.15,b*.5,.1),E.scale.set(x.sx,x.sy,x.sz),M.setColorAt(b,f.setHex(x.col))});let _=new Ke(.7,1,1,7);h(_,new qe({color:1841431}),u,(E,x)=>d(E,x.sPt,x.ePt,x.r));let g=new Vt(4,14);g.rotateX(-Math.PI/2),h(g,new Ze({color:15357964}),y,(E,x)=>{E.position.set(x.x,-.25,x.z),E.rotation.set(0,0,0),E.scale.set(1,1,1)})}}_createKartMesh(e){let t=Pr(e.kartId||"formula",e.color);if(e.team==="red"||e.team==="blue"){let n=new Tr(1.15,1.42,24);n.rotateX(-Math.PI/2);let i=new Ze({color:e.team==="red"?15680580:3900150,transparent:!0,opacity:.72,side:un}),s=new oe(n,i);s.position.y=.04,t.root.add(s),t.teamRing=s}return this.worldGroup.add(t.root),t}syncAndRender(e,t,n,i,s){for(let a of e){let o=this.kartMeshes.get(a.id);o||(o=this._createKartMesh(a),this.kartMeshes.set(a.id,o)),o.root.position.copy(a.pos),o.root.rotation.y=a.yaw,o.bodyGroup.rotation.y=a.slipAngle,o.bodyGroup.rotation.z=a.isDrifting?a.driftDir*-.09:a.steerInput*-.05;for(let l of o.wheels)l.isFront&&(l.pivot.rotation.y=-a.wheelSteer),l.wMesh.rotation.x=a.wheelSpin;let c=a.nitroTimer>0||a.miniTurboTimer>0||a.boostPadTimer>0;if(o.flameL.visible=c,o.flameR.visible=c,c){let l=a.nitroTimer>0&&a.isTeamNitro,h=(l?1.25:.85)+Math.sin(s*36)*.25;o.flameMat.color.setHex(l?959977:a.nitroTimer>0?3718648:16347926),o.flameL.scale.set(l?1.35:1,l?1.35:1,h),o.flameR.scale.set(l?1.35:1,l?1.35:1,h)}if(a.isDrifting&&a.grounded&&(Math.random()<.72&&this.spawnSkidPair(a),Math.random()<.7)){let l=a.driftCharge>.7?3718648:a.driftCharge>.3?16347926:16707722,h=new R(-Math.sin(a.yaw)*1.1,.25,-Math.cos(a.yaw)*1.1);this.spawnSpark(a.pos.clone().add(h),l)}o.shieldMesh.visible=a.shieldTimer>0,a.shieldTimer>0&&(o.shieldMesh.rotation.y+=i*2.2),o.bubbleMesh.visible=a.bubbleTimer>0,a.bubbleTimer>0?o.bodyGroup.position.y=Math.sin(s*8)*.22+.35:o.bodyGroup.position.y=0}for(let a of this.itemBoxMeshes)a.mesh.visible=a.data.active,a.data.active&&(a.mesh.rotation.y+=i*2.2,a.mesh.rotation.x+=i*1.1,a.mesh.position.y=a.data.pos.y+Math.sin(s*3.5+a.data.s*10)*.2);for(let a of this.sparkPool)a.life>0&&(a.life-=i,a.mesh.position.x+=a.vx*i,a.mesh.position.y+=a.vy*i,a.mesh.position.z+=a.vz*i,a.vy-=14*i,a.life<=0&&(a.mesh.visible=!1));for(let a of this.skidPool)a.life>0&&(a.life-=i,a.life<=0&&(a.mesh.visible=!1));if(this._syncDynamicEntities(n),t){let a=t.moveYaw!==void 0?t.moveYaw:t.yaw,o=t.yaw-a;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;let c=a+o*.32,l=Math.sin(c),h=Math.cos(c),d=7.4,p=3.6,m=new R(t.pos.x-l*d,t.pos.y+p,t.pos.z-h*d),f=new R(t.pos.x+l*6,t.pos.y+1.2,t.pos.z+h*6);this.camPos.lerp(m,Math.min(1,i*10)),this.camLook.lerp(f,Math.min(1,i*14)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook);let v=t.nitroTimer>0?74:t.miniTurboTimer>0||t.boostPadTimer>0?68:62;this.currentFov=ft.lerp(this.currentFov,v,Math.min(1,i*8)),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}this.renderer.render(this.scene,this.camera)}_syncDynamicEntities(e){if(!e)return;let t=new Set(e.hazards.map(i=>i.id));for(let[i,s]of this.hazardMeshes.entries())t.has(i)||(this.scene.remove(s),this.hazardMeshes.delete(i));for(let i of e.hazards)if(!this.hazardMeshes.has(i.id)){let s=new nt,a=new qe({color:16436245});for(let c=0;c<3;c++){let l=c/3*Math.PI*2,h=new oe(new kt(.18,.72,6),a);h.position.set(Math.cos(l)*.22,.16,Math.sin(l)*.22),h.rotation.z=-Math.cos(l)*.95,h.rotation.x=Math.sin(l)*.95,s.add(h)}let o=new oe(new Ke(.06,.09,.28,6),new qe({color:7421714}));o.position.y=.42,s.add(o),s.position.copy(i.pos),this.scene.add(s),this.hazardMeshes.set(i.id,s)}let n=new Set(e.projectiles.map(i=>i.id));for(let[i,s]of this.projectileMeshes.entries())n.has(i)||(this.scene.remove(s),this.projectileMeshes.delete(i));for(let i of e.projectiles){let s=this.projectileMeshes.get(i.id);if(!s){let a=new nt,o=new oe(new Ke(.24,.24,1.05,8),new qe({color:14870768}));o.rotation.x=Math.PI/2;let c=new oe(new kt(.26,.5,8),new qe({color:15680580}));c.rotation.x=Math.PI/2,c.position.z=.76;let l=new qe({color:15680580}),h=new oe(new Ce(.75,.06,.35),l);h.position.z=-.35;let d=new oe(new Ce(.06,.75,.35),l);d.position.z=-.35;let p=new oe(new mt(.22,6,6),new Ze({color:16347926}));p.position.z=-.6,a.add(o,c,h,d,p),s=a,this.scene.add(s),this.projectileMeshes.set(i.id,s)}s.position.copy(i.pos),s.rotation.y=i.yaw}}};var Bd="https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";function Hd(){let r=[window.TOWER_RTDB_URL,window.firebaseConfig&&window.firebaseConfig.databaseURL,(()=>{try{return localStorage.getItem("tower_rtdb_url")||""}catch{return""}})(),Bd];for(let e of r)if(typeof e=="string"&&/^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(e.trim()))return e.trim().replace(/\/+$/,"");return""}var Ks=class{constructor(){this.rtdbUrl=Hd(),this.isRtdbReady=!!this.rtdbUrl,this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null,this.pollTimer=null,this.raceSyncTimer=null,this.racePollTimer=null,this.onRoomUpdate=null,this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1,this.bc=null;try{typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel("tower_kart_rooms_v1"),this.bc.onmessage=e=>{let t=e&&e.data;!t||!this.roomCode||t.roomCode!==this.roomCode||(t.type==="ROOM_STATE"&&t.roomData?(this.roomData=t.roomData,this.onRoomUpdate&&this.onRoomUpdate(this.roomData)):t.type==="RACE_STATE"&&this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate({players:t.players||null,ai:t.ai||null}))})}catch{}}genRoomCode(){return String(Math.floor(1e5+Math.random()*9e5))}async _rtdbPut(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error(`RTDB PUT ${n.status}`);return n.json()}async _rtdbPatch(e,t){if(!this.rtdbUrl)return null;let n=await fetch(`${this.rtdbUrl}/${e}.json`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error(`RTDB PATCH ${n.status}`);return n.json()}async _rtdbGet(e){if(!this.rtdbUrl)return null;let t=await fetch(`${this.rtdbUrl}/${e}.json`);return t.ok?t.json():null}async createRoom({hostId:e,hostName:t,kartId:n="formula",trackId:i,mode:s,teamMode:a=!1,entryFee:o,aiCount:c=0}){this.cleanup();let l=this.genRoomCode();this.roomCode=l,this.playerId=e,this.isHost=!0;let h=Date.now();if(this.roomData={code:l,hostId:e,trackId:i,mode:s,teamMode:!!a,entryFee:o,status:"waiting",aiCount:c,createdAt:h,updatedAt:h,players:{[e]:{id:e,name:t,kartId:n,team:"red",ready:!0,isHost:!0,joinedAt:h}}},this.isRtdbReady)try{await this._rtdbPut(`kartRooms/${l}`,this.roomData),this._startPolling()}catch{this.isRtdbReady=!1}return this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),this.roomData}async joinRoom(e,{playerId:t,playerName:n,kartId:i="formula"}){let s=String(e||"").trim();if(!/^\d{6}$/.test(s))return{ok:!1,error:"\u8ACB\u8F38\u5165 6 \u4F4D\u6578\u623F\u865F"};if(this.cleanup(),this.roomCode=s,this.playerId=t,this.isHost=!1,this.isRtdbReady)try{let o=await this._rtdbGet(`kartRooms/${s}`);if(!o||!o.code)return{ok:!1,error:"\u627E\u4E0D\u5230\u8A72\u623F\u9593\u6216\u5DF2\u7D50\u675F"};let c=o.players||{};if(!c[t]&&Object.keys(c).length>=10)return{ok:!1,error:"\u623F\u9593\u5DF2\u6EFF\uFF08\u4E0A\u9650 10 \u4EBA\uFF09"};let l=0,h=0;Object.values(c).forEach(f=>{f&&f.team==="blue"?h+=1:l+=1});let d=c[t]&&c[t].team||(l<=h?"red":"blue"),p=Date.now(),m={id:t,name:n,kartId:i,team:d,ready:!0,isHost:!1,joinedAt:p};return await this._rtdbPut(`kartRooms/${s}/players/${t}`,m),o.players=o.players||{},o.players[t]=m,this.roomData=o,this._startPolling(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData}}catch{return{ok:!1,error:"\u9023\u7DDA\u5931\u6557\uFF0C\u5DF2\u5207\u63DB\u55AE\u4EBA AI \u6A21\u5F0F"}}let a=Date.now();return this.isHost=!0,this.roomData={code:s,hostId:t,trackId:"coral",mode:"speed",entryFee:0,status:"waiting",aiCount:0,createdAt:a,updatedAt:a,players:{[t]:{id:t,name:n,ready:!0,isHost:!0,joinedAt:a}}},this.onRoomUpdate&&this.onRoomUpdate(this.roomData),{ok:!0,room:this.roomData,fallbackSolo:!0}}async updateRoomConfig(e){if(this.roomData){if(Object.assign(this.roomData,e,{updatedAt:Date.now()}),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}`,e)}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerKart(e){if(!(!this.roomData||!this.playerId)){if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].kartId=e),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{kartId:e})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}}async updatePlayerTeam(e){if(!this.roomData||!this.playerId)return;let t=e==="blue"?"blue":"red";if(this.roomData.players&&this.roomData.players[this.playerId]&&(this.roomData.players[this.playerId].team=t),this.isRtdbReady&&this.roomCode)try{await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`,{team:t})}catch{}this._broadcastLocal(),this.onRoomUpdate&&this.onRoomUpdate(this.roomData)}async fillAI(e=9){await this.updateRoomConfig({aiCount:Math.max(0,Math.min(9,e))})}async startRace(){if(this.isRtdbReady&&this.roomCode)try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState`,null),await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,null)}catch{}await this.updateRoomConfig({status:"racing",startedAt:Date.now()})}async resetRoomToWaiting(){this.stopRaceSync(),this.roomData&&await this.updateRoomConfig({status:"waiting"})}startRaceSync(e,t){if(this.stopRaceSync(),this.onRemoteRaceUpdate=t,!this.roomCode||!this.playerId)return;this._ssePlayers={},this._sseAi={};let n=!1,i=(c,l,h,d)=>{let p=String(l||"/").replace(/^\/+|\/+$/g,"");if(!p){d&&h&&typeof h=="object"?Object.assign(c,h):(Object.keys(c).forEach(v=>delete c[v]),h&&typeof h=="object"&&Object.assign(c,h));return}let m=p.split("/"),f=m[0];m.length===1?h===null?delete c[f]:d&&h&&typeof h=="object"&&c[f]&&typeof c[f]=="object"?Object.assign(c[f],h):c[f]=h:m.length>=2&&((!c[f]||typeof c[f]!="object")&&(c[f]={}),h===null?delete c[f][m[1]]:c[f][m[1]]=h)},s=(c,l,h)=>{if(typeof EventSource>"u"||!this.isRtdbReady)return null;try{let d=new EventSource(`${this.rtdbUrl}/kartRooms/${this.roomCode}/${c}.json`),p=(m,f)=>{try{let v=JSON.parse(m.data);if(!v||typeof v!="object")return;i(l,v.path,v.data,f),n=!0,this.onRemoteRaceUpdate&&this.onRemoteRaceUpdate(h?{players:null,ai:l}:{players:l,ai:null})}catch{}};return d.addEventListener("put",m=>p(m,!1)),d.addEventListener("patch",m=>p(m,!0)),d.onerror=()=>{n=!1},d}catch{return null}};this.isRtdbReady&&(this._raceEs=s("raceState",this._ssePlayers,!1),this.isHost||(this._aiEs=s("aiState",this._sseAi,!0)));let a=async()=>{if(!this.roomCode||!this.playerId||this._pushBusy)return;let c=e?e():null;if(c){if(this.bc)try{this.bc.postMessage({type:"RACE_STATE",roomCode:this.roomCode,players:{[this.playerId]:c.player},ai:this.isHost&&c.ai?c.ai:null})}catch{}if(this.isRtdbReady){this._pushBusy=!0;try{await this._rtdbPut(`kartRooms/${this.roomCode}/raceState/${this.playerId}`,c.player),this.isHost&&c.ai&&await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`,c.ai)}catch{}finally{this._pushBusy=!1}}}},o=async()=>{if(!(!this.roomCode||!this.isRtdbReady||this._pollBusy||n)){this._pollBusy=!0;try{let[c,l]=await Promise.all([this._rtdbGet(`kartRooms/${this.roomCode}/raceState`),this.isHost?Promise.resolve(null):this._rtdbGet(`kartRooms/${this.roomCode}/aiState`)]);this.onRemoteRaceUpdate&&(c||l)&&this.onRemoteRaceUpdate({players:c||null,ai:l||null})}catch{}finally{this._pollBusy=!1}}};this.raceSyncTimer=setInterval(a,65),this.isRtdbReady&&(this.racePollTimer=setInterval(o,350))}stopRaceSync(){if(this._raceEs){try{this._raceEs.close()}catch{}this._raceEs=null}if(this._aiEs){try{this._aiEs.close()}catch{}this._aiEs=null}this.raceSyncTimer&&(clearInterval(this.raceSyncTimer),this.raceSyncTimer=null),this.racePollTimer&&(clearInterval(this.racePollTimer),this.racePollTimer=null),this.onRemoteRaceUpdate=null,this._pushBusy=!1,this._pollBusy=!1}async leaveRoom(){let e=this.roomCode,t=this.playerId;if(this.isRtdbReady&&e&&t)try{await this._rtdbPut(`kartRooms/${e}/players/${t}`,null)}catch{}this.cleanup()}_broadcastLocal(){if(this.bc&&this.roomData)try{this.bc.postMessage({type:"ROOM_STATE",roomCode:this.roomCode,roomData:this.roomData})}catch{}}_startPolling(){this.pollTimer&&clearInterval(this.pollTimer),!(!this.isRtdbReady||!this.roomCode)&&(this.pollTimer=setInterval(async()=>{if(this.roomCode)try{let e=await this._rtdbGet(`kartRooms/${this.roomCode}`);e&&(this.roomData=e,this.onRoomUpdate&&this.onRoomUpdate(this.roomData))}catch{}},1500))}cleanup(){this.stopRaceSync(),this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this.roomCode="",this.playerId="",this.isHost=!1,this.roomData=null}};var Vo=class{constructor(){this.ctx=null;try{this.muted=localStorage.getItem("tower_kart_muted")==="1"}catch{this.muted=!1}}ensureCtx(){if(this.muted)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){this.muted=!!e;try{localStorage.setItem("tower_kart_muted",this.muted?"1":"0")}catch{}}tone(e,t=.08,n="sine",i=.12,s=0,a=null){let o=this.ensureCtx();if(!o)return;let c=o.currentTime+s,l=o.createOscillator(),h=o.createGain();l.type=n,l.frequency.setValueAtTime(e,c),a!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(20,a),c+t),h.gain.setValueAtTime(i,c),h.gain.exponentialRampToValueAtTime(.001,c+t),l.connect(h),h.connect(o.destination),l.start(c),l.stop(c+t+.02)}countdown(e=!1){e?this.tone(880,.28,"triangle",.18,0,1174):this.tone(440,.14,"sine",.14)}driftTick(){this.tone(240+Math.random()*80,.04,"sawtooth",.03)}miniTurbo(){this.tone(360,.18,"sawtooth",.12,0,720),this.tone(540,.14,"triangle",.1,.03,960)}nitro(){this.tone(280,.35,"sawtooth",.14,0,920),this.tone(420,.35,"triangle",.12,.04,1280)}boostPad(){this.tone(520,.2,"triangle",.14,0,1040)}itemPickup(){this.tone(587,.07,"sine",.12,0),this.tone(880,.12,"sine",.12,.06)}itemUse(){this.tone(660,.1,"triangle",.12,0,440)}hit(){this.tone(180,.25,"sawtooth",.16,0,65)}shieldBlock(){this.tone(740,.12,"sine",.14,0,1100)}lap(){this.tone(523,.1,"triangle",.14,0),this.tone(659,.1,"triangle",.14,.08),this.tone(784,.18,"triangle",.16,.16)}finish(e=1){e===1?[523,659,784,1046].forEach((t,n)=>{this.tone(t,.22,"triangle",.15,n*.09)}):[440,523,659].forEach((t,n)=>{this.tone(t,.18,"sine",.12,n*.1)})}},at=new Vo;(function(){"use strict";function r(N,D=""){try{return localStorage.getItem(N)||D}catch{return D}}function e(N,D){try{localStorage.setItem(N,D)}catch{}}function t(){let N=new Date;return`${String(N.getHours()).padStart(2,"0")}:${String(N.getMinutes()).padStart(2,"0")}`}function n(N){let D=Math.max(0,Math.floor(N)),$=Math.floor(D/6e4),ue=Math.floor(D%6e4/1e3),w=Math.floor(D%1e3/10);return`${String($).padStart(2,"0")}:${String(ue).padStart(2,"0")}.${String(w).padStart(2,"0")}`}function i(N){return N===1?"1st":N===2?"2nd":N===3?"3rd":`${N}th`}let s={id:r("tower_guest_id","")||`guest_${Math.random().toString(36).slice(2,8)}`,towerPlayerId:r("tower_active_auth_id",""),isAuthenticated:!1,nickname:"\u9B3C\u5CF6\u8ECA\u624B",coins:500,logs:[],ownedKarts:["formula"]};e("tower_guest_id",s.id);function a(){return s.towerPlayerId?`tower_profile_mirror_v1_${s.towerPlayerId}`:`tower_guest_mirror_v1_${s.id}`}function o(N){let D=It(N);return D.price<=0?!0:Array.isArray(s.ownedKarts)&&s.ownedKarts.includes(D.id)}function c(N){let D=new Set(["formula"]);Array.isArray(N)&&N.forEach($=>{typeof $=="string"&&$.startsWith("kart_")&&D.add($.slice(5))}),s.ownedKarts=Array.from(D)}function l(){try{let N=r(a(),"");if(N){let D=JSON.parse(N);D.nickname&&(s.nickname=String(D.nickname).slice(0,12)),Number.isFinite(Number(D.coins))&&(s.coins=Math.max(0,Math.round(Number(D.coins)))),Array.isArray(D.logs)&&(s.logs=D.logs.slice(0,30)),Array.isArray(D.ownedKarts)&&(s.ownedKarts=Array.from(new Set(["formula",...D.ownedKarts])))}}catch{}L(),W()}function h(){e(a(),JSON.stringify({nickname:s.nickname,coins:s.coins,logs:s.logs.slice(0,30),ownedKarts:s.ownedKarts}))}function d(N=!0){h(),L();try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:s.coins,nickname:s.nickname,logs:s.logs,persistCloud:N,fromAuth:s.isAuthenticated,expectedPlayerId:s.towerPlayerId||""},"*")}catch{}}function p(N,D){let $=Math.round(Number(N)||0);s.coins=Math.max(0,s.coins+$),s.logs.unshift({floor:"5F",reason:D,delta:$,time:t()}),s.logs=s.logs.slice(0,30),d(!0)}function m(N){try{if(window.parent&&window.parent!==window)return window.parent.postMessage(N,"*"),!0}catch{}return!1}function f(N="lobby",D="",$=0){m({type:"TOWER_CHILD_PRESENCE_UPDATE",floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",status:N,roomCode:D,entryFee:$})}let v=10,u={view:"lobby",trackId:"coral",mode:"speed",teamMode:!1,kartId:It(r("tower_kart_selected_id","formula")).id,entryFee:0,aiCount:0,autoMiniTurbo:r("tower_kart_auto_mt","0")==="1"},y=new Ks,_=null,g=null,E=0,x={left:!1,right:!1,touchSteer:0,drift:!1,brake:!1};function b(){if(x.touchSteer!==0)return x.touchSteer;let N=0;return x.left&&(N-=1),x.right&&(N+=1),N}let M=N=>document.getElementById(N),I=null;function S(N){let D=M("kartToast");D&&(D.textContent=N,D.classList.add("show"),I&&clearTimeout(I),I=setTimeout(()=>D.classList.remove("show"),2e3))}function L(){let N=M("lobbyCoinValue"),D=M("lobbyNickValue");N&&(N.textContent=String(s.coins)),D&&(D.textContent=s.nickname||"\u9B3C\u5CF6\u8ECA\u624B")}function U(){let N=M("rtdbStatusBadge");N&&(y.isRtdbReady?(N.textContent="\u{1F310} \u96F2\u7AEF\u9023\u7DDA\u623F\u9593\u5C31\u7DD2",N.className="rtdb-badge online"):(N.textContent="\u{1F916} \u55AE\u4EBA / AI \u6A21\u5F0F\uFF08RTDB \u672A\u8A2D\u5B9A\uFF09",N.className="rtdb-badge fallback"))}let T={kart:"kartPickerModal",track:"trackPickerModal",mode:"modePickerModal",bet:"betPickerModal",join:"joinRoomModal"};function z(){let N=It(u.kartId),D=zn[u.trackId]||zn.coral;M("summaryKartName")&&(M("summaryKartName").textContent=`${N.icon} ${N.name}`),M("summaryTrackName")&&(M("summaryTrackName").textContent=D.name),M("summaryModeName")&&(u.teamMode?M("summaryModeName").textContent=u.mode==="item"?"\u{1F6E1}\uFE0F\u{1F381} \u7D44\u968A\u9053\u5177":"\u{1F534}\u{1F535} \u7D44\u968A\u7AF6\u901F":M("summaryModeName").textContent=u.mode==="item"?"\u{1F381} \u500B\u4EBA\u9053\u5177":"\u{1F3C1} \u500B\u4EBA\u7AF6\u901F"),M("summaryFeeName")&&(M("summaryFeeName").textContent=u.entryFee>0?`\u{1FA99} ${u.entryFee}`:"\u514D\u8CBB\u7DF4\u8ECA")}function G(N){if((N==="track"||N==="mode"||N==="bet")&&y.roomData&&!y.isHost){S("\u26A0\uFE0F \u50C5\u623F\u4E3B\u53EF\u8ABF\u6574\u8CFD\u9053\u3001\u6A21\u5F0F\u8207\u8CED\u91D1");return}let D=T[N];if(!D)return;let $=M(D);$&&($.classList.add("open"),N==="track"&&requestAnimationFrame(()=>Qi()))}function J(N){if(!N){Object.values(T).forEach($=>M($)?.classList.remove("open"));return}let D=T[N];D&&M(D)?.classList.remove("open")}function pe(){document.querySelectorAll("[data-track]").forEach(N=>{N.classList.toggle("active",N.getAttribute("data-track")===u.trackId)}),document.querySelectorAll("[data-mode]").forEach(N=>{let D=N.getAttribute("data-mode"),$=N.getAttribute("data-team")==="true";N.classList.toggle("active",D===u.mode&&$===u.teamMode)}),document.querySelectorAll("[data-fee]").forEach(N=>{N.classList.toggle("active",Number(N.getAttribute("data-fee"))===u.entryFee)})}let te=new Map,X=null,K=null,j=null;function ne(N,D,$){let ue=It(N),w=D!==void 0?D:ue.color,O=$!==void 0?$:ue.accent,V=`${ue.id}_${w}_${O}`;if(te.has(V))return te.get(V);try{if(!X){let me=document.createElement("canvas");me.width=240,me.height=144,X=new Fn({canvas:me,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),X.setPixelRatio(1),X.setSize(240,144,!1),X.setClearColor(0,0),K=new ai,K.add(new Rr(16777215,.98));let fe=new hn(14742270,1.5);fe.position.set(4,7,5),K.add(fe);let ve=new hn(3718648,.9);ve.position.set(-5,3,-4),K.add(ve),j=new yt(34,240/144,.1,40),j.position.set(2.3,1.45,2.7),j.lookAt(0,.45,0)}let F=Pr(ue.id,w,O),B=F&&F.root?F.root:F;B.rotation.y=Math.PI*.24,K.add(B),X.clear(),X.render(K,j);let le=X.domElement.toDataURL("image/png");return K.remove(B),te.set(V,le),le}catch{return te.set(V,""),""}}function ge(N,D,$){let ue=ne(N.id,D,$);return ue?`<img class="paddock-kart-img" src="${ue}" alt="${xe(N.name)}" />`:`<span class="paddock-kart-ico">${N.icon}</span>`}function C(){if(!y.roomData){M("roomCodeDisplay")&&(M("roomCodeDisplay").textContent="------"),M("roomCountBadge")&&(M("roomCountBadge").textContent="\u958B\u623F\u4E2D..."),z();return}let N=y.roomData;N.trackId&&zn[N.trackId]&&(u.trackId=N.trackId),N.mode&&(u.mode=N.mode==="item"?"item":"speed"),N.teamMode!==void 0&&(u.teamMode=!!N.teamMode),N.entryFee!==void 0&&(u.entryFee=Number(N.entryFee)||0),N.aiCount!==void 0&&(u.aiCount=Math.max(0,Math.min(v-1,Number(N.aiCount)||0))),pe(),z(),M("roomCodeDisplay")&&(M("roomCodeDisplay").textContent=N.code);let D=s.towerPlayerId||s.id,$=M("roomPlayersList"),ue=Object.values(N.players||{}).sort((Ee,Pe)=>{let De=Number(Ee.joinedAt||0)-Number(Pe.joinedAt||0);return De!==0?De:String(Ee.id||"").localeCompare(String(Pe.id||""))}),w=Math.max(0,Math.min(v-ue.length,Number(N.aiCount)||0)),O=Math.min(v,ue.length+w),V=M("roomCountBadge");V&&(V.textContent=u.teamMode?`\u7D05\u85CD\u7D44\u968A \xB7 \u771F\u4EBA ${ue.length} \xB7 AI ${w} \xB7 \u9EDE\u81EA\u5DF1\u5E2D\u4F4D\u63DB\u968A`:`\u771F\u4EBA ${ue.length} \xB7 AI ${w} \xB7 \u5171 ${O}/${v} \u5E2D`);let F=0,B=0,le=ue.slice(0,v).map((Ee,Pe)=>{let De=Ee.team==="blue"?"blue":Ee.team==="red"||Pe%2===0?"red":"blue";return De==="blue"?B+=1:F+=1,De}),me=1,fe=ue.slice(0,v).map((Ee,Pe)=>{let De=It(Ee.kartId||"formula"),Te=String(Ee.id)===String(D),Fe=le[Pe],Ne=u.teamMode?` team-${Fe}`:"",we=u.teamMode?`<span class="slot-tag team-${Fe}">${Fe==="red"?"\u{1F534} \u7D05\u968A":"\u{1F535} \u85CD\u968A"}</span>`:Ee.isHost?'<span class="slot-tag host">\u{1F451} \u623F\u4E3B</span>':'<span class="slot-tag ready">\u2705 \u5C31\u7DD2</span>',Oe=u.teamMode&&Te?' onclick="KartApp.toggleMyTeam()" style="cursor:pointer;" title="\u9EDE\u64CA\u5207\u63DB\u7D05/\u85CD\u968A"':"";return`
        <div class="paddock-card player${Te?" is-me":""}${Ne}"${Oe}>
          <div class="paddock-top">
            <span class="seat-num">P${me++}</span>
            ${we}
          </div>
          <div class="paddock-kart">
            ${ge(De)}
            <span class="paddock-kart-name">${De.name}</span>
          </div>
          <div class="paddock-driver">${Te?"\u2B50 ":""}${xe(Ee.name||"\u9B3C\u5CF6\u8ECA\u624B")}</div>
        </div>
      `}).join("");for(let Ee=0;Ee<w;Ee++){let Pe=mi[Ee%mi.length],De=It(Pe.kartId),Te="red";F<=B?(Te="red",F+=1):(Te="blue",B+=1);let Fe=u.teamMode?` team-${Te}`:"",Ne=u.teamMode?`<span class="slot-tag team-${Te}">${Te==="red"?"\u{1F534} \u7D05\u968AAI":"\u{1F535} \u85CD\u968AAI"}</span>`:'<span class="slot-tag ai">\u{1F916} AI</span>';fe+=`
        <div class="paddock-card ai${Fe}">
          <div class="paddock-top">
            <span class="seat-num">P${me++}</span>
            ${Ne}
          </div>
          <div class="paddock-kart">
            ${ge(De,Pe.color,Pe.accent)}
            <span class="paddock-kart-name">${De.name}</span>
          </div>
          <div class="paddock-driver">${xe(Pe.name)}</div>
        </div>
      `}for(;me<=v;)fe+=`
        <button type="button" class="paddock-card empty" onclick="KartApp.openInviteModal()">
          <span class="seat-num">P${me++}</span>
          <span>\uFF0B \u9080\u8ACB\u5CF6\u53CB</span>
        </button>
      `;$.innerHTML=fe;let ve=M("btnFillAI"),be=M("btnStartRoomRace"),Ae=M("roomGuestWaitHint");ve&&(ve.style.display=y.isHost?"":"none"),be&&(be.style.display=y.isHost?"":"none"),Ae&&(Ae.style.display=y.isHost?"none":"")}y.onRoomUpdate=N=>{C(),N&&N.status==="racing"&&u.view!=="race"&&Xe({trackId:N.trackId||u.trackId,mode:N.mode||u.mode,teamMode:!!N.teamMode,entryFee:Number(N.entryFee)||0,aiCount:Number(N.aiCount)||0,roomCode:N.code})};function P(){y.roomData&&y.isHost&&y.updateRoomConfig({trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount})}function q(N){u.trackId=zn[N]?N:"coral",pe(),z(),P(),J("track")}function se(N,D=!1){u.mode=N==="item"?"item":"speed",u.teamMode=!!D,pe(),z(),P(),J("mode")}function H(){if(!u.teamMode||!y.roomData)return;let N=s.towerPlayerId||s.id,D=y.roomData.players&&y.roomData.players[N],ue=(D&&D.team==="blue"?"blue":"red")==="red"?"blue":"red";y.updatePlayerTeam(ue),S(ue==="red"?"\u{1F534} \u5DF2\u5207\u63DB\u81F3\u7D05\u968A":"\u{1F535} \u5DF2\u5207\u63DB\u81F3\u85CD\u968A")}function ie(N){let D=[0,50,200].includes(Number(N))?Number(N):0;if(D>0&&s.coins<D){S(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700\u8981 ${D} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`);return}u.entryFee=D,pe(),z(),P()}function k(N){u.aiCount=Math.max(0,Math.min(v-1,Number(N)||0)),pe(),z(),P()}function W(){o(u.kartId)||(u.kartId="formula",e("tower_kart_selected_id","formula")),document.querySelectorAll("[data-kart]").forEach(N=>{let D=N.getAttribute("data-kart"),$=It(D),ue=o(D),w=ue&&D===u.kartId;N.classList.toggle("active",w),N.classList.toggle("locked",!ue);let O=N.querySelector(".kart-price-badge");O||(O=document.createElement("div"),O.className="kart-price-badge",N.appendChild(O)),ue?w?(O.textContent="\u2705 \u99D5\u99DB\u4E2D",O.className="kart-price-badge equipped"):(O.textContent="\u5DF2\u64C1\u6709",O.className="kart-price-badge owned"):(O.textContent=`\u{1F512} \u{1F4B0}${$.price.toLocaleString()}`,O.className="kart-price-badge locked")}),Ji(u.kartId)}function Z(N){let D=It(N);if(!o(D.id)){if(s.coins<D.price){S(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u89E3\u9396\u300C${D.name}\u300D\u9700\u8981 \u{1F4B0}${D.price.toLocaleString()}\uFF0C\u76EE\u524D \u{1F4B0}${s.coins.toLocaleString()}\uFF09`);return}if(!window.confirm(`\u662F\u5426\u82B1\u8CBB \u{1F4B0}${D.price.toLocaleString()} \u8CFC\u8CB7\u300C${D.icon} ${D.name}\u300D\uFF1F`))return;!!(window.parent&&window.parent!==window)?(window.parent.postMessage({type:"TOWER_UNLOCK_KART",kartId:D.id,price:D.price,name:D.name},"*"),s.coins=Math.max(0,s.coins-D.price),s.ownedKarts=Array.from(new Set([...s.ownedKarts,D.id])),u.kartId=D.id,e("tower_kart_selected_id",u.kartId),h(),L(),W(),z(),y.roomData&&y.updatePlayerKart(u.kartId),S(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${D.icon} ${D.name}\u300D\uFF01`)):(p(-D.price,`\u8CFC\u8CB7\u5361\u4E01\u8ECA\uFF1A${D.name}`),s.ownedKarts=Array.from(new Set([...s.ownedKarts,D.id])),u.kartId=D.id,e("tower_kart_selected_id",u.kartId),h(),W(),z(),y.roomData&&y.updatePlayerKart(u.kartId),S(`\u{1F389} \u5DF2\u8CFC\u8CB7\u4E26\u88DD\u5099\u300C${D.icon} ${D.name}\u300D\uFF01`)),J("kart");return}u.kartId=D.id,e("tower_kart_selected_id",u.kartId),W(),z(),y.roomData&&y.updatePlayerKart(u.kartId),J("kart")}function ee(N){return N>0&&s.coins<N?(S(`\u26A0\uFE0F \u7A7A\u5CF6\u91D1\u5E63\u4E0D\u8DB3\uFF08\u8CFD\u9053\u5E95\u6CE8\u9700\u8981 ${N} \u{1FA99}\uFF0C\u76EE\u524D ${s.coins} \u{1FA99}\uFF09`),!1):!0}function ae(){if(!o(u.kartId)){S("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}ee(u.entryFee)&&Xe({trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount})}let A=null;async function ce(N=!1){if(!o(u.kartId))if(N)u.kartId="starter";else{S("\u26A0\uFE0F \u8ACB\u5148\u89E3\u9396\u6216\u9078\u64C7\u5DF2\u64C1\u6709\u7684\u8ECA\u8F1B\uFF01");return}if(!ee(u.entryFee))if(N)u.entryFee=0;else return;y.roomData&&await y.leaveRoom();let D=s.towerPlayerId||s.id;await y.createRoom({hostId:D,hostName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId,trackId:u.trackId,mode:u.mode,teamMode:u.teamMode,entryFee:u.entryFee,aiCount:u.aiCount}),f("waiting",y.roomCode,u.entryFee),N||S(`\u{1F388} \u5DF2\u958B\u555F\u6D6E\u7A7A\u5CF6\u8CFD\u9053\u623F ${y.roomCode}`)}async function Y(){return y.roomData||A||(A=ce(!0).finally(()=>{A=null})),A}async function Q(N){let D=String(N||M("joinCodeInput")?.value||"").trim();if(!D)return;u.view==="race"&&wn(),y.roomCode&&y.roomCode!==D&&await y.leaveRoom();let $=s.towerPlayerId||s.id,ue=await y.joinRoom(D,{playerId:$,playerName:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:u.kartId});if(!ue.ok){S(`\u26A0\uFE0F ${ue.error}`);return}J("join"),M("joinCodeInput")&&(M("joinCodeInput").value=""),ue.fallbackSolo?S(`\u{1F916} \u5DF2\u958B\u555F\u672C\u6A5F AI \u7DF4\u8ECA\u623F ${D}`):S(`\u{1F388} \u5DF2\u767B\u5CF6\u52A0\u5165\u8CFD\u9053\u623F ${D}`)}async function de(){await y.leaveRoom(),C(),f("lobby","",0)}function ye(){let N=y.roomCode||M("roomCodeDisplay")?.textContent||"";if(!(!N||N==="000000"))try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(N);else{let D=document.createElement("textarea");D.value=N,document.body.appendChild(D),D.select(),document.execCommand("copy"),D.remove()}S(`\u{1F4CB} \u5DF2\u8907\u88FD\u623F\u865F ${N}\uFF01\u5FEB\u50B3\u7D66\u597D\u53CB\u5427`)}catch{S(`\u{1F388} \u623F\u865F\uFF1A${N}`)}}let Me=[],Se=new Map,Be=null;function xe(N){return String(N??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Re(){let N=M("inviteModal"),D=M("kartInviteFriendsContainer"),$=M("kartInviteRoomCode");if($&&($.textContent=y.roomCode||"------"),N&&N.classList.add("open"),!!D){if(!s.isAuthenticated){D.innerHTML=`
        <div style="font-size:0.84rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
          <p style="margin:0 0 8px;">\u{1F512} \u767B\u5165\u300C\u7A7A\u5CF6\u901A\u884C\u8B49\u300D\u5F8C\uFF0C\u5373\u53EF\u76F4\u63A5\u5411\u7DDA\u4E0A\u5CF6\u53CB\u767C\u9001\u300C\u{1F388} \u79D2\u767B\u5CF6\u300D\u5373\u6642\u5C0D\u6230\u9080\u8ACB\uFF01</p>
          <p style="margin:0;color:#cbd5e1;font-size:0.78rem;">\uFF08\u65C5\u4EBA\u8A2A\u5BA2\u4ECD\u53EF\u9EDE\u4E0A\u65B9\u300C\u{1F4CB} \u8907\u88FD\u623F\u865F\u300D\u50B3\u7D66\u670B\u53CB\u8F38\u5165\u52A0\u5165\uFF09</p>
        </div>`;return}D.innerHTML='<div style="font-size:0.84rem;color:#94a3b8;text-align:center;padding:14px;">\u8F09\u5165\u7A7A\u5CF6\u597D\u53CB\u4E2D...</div>',m({type:"TOWER_REQUEST_FRIENDS_STATUS"})||(D.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u8ACB\u5F9E\u300C\u{1F388} \u904A\u6232\u4E16\u754C\u5927\u6A13\u300D\u9032\u5165 5F \u9B3C\u5CF6\u5361\u4E01\u8ECA\u4EE5\u8B80\u53D6\u7A7A\u5CF6\u597D\u53CB\u5217\u8868\uFF0C\u6216\u76F4\u63A5\u8907\u88FD\u4E0A\u65B9 6 \u78BC\u623F\u865F\u50B3\u7D66\u670B\u53CB\uFF01</div>')}}function Ve(){M("inviteModal")?.classList.remove("open")}function ot(){let N=M("kartInviteFriendsContainer");if(!N||!s.isAuthenticated)return;if(!Me.length){N.innerHTML='<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">\u76EE\u524D\u5C1A\u7121\u7A7A\u5CF6\u597D\u53CB\uFF01\u53EF\u56DE\u300C\u{1F388} \u7A7A\u5CF6\u5EE3\u5834 \u2192 \u{1F465} \u597D\u53CB\u300D\u65B0\u589E\u3002</div>';return}let D=Date.now(),$=Me.slice().sort((V,F)=>{let B=V.presence&&V.presence.status!=="offline"&&D-Number(V.presence.updatedAt||0)<75e3;return(F.presence&&F.presence.status!=="offline"&&D-Number(F.presence.updatedAt||0)<75e3?1:0)-(B?1:0)}),ue=!1,w=`
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:#94a3b8;padding:0 2px 4px;">
        <span>\u9EDE\u64CA\u300C\u{1F388} \u9080\u8ACB\u767B\u5CF6\u300D\uFF0C\u5C0D\u65B9\u756B\u9762\u5C07\u7ACB\u5373\u98C4\u51FA\u901A\u77E5</span>
        <button type="button" style="border:none;background:transparent;color:#38bdf8;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="KartApp.openInviteModal()">\u{1F504} \u91CD\u65B0\u6574\u7406</button>
      </div>`,O=$.map(V=>{let F=String(V.accountId||"").trim(),B=V.nickname||F,le=V.presence||{},me=!!(le&&le.status!=="offline"&&le.updatedAt&&D-Number(le.updatedAt)<75e3),fe=me&&le.status==="waiting"&&String(le.roomCode||"")===String(y.roomCode||""),ve=le.floor==="5F"?"\u9B3C\u5CF6\u5361\u4E01\u8ECA":le.floor==="4F"?"\u6578\u7368\u53E4\u5CF6":le.floor==="3F"?"\u9F8D\u9580\u7A7A\u5CF6":le.floor==="2F"?"\u62C9\u5BC6\u6D6E\u7A7A\u5CF6":le.floor==="1F"?"\u6C42\u751F\u71DF\u5730":"\u7A7A\u5CF6\u5EE3\u5834",be=me?fe?`\u{1F7E2} \u5DF2\u5728\u672C\u8CFD\u9053\u623F (${y.roomCode})`:le.status==="playing"?`\u{1F3AE} ${ve} \u5C0D\u6230\u9032\u884C\u4E2D`:le.status==="waiting"&&le.roomCode?`\u{1F7E2} ${ve} \u7B49\u5F85\u5BA4 (\u623F\u865F ${le.roomCode})`:`\u{1F7E2} \u6F2B\u904A\u65BC ${le.gameName==="\u904A\u6232\u4E16\u754C\u5927\u6A13"?"\u7A7A\u5CF6\u5EE3\u5834":le.gameName||ve}`:"\u26AB \u96E2\u7DDA\uFF08\u4ECD\u53EF\u634E\u51FA\u9080\u8ACB\uFF09",Ae=`${y.roomCode}_${F}`,Ee=Number(Se.get(Ae)||0),Pe=Ee>0?8e3-(D-Ee):0,De=Pe>0,Te=Ee>0;De&&(ue=!0);let Fe="";return fe?Fe='<button type="button" class="btn-secondary btn-xs" disabled>\u{1F3DD}\uFE0F \u540C\u623F\u4E2D</button>':De?Fe=`<button type="button" class="btn-secondary btn-xs" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>\u2705 \u5DF2\u9001\u51FA (${Math.ceil(Pe/1e3)}s)</button>`:Te?Fe=`<button type="button" class="btn-invite btn-xs" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#1e293b;" onclick="KartApp.inviteFriend('${xe(F)}', '${xe(B)}')">\u{1F501} \u518D\u6B21\u53EC\u559A</button>`:Fe=`<button type="button" class="btn-invite btn-xs" onclick="KartApp.inviteFriend('${xe(F)}', '${xe(B)}')">\u{1F388} \u9080\u8ACB\u767B\u5CF6</button>`,`
        <div class="friend-invite-row">
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${xe(B)} <small style="color:#94a3b8;">(${xe(F)})</small></div>
            <div style="font-size:0.74rem;color:${me?"#6ee7b7":"#94a3b8"};">${xe(be)}</div>
          </div>
          ${Fe}
        </div>
      `}).join("");N.innerHTML=w+O,ue&&!Be&&(Be=setTimeout(()=>{Be=null,M("inviteModal")?.classList.contains("open")&&ot()},1e3))}function Ie(N,D){if(!y.roomCode)return;let $=`${y.roomCode}_${N}`,ue=Number(Se.get($)||0),w=ue>0;ue>0&&Date.now()-ue<8e3||(Se.set($,Date.now()),ot(),m({type:"TOWER_SEND_ROOM_INVITE",targetId:N,floor:"5F",gameName:"\u9B3C\u5CF6\u5361\u4E01\u8ECA",roomCode:y.roomCode,entryFee:Number(y.roomData?.entryFee)||0}),S(w?`\u{1F501} \u5DF2\u518D\u6B21\u53EC\u559A\u300C${D}\u300D\u964D\u843D\u623F\u865F ${y.roomCode}\uFF01`:`\u{1F388} \u5DF2\u53EC\u559A\u300C${D}\u300D\u964D\u843D\u623F\u865F ${y.roomCode}\uFF01`))}function Xe({trackId:N,mode:D,teamMode:$=!1,entryFee:ue,aiCount:w,roomCode:O=""}){if(ue>0){if(!ee(ue))return;p(-ue,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u5831\u540D\u8CBB (${zn[N]?.name||N})`)}kn=!1,Wn(),at.ensureCtx(),u.view="race",M("lobbyView").classList.remove("active"),M("raceView").classList.add("active"),M("finishModal").classList.remove("open"),M("settingsModal").classList.remove("open"),f("playing",O,ue);let V=M("kartCanvas");_||(_=new $s(V),window.addEventListener("resize",()=>_&&_.resize())),_.resize();let F=Bo(N);_.buildTrackScene(F,D);let B=s.towerPlayerId||s.id,le=O&&y.roomData&&y.roomData.players?Object.values(y.roomData.players).sort((De,Te)=>{let Fe=Number(De.joinedAt||0)-Number(Te.joinedAt||0);return Fe!==0?Fe:String(De.id||"").localeCompare(String(Te.id||""))}):null,me=[],fe=null,ve=0,be=0;if(le&&le.length>0){let De=le.slice(0,v),Te=Math.max(0,Math.min(v-De.length,Number(w)||0)),Fe=Math.min(v,De.length+Te);De.forEach((Ne,we)=>{let Oe=String(Ne.id)===String(B),$e=It(Oe?o(u.kartId)?u.kartId:"formula":Ne.kartId||"formula"),He=F.getStartTransform(we,Fe),Ge=null;$&&(Ge=Ne.team==="blue"?"blue":Ne.team==="red"||we%2===0?"red":"blue",Ge==="blue"?be+=1:ve+=1);let vt=Ar({id:Oe?B:String(Ne.id),name:Ne.name||"\u9B3C\u5CF6\u8ECA\u624B",kartId:$e.id,isPlayer:Oe,isAI:!1,color:$e.color,accentColor:$e.accent,startTransform:He,skill:1,mode:D,team:Ge});vt.isRemote=!Oe,vt.isRemote?(vt._netPos=vt.pos.clone(),vt._netYaw=vt.yaw,vt._netSteer=0):fe=vt,me.push(vt)});for(let Ne=0;Ne<Te;Ne++){let we=mi[Ne%mi.length],Oe=F.getStartTransform(De.length+Ne,Fe),$e=null;$&&(ve<=be?($e="red",ve+=1):($e="blue",be+=1));let He=Ar({id:we.id,name:we.name,kartId:we.kartId,isPlayer:!1,isAI:!0,color:we.color,accentColor:we.accent,startTransform:Oe,skill:we.skill,mode:D,team:$e});He._laneOffset=we.lane,He._netPos=He.pos.clone(),He._netYaw=He.yaw,me.push(He)}}if(!fe){let De=Math.max(0,Math.min(v-1,Number(w)||0)),Te=1+De,Fe=It(o(u.kartId)?u.kartId:"formula"),Ne=F.getStartTransform(0,Te),we=$?"red":null;$&&(ve+=1),fe=Ar({id:"player",name:s.nickname||"\u9B3C\u5CF6\u8ECA\u624B",kartId:Fe.id,isPlayer:!0,isAI:!1,color:Fe.color,accentColor:Fe.accent,startTransform:Ne,skill:1,mode:D,team:we}),me.push(fe);for(let Oe=0;Oe<De;Oe++){let $e=mi[Oe%mi.length],He=F.getStartTransform(Oe+1,Te),Ge=null;$&&(ve<=be?(Ge="red",ve+=1):(Ge="blue",be+=1));let vt=Ar({id:$e.id,name:$e.name,kartId:$e.kartId,isPlayer:!1,isAI:!0,color:$e.color,accentColor:$e.accent,startTransform:He,skill:$e.skill,mode:D,team:Ge});vt._laneOffset=$e.lane,me.push(vt)}}let Ae=kc();if(g={track:F,mode:D,teamMode:!!$,teamGauge:{red:0,blue:0},entryFee:ue,roomCode:O,karts:me,playerKart:fe,itemMgr:Ae,hasRemoteAi:!1,countdown:3.2,lastBeep:4,started:!1,finished:!1,elapsedMs:0,lastFrameMs:performance.now(),sparkAudioCd:0},O&&y.roomCode){let De=Te=>({x:Math.round(Te.pos.x*100)/100,y:Math.round(Te.pos.y*100)/100,z:Math.round(Te.pos.z*100)/100,yaw:Math.round(Te.yaw*1e3)/1e3,spd:Math.round(Te.speed*100)/100,str:Math.round(Te.wheelSteer*100)/100,drf:Te.isDrifting?Te.driftDir||1:0,nt:Math.round((Te.nitroTimer||0)*100)/100,itn:Te.isTeamNitro?1:0,sp:Math.round((Te.spinTimer||0)*100)/100,sh:Math.round((Te.shieldTimer||0)*100)/100,bb:Math.round((Te.bubbleTimer||0)*100)/100,lap:Te.lap,prog:Math.round((Te.totalProgress||0)*1e3)/1e3,fin:Te.finished?1:0,ft:Math.round(Te.finishTimeMs||0),t:Date.now()});y.startRaceSync(()=>{if(!g||u.view!=="race")return null;let Te={};if(y.isHost)for(let Fe of g.karts)Fe.isAI&&(Te[Fe.id]=De(Fe));return{player:De(g.playerKart),ai:y.isHost&&Object.keys(Te).length>0?Te:null}},({players:Te,ai:Fe})=>{if(!g||u.view!=="race")return;let Ne=(we,Oe)=>{Oe&&(we._netPos&&we._netPos.set(Number(Oe.x)||0,Number(Oe.y)||0,Number(Oe.z)||0),we._netYaw=Number(Oe.yaw)||0,we._netSteer=Number(Oe.str)||0,we.speed=Number(Oe.spd)||0,we.isDrifting=!!Oe.drf,we.driftDir=Number(Oe.drf)||0,we.nitroTimer=Number(Oe.nt)||0,we.isTeamNitro=!!Oe.itn,we.spinTimer=Number(Oe.sp)||0,we.shieldTimer=Number(Oe.sh)||0,we.bubbleTimer=Number(Oe.bb)||0,we.lap=Number(Oe.lap)||1,we.totalProgress=Number(Oe.prog)||0,we.finished=!!Oe.fin,we.finishTimeMs=Number(Oe.ft)||0,we._netLastRxAt=performance.now(),we._hasNetData=!0)};if(Te)for(let we of g.karts)we.isRemote&&Te[we.id]&&Ne(we,Te[we.id]);if(Fe&&!y.isHost){let we=!1;for(let Oe of g.karts)Oe.isAI&&Fe[Oe.id]&&(Ne(Oe,Fe[Oe.id]),we=!0);we&&(g.hasRemoteAi=!0)}})}else y.stopRaceSync();let Ee=Math.sin(fe.yaw),Pe=Math.cos(fe.yaw);_.camPos.set(fe.pos.x-Ee*8,fe.pos.y+4,fe.pos.z-Pe*8),_.camLook.set(fe.pos.x+Ee*5,fe.pos.y+1,fe.pos.z+Pe*5),gi(D,$),E&&cancelAnimationFrame(E),E=requestAnimationFrame(dn)}function ze(N,D,$){if(N==="teamDriftCharge"&&g&&g.teamMode&&g.mode==="speed"&&D&&D.team){let ue=D.team;if(g.teamGauge[ue]=(g.teamGauge[ue]||0)+(Number($)||0),g.teamGauge[ue]>=100){g.teamGauge[ue]-=100;for(let w of g.karts){if(w.team!==ue)continue;w.nitroQueue||(w.nitroQueue=[]);let O=w.nitroQueue.indexOf("normal");O!==-1?w.nitroQueue[O]="team":w.nitroQueue.length<2?w.nitroQueue.push("team"):w.nitroQueue[0]="team",w.nitroSlots=w.nitroQueue.length}g.playerKart&&g.playerKart.team===ue&&(at.itemPickup(),S("\u{1F499} \u7D44\u968A\u96C6\u6C23\u5B8C\u6210\uFF01\u7372\u5F97\u85CD\u6C23 N2O\uFF01"))}return}if(!(!D||!D.isPlayer))if(N==="miniTurbo")at.miniTurbo(),S("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01");else if(N==="miniTurboReady")S("\u26A1 \u9EDE\u64CA\u5C0F\u5674\u52A0\u901F\uFF01");else if(N==="nitroEarned")at.itemPickup(),S("\u{1F525} \u7372\u5F97\u6C2E\u6C23\uFF01");else if(N==="nitro")at.nitro();else if(N==="boostPad")at.boostPad();else if(N==="itemPickup"){at.itemPickup();let ue=zo[$];ue&&S(`${ue.icon} \u7372\u5F97 ${ue.name}`)}else N==="shield"?(at.shieldBlock(),S("\u{1F6E1}\uFE0F \u8B77\u76FE\u958B\u555F\uFF01")):N==="shieldBlock"?(at.shieldBlock(),S("\u{1F6E1}\uFE0F \u8B77\u76FE\u64CB\u4E0B\u653B\u64CA\uFF01")):N==="hit"?(at.hit(),S("\u{1F4A5} \u906D\u5230\u653B\u64CA\u6253\u6ED1\uFF01")):N==="bubbleHit"?(at.hit(),S("\u{1FAE7} \u88AB\u6C34\u6CE1\u56F0\u4F4F\u4E86\uFF01")):N==="lap"?(at.lap(),S(`\u{1F3C1} \u9032\u5165\u7B2C ${D.lap} \u5708\uFF01`)):N==="finish"&&fi()}function fi(){if(!g||g.finished)return;g.finished=!0;let N=[...g.karts].sort((ve,be)=>be.totalProgress-ve.totalProgress);N.forEach((ve,be)=>{ve.rank=be+1});let D=g.playerKart.rank;at.finish(D);let $=g.entryFee,ue=g.karts.length,w=$*ue,O=0,V=0,F=ve=>$>0?ve===1?O:ve===2?V:0:ve===1?30:ve===2?15:ve===3?10:5;$>0&&(V=Math.floor(w*.3),O=w-V);let B=F(D);B>0&&p(B,`\u9B3C\u5CF6\u5361\u4E01\u8ECA\u7B2C ${D} \u540D\u734E\u52F5`);let le=M("finishTitle"),me=M("finishSubtitle"),fe=M("finishRankList");if(g.teamMode){let ve=[10,8,6,5,4,3,2,1,0,0],be=0,Ae=0;N.forEach((Te,Fe)=>{let Ne=ve[Fe]||0;Te.team==="blue"?Ae+=Ne:be+=Ne});let Ee=be===Ae?N[0]?.team||"red":be>Ae?"red":"blue",De=(g.playerKart.team||"red")===Ee;le.textContent=Ee==="red"?"\u{1F3C6} \u7D05\u968A\u52DD\u5229\uFF01":"\u{1F3C6} \u85CD\u968A\u52DD\u5229\uFF01",me.textContent=`\u7D05\u968A ${be} \u5206 vs \u85CD\u968A ${Ae} \u5206 \xB7 ${De?"\u4F60\u6240\u5C6C\u968A\u4F0D\u7372\u52DD\uFF01":"\u518D\u63A5\u518D\u53B2\uFF01"}`+(B>0?` \xB7 \u500B\u4EBA\u734E\u52F5 +${B} \u{1FA99}`:"")}else le.textContent=D===1?"\u{1F3C6} \u51A0\u8ECD\u885D\u7DDA\uFF01":`\u{1F3C1} \u7B2C ${D} \u540D\u5B8C\u8CFD\uFF01`,$>0?me.textContent=`\u7E3D\u5F69\u6C60 ${w} \u{1FA99}\uFF0870% \u51A0\u8ECD +${O} / 30% \u4E9E\u8ECD +${V}\uFF09`+(B>0?` \xB7 \u4F60\u7372\u5F97 +${B} \u{1FA99}`:""):me.textContent=B>0?`\u55AE\u4EBA\u7DF4\u8ECA / AI \u8CFD\u734E\u52F5 +${B} \u{1FA99}`:"\u518D\u63A5\u518D\u53B2\uFF0C\u4E0B\u6B21\u596A\u51A0\uFF01";fe.innerHTML=N.map((ve,be)=>{let Ae=be+1,Ee=ve.finished?n(ve.finishTimeMs):"\u7AF6\u901F\u4E2D",Pe=F(Ae),De=Pe>0?`<span class="f-prize">+${Pe} \u{1FA99}</span>`:"",Te=It(ve.kartId),Fe=g.teamMode&&ve.team?`<span class="slot-tag team-${ve.team}">${ve.team==="red"?"\u7D05":"\u85CD"}</span> `:"";return`
        <div class="finish-row ${ve.isPlayer?"me":""}">
          <span class="f-rank">${i(Ae)}</span>
          <span class="f-name">${Fe}${ve.isPlayer?"\u2B50 ":""}${Te.icon} ${ve.name}</span>
          ${De}
          <span class="f-time">${Ee}</span>
        </div>
      `}).join(""),M("finishModal").classList.add("open"),f("lobby","",0)}function dn(N){if(u.view!=="race"||!g)return;let D=Math.min(.05,Math.max(.001,(N-g.lastFrameMs)/1e3));g.lastFrameMs=N;let $=g,ue=M("countdownOverlay");if($.started)$.finished||($.elapsedMs+=D*1e3);else{$.countdown-=D;let B=Math.ceil($.countdown);B>0&&B<$.lastBeep&&($.lastBeep=B,at.countdown(!1)),$.countdown<=0?($.started=!0,at.countdown(!0),ue&&(ue.textContent="GO!",setTimeout(()=>ue.classList.remove("show"),550))):ue&&(ue.textContent=String(Math.max(1,B)),ue.classList.add("show"))}let w=$.playerKart;w.steerInput=b(),w.driftHeld=x.drift,w.brakeHeld=x.brake,w.isDrifting&&$.started&&($.sparkAudioCd-=D,$.sparkAudioCd<=0&&($.sparkAudioCd=.14,at.driftTick()));let O=Math.min(1,D*11),V=Math.min(1,D*13);for(let B of $.karts){if(B.isRemote||B.isAI&&$.roomCode&&!y.isHost&&$.hasRemoteAi){if(B._hasNetData&&B._netPos){N-(B._netLastRxAt||N)<380&&Math.abs(B.speed)>.2&&(B._netPos.x+=Math.sin(B._netYaw||0)*B.speed*D,B._netPos.z+=Math.cos(B._netYaw||0)*B.speed*D),B.pos.distanceToSquared(B._netPos)>324?B.pos.copy(B._netPos):B.pos.lerp(B._netPos,O);let me=(B._netYaw||0)-B.yaw;for(;me>Math.PI;)me-=Math.PI*2;for(;me<-Math.PI;)me+=Math.PI*2;B.yaw+=me*V,B.wheelSpin+=B.speed*D*1.4,B.wheelSteer+=((B._netSteer||0)-B.wheelSteer)*V}continue}B.isAI&&$.started&&jc(B,$.track,$.itemMgr,$.karts,D,ze),Gc(B,$.track,D,{autoMiniTurbo:u.autoMiniTurbo,raceStarted:$.started,totalLaps:$.track.cfg.laps,elapsedMs:$.elapsedMs,onEvent:ze})}Vc($.karts),$.mode==="item"&&$.started&&(Wc($.track,$.karts,D,ze),Xc($.itemMgr,$.karts,D,ze)),[...$.karts].sort((B,le)=>le.totalProgress-B.totalProgress).forEach((B,le)=>{B.rank=le+1}),_.syncAndRender($.karts,w,$.itemMgr,D,N/1e3),Ct($),Tt($),E=requestAnimationFrame(dn)}function gi(N,D=!1){let $=M("nitroGaugeWrap");$&&($.style.display=N==="speed"?"flex":"none");let ue=M("teamNitroWrap");ue&&(ue.style.display=N==="speed"&&D?"flex":"none")}function Ct(N){let D=N.playerKart;if(M("hudRank").textContent=`${i(D.rank)} / ${N.karts.length}`,M("hudLap").textContent=`LAP ${D.lap}/${N.track.cfg.laps}`,M("hudTimer").textContent=n(N.elapsedMs),M("hudSpeed").textContent=`${Math.round(Math.abs(D.speed)*4.6)} km/h`,N.mode==="speed"&&(M("nitroGaugeFill").style.width=`${Math.min(100,Math.round(D.nitroGauge))}%`,N.teamMode&&D.team)){let O=M("teamNitroFill");O&&(O.style.width=`${Math.min(100,Math.round(N.teamGauge[D.team]||0))}%`)}let $=M("btnMiniTurbo");if($){let O=D.miniTurboWindow>0;$.classList.toggle("ready",O),$.disabled=!O}let ue='<svg class="n2o-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="n2oBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ef4444"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs><rect x="19" y="4" width="10" height="5" rx="2" fill="#e2e8f0"/><rect x="21" y="8" width="6" height="4" fill="#94a3b8"/><rect x="10" y="11" width="28" height="32" rx="9" fill="url(#n2oBody)" stroke="#38bdf8" stroke-width="2.2"/><path d="M13 17h22" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/><text x="24" y="31" text-anchor="middle" fill="#ffffff" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="13" letter-spacing="-0.5">N<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">O</tspan></text></svg>',w='<svg class="n2o-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="n2oTeamBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs><rect x="19" y="4" width="10" height="5" rx="2" fill="#bae6fd"/><rect x="21" y="8" width="6" height="4" fill="#7dd3fc"/><rect x="10" y="11" width="28" height="32" rx="9" fill="url(#n2oTeamBody)" stroke="#bae6fd" stroke-width="2.4"/><path d="M13 17h22" stroke="rgba(255,255,255,0.65)" stroke-width="2.2" stroke-linecap="round"/><text x="24" y="29" text-anchor="middle" fill="#ffffff" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="11.5" letter-spacing="-0.5">N<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan></text><text x="24" y="39" text-anchor="middle" fill="#bae6fd" font-family="Arial,sans-serif" font-weight="900" font-size="6.5" letter-spacing="0.5">TEAM</text></svg>';for(let O=0;O<2;O++){let V=M(`actionSlot${O}`);if(V)if(N.mode==="speed"){let F=D.nitroQueue||[],B=O<F.length||O<D.nitroSlots,le=F[O]||"normal",me=B&&le==="team";if(B){let fe=me?"n2o_team":"n2o";V.dataset.slotKind!==fe&&(V.innerHTML=me?w:ue,V.dataset.slotKind=fe)}else V.dataset.slotKind!=="empty"&&(V.textContent="\u2014",V.dataset.slotKind="empty");V.classList.toggle("has-item",B),V.classList.toggle("has-nitro",B),V.classList.toggle("has-team-nitro",me)}else{let F=D.itemSlots[O],B=F?zo[F]:null;V.dataset.slotKind=F||"empty",V.textContent=B?B.icon:"\u2014",V.classList.toggle("has-item",!!B),V.classList.remove("has-nitro","has-team-nitro")}}}function Tt(N){let D=M("minimapCanvas");if(!D)return;let $=D.getContext("2d"),ue=D.width,w=D.height;$.clearRect(0,0,ue,w);let O=N.track.bounds,V=Math.min((ue-14)/O.spanX,(w-14)/O.spanZ),F=(ue-O.spanX*V)*.5,B=(w-O.spanZ*V)*.5,le=fe=>F+(fe-O.minX)*V,me=fe=>B+(fe-O.minZ)*V;$.beginPath(),N.track.samples.forEach((fe,ve)=>{if(ve%4!==0)return;let be=le(fe.point.x),Ae=me(fe.point.z);ve===0?$.moveTo(be,Ae):$.lineTo(be,Ae)}),$.closePath(),$.strokeStyle="rgba(255,255,255,0.45)",$.lineWidth=4,$.stroke();for(let fe of N.karts){let ve=le(fe.pos.x),be=me(fe.pos.z);$.beginPath(),$.arc(ve,be,fe.isPlayer?4.2:3,0,Math.PI*2),$.fillStyle=fe.isPlayer?"#38bdf8":"#f43f5e",$.fill(),fe.isPlayer&&($.strokeStyle="#ffffff",$.lineWidth=1.5,$.stroke())}}function en(N=0){if(!g||!g.started||g.finished)return;let D=g.playerKart;if(g.mode==="speed"){if(D.nitroSlots>0||D.nitroQueue&&D.nitroQueue.length>0){let $=D.nitroQueue&&D.nitroQueue.length>0?D.nitroQueue.shift():"normal";D.nitroSlots=D.nitroQueue?D.nitroQueue.length:Math.max(0,D.nitroSlots-1),$i(D,$),at.nitro(),S($==="team"?"\u{1F499} \u85CD\u6C23 N2O \u52A0\u901F\uFF01":"\u{1F525} \u6C2E\u6C23\u52A0\u901F\uFF01")}}else js(g.itemMgr,D,g.karts,N,ze)}function re(){!g||!g.started||Fo(g.playerKart)&&(at.miniTurbo(),S("\u26A1 \u5C0F\u5674\u767C\u52D5\uFF01"))}function Vn(){!g||!g.started||(zc(g.playerKart,g.track),S("\u{1F504} \u5DF2\u5FA9\u4F4D\u81F3\u8CFD\u9053"))}function wn(){E&&cancelAnimationFrame(E),E=0,g=null,u.view="lobby",M("finishModal").classList.remove("open"),M("settingsModal").classList.remove("open"),M("raceView").classList.remove("active"),M("lobbyView").classList.add("active"),y.roomData&&y.isHost?y.resetRoomToWaiting().catch(()=>{}):y.roomData?y.leaveRoom().then(()=>Y()).catch(()=>{}):Y(),C(),z()}function gt(){y.leaveRoom();try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"5F"},"*");return}}catch{}window.location.href="../index.html"}function Lr(){window.addEventListener("keydown",F=>{u.view==="race"&&(F.code==="ArrowLeft"||F.code==="KeyA"?x.left=!0:F.code==="ArrowRight"||F.code==="KeyD"?x.right=!0:F.code==="ShiftLeft"||F.code==="ShiftRight"?x.drift=!0:F.code==="ArrowDown"||F.code==="KeyS"?x.brake=!0:F.code==="Space"?(F.preventDefault(),g&&g.playerKart.miniTurboWindow>0?re():en(0)):F.code==="KeyR"&&Vn())}),window.addEventListener("keyup",F=>{F.code==="ArrowLeft"||F.code==="KeyA"?x.left=!1:F.code==="ArrowRight"||F.code==="KeyD"?x.right=!1:F.code==="ShiftLeft"||F.code==="ShiftRight"?x.drift=!1:(F.code==="ArrowDown"||F.code==="KeyS")&&(x.brake=!1)});let N=M("steerPad"),D=M("btnSteerLeft"),$=M("btnSteerRight"),ue=null,w=F=>{if(!N)return;let B=N.getBoundingClientRect(),le=B.left+B.width*.5,me=F<le?-1:1;x.touchSteer=me,D&&D.classList.toggle("pressed",me===-1),$&&$.classList.toggle("pressed",me===1)},O=()=>{ue=null,x.touchSteer=0,D&&D.classList.remove("pressed"),$&&$.classList.remove("pressed")};N&&(N.addEventListener("pointerdown",F=>{F.preventDefault(),ue=F.pointerId;try{N.setPointerCapture(F.pointerId)}catch{}w(F.clientX)}),N.addEventListener("pointermove",F=>{ue===F.pointerId&&(F.preventDefault(),w(F.clientX))}),N.addEventListener("pointerup",F=>{ue===F.pointerId&&O()}),N.addEventListener("pointercancel",O));let V=(F,B,le)=>{if(!F)return;F.addEventListener("pointerdown",fe=>{fe.preventDefault(),F.classList.add("pressed"),B()});let me=()=>{F.classList.remove("pressed"),le()};F.addEventListener("pointerup",me),F.addEventListener("pointercancel",me),F.addEventListener("pointerleave",me)};V(M("btnDrift"),()=>{x.drift=!0},()=>{x.drift=!1}),V(M("btnBrake"),()=>{x.brake=!0},()=>{x.brake=!1}),M("btnMiniTurbo")?.addEventListener("pointerdown",F=>{F.preventDefault(),re()}),M("btnResetKart")?.addEventListener("pointerdown",F=>{F.preventDefault(),Vn()}),M("actionSlot0")?.addEventListener("pointerdown",F=>{F.preventDefault(),en(0)}),M("actionSlot1")?.addEventListener("pointerdown",F=>{F.preventDefault(),en(1)})}window.addEventListener("message",N=>{let D=N&&N.data;!D||typeof D!="object"||(D.type==="TOWER_SESSION_SNAPSHOT"?(D.rtdbUrl&&typeof D.rtdbUrl=="string"&&(window.TOWER_RTDB_URL=D.rtdbUrl,y.rtdbUrl=D.rtdbUrl.trim().replace(/\/+$/,""),y.isRtdbReady=!!y.rtdbUrl,U()),D.guestId&&(s.id=D.guestId,e("tower_guest_id",D.guestId)),s.isAuthenticated=!!(D.isAuthenticated&&D.playerId),s.towerPlayerId=s.isAuthenticated?String(D.playerId):"",e("tower_active_auth_id",s.towerPlayerId),D.playerData&&typeof D.playerData=="object"?(D.playerData.nickname&&(s.nickname=String(D.playerData.nickname).slice(0,12)),Number.isFinite(Number(D.playerData.coins))&&(s.coins=Math.max(0,Math.round(Number(D.playerData.coins)))),Array.isArray(D.playerData.logs)&&(s.logs=D.playerData.logs.slice(0,30)),Array.isArray(D.playerData.ownedItems)&&c(D.playerData.ownedItems),h()):l(),L(),W(),z(),u.view==="lobby"&&!y.roomData?Y():f(u.view==="race"?"playing":"waiting",y.roomCode,u.entryFee)):D.type==="TOWER_KART_UNLOCKED"?D.ok&&D.kartId&&(s.ownedKarts=Array.from(new Set([...s.ownedKarts,D.kartId])),h(),W()):D.type==="TOWER_JOIN_ROOM"&&/^\d{6}$/.test(String(D.roomCode||"").trim())?Q(D.roomCode):D.type==="TOWER_FRIENDS_STATUS"?(Me=Array.isArray(D.friends)?D.friends:[],ot()):D.type==="TOWER_INVITE_SENT"&&(D.ok||S("\u26A0\uFE0F \u767C\u9001\u9080\u8ACB\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5DF2\u767B\u5165\u7A7A\u5CF6\u901A\u884C\u8B49")))}),window.KartApp={openPicker:G,closePicker:J,selectTrack:q,selectMode:se,toggleMyTeam:H,selectFee:ie,selectAiCount:k,selectKart:Z,startQuickRace:ae,createRoom:ce,joinRoom:()=>Q(),fillAI:()=>{let N=y.roomData?.players?Object.keys(y.roomData.players).length:1,D=Math.max(0,v-N);y.fillAI(D),S(D>0?`\u{1F916} \u5DF2\u88DC\u6EFF ${D} \u4F4D AI \u8ECA\u624B\uFF08\u5171 ${v} \u5E2D\uFF09`:`\u{1F3C1} \u771F\u4EBA\u8ECA\u624B\u5DF2\u6EFF ${v} \u5E2D\uFF01`)},startRoomRace:()=>{ee(Number(y.roomData?.entryFee)||0)&&y.startRace()},leaveRoom:de,copyRoomCode:ye,openInviteModal:Re,closeInviteModal:Ve,inviteFriend:Ie,returnToLobby:wn,replayRace:()=>{let N=g?{trackId:g.track.cfg.id,mode:g.mode,entryFee:g.entryFee,aiCount:g.karts.filter(D=>D.isAI).length}:{trackId:u.trackId,mode:u.mode,entryFee:u.entryFee,aiCount:u.aiCount};Xe(N)},openSettings:()=>M("settingsModal")?.classList.add("open"),closeSettings:()=>M("settingsModal")?.classList.remove("open"),openControls:()=>M("controlsModal")?.classList.add("open"),closeControls:()=>M("controlsModal")?.classList.remove("open"),toggleAutoMiniTurbo:()=>{u.autoMiniTurbo=!u.autoMiniTurbo,e("tower_kart_auto_mt",u.autoMiniTurbo?"1":"0");let N=M("btnToggleAutoMT");N&&(N.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589")},toggleMute:()=>{at.setMuted(!at.muted);let N=M("btnToggleMute");N&&(N.textContent=at.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F")},dismissRotatePrompt:()=>{kn=!0,M("rotateLandscapeOverlay")?.classList.remove("open")},exitToTower:gt};let Ki={formula:{tier:"CLASSIC",stats:[86,82,88,84]},buggy:{tier:"R \xB7 \u8D8A\u91CE",stats:[80,90,84,82]},banana:{tier:"SR \xB7 \u9650\u5B9A",stats:[92,88,86,90]},bathtub:{tier:"SSR \xB7 \u50B3\u8AAA",stats:[94,92,90,95]}},Pt=null;function Ji(N){let D=It(N),$=Ki[D.id]||Ki.formula,ue=M("showcaseKartTitle"),w=M("showcaseKartTag"),O=M("showcaseTierBadge");if(ue&&(ue.textContent=`${D.icon} ${D.name}`),w&&(w.textContent=D.tag),O&&(O.textContent=$.tier),["statSpeed","statAccel","statDrift","statNitro"].forEach((B,le)=>{let me=M(B);me&&(me.style.width=`${$.stats[le]}%`)}),!Pt||Pt.currentKartId===D.id)return;Pt.kartGroup&&Pt.turntable.remove(Pt.kartGroup);let F=Pr(D.id,D.color);F.root.position.y=.04,Pt.turntable.add(F.root),Pt.kartGroup=F.root,Pt.currentKartId=D.id}function Ir(){let N=M("lobbyShowcaseCanvas");if(!(!N||Pt))try{let D=new Fn({canvas:N,antialias:!0,alpha:!0,powerPreference:"low-power"});D.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let $=new ai,ue=new yt(36,16/9,.1,40);ue.position.set(0,2.05,5.1),ue.lookAt(0,.55,0),$.add(new Rr(16777215,.85));let w=new hn(14742270,1.35);w.position.set(4,7,5),$.add(w);let O=new hn(3718648,.8);O.position.set(-5,3,-4),$.add(O);let V=new nt,F=new Ke(1.95,2.1,.16,36),B=new lt({color:988970,metalness:.7,roughness:.25}),le=new oe(F,B);le.position.y=-.08,V.add(le);let me=new cn(1.98,.04,10,48);me.rotateX(Math.PI/2);let fe=new Ze({color:3718648}),ve=new oe(me,fe);ve.position.y=.01,V.add(ve),$.add(V),Pt={renderer:D,scene:$,camera:ue,turntable:V,kartGroup:null,currentKartId:""},Ji(u.kartId);let be=()=>{if(!Pt||!N.parentElement)return;let Pe=N.parentElement.clientWidth||400,De=N.parentElement.clientHeight||238;D.setSize(Pe,De,!1),ue.aspect=Pe/De,ue.updateProjectionMatrix()};be(),window.addEventListener("resize",be);let Ae=0,Ee=Pe=>{requestAnimationFrame(Ee),u.view==="lobby"&&(Pe-Ae<30||(Ae=Pe,V.rotation.y+=.014,D.render($,ue)))};requestAnimationFrame(Ee)}catch{}}let kn=!1;function Wn(){let N=M("rotateLandscapeOverlay");if(!N)return;let D=navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,$=window.innerHeight>window.innerWidth,ue=window.innerWidth<=900;if(!$){N.classList.remove("open");return}let w=D&&$&&ue&&!kn;N.classList.toggle("open",w)}function Qi(){document.querySelectorAll("[data-track-preview]").forEach(N=>{let D=N.getAttribute("data-track-preview"),$=Bo(D),ue=N.getContext("2d");if(!ue||!$)return;let w=N.width,O=N.height,V=$.cfg,F=10,B=Math.min((w-F*2)/$.bounds.spanX,(O-F*2)/$.bounds.spanZ),le=(w-$.bounds.spanX*B)*.5,me=(O-$.bounds.spanZ*B)*.5,fe=De=>le+(De-$.bounds.minX)*B,ve=De=>me+(De-$.bounds.minZ)*B,be=`#${V.waterColor.toString(16).padStart(6,"0")}`,Ae=`#${V.groundColor.toString(16).padStart(6,"0")}`,Ee=ue.createLinearGradient(0,0,w,O);Ee.addColorStop(0,be),Ee.addColorStop(1,Ae),ue.fillStyle=Ee,ue.fillRect(0,0,w,O),ue.fillStyle="rgba(15, 23, 42, 0.42)",ue.fillRect(0,0,w,O),ue.beginPath(),$.samples.forEach((De,Te)=>{let Fe=fe(De.point.x),Ne=ve(De.point.z);Te===0?ue.moveTo(Fe,Ne):ue.lineTo(Fe,Ne)}),ue.closePath(),ue.lineWidth=7,ue.strokeStyle=`#${V.shoulderColorA.toString(16).padStart(6,"0")}`,ue.stroke(),ue.lineWidth=4.5,ue.strokeStyle=`#${V.roadColor.toString(16).padStart(6,"0")}`,ue.stroke();let Pe=$.samples[0];Pe&&(ue.fillStyle="#ffffff",ue.beginPath(),ue.arc(fe(Pe.point.x),ve(Pe.point.z),3.4,0,Math.PI*2),ue.fill())})}l(),Ir(),Qi(),W(),pe(),z(),U(),Lr(),Wn(),window.addEventListener("resize",Wn),window.addEventListener("orientationchange",()=>setTimeout(Wn,60));let tn=M("btnToggleAutoMT");tn&&(tn.textContent=u.autoMiniTurbo?"\u2705 \u958B\u555F":"\u274C \u95DC\u9589");let er=M("btnToggleMute");er&&(er.textContent=at.muted?"\u{1F507} \u975C\u97F3":"\u{1F50A} \u958B\u555F");try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}let Rn=new URLSearchParams(window.location.search).get("join");Rn&&/^\d{6}$/.test(Rn.trim())?setTimeout(()=>Q(Rn.trim()),250):setTimeout(()=>{u.view==="lobby"&&!y.roomData&&Y()},450)})();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
