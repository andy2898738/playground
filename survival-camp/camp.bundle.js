(()=>{var $t={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},on={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var qh=1,Zl=2,jn=3,ui=0,Kt=1,Gn=2;var Jl=2;var Hi=100;var Ya=204,Za=205;var Yh=0,Od=1,Fd=2,hi=0,zd=1,Vd=2,Wd=3,Kl=4,Xd=5,jd=6;var Zh=300,_s=301,Ms=302,Ja=303,Ka=304,qo=306,pi=1e3,$n=1001,Qa=1002,Zt=1003,uc=1004;var da=1005;var sn=1006,$d=1007;var lo=1008;var Di=1009;var Ql=1012,Jh=1013,ai=1014,li=1015,ar=1016,Kh=1017,Qh=1018,Ui=1020;var Ln=1023;var Ni=1026,ws=1027,ed=1028,td=1029;var nd=1031,id=1033,ua=33776,pa=33777,fa=33778,ma=33779,pc=35840,fc=35841,mc=35842,gc=35843,sd=36196,yc=37492,Ec=37496,vc=37808,xc=37809,_c=37810,Mc=37811,wc=37812,bc=37813,Tc=37814,Sc=37815,Rc=37816,Ac=37817,Cc=37818,Pc=37819,Hc=37820,Lc=37821,ga=36492,Ic=36494,Dc=36495;var Uc=36284,Nc=36285,Gc=36286;var co=2300,ho=2301,ya=2302,Bc=2400,kc=2401,Oc=2402;var rd=3e3,Gi=3001;var In="",Mt="srgb",qn="srgb-linear",ec="display-p3",Yo="display-p3-linear",uo="linear",gt="srgb",po="rec709",fo="p3";var Zi=7680;var el=35044;var Fc="300 es",tl=1035,bs=2e3,mo=2001,Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zc=1234567,Es=Math.PI/180,lr=180/Math.PI;function Un(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Xt[255&s]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[255&e]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[63&t|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[255&n]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Lt(s,e,t){return Math.max(e,Math.min(t,s))}function nl(s,e){return(s%e+e)%e}function tr(s,e,t){return(1-t)*s+t*e}function il(s){return(s&s-1)==0&&s!==0}function go(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var dt={DEG2RAD:Es,RAD2DEG:lr,generateUUID:Un,clamp:Lt,euclideanModulo:nl,mapLinear:function(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:tr,damp:function(s,e,t,n){return tr(s,e,1-Math.exp(-t*n))},pingpong:function(s,e=1){return e-Math.abs(nl(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(zc=s);let e=zc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*Es},radToDeg:function(s){return s*lr},isPowerOfTwo:il,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:go,setQuaternionFromProperEuler:function(s,e,t,n,i){let r=Math.cos,o=Math.sin,l=r(t/2),h=o(t/2),a=r((e+n)/2),c=o((e+n)/2),d=r((e-n)/2),p=o((e-n)/2),u=r((n-e)/2),f=o((n-e)/2);switch(i){case"XYX":s.set(l*c,h*d,h*p,l*a);break;case"YZY":s.set(h*p,l*c,h*d,l*a);break;case"ZXZ":s.set(h*d,h*p,l*c,l*a);break;case"XZX":s.set(l*c,h*f,h*u,l*a);break;case"YXY":s.set(h*u,l*c,h*f,l*a);break;case"ZYZ":s.set(h*f,h*u,l*c,l*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:ct,denormalize:Dn},Ee=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class s{constructor(e,t,n,i,r,o,l,h,a){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,h,a)}set(e,t,n,i,r,o,l,h,a){let c=this.elements;return c[0]=e,c[1]=i,c[2]=l,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=o,c[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[3],h=n[6],a=n[1],c=n[4],d=n[7],p=n[2],u=n[5],f=n[8],y=i[0],m=i[3],M=i[6],g=i[1],E=i[4],x=i[7],_=i[2],v=i[5],b=i[8];return r[0]=o*y+l*g+h*_,r[3]=o*m+l*E+h*v,r[6]=o*M+l*x+h*b,r[1]=a*y+c*g+d*_,r[4]=a*m+c*E+d*v,r[7]=a*M+c*x+d*b,r[2]=p*y+u*g+f*_,r[5]=p*m+u*E+f*v,r[8]=p*M+u*x+f*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],h=e[6],a=e[7],c=e[8];return t*o*c-t*l*a-n*r*c+n*l*h+i*r*a-i*o*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],h=e[6],a=e[7],c=e[8],d=c*o-l*a,p=l*h-c*r,u=a*r-o*h,f=t*d+n*p+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=d*y,e[1]=(i*a-c*n)*y,e[2]=(l*n-i*o)*y,e[3]=p*y,e[4]=(c*t-i*h)*y,e[5]=(i*r-l*t)*y,e[6]=u*y,e[7]=(n*h-a*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,l){let h=Math.cos(r),a=Math.sin(r);return this.set(n*h,n*a,-n*(h*o+a*l)+o+e,-i*a,i*h,-i*(-a*o+h*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ea=new Ke;function od(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function yo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qd(){let s=yo("canvas");return s.style.display="block",s}var Vc={};function nr(s){s in Vc||(Vc[s]=!0,console.warn(s))}var Wc=new Ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xc=new Ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Sr={[qn]:{transfer:uo,primaries:po,toReference:s=>s,fromReference:s=>s},[Mt]:{transfer:gt,primaries:po,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Yo]:{transfer:uo,primaries:fo,toReference:s=>s.applyMatrix3(Xc),fromReference:s=>s.applyMatrix3(Wc)},[ec]:{transfer:gt,primaries:fo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Xc),fromReference:s=>s.applyMatrix3(Wc).convertLinearToSRGB()}},Yd=new Set([qn,Yo]),ht={enabled:!0,_workingColorSpace:qn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Yd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Sr[e].toReference;return(0,Sr[t].fromReference)(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Sr[s].primaries},getTransfer:function(s){return s===In?uo:Sr[s].transfer}};function vs(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function va(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Ji,Eo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ji===void 0&&(Ji=yo("canvas")),Ji.width=e.width,Ji.height=e.height;let n=Ji.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ji}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=255*vs(r[o]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*vs(t[n]/255)):t[n]=vs(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zd=0,vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Un(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,l=i.length;o<l;o++)i[o].isDataTexture?r.push(xa(i[o].image)):r.push(xa(i[o]))}else r=xa(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function xa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Eo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jd=0,hn=class s extends Nn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,l=1023,h=1009,a=s.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Un(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Gi?Mt:In),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Mt?Gi:rd}set encoding(e){nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Gi?Mt:In}};hn.DEFAULT_IMAGE=null,hn.DEFAULT_MAPPING=Zh,hn.DEFAULT_ANISOTROPY=1;var ft=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,h=e.elements,a=h[0],c=h[4],d=h[8],p=h[1],u=h[5],f=h[9],y=h[2],m=h[6],M=h[10];if(Math.abs(c-p)<.01&&Math.abs(d-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(d+y)<.1&&Math.abs(f+m)<.1&&Math.abs(a+u+M-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(a+1)/2,x=(u+1)/2,_=(M+1)/2,v=(c+p)/4,b=(d+y)/4,R=(f+m)/4;return E>x&&E>_?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=v/n,r=b/n):x>_?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=v/i,r=R/i):_<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=b/r,i=R/r),this.set(n,i,r,t),this}let g=Math.sqrt((m-f)*(m-f)+(d-y)*(d-y)+(p-c)*(p-c));return Math.abs(g)<.001&&(g=1),this.x=(m-f)/g,this.y=(d-y)/g,this.z=(p-c)/g,this.w=Math.acos((a+u+M-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends Nn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(nr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Gi?Mt:In),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rl=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,l){let h=n[i+0],a=n[i+1],c=n[i+2],d=n[i+3],p=r[o+0],u=r[o+1],f=r[o+2],y=r[o+3];if(l===0)return e[t+0]=h,e[t+1]=a,e[t+2]=c,void(e[t+3]=d);if(l===1)return e[t+0]=p,e[t+1]=u,e[t+2]=f,void(e[t+3]=y);if(d!==y||h!==p||a!==u||c!==f){let m=1-l,M=h*p+a*u+c*f+d*y,g=M>=0?1:-1,E=1-M*M;if(E>Number.EPSILON){let _=Math.sqrt(E),v=Math.atan2(_,M*g);m=Math.sin(m*v)/_,l=Math.sin(l*v)/_}let x=l*g;if(h=h*m+p*x,a=a*m+u*x,c=c*m+f*x,d=d*m+y*x,m===1-l){let _=1/Math.sqrt(h*h+a*a+c*c+d*d);h*=_,a*=_,c*=_,d*=_}}e[t]=h,e[t+1]=a,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let l=n[i],h=n[i+1],a=n[i+2],c=n[i+3],d=r[o],p=r[o+1],u=r[o+2],f=r[o+3];return e[t]=l*f+c*d+h*u-a*p,e[t+1]=h*f+c*p+a*d-l*u,e[t+2]=a*f+c*u+l*p-h*d,e[t+3]=c*f-l*d-h*p-a*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,l=Math.cos,h=Math.sin,a=l(n/2),c=l(i/2),d=l(r/2),p=h(n/2),u=h(i/2),f=h(r/2);switch(o){case"XYZ":this._x=p*c*d+a*u*f,this._y=a*u*d-p*c*f,this._z=a*c*f+p*u*d,this._w=a*c*d-p*u*f;break;case"YXZ":this._x=p*c*d+a*u*f,this._y=a*u*d-p*c*f,this._z=a*c*f-p*u*d,this._w=a*c*d+p*u*f;break;case"ZXY":this._x=p*c*d-a*u*f,this._y=a*u*d+p*c*f,this._z=a*c*f+p*u*d,this._w=a*c*d-p*u*f;break;case"ZYX":this._x=p*c*d-a*u*f,this._y=a*u*d+p*c*f,this._z=a*c*f-p*u*d,this._w=a*c*d+p*u*f;break;case"YZX":this._x=p*c*d+a*u*f,this._y=a*u*d+p*c*f,this._z=a*c*f-p*u*d,this._w=a*c*d-p*u*f;break;case"XZY":this._x=p*c*d-a*u*f,this._y=a*u*d-p*c*f,this._z=a*c*f+p*u*d,this._w=a*c*d+p*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],l=t[5],h=t[9],a=t[2],c=t[6],d=t[10],p=n+l+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(c-h)*u,this._y=(r-a)*u,this._z=(o-i)*u}else if(n>l&&n>d){let u=2*Math.sqrt(1+n-l-d);this._w=(c-h)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+a)/u}else if(l>d){let u=2*Math.sqrt(1+l-n-d);this._w=(r-a)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(h+c)/u}else{let u=2*Math.sqrt(1+d-n-l);this._w=(o-i)/u,this._x=(r+a)/u,this._y=(h+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,l=t._x,h=t._y,a=t._z,c=t._w;return this._x=n*c+o*l+i*a-r*h,this._y=i*c+o*h+r*l-n*a,this._z=r*c+o*a+n*h-i*l,this._w=o*c-n*l-i*h-r*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,l=o*e._w+n*e._x+i*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let h=1-l*l;if(h<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let a=Math.sqrt(h),c=Math.atan2(a,l),d=Math.sin((1-t)*c)/a,p=Math.sin(t*c)/a;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,l=e.z,h=e.w,a=2*(o*i-l*n),c=2*(l*t-r*i),d=2*(r*n-o*t);return this.x=t+h*a+o*d-l*c,this.y=n+h*c+l*a-r*d,this.z=i+h*d+r*c-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,l=t.y,h=t.z;return this.x=i*h-r*l,this.y=r*o-n*h,this.z=n*l-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _a.copy(this).projectOnVector(e),this.sub(_a)}reflect(e){return this.sub(_a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_a=new L,jc=new dn,un=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ws),Ar.subVectors(this.max,Ws),Ki.subVectors(e.a,Ws),Qi.subVectors(e.b,Ws),es.subVectors(e.c,Ws),ni.subVectors(Qi,Ki),ii.subVectors(es,Qi),Si.subVectors(Ki,es);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Si.z,Si.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Si.z,0,-Si.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Si.y,Si.x,0];return!!Ma(t,Ki,Qi,es,Ar)&&(t=[1,0,0,0,1,0,0,0,1],!!Ma(t,Ki,Qi,es,Ar)&&(Cr.crossVectors(ni,ii),t=[Cr.x,Cr.y,Cr.z],Ma(t,Ki,Qi,es,Ar)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(_n).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fn=[new L,new L,new L,new L,new L,new L,new L,new L],_n=new L,Rr=new un,Ki=new L,Qi=new L,es=new L,ni=new L,ii=new L,Si=new L,Ws=new L,Ar=new L,Cr=new L,Ri=new L;function Ma(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ri.fromArray(s,r);let l=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),h=e.dot(Ri),a=t.dot(Ri),c=n.dot(Ri);if(Math.max(-Math.max(h,a,c),Math.min(h,a,c))>l)return!1}return!0}var Kd=new un,Xs=new L,wa=new L,Tn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Xs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(wa)),this.expandByPoint(Xs.copy(e.center).sub(wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new L,ba=new L,Pr=new L,si=new L,Ta=new L,Hr=new L,Sa=new L,Zn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ba.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),si.copy(this.origin).sub(ba);let r=.5*e.distanceTo(t),o=-this.direction.dot(Pr),l=si.dot(this.direction),h=-si.dot(Pr),a=si.lengthSq(),c=Math.abs(1-o*o),d,p,u,f;if(c>0)if(d=o*h-l,p=o*l-h,f=r*c,d>=0)if(p>=-f)if(p<=f){let y=1/c;d*=y,p*=y,u=d*(d+o*p+2*l)+p*(o*d+p+2*h)+a}else p=r,d=Math.max(0,-(o*p+l)),u=-d*d+p*(p+2*h)+a;else p=-r,d=Math.max(0,-(o*p+l)),u=-d*d+p*(p+2*h)+a;else p<=-f?(d=Math.max(0,-(-o*r+l)),p=d>0?-r:Math.min(Math.max(-r,-h),r),u=-d*d+p*(p+2*h)+a):p<=f?(d=0,p=Math.min(Math.max(-r,-h),r),u=p*(p+2*h)+a):(d=Math.max(0,-(o*r+l)),p=d>0?r:Math.min(Math.max(-r,-h),r),u=-d*d+p*(p+2*h)+a);else p=o>0?-r:r,d=Math.max(0,-(o*p+l)),u=-d*d+p*(p+2*h)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ba).addScaledVector(Pr,p),u}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),i=zn.dot(zn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),l=n-o,h=n+o;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,l,h,a=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,p=this.origin;return a>=0?(n=(e.min.x-p.x)*a,i=(e.max.x-p.x)*a):(n=(e.max.x-p.x)*a,i=(e.min.x-p.x)*a),c>=0?(r=(e.min.y-p.y)*c,o=(e.max.y-p.y)*c):(r=(e.max.y-p.y)*c,o=(e.min.y-p.y)*c),n>o||r>i?null:((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(l=(e.min.z-p.z)*d,h=(e.max.z-p.z)*d):(l=(e.max.z-p.z)*d,h=(e.min.z-p.z)*d),n>h||l>i?null:((l>n||n!=n)&&(n=l),(h<i||i!=i)&&(i=h),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,i,r){Ta.subVectors(t,e),Hr.subVectors(n,e),Sa.crossVectors(Ta,Hr);let o,l=this.direction.dot(Sa);if(l>0){if(i)return null;o=1}else{if(!(l<0))return null;o=-1,l=-l}si.subVectors(this.origin,e);let h=o*this.direction.dot(Hr.crossVectors(si,Hr));if(h<0)return null;let a=o*this.direction.dot(Ta.cross(si));if(a<0||h+a>l)return null;let c=-o*si.dot(Sa);return c<0?null:this.at(c/l,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class s{constructor(e,t,n,i,r,o,l,h,a,c,d,p,u,f,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,l,h,a,c,d,p,u,f,y,m)}set(e,t,n,i,r,o,l,h,a,c,d,p,u,f,y,m){let M=this.elements;return M[0]=e,M[4]=t,M[8]=n,M[12]=i,M[1]=r,M[5]=o,M[9]=l,M[13]=h,M[2]=a,M[6]=c,M[10]=d,M[14]=p,M[3]=u,M[7]=f,M[11]=y,M[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),o=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),h=Math.cos(i),a=Math.sin(i),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*c,u=o*d,f=l*c,y=l*d;t[0]=h*c,t[4]=-h*d,t[8]=a,t[1]=u+f*a,t[5]=p-y*a,t[9]=-l*h,t[2]=y-p*a,t[6]=f+u*a,t[10]=o*h}else if(e.order==="YXZ"){let p=h*c,u=h*d,f=a*c,y=a*d;t[0]=p+y*l,t[4]=f*l-u,t[8]=o*a,t[1]=o*d,t[5]=o*c,t[9]=-l,t[2]=u*l-f,t[6]=y+p*l,t[10]=o*h}else if(e.order==="ZXY"){let p=h*c,u=h*d,f=a*c,y=a*d;t[0]=p-y*l,t[4]=-o*d,t[8]=f+u*l,t[1]=u+f*l,t[5]=o*c,t[9]=y-p*l,t[2]=-o*a,t[6]=l,t[10]=o*h}else if(e.order==="ZYX"){let p=o*c,u=o*d,f=l*c,y=l*d;t[0]=h*c,t[4]=f*a-u,t[8]=p*a+y,t[1]=h*d,t[5]=y*a+p,t[9]=u*a-f,t[2]=-a,t[6]=l*h,t[10]=o*h}else if(e.order==="YZX"){let p=o*h,u=o*a,f=l*h,y=l*a;t[0]=h*c,t[4]=y-p*d,t[8]=f*d+u,t[1]=d,t[5]=o*c,t[9]=-l*c,t[2]=-a*c,t[6]=u*d+f,t[10]=p-y*d}else if(e.order==="XZY"){let p=o*h,u=o*a,f=l*h,y=l*a;t[0]=h*c,t[4]=-d,t[8]=a*c,t[1]=p*d+y,t[5]=o*c,t[9]=u*d-f,t[2]=f*d-u,t[6]=l*c,t[10]=y*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,eu)}lookAt(e,t,n){let i=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ri.crossVectors(n,ln),ri.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ri.crossVectors(n,ln)),ri.normalize(),Lr.crossVectors(ln,ri),i[0]=ri.x,i[4]=Lr.x,i[8]=ln.x,i[1]=ri.y,i[5]=Lr.y,i[9]=ln.y,i[2]=ri.z,i[6]=Lr.z,i[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],l=n[4],h=n[8],a=n[12],c=n[1],d=n[5],p=n[9],u=n[13],f=n[2],y=n[6],m=n[10],M=n[14],g=n[3],E=n[7],x=n[11],_=n[15],v=i[0],b=i[4],R=i[8],A=i[12],C=i[1],N=i[5],T=i[9],D=i[13],U=i[2],B=i[6],J=i[10],Y=i[14],W=i[3],O=i[7],z=i[11],q=i[15];return r[0]=o*v+l*C+h*U+a*W,r[4]=o*b+l*N+h*B+a*O,r[8]=o*R+l*T+h*J+a*z,r[12]=o*A+l*D+h*Y+a*q,r[1]=c*v+d*C+p*U+u*W,r[5]=c*b+d*N+p*B+u*O,r[9]=c*R+d*T+p*J+u*z,r[13]=c*A+d*D+p*Y+u*q,r[2]=f*v+y*C+m*U+M*W,r[6]=f*b+y*N+m*B+M*O,r[10]=f*R+y*T+m*J+M*z,r[14]=f*A+y*D+m*Y+M*q,r[3]=g*v+E*C+x*U+_*W,r[7]=g*b+E*N+x*B+_*O,r[11]=g*R+E*T+x*J+_*z,r[15]=g*A+E*D+x*Y+_*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],l=e[5],h=e[9],a=e[13],c=e[2],d=e[6],p=e[10],u=e[14];return e[3]*(+r*h*d-i*a*d-r*l*p+n*a*p+i*l*u-n*h*u)+e[7]*(+t*h*u-t*a*p+r*o*p-i*o*u+i*a*c-r*h*c)+e[11]*(+t*a*d-t*l*u-r*o*d+n*o*u+r*l*c-n*a*c)+e[15]*(-i*l*c-t*h*d+t*l*p+i*o*d-n*o*p+n*h*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],l=e[5],h=e[6],a=e[7],c=e[8],d=e[9],p=e[10],u=e[11],f=e[12],y=e[13],m=e[14],M=e[15],g=d*m*a-y*p*a+y*h*u-l*m*u-d*h*M+l*p*M,E=f*p*a-c*m*a-f*h*u+o*m*u+c*h*M-o*p*M,x=c*y*a-f*d*a+f*l*u-o*y*u-c*l*M+o*d*M,_=f*d*h-c*y*h-f*l*p+o*y*p+c*l*m-o*d*m,v=t*g+n*E+i*x+r*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/v;return e[0]=g*b,e[1]=(y*p*r-d*m*r-y*i*u+n*m*u+d*i*M-n*p*M)*b,e[2]=(l*m*r-y*h*r+y*i*a-n*m*a-l*i*M+n*h*M)*b,e[3]=(d*h*r-l*p*r-d*i*a+n*p*a+l*i*u-n*h*u)*b,e[4]=E*b,e[5]=(c*m*r-f*p*r+f*i*u-t*m*u-c*i*M+t*p*M)*b,e[6]=(f*h*r-o*m*r-f*i*a+t*m*a+o*i*M-t*h*M)*b,e[7]=(o*p*r-c*h*r+c*i*a-t*p*a-o*i*u+t*h*u)*b,e[8]=x*b,e[9]=(f*d*r-c*y*r-f*n*u+t*y*u+c*n*M-t*d*M)*b,e[10]=(o*y*r-f*l*r+f*n*a-t*y*a-o*n*M+t*l*M)*b,e[11]=(c*l*r-o*d*r-c*n*a+t*d*a+o*n*u-t*l*u)*b,e[12]=_*b,e[13]=(c*y*i-f*d*i+f*n*p-t*y*p-c*n*m+t*d*m)*b,e[14]=(f*l*i-o*y*i-f*n*h+t*y*h+o*n*m-t*l*m)*b,e[15]=(o*d*i-c*l*i+c*n*h-t*d*h-o*n*p+t*l*p)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,l=e.y,h=e.z,a=r*o,c=r*l;return this.set(a*o+n,a*l-i*h,a*h+i*l,0,a*l+i*h,c*l+n,c*h-i*o,0,a*h-i*l,c*h+i*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,l=t._z,h=t._w,a=r+r,c=o+o,d=l+l,p=r*a,u=r*c,f=r*d,y=o*c,m=o*d,M=l*d,g=h*a,E=h*c,x=h*d,_=n.x,v=n.y,b=n.z;return i[0]=(1-(y+M))*_,i[1]=(u+x)*_,i[2]=(f-E)*_,i[3]=0,i[4]=(u-x)*v,i[5]=(1-(p+M))*v,i[6]=(m+g)*v,i[7]=0,i[8]=(f+E)*b,i[9]=(m-g)*b,i[10]=(1-(p+y))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ts.set(i[0],i[1],i[2]).length(),o=ts.set(i[4],i[5],i[6]).length(),l=ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Mn.copy(this);let h=1/r,a=1/o,c=1/l;return Mn.elements[0]*=h,Mn.elements[1]*=h,Mn.elements[2]*=h,Mn.elements[4]*=a,Mn.elements[5]*=a,Mn.elements[6]*=a,Mn.elements[8]*=c,Mn.elements[9]*=c,Mn.elements[10]*=c,t.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,o,l=2e3){let h=this.elements,a=2*r/(t-e),c=2*r/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),u,f;if(l===bs)u=-(o+r)/(o-r),f=-2*o*r/(o-r);else{if(l!==mo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);u=-o/(o-r),f=-o*r/(o-r)}return h[0]=a,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=f,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,i,r,o,l=2e3){let h=this.elements,a=1/(t-e),c=1/(n-i),d=1/(o-r),p=(t+e)*a,u=(n+i)*c,f,y;if(l===bs)f=(o+r)*d,y=-2*d;else{if(l!==mo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);f=r*d,y=-1*d}return h[0]=2*a,h[4]=0,h[8]=0,h[12]=-p,h[1]=0,h[5]=2*c,h[9]=0,h[13]=-u,h[2]=0,h[6]=0,h[10]=y,h[14]=-f,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new L,Mn=new Je,Qd=new L(0,0,0),eu=new L(1,1,1),ri=new L,Lr=new L,ln=new L,$c=new Je,qc=new dn,_o=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],l=i[8],h=i[1],a=i[5],c=i[9],d=i[2],p=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(h,a)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,a),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $c.makeRotationFromQuaternion(e),this.setFromRotationMatrix($c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qc.setFromEuler(this),this.setFromQuaternion(qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_o.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},tu=0,Yc=new L,ns=new dn,Vn=new Je,Ir=new L,js=new L,nu=new L,iu=new dn,Zc=new L(1,0,0),Jc=new L(0,1,0),Kc=new L(0,0,1),su={type:"added"},ru={type:"removed"},yt=class s extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new _o,n=new dn,i=new L(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ke}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ir.copy(e):Ir.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(js,Ir,this.up):Vn.lookAt(Ir,js,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(Vn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(su)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ru)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,nu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,iu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let l=i[r];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let a=0,c=h.length;a<c;a++){let d=h[a];r(e.shapes,d)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,a=this.material.length;h<a;h++)l.push(r(e.materials,this.material[h]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];i.animations.push(r(e.animations,h))}}if(t){let l=o(e.geometries),h=o(e.materials),a=o(e.textures),c=o(e.images),d=o(e.shapes),p=o(e.skeletons),u=o(e.animations),f=o(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),a.length>0&&(n.textures=a),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(l){let h=[];for(let a in l){let c=l[a];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new L(0,1,0),yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new L,Wn=new L,Ra=new L,Xn=new L,is=new L,ss=new L,Qc=new L,Aa=new L,Ca=new L,Pa=new L,Dr=!1,ci=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wn.subVectors(e,t),i.cross(wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){wn.subVectors(i,t),Wn.subVectors(n,t),Ra.subVectors(e,t);let o=wn.dot(wn),l=wn.dot(Wn),h=wn.dot(Ra),a=Wn.dot(Wn),c=Wn.dot(Ra),d=o*a-l*l;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(a*h-l*c)*p,f=(o*c-l*h)*p;return r.set(1-u-f,f,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)!==null&&Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getUV(e,t,n,i,r,o,l,h){return Dr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Dr=!0),this.getInterpolation(e,t,n,i,r,o,l,h)}static getInterpolation(e,t,n,i,r,o,l,h){return this.getBarycoord(e,t,n,i,Xn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Xn.x),h.addScaledVector(o,Xn.y),h.addScaledVector(l,Xn.z),h)}static isFrontFacing(e,t,n,i){return wn.subVectors(n,t),Wn.subVectors(e,t),wn.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),.5*wn.cross(Wn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Dr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Dr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,l;is.subVectors(i,n),ss.subVectors(r,n),Aa.subVectors(e,n);let h=is.dot(Aa),a=ss.dot(Aa);if(h<=0&&a<=0)return t.copy(n);Ca.subVectors(e,i);let c=is.dot(Ca),d=ss.dot(Ca);if(c>=0&&d<=c)return t.copy(i);let p=h*d-c*a;if(p<=0&&h>=0&&c<=0)return o=h/(h-c),t.copy(n).addScaledVector(is,o);Pa.subVectors(e,r);let u=is.dot(Pa),f=ss.dot(Pa);if(f>=0&&u<=f)return t.copy(r);let y=u*a-h*f;if(y<=0&&a>=0&&f<=0)return l=a/(a-f),t.copy(n).addScaledVector(ss,l);let m=c*f-u*d;if(m<=0&&d-c>=0&&u-f>=0)return Qc.subVectors(r,i),l=(d-c)/(d-c+(u-f)),t.copy(i).addScaledVector(Qc,l);let M=1/(m+y+p);return o=y*M,l=p*M,t.copy(n).addScaledVector(is,o).addScaledVector(ss,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function Ha(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=nl(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return ht.toWorkingColorSpace(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],l=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return ht.fromWorkingColorSpace(jt.copy(this),e),65536*Math.round(Lt(255*jt.r,0,255))+256*Math.round(Lt(255*jt.g,0,255))+Math.round(Lt(255*jt.b,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(jt.copy(this),t);let n=jt.r,i=jt.g,r=jt.b,o=Math.max(n,i,r),l=Math.min(n,i,r),h,a,c=(l+o)/2;if(l===o)h=0,a=0;else{let d=o-l;switch(a=c<=.5?d/(o+l):d/(2-o-l),o){case n:h=(i-r)/d+(i<r?6:0);break;case i:h=(r-n)/d+2;break;case r:h=(n-i)/d+4}h/=6}return e.h=h,e.s=a,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Mt){ht.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,i=jt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Ur);let n=tr(oi.h,Ur.h,t),i=tr(oi.s,Ur.s,t),r=tr(oi.l,Ur.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new be;be.NAMES=ad;var ou=0,Sn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=1,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Za,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let o=[];for(let l in r){let h=r[l];delete h.metadata,o.push(h)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},T0=au();function au(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let h=0;h<256;++h){let a=h-127;a<-27?(n[h]=0,n[256|h]=32768,i[h]=24,i[256|h]=24):a<-14?(n[h]=1024>>-a-14,n[256|h]=1024>>-a-14|32768,i[h]=-a-1,i[256|h]=-a-1):a<=15?(n[h]=a+15<<10,n[256|h]=a+15<<10|32768,i[h]=13,i[256|h]=13):a<128?(n[h]=31744,n[256|h]=64512,i[h]=24,i[256|h]=24):(n[h]=31744,n[256|h]=64512,i[h]=13,i[256|h]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let h=1;h<1024;++h){let a=h<<13,c=0;for(;(8388608&a)==0;)a<<=1,c-=8388608;a&=-8388609,c+=947912704,r[h]=a|c}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(l[h]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:l}}var Ht=new L,Nr=new Ee,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=el,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==el&&(e.usage=this.usage),e}};var Mo=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}};var lu=0,gn=new Je,La=new yt,rs=new L,cn=new un,$s=new un,kt=new L,ot=class s extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?wo:Mo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return La.lookAt(e),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new We(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new L,1/0);if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];$s.setFromBufferAttribute(l),this.morphTargetsRelative?(kt.addVectors(cn.min,$s.min),cn.expandByPoint(kt),kt.addVectors(cn.max,$s.max),cn.expandByPoint(kt)):(cn.expandByPoint($s.min),cn.expandByPoint($s.max))}cn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],h=this.morphTargetsRelative;for(let a=0,c=l.count;a<c;a++)kt.fromBufferAttribute(l,a),h&&(rs.fromBufferAttribute(e,a),kt.add(rs)),i=Math.max(i,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,l=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*l),4));let h=this.getAttribute("tangent").array,a=[],c=[];for(let C=0;C<l;C++)a[C]=new L,c[C]=new L;let d=new L,p=new L,u=new L,f=new Ee,y=new Ee,m=new Ee,M=new L,g=new L;function E(C,N,T){d.fromArray(i,3*C),p.fromArray(i,3*N),u.fromArray(i,3*T),f.fromArray(o,2*C),y.fromArray(o,2*N),m.fromArray(o,2*T),p.sub(d),u.sub(d),y.sub(f),m.sub(f);let D=1/(y.x*m.y-m.x*y.y);isFinite(D)&&(M.copy(p).multiplyScalar(m.y).addScaledVector(u,-y.y).multiplyScalar(D),g.copy(u).multiplyScalar(y.x).addScaledVector(p,-m.x).multiplyScalar(D),a[C].add(M),a[N].add(M),a[T].add(M),c[C].add(g),c[N].add(g),c[T].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:n.length}]);for(let C=0,N=x.length;C<N;++C){let T=x[C],D=T.start;for(let U=D,B=D+T.count;U<B;U+=3)E(n[U+0],n[U+1],n[U+2])}let _=new L,v=new L,b=new L,R=new L;function A(C){b.fromArray(r,3*C),R.copy(b);let N=a[C];_.copy(N),_.sub(b.multiplyScalar(b.dot(N))).normalize(),v.crossVectors(R,N);let T=v.dot(c[C])<0?-1:1;h[4*C]=_.x,h[4*C+1]=_.y,h[4*C+2]=_.z,h[4*C+3]=T}for(let C=0,N=x.length;C<N;++C){let T=x[C],D=T.start;for(let U=D,B=D+T.count;U<B;U+=3)A(n[U+0]),A(n[U+1]),A(n[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new L,r=new L,o=new L,l=new L,h=new L,a=new L,c=new L,d=new L;if(e)for(let p=0,u=e.count;p<u;p+=3){let f=e.getX(p+0),y=e.getX(p+1),m=e.getX(p+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),c.subVectors(o,r),d.subVectors(i,r),c.cross(d),l.fromBufferAttribute(n,f),h.fromBufferAttribute(n,y),a.fromBufferAttribute(n,m),l.add(c),h.add(c),a.add(c),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(y,h.x,h.y,h.z),n.setXYZ(m,a.x,a.y,a.z)}else for(let p=0,u=t.count;p<u;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),c.subVectors(o,r),d.subVectors(i,r),c.cross(d),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(l,h){let a=l.array,c=l.itemSize,d=l.normalized,p=new a.constructor(h.length*c),u=0,f=0;for(let y=0,m=h.length;y<m;y++){u=l.isInterleavedBufferAttribute?h[y]*l.data.stride+l.offset:h[y]*c;for(let M=0;M<c;M++)p[f++]=a[u++]}return new It(p,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let h=e(i[l],n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let h=[],a=r[l];for(let c=0,d=a.length;c<d;c++){let p=e(a[c],n);h.push(p)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,h=o.length;l<h;l++){let a=o[l];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let a in h)h[a]!==void 0&&(e[a]=h[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let a=n[h];e.data.attributes[h]=a.toJSON(e.data)}let i={},r=!1;for(let h in this.morphAttributes){let a=this.morphAttributes[h],c=[];for(let d=0,p=a.length;d<p;d++){let u=a[d];c.push(u.toJSON(e.data))}c.length>0&&(i[h]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let a in i){let c=i[a];this.setAttribute(a,c.clone(t))}let r=e.morphAttributes;for(let a in r){let c=[],d=r[a];for(let p=0,u=d.length;p<u;p++)c.push(d[p].clone(t));this.morphAttributes[a]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let a=0,c=o.length;a<c;a++){let d=o[a];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=new Je,Ai=new Zn,Gr=new Tn,th=new L,os=new L,as=new L,ls=new L,Ia=new L,Br=new L,kr=new Ee,Or=new Ee,Fr=new Ee,nh=new L,ih=new L,sh=new L,zr=new L,Vr=new L,w=class extends yt{constructor(e=new ot,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let l=this.morphTargetInfluences;if(r&&l){Br.set(0,0,0);for(let h=0,a=r.length;h<a;h++){let c=l[h],d=r[h];c!==0&&(Ia.fromBufferAttribute(d,e),o?Br.addScaledVector(Ia,c):Br.addScaledVector(Ia.sub(t),c))}t.add(Br)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),Gr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Gr,th)===null||Ai.origin.distanceToSquared(th)>(e.far-e.near)**2))return;eh.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(eh),n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Ai)}}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,l=r.index,h=r.attributes.position,a=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(l!==null)if(Array.isArray(o))for(let f=0,y=p.length;f<y;f++){let m=p[f],M=o[m.materialIndex];for(let g=Math.max(m.start,u.start),E=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));g<E;g+=3)i=Wr(this,M,e,n,a,c,d,l.getX(g),l.getX(g+1),l.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);f<y;f+=3)i=Wr(this,o,e,n,a,c,d,l.getX(f),l.getX(f+1),l.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(h!==void 0)if(Array.isArray(o))for(let f=0,y=p.length;f<y;f++){let m=p[f],M=o[m.materialIndex];for(let g=Math.max(m.start,u.start),E=Math.min(h.count,Math.min(m.start+m.count,u.start+u.count));g<E;g+=3)i=Wr(this,M,e,n,a,c,d,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,u.start),y=Math.min(h.count,u.start+u.count);f<y;f+=3)i=Wr(this,o,e,n,a,c,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Wr(s,e,t,n,i,r,o,l,h,a){s.getVertexPosition(l,os),s.getVertexPosition(h,as),s.getVertexPosition(a,ls);let c=(function(d,p,u,f,y,m,M,g){let E;if(E=p.side===Kt?f.intersectTriangle(M,m,y,!0,g):f.intersectTriangle(y,m,M,p.side===ui,g),E===null)return null;Vr.copy(g),Vr.applyMatrix4(d.matrixWorld);let x=u.ray.origin.distanceTo(Vr);return x<u.near||x>u.far?null:{distance:x,point:Vr.clone(),object:d}})(s,e,t,n,os,as,ls,zr);if(c){i&&(kr.fromBufferAttribute(i,l),Or.fromBufferAttribute(i,h),Fr.fromBufferAttribute(i,a),c.uv=ci.getInterpolation(zr,os,as,ls,kr,Or,Fr,new Ee)),r&&(kr.fromBufferAttribute(r,l),Or.fromBufferAttribute(r,h),Fr.fromBufferAttribute(r,a),c.uv1=ci.getInterpolation(zr,os,as,ls,kr,Or,Fr,new Ee),c.uv2=c.uv1),o&&(nh.fromBufferAttribute(o,l),ih.fromBufferAttribute(o,h),sh.fromBufferAttribute(o,a),c.normal=ci.getInterpolation(zr,os,as,ls,nh,ih,sh,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:l,b:h,c:a,normal:new L,materialIndex:0};ci.getNormal(os,as,ls,d.normal),c.face=d}return c}var k=class s extends ot{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let l=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let h=[],a=[],c=[],d=[],p=0,u=0;function f(y,m,M,g,E,x,_,v,b,R,A){let C=x/b,N=_/R,T=x/2,D=_/2,U=v/2,B=b+1,J=R+1,Y=0,W=0,O=new L;for(let z=0;z<J;z++){let q=z*N-D;for(let ye=0;ye<B;ye++){let H=ye*C-T;O[y]=H*g,O[m]=q*E,O[M]=U,a.push(O.x,O.y,O.z),O[y]=0,O[m]=0,O[M]=v>0?1:-1,c.push(O.x,O.y,O.z),d.push(ye/b),d.push(1-z/R),Y+=1}}for(let z=0;z<R;z++)for(let q=0;q<b;q++){let ye=p+q+B*z,H=p+q+B*(z+1),I=p+(q+1)+B*(z+1),X=p+(q+1)+B*z;h.push(ye,H,X),h.push(H,I,X),W+=6}l.addGroup(u,W,A),u+=W,p+=Y}f("z","y","x",-1,-1,n,t,e,o,r,0),f("z","y","x",1,-1,n,t,-e,o,r,1),f("x","z","y",1,1,e,n,t,i,o,2),f("x","z","y",1,-1,e,n,-t,i,o,3),f("x","y","z",1,-1,e,t,n,i,r,4),f("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(h),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ts(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Yt(s){let e={};for(let t=0;t<s.length;t++){let n=Ts(s[t]);for(let i in n)e[i]=n[i]}return e}function ld(s){return s.getRenderTarget()===null?s.outputColorSpace:ht.workingColorSpace}var cu={clone:Ts,merge:Yt},Jn=class extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=bs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ot=class extends hr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*lr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Es*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*lr*Math.atan(Math.tan(.5*Es*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Es*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,a=o.fullHeight;r+=o.offsetX*i/h,t-=o.offsetY*n/a,i*=o.width/h,n*=o.height/a}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cs=-90,ol=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ot(cs,1,e,t);i.layers=this.layers,this.add(i);let r=new Ot(cs,1,e,t);r.layers=this.layers,this.add(r);let o=new Ot(cs,1,e,t);o.layers=this.layers,this.add(o);let l=new Ot(cs,1,e,t);l.layers=this.layers,this.add(l);let h=new Ot(cs,1,e,t);h.layers=this.layers,this.add(h);let a=new Ot(cs,1,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,l,h]=t;for(let a of t)this.remove(a);if(e===bs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else{if(e!==mo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1)}for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,h,a,c]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,l),e.setRenderTarget(n,3,i),e.render(t,h),e.setRenderTarget(n,4,i),e.render(t,a),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(d,p,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},bo=class extends hn{constructor(e,t,n,i,r,o,l,h,a,c){super(e=e!==void 0?e:[],t=t!==void 0?t:_s,n,i,r,o,l,h,a,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},al=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(nr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Gi?Mt:In),this.texture=new bo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new k(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:0});r.uniforms.tEquirect.value=t;let o=new w(i,r),l=t.minFilter;return t.minFilter===lo&&(t.minFilter=sn),new ol(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Da=new L,hu=new L,du=new Ke,Jt=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Da.subVectors(n,t).cross(hu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Da),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||du.getNormalMatrix(e),i=this.coplanarPoint(Da).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new Tn,Xr=new L,Ss=class{constructor(e=new Jt,t=new Jt,n=new Jt,i=new Jt,r=new Jt,o=new Jt){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,r=i[0],o=i[1],l=i[2],h=i[3],a=i[4],c=i[5],d=i[6],p=i[7],u=i[8],f=i[9],y=i[10],m=i[11],M=i[12],g=i[13],E=i[14],x=i[15];if(n[0].setComponents(h-r,p-a,m-u,x-M).normalize(),n[1].setComponents(h+r,p+a,m+u,x+M).normalize(),n[2].setComponents(h+o,p+c,m+f,x+g).normalize(),n[3].setComponents(h-o,p-c,m-f,x-g).normalize(),n[4].setComponents(h-l,p-d,m-y,x-E).normalize(),t===bs)n[5].setComponents(h+l,p+d,m+y,x+E).normalize();else{if(t!==mo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(l,d,y,E).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xr.x=i.normal.x>0?e.max.x:e.min.x,Xr.y=i.normal.y>0?e.max.y:e.min.y,Xr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function uu(s,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let r=n.get(i);r&&(s.deleteBuffer(r.buffer),n.delete(i))},update:function(i,r){if(i.isGLBufferAttribute){let l=n.get(i);return void((!l||l.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let o=n.get(i);if(o===void 0)n.set(i,(function(l,h){let a=l.array,c=l.usage,d=a.byteLength,p=s.createBuffer(),u;if(s.bindBuffer(h,p),s.bufferData(h,a,c),l.onUploadCallback(),a instanceof Float32Array)u=s.FLOAT;else if(a instanceof Uint16Array)if(l.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");u=s.HALF_FLOAT}else u=s.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=s.SHORT;else if(a instanceof Uint32Array)u=s.UNSIGNED_INT;else if(a instanceof Int32Array)u=s.INT;else if(a instanceof Int8Array)u=s.BYTE;else if(a instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);u=s.UNSIGNED_BYTE}return{buffer:p,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:d}})(i,r));else if(o.version<i.version){if(o.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(l,h,a){let c=h.array,d=h._updateRange,p=h.updateRanges;if(s.bindBuffer(a,l),d.count===-1&&p.length===0&&s.bufferSubData(a,0,c),p.length!==0){for(let u=0,f=p.length;u<f;u++){let y=p[u];t?s.bufferSubData(a,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count):s.bufferSubData(a,y.start*c.BYTES_PER_ELEMENT,c.subarray(y.start,y.start+y.count))}h.clearUpdateRanges()}d.count!==-1&&(t?s.bufferSubData(a,d.offset*c.BYTES_PER_ELEMENT,c,d.offset,d.count):s.bufferSubData(a,d.offset*c.BYTES_PER_ELEMENT,c.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()})(o.buffer,i,r),o.version=i.version}}}}var rn=class s extends ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,l=Math.floor(n),h=Math.floor(i),a=l+1,c=h+1,d=e/l,p=t/h,u=[],f=[],y=[],m=[];for(let M=0;M<c;M++){let g=M*p-o;for(let E=0;E<a;E++){let x=E*d-r;f.push(x,-g,0),y.push(0,0,1),m.push(E/l),m.push(1-M/h)}}for(let M=0;M<h;M++)for(let g=0;g<l;g++){let E=g+a*M,x=g+a*(M+1),_=g+1+a*(M+1),v=g+1+a*M;u.push(E,x,v),u.push(x,_,v)}this.setIndex(u),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ze={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ce={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Hn={basic:{uniforms:Yt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Yt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new be(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Yt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Yt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Yt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new be(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Yt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Yt([Ce.points,Ce.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Yt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Yt([Ce.common,Ce.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Yt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Yt([Ce.sprite,Ce.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Yt([Ce.common,Ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Yt([Ce.lights,Ce.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Hn.physical={uniforms:Yt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var jr={r:0,b:0,g:0};function pu(s,e,t,n,i,r,o){let l=new be(0),h,a,c=r===!0?0:1,d=null,p=0,u=null;function f(y,m){y.getRGB(jr,ld(s)),n.buffers.color.setClear(jr.r,jr.g,jr.b,m,o)}return{getClearColor:function(){return l},setClearColor:function(y,m=1){l.set(y),c=m,f(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(l,c)},render:function(y,m){let M=!1,g=m.isScene===!0?m.background:null;g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g===null?f(l,c):g&&g.isColor&&(f(g,1),M=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),g&&(g.isCubeTexture||g.mapping===qo)?(a===void 0&&(a=new w(new k(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Ts(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(x,_,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=g,a.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,a.material.toneMapped=ht.getTransfer(g.colorSpace)!==gt,d===g&&p===g.version&&u===s.toneMapping||(a.material.needsUpdate=!0,d=g,p=g.version,u=s.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null)):g&&g.isTexture&&(h===void 0&&(h=new w(new rn(2,2),new Jn({name:"BackgroundMaterial",uniforms:Ts(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=g,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=ht.getTransfer(g.colorSpace)!==gt,g.matrixAutoUpdate===!0&&g.updateMatrix(),h.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&p===g.version&&u===s.toneMapping||(h.material.needsUpdate=!0,d=g,p=g.version,u=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}}}function fu(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,l={},h=u(null),a=h,c=!1;function d(_){return n.isWebGL2?s.bindVertexArray(_):r.bindVertexArrayOES(_)}function p(_){return n.isWebGL2?s.deleteVertexArray(_):r.deleteVertexArrayOES(_)}function u(_){let v=[],b=[],R=[];for(let A=0;A<i;A++)v[A]=0,b[A]=0,R[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:b,attributeDivisors:R,object:_,attributes:{},index:null}}function f(){let _=a.newAttributes;for(let v=0,b=_.length;v<b;v++)_[v]=0}function y(_){m(_,0)}function m(_,v){let b=a.newAttributes,R=a.enabledAttributes,A=a.attributeDivisors;b[_]=1,R[_]===0&&(s.enableVertexAttribArray(_),R[_]=1),A[_]!==v&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](_,v),A[_]=v)}function M(){let _=a.newAttributes,v=a.enabledAttributes;for(let b=0,R=v.length;b<R;b++)v[b]!==_[b]&&(s.disableVertexAttribArray(b),v[b]=0)}function g(_,v,b,R,A,C,N){N===!0?s.vertexAttribIPointer(_,v,b,A,C):s.vertexAttribPointer(_,v,b,R,A,C)}function E(){x(),c=!0,a!==h&&(a=h,d(a.object))}function x(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:function(_,v,b,R,A){let C=!1;if(o){let N=(function(T,D,U){let B=U.wireframe===!0,J=l[T.id];J===void 0&&(J={},l[T.id]=J);let Y=J[D.id];Y===void 0&&(Y={},J[D.id]=Y);let W=Y[B];return W===void 0&&(W=u(n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),Y[B]=W),W})(R,b,v);a!==N&&(a=N,d(a.object)),C=(function(T,D,U,B){let J=a.attributes,Y=D.attributes,W=0,O=U.getAttributes();for(let z in O)if(O[z].location>=0){let q=J[z],ye=Y[z];if(ye===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(ye=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(ye=T.instanceColor)),q===void 0||q.attribute!==ye||ye&&q.data!==ye.data)return!0;W++}return a.attributesNum!==W||a.index!==B})(_,R,b,A),C&&(function(T,D,U,B){let J={},Y=D.attributes,W=0,O=U.getAttributes();for(let z in O)if(O[z].location>=0){let q=Y[z];q===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(q=T.instanceColor));let ye={};ye.attribute=q,q&&q.data&&(ye.data=q.data),J[z]=ye,W++}a.attributes=J,a.attributesNum=W,a.index=B})(_,R,b,A)}else{let N=v.wireframe===!0;a.geometry===R.id&&a.program===b.id&&a.wireframe===N||(a.geometry=R.id,a.program=b.id,a.wireframe=N,C=!0)}A!==null&&t.update(A,s.ELEMENT_ARRAY_BUFFER),(C||c)&&(c=!1,(function(N,T,D,U){if(n.isWebGL2===!1&&(N.isInstancedMesh||U.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let B=U.attributes,J=D.getAttributes(),Y=T.defaultAttributeValues;for(let W in J){let O=J[W];if(O.location>=0){let z=B[W];if(z===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(z=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(z=N.instanceColor)),z!==void 0){let q=z.normalized,ye=z.itemSize,H=t.get(z);if(H===void 0)continue;let I=H.buffer,X=H.type,ce=H.bytesPerElement,F=n.isWebGL2===!0&&(X===s.INT||X===s.UNSIGNED_INT||z.gpuType===Jh);if(z.isInterleavedBufferAttribute){let ae=z.data,j=ae.stride,$=z.offset;if(ae.isInstancedInterleavedBuffer){for(let re=0;re<O.locationSize;re++)m(O.location+re,ae.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let re=0;re<O.locationSize;re++)y(O.location+re);s.bindBuffer(s.ARRAY_BUFFER,I);for(let re=0;re<O.locationSize;re++)g(O.location+re,ye/O.locationSize,X,q,j*ce,($+ye/O.locationSize*re)*ce,F)}else{if(z.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)m(O.location+ae,z.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ae=0;ae<O.locationSize;ae++)y(O.location+ae);s.bindBuffer(s.ARRAY_BUFFER,I);for(let ae=0;ae<O.locationSize;ae++)g(O.location+ae,ye/O.locationSize,X,q,ye*ce,ye/O.locationSize*ae*ce,F)}}else if(Y!==void 0){let q=Y[W];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(O.location,q);break;case 3:s.vertexAttrib3fv(O.location,q);break;case 4:s.vertexAttrib4fv(O.location,q);break;default:s.vertexAttrib1fv(O.location,q)}}}}M()})(_,v,b,R),A!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))},reset:E,resetDefaultState:x,dispose:function(){E();for(let _ in l){let v=l[_];for(let b in v){let R=v[b];for(let A in R)p(R[A].object),delete R[A];delete v[b]}delete l[_]}},releaseStatesOfGeometry:function(_){if(l[_.id]===void 0)return;let v=l[_.id];for(let b in v){let R=v[b];for(let A in R)p(R[A].object),delete R[A];delete v[b]}delete l[_.id]},releaseStatesOfProgram:function(_){for(let v in l){let b=l[v];if(b[_.id]===void 0)continue;let R=b[_.id];for(let A in R)p(R[A].object),delete R[A];delete b[_.id]}},initAttributes:f,enableAttribute:y,disableUnusedAttributes:M}}function mu(s,e,t,n){let i=n.isWebGL2,r;this.setMode=function(o){r=o},this.render=function(o,l){s.drawArrays(r,o,l),t.update(l,r,1)},this.renderInstances=function(o,l,h){if(h===0)return;let a,c;if(i)a=s,c="drawArraysInstanced";else if(a=e.get("ANGLE_instanced_arrays"),c="drawArraysInstancedANGLE",a===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");a[c](r,o,l,h),t.update(l,r,h)},this.renderMultiDraw=function(o,l,h){if(h===0)return;let a=e.get("WEBGL_multi_draw");if(a===null)for(let c=0;c<h;c++)this.render(o[c],l[c]);else{a.multiDrawArraysWEBGL(r,o,0,l,0,h);let c=0;for(let d=0;d<h;d++)c+=l[d];t.update(c,r,1)}}}function gu(s,e,t){let n;function i(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=i(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=r||e.has("WEBGL_draw_buffers"),a=t.logarithmicDepthBuffer===!0,c=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),u=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,E=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:h,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:o,logarithmicDepthBuffer:a,maxTextures:c,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:y,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:g,floatFragmentTextures:E,floatVertexTextures:g&&E,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function yu(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Jt,l=new Ke,h={value:null,needsUpdate:!1};function a(c,d,p,u){let f=c!==null?c.length:0,y=null;if(f!==0){if(y=h.value,u!==!0||y===null){let m=p+4*f,M=d.matrixWorldInverse;l.getNormalMatrix(M),(y===null||y.length<m)&&(y=new Float32Array(m));for(let g=0,E=p;g!==f;++g,E+=4)o.copy(c[g]).applyMatrix4(M,l),o.normal.toArray(y,E),y[E+3]=o.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,y}this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let p=c.length!==0||d||n!==0||i;return i=d,n=c.length,p},this.beginShadows=function(){r=!0,a(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,d){t=a(c,d,0)},this.setState=function(c,d,p){let u=c.clippingPlanes,f=c.clipIntersection,y=c.clipShadows,m=s.get(c);if(!i||u===null||u.length===0||r&&!y)r?a(null):(function(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let M=r?0:n,g=4*M,E=m.clippingState||null;h.value=E,E=a(u,d,g,p);for(let x=0;x!==g;++x)E[x]=t[x];m.clippingState=E,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=M}}}function Eu(s){let e=new WeakMap;function t(i,r){return r===Ja?i.mapping=_s:r===Ka&&(i.mapping=Ms),i}function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=e.get(r);o!==void 0&&(e.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping;if(r===Ja||r===Ka){if(e.has(i))return t(e.get(i).texture,i.mapping);{let o=i.image;if(o&&o.height>0){let l=new al(o.height/2);return l.fromEquirectangularTexture(s,i),e.set(i,l),i.addEventListener("dispose",n),t(l.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var To=class extends hr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,l=i+t,h=i-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=c*this.view.offsetY,h=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=[.125,.215,.35,.446,.526,.582],qs=20,Ua=new To,oh=new be,Na=null,Ga=0,Ba=0,Pi=(1+Math.sqrt(5))/2,hs=1/Pi,ah=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Pi,hs),new L(0,Pi,-hs),new L(hs,0,Pi),new L(-hs,0,Pi),new L(Pi,hs,0),new L(-Pi,hs,0)],So=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Na=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Na,Ga,Ba),e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Na=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:ar,format:Ln,colorSpace:qn,depthBuffer:!1},i=lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(o){let l=[],h=[],a=[],c=o,d=o-4+1+rh.length;for(let p=0;p<d;p++){let u=Math.pow(2,c);h.push(u);let f=1/u;p>o-4?f=rh[p-o+4-1]:p===0&&(f=0),a.push(f);let y=1/(u-2),m=-y,M=1+y,g=[m,m,M,m,M,M,m,m,M,M,m,M],E=6,x=6,_=3,v=2,b=1,R=new Float32Array(_*x*E),A=new Float32Array(v*x*E),C=new Float32Array(b*x*E);for(let T=0;T<E;T++){let D=T%3*2/3-1,U=T>2?0:-1,B=[D,U,0,D+2/3,U,0,D+2/3,U+1,0,D,U,0,D+2/3,U+1,0,D,U+1,0];R.set(B,_*x*T),A.set(g,v*x*T);let J=[T,T,T,T,T,T];C.set(J,b*x*T)}let N=new ot;N.setAttribute("position",new It(R,_)),N.setAttribute("uv",new It(A,v)),N.setAttribute("faceIndex",new It(C,b)),l.push(N),c>4&&c--}return{lodPlanes:l,sizeLods:h,sigmas:a}})(r)),this._blurMaterial=(function(o,l,h){let a=new Float32Array(qs),c=new L(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/l,CUBEUV_TEXEL_HEIGHT:1/h,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:tc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return i}_compileMaterial(e){let t=new w(this._lodPlanes[0],e);this._renderer.compile(t,Ua)}_sceneToCubeUV(e,t,n,i){let r=new Ot(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,a=h.autoClear,c=h.toneMapping;h.getClearColor(oh),h.toneMapping=hi,h.autoClear=!1;let d=new Ut({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),p=new w(new k,d),u=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,u=!0):(d.color.copy(oh),u=!0);for(let y=0;y<6;y++){let m=y%3;m===0?(r.up.set(0,o[y],0),r.lookAt(l[y],0,0)):m===1?(r.up.set(0,0,o[y]),r.lookAt(0,l[y],0)):(r.up.set(0,o[y],0),r.lookAt(0,0,l[y]));let M=this._cubeSize;$r(i,m*M,y>2?M:0,M,M),h.setRenderTarget(i),u&&h.render(p,r),h.render(e,r)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=c,h.autoClear=a,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===_s||e.mapping===Ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new w(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let l=this._cubeSize;$r(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ua)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=ah[(i-1)%ah.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,l){let h=this._renderer,a=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new w(this._lodPlanes[i],a),d=a.uniforms,p=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*p):2*Math.PI/39,f=r/u,y=isFinite(r)?1+Math.floor(3*f):qs;y>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let m=[],M=0;for(let x=0;x<qs;++x){let _=x/f,v=Math.exp(-_*_/2);m.push(v),x===0?M+=v:x<y&&(M+=2*v)}for(let x=0;x<m.length;x++)m[x]=m[x]/M;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=m,d.latitudinal.value=o==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:g}=this;d.dTheta.value=u,d.mipInt.value=g-n;let E=this._sizeLods[i];$r(t,3*E*(i>g-4?i-g+4:0),4*(this._cubeSize-E),3*E,2*E),h.setRenderTarget(t),h.render(c,Ua)}};function lh(s,e,t){let n=new Yn(s,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $r(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ch(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function hh(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tc(){return`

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
	`}function vu(s){let e=new WeakMap,t=null;function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=e.get(r);o!==void 0&&(e.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping,o=r===Ja||r===Ka,l=r===_s||r===Ms;if(o||l){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let h=e.get(i);return t===null&&(t=new So(s)),h=o?t.fromEquirectangular(i,h):t.fromCubemap(i,h),e.set(i,h),h.texture}if(e.has(i))return e.get(i).texture;{let h=i.image;if(o&&h&&h.height>0||l&&h&&(function(a){let c=0,d=6;for(let p=0;p<d;p++)a[p]!==void 0&&c++;return c===d})(h)){t===null&&(t=new So(s));let a=o?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,a),i.addEventListener("dispose",n),a.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function xu(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function _u(s,e,t,n){let i={},r=new WeakMap;function o(h){let a=h.target;a.index!==null&&e.remove(a.index);for(let d in a.attributes)e.remove(a.attributes[d]);for(let d in a.morphAttributes){let p=a.morphAttributes[d];for(let u=0,f=p.length;u<f;u++)e.remove(p[u])}a.removeEventListener("dispose",o),delete i[a.id];let c=r.get(a);c&&(e.remove(c),r.delete(a)),n.releaseStatesOfGeometry(a),a.isInstancedBufferGeometry===!0&&delete a._maxInstanceCount,t.memory.geometries--}function l(h){let a=[],c=h.index,d=h.attributes.position,p=0;if(c!==null){let y=c.array;p=c.version;for(let m=0,M=y.length;m<M;m+=3){let g=y[m+0],E=y[m+1],x=y[m+2];a.push(g,E,E,x,x,g)}}else{if(d===void 0)return;{let y=d.array;p=d.version;for(let m=0,M=y.length/3-1;m<M;m+=3){let g=m+0,E=m+1,x=m+2;a.push(g,E,E,x,x,g)}}}let u=new(od(a)?wo:Mo)(a,1);u.version=p;let f=r.get(h);f&&e.remove(f),r.set(h,u)}return{get:function(h,a){return i[a.id]===!0||(a.addEventListener("dispose",o),i[a.id]=!0,t.memory.geometries++),a},update:function(h){let a=h.attributes;for(let d in a)e.update(a[d],s.ARRAY_BUFFER);let c=h.morphAttributes;for(let d in c){let p=c[d];for(let u=0,f=p.length;u<f;u++)e.update(p[u],s.ARRAY_BUFFER)}},getWireframeAttribute:function(h){let a=r.get(h);if(a){let c=h.index;c!==null&&a.version<c.version&&l(h)}else l(h);return r.get(h)}}}function Mu(s,e,t,n){let i=n.isWebGL2,r,o,l;this.setMode=function(h){r=h},this.setIndex=function(h){o=h.type,l=h.bytesPerElement},this.render=function(h,a){s.drawElements(r,a,o,h*l),t.update(a,r,1)},this.renderInstances=function(h,a,c){if(c===0)return;let d,p;if(i)d=s,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[p](r,a,o,h*l,c),t.update(a,r,c)},this.renderMultiDraw=function(h,a,c){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c;p++)this.render(h[p]/l,a[p]);else{d.multiDrawElementsWEBGL(r,a,0,o,h,0,c);let p=0;for(let u=0;u<c;u++)p+=a[u];t.update(p,r,1)}}}function wu(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case s.TRIANGLES:e.triangles+=i*(t/3);break;case s.LINES:e.lines+=i*(t/2);break;case s.LINE_STRIP:e.lines+=i*(t-1);break;case s.LINE_LOOP:e.lines+=i*t;break;case s.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function bu(s,e){return s[0]-e[0]}function Tu(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Su(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new ft,l=[];for(let h=0;h<8;h++)l[h]=[h,0];return{update:function(h,a,c){let d=h.morphTargetInfluences;if(e.isWebGL2===!0){let p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=p!==void 0?p.length:0,f=r.get(a);if(f===void 0||f.count!==u){let D=function(){N.dispose(),r.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let M=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;M===!0&&(b=1),g===!0&&(b=2),E===!0&&(b=3);let R=a.attributes.position.count*b,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let C=new Float32Array(R*A*4*u),N=new xo(C,R,A,u);N.type=li,N.needsUpdate=!0;let T=4*b;for(let U=0;U<u;U++){let B=x[U],J=_[U],Y=v[U],W=R*A*4*U;for(let O=0;O<B.count;O++){let z=O*T;M===!0&&(o.fromBufferAttribute(B,O),C[W+z+0]=o.x,C[W+z+1]=o.y,C[W+z+2]=o.z,C[W+z+3]=0),g===!0&&(o.fromBufferAttribute(J,O),C[W+z+4]=o.x,C[W+z+5]=o.y,C[W+z+6]=o.z,C[W+z+7]=0),E===!0&&(o.fromBufferAttribute(Y,O),C[W+z+8]=o.x,C[W+z+9]=o.y,C[W+z+10]=o.z,C[W+z+11]=Y.itemSize===4?o.w:1)}}f={count:u,texture:N,size:new Ee(R,A)},r.set(a,f),a.addEventListener("dispose",D)}let y=0;for(let M=0;M<d.length;M++)y+=d[M];let m=a.morphTargetsRelative?1:1-y;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",d),c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}else{let p=d===void 0?0:d.length,u=n[a.id];if(u===void 0||u.length!==p){u=[];for(let g=0;g<p;g++)u[g]=[g,0];n[a.id]=u}for(let g=0;g<p;g++){let E=u[g];E[0]=g,E[1]=d[g]}u.sort(Tu);for(let g=0;g<8;g++)g<p&&u[g][1]?(l[g][0]=u[g][0],l[g][1]=u[g][1]):(l[g][0]=Number.MAX_SAFE_INTEGER,l[g][1]=0);l.sort(bu);let f=a.morphAttributes.position,y=a.morphAttributes.normal,m=0;for(let g=0;g<8;g++){let E=l[g],x=E[0],_=E[1];x!==Number.MAX_SAFE_INTEGER&&_?(f&&a.getAttribute("morphTarget"+g)!==f[x]&&a.setAttribute("morphTarget"+g,f[x]),y&&a.getAttribute("morphNormal"+g)!==y[x]&&a.setAttribute("morphNormal"+g,y[x]),i[g]=_,m+=_):(f&&a.hasAttribute("morphTarget"+g)===!0&&a.deleteAttribute("morphTarget"+g),y&&a.hasAttribute("morphNormal"+g)===!0&&a.deleteAttribute("morphNormal"+g),i[g]=0)}let M=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",M),c.getUniforms().setValue(s,"morphTargetInfluences",i)}}}}function Ru(s,e,t,n){let i=new WeakMap;function r(o){let l=o.target;l.removeEventListener("dispose",r),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=n.render.frame,h=o.geometry,a=e.get(o,h);if(i.get(a)!==l&&(e.update(a),i.set(a,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",r)===!1&&o.addEventListener("dispose",r),i.get(o)!==l&&(t.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,s.ARRAY_BUFFER),i.set(o,l))),o.isSkinnedMesh){let c=o.skeleton;i.get(c)!==l&&(c.update(),i.set(c,l))}return a},dispose:function(){i=new WeakMap}}}var Ro=class extends hn{constructor(e,t,n,i,r,o,l,h,a,c){if((c=c!==void 0?c:Ni)!==Ni&&c!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Ni&&(n=ai),n===void 0&&c===ws&&(n=Ui),super(null,i,r,o,l,h,c,n,a),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Zt,this.minFilter=h!==void 0?h:Zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hd=new hn,dd=new Ro(1,1);dd.compareFunction=515;var ud=new xo,pd=new rl,fd=new bo,dh=[],uh=[],ph=new Float32Array(16),fh=new Float32Array(9),mh=new Float32Array(4);function Ls(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=dh[i];if(r===void 0&&(r=new Float32Array(i),dh[i]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,s[o].toArray(r,l)}return r}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zo(s,e){let t=uh[e];t===void 0&&(t=new Int32Array(e),uh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Au(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Cu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Gt(t,e)}}function Pu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Gt(t,e)}}function Hu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Gt(t,e)}}function Lu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Nt(t,n))return;mh.set(n),s.uniformMatrix2fv(this.addr,!1,mh),Gt(t,n)}}function Iu(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Nt(t,n))return;fh.set(n),s.uniformMatrix3fv(this.addr,!1,fh),Gt(t,n)}}function Du(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Nt(t,n))return;ph.set(n),s.uniformMatrix4fv(this.addr,!1,ph),Gt(t,n)}}function Uu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Nu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Gt(t,e)}}function Gu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Gt(t,e)}}function Bu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Gt(t,e)}}function ku(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ou(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Gt(t,e)}}function Fu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Gt(t,e)}}function zu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Gt(t,e)}}function Vu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?dd:hd;t.setTexture2D(e||r,i)}function Wu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||pd,i)}function Xu(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||fd,i)}function ju(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ud,i)}function $u(s,e){s.uniform1fv(this.addr,e)}function qu(s,e){let t=Ls(e,this.size,2);s.uniform2fv(this.addr,t)}function Yu(s,e){let t=Ls(e,this.size,3);s.uniform3fv(this.addr,t)}function Zu(s,e){let t=Ls(e,this.size,4);s.uniform4fv(this.addr,t)}function Ju(s,e){let t=Ls(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ku(s,e){let t=Ls(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Qu(s,e){let t=Ls(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ep(s,e){s.uniform1iv(this.addr,e)}function tp(s,e){s.uniform2iv(this.addr,e)}function np(s,e){s.uniform3iv(this.addr,e)}function ip(s,e){s.uniform4iv(this.addr,e)}function sp(s,e){s.uniform1uiv(this.addr,e)}function rp(s,e){s.uniform2uiv(this.addr,e)}function op(s,e){s.uniform3uiv(this.addr,e)}function ap(s,e){s.uniform4uiv(this.addr,e)}function lp(s,e,t){let n=this.cache,i=e.length,r=Zo(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||hd,r[o])}function cp(s,e,t){let n=this.cache,i=e.length,r=Zo(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||pd,r[o])}function hp(s,e,t){let n=this.cache,i=e.length,r=Zo(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||fd,r[o])}function dp(s,e,t){let n=this.cache,i=e.length,r=Zo(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ud,r[o])}var ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Au;case 35664:return Cu;case 35665:return Pu;case 35666:return Hu;case 35674:return Lu;case 35675:return Iu;case 35676:return Du;case 5124:case 35670:return Uu;case 35667:case 35671:return Nu;case 35668:case 35672:return Gu;case 35669:case 35673:return Bu;case 5125:return ku;case 36294:return Ou;case 36295:return Fu;case 36296:return zu;case 35678:case 36198:case 36298:case 36306:case 35682:return Vu;case 35679:case 36299:case 36307:return Wu;case 35680:case 36300:case 36308:case 36293:return Xu;case 36289:case 36303:case 36311:case 36292:return ju}})(t.type)}},cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return $u;case 35664:return qu;case 35665:return Yu;case 35666:return Zu;case 35674:return Ju;case 35675:return Ku;case 35676:return Qu;case 5124:case 35670:return ep;case 35667:case 35671:return tp;case 35668:case 35672:return np;case 35669:case 35673:return ip;case 5125:return sp;case 36294:return rp;case 36295:return op;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return cp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return dp}})(t.type)}},hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},ka=/(\w+)(\])?(\[|\.)?/g;function gh(s,e){s.seq.push(e),s.map[e.id]=e}function up(s,e,t){let n=s.name,i=n.length;for(ka.lastIndex=0;;){let r=ka.exec(n),o=ka.lastIndex,l=r[1],h=r[2]==="]",a=r[3];if(h&&(l|=0),a===void 0||a==="["&&o+2===i){gh(t,a===void 0?new ll(l,s,e):new cl(l,s,e));break}{let c=t.map[l];c===void 0&&(c=new hl(l),gh(t,c)),t=c}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);up(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function yh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var pp=37297,fp=0;function Eh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+(function(l,h){let a=l.split(`
`),c=[],d=Math.max(h-6,0),p=Math.min(h+6,a.length);for(let u=d;u<p;u++){let f=u+1;c.push(`${f===h?">":" "} ${f}: ${a[u]}`)}return c.join(`
`)})(s.getShaderSource(e),o)}return i}function mp(s,e){let t=(function(n){let i=ht.getPrimaries(ht.workingColorSpace),r=ht.getPrimaries(n),o;switch(i===r?o="":i===fo&&r===po?o="LinearDisplayP3ToLinearSRGB":i===po&&r===fo&&(o="LinearSRGBToLinearDisplayP3"),n){case qn:case Yo:return[o,"LinearTransferOETF"];case Mt:case ec:return[o,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[o,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function gp(s,e){let t;switch(e){case zd:t="Linear";break;case Vd:t="Reinhard";break;case Wd:t="OptimizedCineon";break;case Kl:t="ACESFilmic";break;case jd:t="AgX";break;case Xd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ds(s){return s!==""}function vh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yp=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(s){return s.replace(yp,vp)}var Ep=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function vp(s,e){let t=Ze[e];if(t===void 0){let n=Ep.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return dl(t)}var xp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(s){return s.replace(xp,_p)}function _p(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Mh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Mp(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,h=(function(T){let D="SHADOWMAP_TYPE_BASIC";return T.shadowMapType===qh?D="SHADOWMAP_TYPE_PCF":T.shadowMapType===Zl?D="SHADOWMAP_TYPE_PCF_SOFT":T.shadowMapType===jn&&(D="SHADOWMAP_TYPE_VSM"),D})(t),a=(function(T){let D="ENVMAP_TYPE_CUBE";if(T.envMap)switch(T.envMapMode){case _s:case Ms:D="ENVMAP_TYPE_CUBE";break;case qo:D="ENVMAP_TYPE_CUBE_UV"}return D})(t),c=(function(T){let D="ENVMAP_MODE_REFLECTION";return T.envMap&&T.envMapMode===Ms&&(D="ENVMAP_MODE_REFRACTION"),D})(t),d=(function(T){let D="ENVMAP_BLENDING_NONE";if(T.envMap)switch(T.combine){case Yh:D="ENVMAP_BLENDING_MULTIPLY";break;case Od:D="ENVMAP_BLENDING_MIX";break;case Fd:D="ENVMAP_BLENDING_ADD"}return D})(t),p=(function(T){let D=T.envMapCubeUVHeight;if(D===null)return null;let U=Math.log2(D)-2,B=1/D;return{texelWidth:1/(3*Math.max(Math.pow(2,U),112)),texelHeight:B,maxMip:U}})(t),u=t.isWebGL2?"":(function(T){return[T.extensionDerivatives||T.envMapCubeUVHeight||T.bumpMap||T.normalMapTangentSpace||T.clearcoatNormalMap||T.flatShading||T.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(T.extensionFragDepth||T.logarithmicDepthBuffer)&&T.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",T.extensionDrawBuffers&&T.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(T.extensionShaderTextureLOD||T.envMap||T.transmission)&&T.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ds).join(`
`)})(t),f=(function(T){return[T.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ds).join(`
`)})(t),y=(function(T){let D=[];for(let U in T){let B=T[U];B!==!1&&D.push("#define "+U+" "+B)}return D.join(`
`)})(r),m=i.createProgram(),M,g,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ds).join(`
`),M.length>0&&(M+=`
`),g=[u,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ds).join(`
`),g.length>0&&(g+=`
`)):(M=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),g=[u,Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==hi?gp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,mp("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ds).join(`
`)),o=dl(o),o=vh(o,t),o=xh(o,t),l=dl(l),l=vh(l,t),l=xh(l,t),o=_h(o),l=_h(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,M=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=E+M+o,_=E+g+l,v=yh(i,i.VERTEX_SHADER,x),b=yh(i,i.FRAGMENT_SHADER,_);function R(T){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(m).trim(),U=i.getShaderInfoLog(v).trim(),B=i.getShaderInfoLog(b).trim(),J=!0,Y=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,v,b);else{let W=Eh(i,v,"vertex"),O=Eh(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+D+`
`+W+`
`+O)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):U!==""&&B!==""||(Y=!1);Y&&(T.diagnostics={runnable:J,programLog:D,vertexShader:{log:U,prefix:M},fragmentShader:{log:B,prefix:g}})}i.deleteShader(v),i.deleteShader(b),A=new xs(i,m),C=(function(D,U){let B={},J=D.getProgramParameter(U,D.ACTIVE_ATTRIBUTES);for(let Y=0;Y<J;Y++){let W=D.getActiveAttrib(U,Y),O=W.name,z=1;W.type===D.FLOAT_MAT2&&(z=2),W.type===D.FLOAT_MAT3&&(z=3),W.type===D.FLOAT_MAT4&&(z=4),B[O]={type:W.type,location:D.getAttribLocation(U,O),locationSize:z}}return B})(i,m)}let A,C;i.attachShader(m,v),i.attachShader(m,b),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return A===void 0&&R(this),A},this.getAttributes=function(){return C===void 0&&R(this),C};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(m,pp)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fp++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var wp=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pl(e),t.set(e,n)),n}},pl=class{constructor(e){this.id=wp++,this.code=e,this.usedTimes=0}};function bp(s,e,t,n,i,r,o){let l=new cr,h=new ul,a=[],c=i.isWebGL2,d=i.logarithmicDepthBuffer,p=i.vertexTextures,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,M,g,E,x){let _=E.fog,v=x.geometry,b=m.isMeshStandardMaterial?E.environment:null,R=(m.isMeshStandardMaterial?t:e).get(m.envMap||b),A=R&&R.mapping===qo?R.image.height:null,C=f[m.type];m.precision!==null&&(u=i.getMaxPrecision(m.precision),u!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",u,"instead."));let N=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=N!==void 0?N.length:0,D,U,B,J,Y=0;if(v.morphAttributes.position!==void 0&&(Y=1),v.morphAttributes.normal!==void 0&&(Y=2),v.morphAttributes.color!==void 0&&(Y=3),C){let pt=Hn[C];D=pt.vertexShader,U=pt.fragmentShader}else D=m.vertexShader,U=m.fragmentShader,h.update(m),B=h.getVertexShaderID(m),J=h.getFragmentShaderID(m);let W=s.getRenderTarget(),O=x.isInstancedMesh===!0,z=x.isBatchedMesh===!0,q=!!m.map,ye=!!m.matcap,H=!!R,I=!!m.aoMap,X=!!m.lightMap,ce=!!m.bumpMap,F=!!m.normalMap,ae=!!m.displacementMap,j=!!m.emissiveMap,$=!!m.metalnessMap,re=!!m.roughnessMap,fe=m.anisotropy>0,ie=m.clearcoat>0,P=m.iridescence>0,de=m.sheen>0,te=m.transmission>0,ne=fe&&!!m.anisotropyMap,me=ie&&!!m.clearcoatMap,Se=ie&&!!m.clearcoatNormalMap,Re=ie&&!!m.clearcoatRoughnessMap,Ie=P&&!!m.iridescenceMap,Xe=P&&!!m.iridescenceThicknessMap,Ue=de&&!!m.sheenColorMap,K=de&&!!m.sheenRoughnessMap,ve=!!m.specularMap,De=!!m.specularColorMap,ge=!!m.specularIntensityMap,_e=te&&!!m.transmissionMap,we=te&&!!m.thicknessMap,Et=!!m.gradientMap,lt=!!m.alphaMap,V=m.alphaTest>0,Ae=!!m.alphaHash,Oe=!!m.extensions,Ve=!!v.attributes.uv1,oe=!!v.attributes.uv2,it=!!v.attributes.uv3,rt=hi;return m.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(rt=s.toneMapping)),{isWebGL2:c,shaderID:C,shaderType:m.type,shaderName:m.name,vertexShader:D,fragmentShader:U,defines:m.defines,customVertexShaderID:B,customFragmentShaderID:J,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:u,batching:z,instancing:O,instancingColor:O&&x.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:W===null?s.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:qn,map:q,matcap:ye,envMap:H,envMapMode:H&&R.mapping,envMapCubeUVHeight:A,aoMap:I,lightMap:X,bumpMap:ce,normalMap:F,displacementMap:p&&ae,emissiveMap:j,normalMapObjectSpace:F&&m.normalMapType===1,normalMapTangentSpace:F&&m.normalMapType===0,metalnessMap:$,roughnessMap:re,anisotropy:fe,anisotropyMap:ne,clearcoat:ie,clearcoatMap:me,clearcoatNormalMap:Se,clearcoatRoughnessMap:Re,iridescence:P,iridescenceMap:Ie,iridescenceThicknessMap:Xe,sheen:de,sheenColorMap:Ue,sheenRoughnessMap:K,specularMap:ve,specularColorMap:De,specularIntensityMap:ge,transmission:te,transmissionMap:_e,thicknessMap:we,gradientMap:Et,opaque:m.transparent===!1&&m.blending===1,alphaMap:lt,alphaTest:V,alphaHash:Ae,combine:m.combine,mapUv:q&&y(m.map.channel),aoMapUv:I&&y(m.aoMap.channel),lightMapUv:X&&y(m.lightMap.channel),bumpMapUv:ce&&y(m.bumpMap.channel),normalMapUv:F&&y(m.normalMap.channel),displacementMapUv:ae&&y(m.displacementMap.channel),emissiveMapUv:j&&y(m.emissiveMap.channel),metalnessMapUv:$&&y(m.metalnessMap.channel),roughnessMapUv:re&&y(m.roughnessMap.channel),anisotropyMapUv:ne&&y(m.anisotropyMap.channel),clearcoatMapUv:me&&y(m.clearcoatMap.channel),clearcoatNormalMapUv:Se&&y(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&y(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&y(m.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&y(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&y(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&y(m.sheenRoughnessMap.channel),specularMapUv:ve&&y(m.specularMap.channel),specularColorMapUv:De&&y(m.specularColorMap.channel),specularIntensityMapUv:ge&&y(m.specularIntensityMap.channel),transmissionMapUv:_e&&y(m.transmissionMap.channel),thicknessMapUv:we&&y(m.thicknessMap.channel),alphaMapUv:lt&&y(m.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||fe),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:oe,vertexUv3s:it,pointsUvs:x.isPoints===!0&&!!v.attributes.uv&&(q||lt),fog:!!_,useFog:m.fog===!0,fogExp2:_&&_.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:x.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:Y,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&g.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:q&&m.map.isVideoTexture===!0&&ht.getTransfer(m.map.colorSpace)===gt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Kt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:Oe&&m.extensions.derivatives===!0,extensionFragDepth:Oe&&m.extensions.fragDepth===!0,extensionDrawBuffers:Oe&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:Oe&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Oe&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)M.push(g),M.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapCubeUVHeight),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.morphAttributeCount),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)})(M,m),(function(g,E){l.disableAll(),E.isWebGL2&&l.enable(0),E.supportsVertexTextures&&l.enable(1),E.instancing&&l.enable(2),E.instancingColor&&l.enable(3),E.matcap&&l.enable(4),E.envMap&&l.enable(5),E.normalMapObjectSpace&&l.enable(6),E.normalMapTangentSpace&&l.enable(7),E.clearcoat&&l.enable(8),E.iridescence&&l.enable(9),E.alphaTest&&l.enable(10),E.vertexColors&&l.enable(11),E.vertexAlphas&&l.enable(12),E.vertexUv1s&&l.enable(13),E.vertexUv2s&&l.enable(14),E.vertexUv3s&&l.enable(15),E.vertexTangents&&l.enable(16),E.anisotropy&&l.enable(17),E.alphaHash&&l.enable(18),E.batching&&l.enable(19),g.push(l.mask),l.disableAll(),E.fog&&l.enable(0),E.useFog&&l.enable(1),E.flatShading&&l.enable(2),E.logarithmicDepthBuffer&&l.enable(3),E.skinning&&l.enable(4),E.morphTargets&&l.enable(5),E.morphNormals&&l.enable(6),E.morphColors&&l.enable(7),E.premultipliedAlpha&&l.enable(8),E.shadowMapEnabled&&l.enable(9),E.useLegacyLights&&l.enable(10),E.doubleSided&&l.enable(11),E.flipSided&&l.enable(12),E.useDepthPacking&&l.enable(13),E.dithering&&l.enable(14),E.transmission&&l.enable(15),E.sheen&&l.enable(16),E.opaque&&l.enable(17),E.pointsUvs&&l.enable(18),E.decodeVideoTexture&&l.enable(19),g.push(l.mask)})(M,m),M.push(s.outputColorSpace)),M.push(m.customProgramCacheKey),M.join()},getUniforms:function(m){let M=f[m.type],g;if(M){let E=Hn[M];g=cu.clone(E.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,M){let g;for(let E=0,x=a.length;E<x;E++){let _=a[E];if(_.cacheKey===M){g=_,++g.usedTimes;break}}return g===void 0&&(g=new Mp(s,M,m,r),a.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){let M=a.indexOf(m);a[M]=a[a.length-1],a.pop(),m.destroy()}},releaseShaderCache:function(m){h.remove(m)},programs:a,dispose:function(){h.dispose()}}}function Tp(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,n){s.get(e)[t]=n},dispose:function(){s=new WeakMap}}}function Sp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function wh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function bh(){let s=[],e=0,t=[],n=[],i=[];function r(o,l,h,a,c,d){let p=s[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:h,groupOrder:a,renderOrder:o.renderOrder,z:c,group:d},s[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=h,p.groupOrder=a,p.renderOrder=o.renderOrder,p.z=c,p.group=d),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(o,l,h,a,c,d){let p=r(o,l,h,a,c,d);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):t.push(p)},unshift:function(o,l,h,a,c,d){let p=r(o,l,h,a,c,d);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let o=e,l=s.length;o<l;o++){let h=s[o];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}},sort:function(o,l){t.length>1&&t.sort(o||Sp),n.length>1&&n.sort(l||wh),i.length>1&&i.sort(l||wh)}}}function Rp(){let s=new WeakMap;return{get:function(e,t){let n=s.get(e),i;return n===void 0?(i=new bh,s.set(e,[i])):t>=n.length?(i=new bh,n.push(i)):i=n[t],i},dispose:function(){s=new WeakMap}}}function Ap(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new be};break;case"SpotLight":t={position:new L,direction:new L,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new L,halfWidth:new L,halfHeight:new L}}return s[e.id]=t,t}}}var Cp=0;function Pp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Hp(s,e){let t=new Ap,n=(function(){let h={};return{get:function(a){if(h[a.id]!==void 0)return h[a.id];let c;switch(a.type){case"DirectionalLight":case"SpotLight":c={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":c={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3}}return h[a.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let r=new L,o=new Je,l=new Je;return{setup:function(h,a){let c=0,d=0,p=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let u=0,f=0,y=0,m=0,M=0,g=0,E=0,x=0,_=0,v=0,b=0;h.sort(Pp);let R=a===!0?Math.PI:1;for(let C=0,N=h.length;C<N;C++){let T=h[C],D=T.color,U=T.intensity,B=T.distance,J=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)c+=D.r*U*R,d+=D.g*U*R,p+=D.b*U*R;else if(T.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(T.sh.coefficients[Y],U);b++}else if(T.isDirectionalLight){let Y=t.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity*R),T.castShadow){let W=T.shadow,O=n.get(T);O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,i.directionalShadow[u]=O,i.directionalShadowMap[u]=J,i.directionalShadowMatrix[u]=T.shadow.matrix,g++}i.directional[u]=Y,u++}else if(T.isSpotLight){let Y=t.get(T);Y.position.setFromMatrixPosition(T.matrixWorld),Y.color.copy(D).multiplyScalar(U*R),Y.distance=B,Y.coneCos=Math.cos(T.angle),Y.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Y.decay=T.decay,i.spot[y]=Y;let W=T.shadow;if(T.map&&(i.spotLightMap[_]=T.map,_++,W.updateMatrices(T),T.castShadow&&v++),i.spotLightMatrix[y]=W.matrix,T.castShadow){let O=n.get(T);O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=J,x++}y++}else if(T.isRectAreaLight){let Y=t.get(T);Y.color.copy(D).multiplyScalar(U),Y.halfWidth.set(.5*T.width,0,0),Y.halfHeight.set(0,.5*T.height,0),i.rectArea[m]=Y,m++}else if(T.isPointLight){let Y=t.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity*R),Y.distance=T.distance,Y.decay=T.decay,T.castShadow){let W=T.shadow,O=n.get(T);O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,O.shadowCameraNear=W.camera.near,O.shadowCameraFar=W.camera.far,i.pointShadow[f]=O,i.pointShadowMap[f]=J,i.pointShadowMatrix[f]=T.shadow.matrix,E++}i.point[f]=Y,f++}else if(T.isHemisphereLight){let Y=t.get(T);Y.skyColor.copy(T.color).multiplyScalar(U*R),Y.groundColor.copy(T.groundColor).multiplyScalar(U*R),i.hemi[M]=Y,M++}}m>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=p;let A=i.hash;A.directionalLength===u&&A.pointLength===f&&A.spotLength===y&&A.rectAreaLength===m&&A.hemiLength===M&&A.numDirectionalShadows===g&&A.numPointShadows===E&&A.numSpotShadows===x&&A.numSpotMaps===_&&A.numLightProbes===b||(i.directional.length=u,i.spot.length=y,i.rectArea.length=m,i.point.length=f,i.hemi.length=M,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=x+_-v,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=b,A.directionalLength=u,A.pointLength=f,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=M,A.numDirectionalShadows=g,A.numPointShadows=E,A.numSpotShadows=x,A.numSpotMaps=_,A.numLightProbes=b,i.version=Cp++)},setupView:function(h,a){let c=0,d=0,p=0,u=0,f=0,y=a.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let g=h[m];if(g.isDirectionalLight){let E=i.directional[c];E.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(y),c++}else if(g.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(g.matrixWorld),E.position.applyMatrix4(y),E.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(y),p++}else if(g.isRectAreaLight){let E=i.rectArea[u];E.position.setFromMatrixPosition(g.matrixWorld),E.position.applyMatrix4(y),l.identity(),o.copy(g.matrixWorld),o.premultiply(y),l.extractRotation(o),E.halfWidth.set(.5*g.width,0,0),E.halfHeight.set(0,.5*g.height,0),E.halfWidth.applyMatrix4(l),E.halfHeight.applyMatrix4(l),u++}else if(g.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(g.matrixWorld),E.position.applyMatrix4(y),d++}else if(g.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(g.matrixWorld),E.direction.transformDirection(y),f++}}},state:i}}function Th(s,e){let t=new Hp(s,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(r){t.setup(n,r)},setupLightsView:function(r){t.setupView(n,r)},pushLight:function(r){n.push(r)},pushShadow:function(r){i.push(r)}}}function Lp(s,e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),o;return r===void 0?(o=new Th(s,e),t.set(n,[o])):i>=r.length?(o=new Th(s,e),r.push(o)):o=r[i],o},dispose:function(){t=new WeakMap}}}var fl=class extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ip(s,e,t){let n=new Ss,i=new Ee,r=new Ee,o=new ft,l=new fl({depthPacking:3201}),h=new ml,a={},c=t.maxTextureSize,d={[ui]:Kt,[Kt]:ui,2:2},p=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:`void main() {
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
}`}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new ot;f.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new w(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let M=this.type;function g(v,b){let R=e.update(y);p.defines.VSM_SAMPLES!==v.blurSamples&&(p.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Yn(i.x,i.y)),p.uniforms.shadow_pass.value=v.map.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(b,null,R,p,y,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(b,null,R,u,y,null)}function E(v,b,R,A){let C=null,N=R.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)C=N;else if(C=R.isPointLight===!0?h:l,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let T=C.uuid,D=b.uuid,U=a[T];U===void 0&&(U={},a[T]=U);let B=U[D];B===void 0&&(B=C.clone(),U[D]=B,b.addEventListener("dispose",_)),C=B}return C.visible=b.visible,C.wireframe=b.wireframe,C.side=A===jn?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:d[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,R.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(s.properties.get(C).light=R),C}function x(v,b,R,A,C){if(v.visible===!1)return;if(v.layers.test(b.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&C===jn)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,v.matrixWorld);let T=e.update(v),D=v.material;if(Array.isArray(D)){let U=T.groups;for(let B=0,J=U.length;B<J;B++){let Y=U[B],W=D[Y.materialIndex];if(W&&W.visible){let O=E(v,W,A,C);v.onBeforeShadow(s,v,b,R,T,O,Y),s.renderBufferDirect(R,null,T,O,v,Y),v.onAfterShadow(s,v,b,R,T,O,Y)}}}else if(D.visible){let U=E(v,D,A,C);v.onBeforeShadow(s,v,b,R,T,U,null),s.renderBufferDirect(R,null,T,U,v,null),v.onAfterShadow(s,v,b,R,T,U,null)}}let N=v.children;for(let T=0,D=N.length;T<D;T++)x(N[T],b,R,A,C)}function _(v){v.target.removeEventListener("dispose",_);for(let b in a){let R=a[b],A=v.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}this.render=function(v,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let A=s.getRenderTarget(),C=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),T=s.state;T.setBlending(0),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let D=M!==jn&&this.type===jn,U=M===jn&&this.type!==jn;for(let B=0,J=v.length;B<J;B++){let Y=v[B],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let O=W.getFrameExtents();if(i.multiply(O),r.copy(W.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/O.x),i.x=r.x*O.x,W.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/O.y),i.y=r.y*O.y,W.mapSize.y=r.y)),W.map===null||D===!0||U===!0){let q=this.type!==jn?{minFilter:Zt,magFilter:Zt}:{};W.map!==null&&W.map.dispose(),W.map=new Yn(i.x,i.y,q),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let z=W.getViewportCount();for(let q=0;q<z;q++){let ye=W.getViewport(q);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),T.viewport(o),W.updateMatrices(Y,q),n=W.getFrustum(),x(b,R,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===jn&&g(W,R),W.needsUpdate=!1}M=this.type,m.needsUpdate=!1,s.setRenderTarget(A,C,N)}}function Dp(s,e,t){let n=t.isWebGL2,i=new function(){let P=!1,de=new ft,te=null,ne=new ft(0,0,0,0);return{setMask:function(me){te===me||P||(s.colorMask(me,me,me,me),te=me)},setLocked:function(me){P=me},setClear:function(me,Se,Re,Ie,Xe){Xe===!0&&(me*=Ie,Se*=Ie,Re*=Ie),de.set(me,Se,Re,Ie),ne.equals(de)===!1&&(s.clearColor(me,Se,Re,Ie),ne.copy(de))},reset:function(){P=!1,te=null,ne.set(-1,0,0,0)}}},r=new function(){let P=!1,de=null,te=null,ne=null;return{setTest:function(me){me?ce(s.DEPTH_TEST):F(s.DEPTH_TEST)},setMask:function(me){de===me||P||(s.depthMask(me),de=me)},setFunc:function(me){if(te!==me){switch(me){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}te=me}},setLocked:function(me){P=me},setClear:function(me){ne!==me&&(s.clearDepth(me),ne=me)},reset:function(){P=!1,de=null,te=null,ne=null}}},o=new function(){let P=!1,de=null,te=null,ne=null,me=null,Se=null,Re=null,Ie=null,Xe=null;return{setTest:function(Ue){P||(Ue?ce(s.STENCIL_TEST):F(s.STENCIL_TEST))},setMask:function(Ue){de===Ue||P||(s.stencilMask(Ue),de=Ue)},setFunc:function(Ue,K,ve){te===Ue&&ne===K&&me===ve||(s.stencilFunc(Ue,K,ve),te=Ue,ne=K,me=ve)},setOp:function(Ue,K,ve){Se===Ue&&Re===K&&Ie===ve||(s.stencilOp(Ue,K,ve),Se=Ue,Re=K,Ie=ve)},setLocked:function(Ue){P=Ue},setClear:function(Ue){Xe!==Ue&&(s.clearStencil(Ue),Xe=Ue)},reset:function(){P=!1,de=null,te=null,ne=null,me=null,Se=null,Re=null,Ie=null,Xe=null}}},l=new WeakMap,h=new WeakMap,a={},c={},d=new WeakMap,p=[],u=null,f=!1,y=null,m=null,M=null,g=null,E=null,x=null,_=null,v=new be(0,0,0),b=0,R=!1,A=null,C=null,N=null,T=null,D=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=J>=2);let W=null,O={},z=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),ye=new ft().fromArray(z),H=new ft().fromArray(q);function I(P,de,te,ne){let me=new Uint8Array(4),Se=s.createTexture();s.bindTexture(P,Se),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Re=0;Re<te;Re++)!n||P!==s.TEXTURE_3D&&P!==s.TEXTURE_2D_ARRAY?s.texImage2D(de+Re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage3D(de,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,me);return Se}let X={};function ce(P){a[P]!==!0&&(s.enable(P),a[P]=!0)}function F(P){a[P]!==!1&&(s.disable(P),a[P]=!1)}X[s.TEXTURE_2D]=I(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=I(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(X[s.TEXTURE_2D_ARRAY]=I(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=I(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ce(s.DEPTH_TEST),r.setFunc(3),re(!1),fe(1),ce(s.CULL_FACE),$(0);let ae={[Hi]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(n)ae[103]=s.MIN,ae[104]=s.MAX;else{let P=e.get("EXT_blend_minmax");P!==null&&(ae[103]=P.MIN_EXT,ae[104]=P.MAX_EXT)}let j={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Ya]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[Za]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function $(P,de,te,ne,me,Se,Re,Ie,Xe,Ue){if(P!==0){if(f===!1&&(ce(s.BLEND),f=!0),P===5)me=me||de,Se=Se||te,Re=Re||ne,de===m&&me===E||(s.blendEquationSeparate(ae[de],ae[me]),m=de,E=me),te===M&&ne===g&&Se===x&&Re===_||(s.blendFuncSeparate(j[te],j[ne],j[Se],j[Re]),M=te,g=ne,x=Se,_=Re),Ie.equals(v)!==!1&&Xe===b||(s.blendColor(Ie.r,Ie.g,Ie.b,Xe),v.copy(Ie),b=Xe),y=P,R=!1;else if(P!==y||Ue!==R){if(m===Hi&&E===Hi||(s.blendEquation(s.FUNC_ADD),m=Hi,E=Hi),Ue)switch(P){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P)}else switch(P){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P)}M=null,g=null,x=null,_=null,v.set(0,0,0),b=0,y=P,R=Ue}}else f===!0&&(F(s.BLEND),f=!1)}function re(P){A!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),A=P)}function fe(P){P!==0?(ce(s.CULL_FACE),P!==C&&(P===1?s.cullFace(s.BACK):P===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):F(s.CULL_FACE),C=P}function ie(P,de,te){P?(ce(s.POLYGON_OFFSET_FILL),T===de&&D===te||(s.polygonOffset(de,te),T=de,D=te)):F(s.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:o},enable:ce,disable:F,bindFramebuffer:function(P,de){return c[P]!==de&&(s.bindFramebuffer(P,de),c[P]=de,n&&(P===s.DRAW_FRAMEBUFFER&&(c[s.FRAMEBUFFER]=de),P===s.FRAMEBUFFER&&(c[s.DRAW_FRAMEBUFFER]=de)),!0)},drawBuffers:function(P,de){let te=p,ne=!1;if(P)if(te=d.get(de),te===void 0&&(te=[],d.set(de,te)),P.isWebGLMultipleRenderTargets){let me=P.texture;if(te.length!==me.length||te[0]!==s.COLOR_ATTACHMENT0){for(let Se=0,Re=me.length;Se<Re;Se++)te[Se]=s.COLOR_ATTACHMENT0+Se;te.length=me.length,ne=!0}}else te[0]!==s.COLOR_ATTACHMENT0&&(te[0]=s.COLOR_ATTACHMENT0,ne=!0);else te[0]!==s.BACK&&(te[0]=s.BACK,ne=!0);ne&&(t.isWebGL2?s.drawBuffers(te):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(te))},useProgram:function(P){return u!==P&&(s.useProgram(P),u=P,!0)},setBlending:$,setMaterial:function(P,de){P.side===2?F(s.CULL_FACE):ce(s.CULL_FACE);let te=P.side===Kt;de&&(te=!te),re(te),P.blending===1&&P.transparent===!1?$(0):$(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),i.setMask(P.colorWrite);let ne=P.stencilWrite;o.setTest(ne),ne&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ie(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):F(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:re,setCullFace:fe,setLineWidth:function(P){P!==N&&(B&&s.lineWidth(P),N=P)},setPolygonOffset:ie,setScissorTest:function(P){P?ce(s.SCISSOR_TEST):F(s.SCISSOR_TEST)},activeTexture:function(P){P===void 0&&(P=s.TEXTURE0+U-1),W!==P&&(s.activeTexture(P),W=P)},bindTexture:function(P,de,te){te===void 0&&(te=W===null?s.TEXTURE0+U-1:W);let ne=O[te];ne===void 0&&(ne={type:void 0,texture:void 0},O[te]=ne),ne.type===P&&ne.texture===de||(W!==te&&(s.activeTexture(te),W=te),s.bindTexture(P,de||X[P]),ne.type=P,ne.texture=de)},unbindTexture:function(){let P=O[W];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},updateUBOMapping:function(P,de){let te=h.get(de);te===void 0&&(te=new WeakMap,h.set(de,te));let ne=te.get(P);ne===void 0&&(ne=s.getUniformBlockIndex(de,P.name),te.set(P,ne))},uniformBlockBinding:function(P,de){let te=h.get(de).get(P);l.get(de)!==te&&(s.uniformBlockBinding(de,te,P.__bindingPointIndex),l.set(de,te))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}},scissor:function(P){ye.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),ye.copy(P))},viewport:function(P){H.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),H.copy(P))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),a={},W=null,O={},c={},d=new WeakMap,p=[],u=null,f=!1,y=null,m=null,M=null,g=null,E=null,x=null,_=null,v=new be(0,0,0),b=0,R=!1,A=null,C=null,N=null,T=null,D=null,ye.set(0,0,s.canvas.width,s.canvas.height),H.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}}}function Up(s,e,t,n,i,r,o){let l=i.isWebGL2,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,d,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(H,I){return u?new OffscreenCanvas(H,I):yo("canvas")}function y(H,I,X,ce){let F=1;if((H.width>ce||H.height>ce)&&(F=ce/Math.max(H.width,H.height)),F<1||I===!0){if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap){let ae=I?go:Math.floor,j=ae(F*H.width),$=ae(F*H.height);d===void 0&&(d=f(j,$));let re=X?f(j,$):d;return re.width=j,re.height=$,re.getContext("2d").drawImage(H,0,0,j,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+j+"x"+$+")."),re}return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),H}return H}function m(H){return il(H.width)&&il(H.height)}function M(H,I){return H.generateMipmaps&&I&&H.minFilter!==Zt&&H.minFilter!==sn}function g(H){s.generateMipmap(H)}function E(H,I,X,ce,F=!1){if(l===!1)return I;if(H!==null){if(s[H]!==void 0)return s[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let ae=I;if(I===s.RED&&(X===s.FLOAT&&(ae=s.R32F),X===s.HALF_FLOAT&&(ae=s.R16F),X===s.UNSIGNED_BYTE&&(ae=s.R8)),I===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(ae=s.R8UI),X===s.UNSIGNED_SHORT&&(ae=s.R16UI),X===s.UNSIGNED_INT&&(ae=s.R32UI),X===s.BYTE&&(ae=s.R8I),X===s.SHORT&&(ae=s.R16I),X===s.INT&&(ae=s.R32I)),I===s.RG&&(X===s.FLOAT&&(ae=s.RG32F),X===s.HALF_FLOAT&&(ae=s.RG16F),X===s.UNSIGNED_BYTE&&(ae=s.RG8)),I===s.RGBA){let j=F?uo:ht.getTransfer(ce);X===s.FLOAT&&(ae=s.RGBA32F),X===s.HALF_FLOAT&&(ae=s.RGBA16F),X===s.UNSIGNED_BYTE&&(ae=j===gt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return ae!==s.R16F&&ae!==s.R32F&&ae!==s.RG16F&&ae!==s.RG32F&&ae!==s.RGBA16F&&ae!==s.RGBA32F||e.get("EXT_color_buffer_float"),ae}function x(H,I,X){return M(H,X)===!0||H.isFramebufferTexture&&H.minFilter!==Zt&&H.minFilter!==sn?Math.log2(Math.max(I.width,I.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?I.mipmaps.length:1}function _(H){return H===Zt||H===uc||H===da?s.NEAREST:s.LINEAR}function v(H){let I=H.target;I.removeEventListener("dispose",v),(function(X){let ce=n.get(X);if(ce.__webglInit===void 0)return;let F=X.source,ae=p.get(F);if(ae){let j=ae[ce.__cacheKey];j.usedTimes--,j.usedTimes===0&&R(X),Object.keys(ae).length===0&&p.delete(F)}n.remove(X)})(I),I.isVideoTexture&&c.delete(I)}function b(H){let I=H.target;I.removeEventListener("dispose",b),(function(X){let ce=X.texture,F=n.get(X),ae=n.get(ce);if(ae.__webglTexture!==void 0&&(s.deleteTexture(ae.__webglTexture),o.memory.textures--),X.depthTexture&&X.depthTexture.dispose(),X.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(F.__webglFramebuffer[j]))for(let $=0;$<F.__webglFramebuffer[j].length;$++)s.deleteFramebuffer(F.__webglFramebuffer[j][$]);else s.deleteFramebuffer(F.__webglFramebuffer[j]);F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer[j])}else{if(Array.isArray(F.__webglFramebuffer))for(let j=0;j<F.__webglFramebuffer.length;j++)s.deleteFramebuffer(F.__webglFramebuffer[j]);else s.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&s.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let j=0;j<F.__webglColorRenderbuffer.length;j++)F.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(F.__webglColorRenderbuffer[j]);F.__webglDepthRenderbuffer&&s.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(X.isWebGLMultipleRenderTargets)for(let j=0,$=ce.length;j<$;j++){let re=n.get(ce[j]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(ce[j])}n.remove(ce),n.remove(X)})(I)}function R(H){let I=n.get(H);s.deleteTexture(I.__webglTexture);let X=H.source;delete p.get(X)[I.__cacheKey],o.memory.textures--}let A=0;function C(H,I){let X=n.get(H);if(H.isVideoTexture&&(function(ce){let F=o.render.frame;c.get(ce)!==F&&(c.set(ce,F),ce.update())})(H),H.isRenderTargetTexture===!1&&H.version>0&&X.__version!==H.version){let ce=H.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ce.complete!==!1)return void J(X,H,I);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+I)}let N={[pi]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},T={[Zt]:s.NEAREST,[uc]:s.NEAREST_MIPMAP_NEAREST,[da]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[$d]:s.LINEAR_MIPMAP_NEAREST,[lo]:s.LINEAR_MIPMAP_LINEAR},D={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function U(H,I,X){if(X?(s.texParameteri(H,s.TEXTURE_WRAP_S,N[I.wrapS]),s.texParameteri(H,s.TEXTURE_WRAP_T,N[I.wrapT]),H!==s.TEXTURE_3D&&H!==s.TEXTURE_2D_ARRAY||s.texParameteri(H,s.TEXTURE_WRAP_R,N[I.wrapR]),s.texParameteri(H,s.TEXTURE_MAG_FILTER,T[I.magFilter]),s.texParameteri(H,s.TEXTURE_MIN_FILTER,T[I.minFilter])):(s.texParameteri(H,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(H,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),H!==s.TEXTURE_3D&&H!==s.TEXTURE_2D_ARRAY||s.texParameteri(H,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),I.wrapS===$n&&I.wrapT===$n||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(H,s.TEXTURE_MAG_FILTER,_(I.magFilter)),s.texParameteri(H,s.TEXTURE_MIN_FILTER,_(I.minFilter)),I.minFilter!==Zt&&I.minFilter!==sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),I.compareFunction&&(s.texParameteri(H,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(H,s.TEXTURE_COMPARE_FUNC,D[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ce=e.get("EXT_texture_filter_anisotropic");if(I.magFilter===Zt||I.minFilter!==da&&I.minFilter!==lo||I.type===li&&e.has("OES_texture_float_linear")===!1||l===!1&&I.type===ar&&e.has("OES_texture_half_float_linear")===!1)return;(I.anisotropy>1||n.get(I).__currentAnisotropy)&&(s.texParameterf(H,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy)}}function B(H,I){let X=!1;H.__webglInit===void 0&&(H.__webglInit=!0,I.addEventListener("dispose",v));let ce=I.source,F=p.get(ce);F===void 0&&(F={},p.set(ce,F));let ae=(function(j){let $=[];return $.push(j.wrapS),$.push(j.wrapT),$.push(j.wrapR||0),$.push(j.magFilter),$.push(j.minFilter),$.push(j.anisotropy),$.push(j.internalFormat),$.push(j.format),$.push(j.type),$.push(j.generateMipmaps),$.push(j.premultiplyAlpha),$.push(j.flipY),$.push(j.unpackAlignment),$.push(j.colorSpace),$.join()})(I);if(ae!==H.__cacheKey){F[ae]===void 0&&(F[ae]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),F[ae].usedTimes++;let j=F[H.__cacheKey];j!==void 0&&(F[H.__cacheKey].usedTimes--,j.usedTimes===0&&R(I)),H.__cacheKey=ae,H.__webglTexture=F[ae].texture}return X}function J(H,I,X){let ce=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ce=s.TEXTURE_3D);let F=B(H,I),ae=I.source;t.bindTexture(ce,H.__webglTexture,s.TEXTURE0+X);let j=n.get(ae);if(ae.version!==j.__version||F===!0){t.activeTexture(s.TEXTURE0+X);let $=ht.getPrimaries(ht.workingColorSpace),re=I.colorSpace===In?null:ht.getPrimaries(I.colorSpace),fe=I.colorSpace===In||$===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ie=(function(K){return!l&&(K.wrapS!==$n||K.wrapT!==$n||K.minFilter!==Zt&&K.minFilter!==sn)})(I)&&m(I.image)===!1,P=y(I.image,ie,!1,i.maxTextureSize);P=ye(I,P);let de=m(P)||l,te=r.convert(I.format,I.colorSpace),ne,me=r.convert(I.type),Se=E(I.internalFormat,te,me,I.colorSpace,I.isVideoTexture);U(ce,I,de);let Re=I.mipmaps,Ie=l&&I.isVideoTexture!==!0&&Se!==sd,Xe=j.__version===void 0||F===!0,Ue=x(I,P,de);if(I.isDepthTexture)Se=s.DEPTH_COMPONENT,l?Se=I.type===li?s.DEPTH_COMPONENT32F:I.type===ai?s.DEPTH_COMPONENT24:I.type===Ui?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:I.type===li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),I.format===Ni&&Se===s.DEPTH_COMPONENT&&I.type!==Ql&&I.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),I.type=ai,me=r.convert(I.type)),I.format===ws&&Se===s.DEPTH_COMPONENT&&(Se=s.DEPTH_STENCIL,I.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),I.type=Ui,me=r.convert(I.type))),Xe&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,Se,P.width,P.height):t.texImage2D(s.TEXTURE_2D,0,Se,P.width,P.height,0,te,me,null));else if(I.isDataTexture)if(Re.length>0&&de){Ie&&Xe&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,Re[0].width,Re[0].height);for(let K=0,ve=Re.length;K<ve;K++)ne=Re[K],Ie?t.texSubImage2D(s.TEXTURE_2D,K,0,0,ne.width,ne.height,te,me,ne.data):t.texImage2D(s.TEXTURE_2D,K,Se,ne.width,ne.height,0,te,me,ne.data);I.generateMipmaps=!1}else Ie?(Xe&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,P.width,P.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,te,me,P.data)):t.texImage2D(s.TEXTURE_2D,0,Se,P.width,P.height,0,te,me,P.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ie&&Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,Se,Re[0].width,Re[0].height,P.depth);for(let K=0,ve=Re.length;K<ve;K++)ne=Re[K],I.format!==Ln?te!==null?Ie?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,ne.width,ne.height,P.depth,te,ne.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Se,ne.width,ne.height,P.depth,0,ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,ne.width,ne.height,P.depth,te,me,ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,K,Se,ne.width,ne.height,P.depth,0,te,me,ne.data)}else{Ie&&Xe&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,Re[0].width,Re[0].height);for(let K=0,ve=Re.length;K<ve;K++)ne=Re[K],I.format!==Ln?te!==null?Ie?t.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,ne.width,ne.height,te,ne.data):t.compressedTexImage2D(s.TEXTURE_2D,K,Se,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage2D(s.TEXTURE_2D,K,0,0,ne.width,ne.height,te,me,ne.data):t.texImage2D(s.TEXTURE_2D,K,Se,ne.width,ne.height,0,te,me,ne.data)}else if(I.isDataArrayTexture)Ie?(Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,Se,P.width,P.height,P.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,te,me,P.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,P.width,P.height,P.depth,0,te,me,P.data);else if(I.isData3DTexture)Ie?(Xe&&t.texStorage3D(s.TEXTURE_3D,Ue,Se,P.width,P.height,P.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,te,me,P.data)):t.texImage3D(s.TEXTURE_3D,0,Se,P.width,P.height,P.depth,0,te,me,P.data);else if(I.isFramebufferTexture){if(Xe)if(Ie)t.texStorage2D(s.TEXTURE_2D,Ue,Se,P.width,P.height);else{let K=P.width,ve=P.height;for(let De=0;De<Ue;De++)t.texImage2D(s.TEXTURE_2D,De,Se,K,ve,0,te,me,null),K>>=1,ve>>=1}}else if(Re.length>0&&de){Ie&&Xe&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,Re[0].width,Re[0].height);for(let K=0,ve=Re.length;K<ve;K++)ne=Re[K],Ie?t.texSubImage2D(s.TEXTURE_2D,K,0,0,te,me,ne):t.texImage2D(s.TEXTURE_2D,K,Se,te,me,ne);I.generateMipmaps=!1}else Ie?(Xe&&t.texStorage2D(s.TEXTURE_2D,Ue,Se,P.width,P.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,te,me,P)):t.texImage2D(s.TEXTURE_2D,0,Se,te,me,P);M(I,de)&&g(ce),j.__version=ae.version,I.onUpdate&&I.onUpdate(I)}H.__version=I.version}function Y(H,I,X,ce,F,ae){let j=r.convert(X.format,X.colorSpace),$=r.convert(X.type),re=E(X.internalFormat,j,$,X.colorSpace);if(!n.get(I).__hasExternalTextures){let fe=Math.max(1,I.width>>ae),ie=Math.max(1,I.height>>ae);F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?t.texImage3D(F,ae,re,fe,ie,I.depth,0,j,$,null):t.texImage2D(F,ae,re,fe,ie,0,j,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,H),q(I)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,F,n.get(X).__webglTexture,0,z(I)):(F===s.TEXTURE_2D||F>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,F,n.get(X).__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function W(H,I,X){if(s.bindRenderbuffer(s.RENDERBUFFER,H),I.depthBuffer&&!I.stencilBuffer){let ce=l===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(X||q(I)){let F=I.depthTexture;F&&F.isDepthTexture&&(F.type===li?ce=s.DEPTH_COMPONENT32F:F.type===ai&&(ce=s.DEPTH_COMPONENT24));let ae=z(I);q(I)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,ce,I.width,I.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,ce,I.width,I.height)}else s.renderbufferStorage(s.RENDERBUFFER,ce,I.width,I.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,H)}else if(I.depthBuffer&&I.stencilBuffer){let ce=z(I);X&&q(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,s.DEPTH24_STENCIL8,I.width,I.height):q(I)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,s.DEPTH24_STENCIL8,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,H)}else{let ce=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let F=0;F<ce.length;F++){let ae=ce[F],j=r.convert(ae.format,ae.colorSpace),$=r.convert(ae.type),re=E(ae.internalFormat,j,$,ae.colorSpace),fe=z(I);X&&q(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,re,I.width,I.height):q(I)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,re,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,re,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function O(H){let I=n.get(H),X=H.isWebGLCubeRenderTarget===!0;if(H.depthTexture&&!I.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");(function(ce,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,ce),!F.depthTexture||!F.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(F.depthTexture).__webglTexture&&F.depthTexture.image.width===F.width&&F.depthTexture.image.height===F.height||(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),C(F.depthTexture,0);let ae=n.get(F.depthTexture).__webglTexture,j=z(F);if(F.depthTexture.format===Ni)q(F)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0);else{if(F.depthTexture.format!==ws)throw new Error("Unknown depthTexture format");q(F)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0)}})(I.__webglFramebuffer,H)}else if(X){I.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[ce]),I.__webglDepthbuffer[ce]=s.createRenderbuffer(),W(I.__webglDepthbuffer[ce],H,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer=s.createRenderbuffer(),W(I.__webglDepthbuffer,H,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function z(H){return Math.min(i.maxSamples,H.samples)}function q(H){let I=n.get(H);return l&&H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ye(H,I){let X=H.colorSpace,ce=H.format,F=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||H.format===tl||X!==qn&&X!==In&&(ht.getTransfer(X)===gt?l===!1?e.has("EXT_sRGB")===!0&&ce===Ln?(H.format=tl,H.minFilter=sn,H.generateMipmaps=!1):I=Eo.sRGBToLinear(I):ce===Ln&&F===Di||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),I}this.allocateTextureUnit=function(){let H=A;return H>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+i.maxTextures),A+=1,H},this.resetTextureUnits=function(){A=0},this.setTexture2D=C,this.setTexture2DArray=function(H,I){let X=n.get(H);H.version>0&&X.__version!==H.version?J(X,H,I):t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+I)},this.setTexture3D=function(H,I){let X=n.get(H);H.version>0&&X.__version!==H.version?J(X,H,I):t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+I)},this.setTextureCube=function(H,I){let X=n.get(H);H.version>0&&X.__version!==H.version?(function(ce,F,ae){if(F.image.length!==6)return;let j=B(ce,F),$=F.source;t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture,s.TEXTURE0+ae);let re=n.get($);if($.version!==re.__version||j===!0){t.activeTexture(s.TEXTURE0+ae);let fe=ht.getPrimaries(ht.workingColorSpace),ie=F.colorSpace===In?null:ht.getPrimaries(F.colorSpace),P=F.colorSpace===In||fe===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,F.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,F.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let de=F.isCompressedTexture||F.image[0].isCompressedTexture,te=F.image[0]&&F.image[0].isDataTexture,ne=[];for(let ge=0;ge<6;ge++)ne[ge]=de||te?te?F.image[ge].image:F.image[ge]:y(F.image[ge],!1,!0,i.maxCubemapSize),ne[ge]=ye(F,ne[ge]);let me=ne[0],Se=m(me)||l,Re=r.convert(F.format,F.colorSpace),Ie=r.convert(F.type),Xe=E(F.internalFormat,Re,Ie,F.colorSpace),Ue=l&&F.isVideoTexture!==!0,K=re.__version===void 0||j===!0,ve,De=x(F,me,Se);if(U(s.TEXTURE_CUBE_MAP,F,Se),de){Ue&&K&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Xe,me.width,me.height);for(let ge=0;ge<6;ge++){ve=ne[ge].mipmaps;for(let _e=0;_e<ve.length;_e++){let we=ve[_e];F.format!==Ln?Re!==null?Ue?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,_e,0,0,we.width,we.height,Re,we.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,_e,Xe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,_e,0,0,we.width,we.height,Re,Ie,we.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,_e,Xe,we.width,we.height,0,Re,Ie,we.data)}}}else{ve=F.mipmaps,Ue&&K&&(ve.length>0&&De++,t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Xe,ne[0].width,ne[0].height));for(let ge=0;ge<6;ge++)if(te){Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ne[ge].width,ne[ge].height,Re,Ie,ne[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Xe,ne[ge].width,ne[ge].height,0,Re,Ie,ne[ge].data);for(let _e=0;_e<ve.length;_e++){let we=ve[_e].image[ge].image;Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,_e+1,0,0,we.width,we.height,Re,Ie,we.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,_e+1,Xe,we.width,we.height,0,Re,Ie,we.data)}}else{Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Re,Ie,ne[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Xe,Re,Ie,ne[ge]);for(let _e=0;_e<ve.length;_e++){let we=ve[_e];Ue?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,_e+1,0,0,Re,Ie,we.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,_e+1,Xe,Re,Ie,we.image[ge])}}}M(F,Se)&&g(s.TEXTURE_CUBE_MAP),re.__version=$.version,F.onUpdate&&F.onUpdate(F)}ce.__version=F.version})(X,H,I):t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+I)},this.rebindTextures=function(H,I,X){let ce=n.get(H);I!==void 0&&Y(ce.__webglFramebuffer,H,H.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&O(H)},this.setupRenderTarget=function(H){let I=H.texture,X=n.get(H),ce=n.get(I);H.addEventListener("dispose",b),H.isWebGLMultipleRenderTargets!==!0&&(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=I.version,o.memory.textures++);let F=H.isWebGLCubeRenderTarget===!0,ae=H.isWebGLMultipleRenderTargets===!0,j=m(H)||l;if(F){X.__webglFramebuffer=[];for(let $=0;$<6;$++)if(l&&I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer[$]=[];for(let re=0;re<I.mipmaps.length;re++)X.__webglFramebuffer[$][re]=s.createFramebuffer()}else X.__webglFramebuffer[$]=s.createFramebuffer()}else{if(l&&I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer=[];for(let $=0;$<I.mipmaps.length;$++)X.__webglFramebuffer[$]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(ae)if(i.drawBuffers){let $=H.texture;for(let re=0,fe=$.length;re<fe;re++){let ie=n.get($[re]);ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&H.samples>0&&q(H)===!1){let $=ae?I:[I];X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let re=0;re<$.length;re++){let fe=$[re];X.__webglColorRenderbuffer[re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[re]);let ie=r.convert(fe.format,fe.colorSpace),P=r.convert(fe.type),de=E(fe.internalFormat,ie,P,fe.colorSpace,H.isXRRenderTarget===!0),te=z(H);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,de,H.width,H.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,X.__webglColorRenderbuffer[re])}s.bindRenderbuffer(s.RENDERBUFFER,null),H.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),W(X.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(F){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),U(s.TEXTURE_CUBE_MAP,I,j);for(let $=0;$<6;$++)if(l&&I.mipmaps&&I.mipmaps.length>0)for(let re=0;re<I.mipmaps.length;re++)Y(X.__webglFramebuffer[$][re],H,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,re);else Y(X.__webglFramebuffer[$],H,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(I,j)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){let $=H.texture;for(let re=0,fe=$.length;re<fe;re++){let ie=$[re],P=n.get(ie);t.bindTexture(s.TEXTURE_2D,P.__webglTexture),U(s.TEXTURE_2D,ie,j),Y(X.__webglFramebuffer,H,ie,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,0),M(ie,j)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(l?$=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture($,ce.__webglTexture),U($,I,j),l&&I.mipmaps&&I.mipmaps.length>0)for(let re=0;re<I.mipmaps.length;re++)Y(X.__webglFramebuffer[re],H,I,s.COLOR_ATTACHMENT0,$,re);else Y(X.__webglFramebuffer,H,I,s.COLOR_ATTACHMENT0,$,0);M(I,j)&&g($),t.unbindTexture()}H.depthBuffer&&O(H)},this.updateRenderTargetMipmap=function(H){let I=m(H)||l,X=H.isWebGLMultipleRenderTargets===!0?H.texture:[H.texture];for(let ce=0,F=X.length;ce<F;ce++){let ae=X[ce];if(M(ae,I)){let j=H.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,$=n.get(ae).__webglTexture;t.bindTexture(j,$),g(j),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(H){if(l&&H.samples>0&&q(H)===!1){let I=H.isWebGLMultipleRenderTargets?H.texture:[H.texture],X=H.width,ce=H.height,F=s.COLOR_BUFFER_BIT,ae=[],j=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=n.get(H),re=H.isWebGLMultipleRenderTargets===!0;if(re)for(let fe=0;fe<I.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,$.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let fe=0;fe<I.length;fe++){ae.push(s.COLOR_ATTACHMENT0+fe),H.depthBuffer&&ae.push(j);let ie=$.__ignoreDepthValues!==void 0&&$.__ignoreDepthValues;if(ie===!1&&(H.depthBuffer&&(F|=s.DEPTH_BUFFER_BIT),H.stencilBuffer&&(F|=s.STENCIL_BUFFER_BIT)),re&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,$.__webglColorRenderbuffer[fe]),ie===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[j]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[j])),re){let P=n.get(I[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,X,ce,0,0,X,ce,F,s.NEAREST),a&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ae)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),re)for(let fe=0;fe<I.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,$.__webglColorRenderbuffer[fe]);let ie=n.get(I[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,$.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=q}function Np(s,e,t){let n=t.isWebGL2;return{convert:function(i,r=""){let o,l=ht.getTransfer(r);if(i===Di)return s.UNSIGNED_BYTE;if(i===Kh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Qh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===Ql)return s.UNSIGNED_SHORT;if(i===Jh)return s.INT;if(i===ai)return s.UNSIGNED_INT;if(i===li)return s.FLOAT;if(i===ar)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(i===1021)return s.ALPHA;if(i===Ln)return s.RGBA;if(i===1024)return s.LUMINANCE;if(i===1025)return s.LUMINANCE_ALPHA;if(i===Ni)return s.DEPTH_COMPONENT;if(i===ws)return s.DEPTH_STENCIL;if(i===tl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(i===1028)return s.RED;if(i===td)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===nd)return s.RG_INTEGER;if(i===id)return s.RGBA_INTEGER;if(i===ua||i===pa||i===fa||i===ma)if(l===gt){if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o===null)return null;if(i===ua)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(o=e.get("WEBGL_compressed_texture_s3tc"),o===null)return null;if(i===ua)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===pc||i===fc||i===mc||i===gc){if(o=e.get("WEBGL_compressed_texture_pvrtc"),o===null)return null;if(i===pc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===sd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===yc||i===Ec){if(o=e.get("WEBGL_compressed_texture_etc"),o===null)return null;if(i===yc)return l===gt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Ec)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}if(i===vc||i===xc||i===_c||i===Mc||i===wc||i===bc||i===Tc||i===Sc||i===Rc||i===Ac||i===Cc||i===Pc||i===Hc||i===Lc){if(o=e.get("WEBGL_compressed_texture_astc"),o===null)return null;if(i===vc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ac)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lc)return l===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===ga||i===Ic||i===Dc){if(o=e.get("EXT_texture_compression_bptc"),o===null)return null;if(i===ga)return l===gt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Uc||i===Nc||i===Gc){if(o=e.get("EXT_texture_compression_rgtc"),o===null)return null;if(i===ga)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===Ui?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[i]!==void 0?s[i]:null}}}var gl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Te=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,l=this._targetRay,h=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),M=this._getHandJoint(a,y);m!==null&&(M.matrix.fromArray(m.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=m.radius),M.visible=m!==null}let c=a.joints["index-finger-tip"],d=a.joints["thumb-tip"],p=c.position.distanceTo(d.position),u=.02,f=.005;a.inputState.pinching&&p>u+f?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&p<=u-f&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return l!==null&&(l.visible=i!==null),h!==null&&(h.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yl=class extends Nn{constructor(e,t){super();let n=this,i=null,r=1,o=null,l="local-floor",h=1,a=null,c=null,d=null,p=null,u=null,f=null,y=t.getContextAttributes(),m=null,M=null,g=[],E=[],x=new Ee,_=null,v=new Ot;v.layers.enable(1),v.viewport=new ft;let b=new Ot;b.layers.enable(2),b.viewport=new ft;let R=[v,b],A=new gl;A.layers.enable(1),A.layers.enable(2);let C=null,N=null;function T(z){let q=E.indexOf(z.inputSource);if(q===-1)return;let ye=g[q];ye!==void 0&&(ye.update(z.inputSource,z.frame,a||o),ye.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){i.removeEventListener("select",T),i.removeEventListener("selectstart",T),i.removeEventListener("selectend",T),i.removeEventListener("squeeze",T),i.removeEventListener("squeezestart",T),i.removeEventListener("squeezeend",T),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",U);for(let z=0;z<g.length;z++){let q=E[z];q!==null&&(E[z]=null,g[z].disconnect(q))}C=null,N=null,e.setRenderTarget(m),u=null,p=null,d=null,i=null,M=null,O.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}function U(z){for(let q=0;q<z.removed.length;q++){let ye=z.removed[q],H=E.indexOf(ye);H>=0&&(E[H]=null,g[H].disconnect(ye))}for(let q=0;q<z.added.length;q++){let ye=z.added[q],H=E.indexOf(ye);if(H===-1){for(let X=0;X<g.length;X++){if(X>=E.length){E.push(ye),H=X;break}if(E[X]===null){E[X]=ye,H=X;break}}if(H===-1)break}let I=g[H];I&&I.connect(ye)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let q=g[z];return q===void 0&&(q=new ir,g[z]=q),q.getTargetRaySpace()},this.getControllerGrip=function(z){let q=g[z];return q===void 0&&(q=new ir,g[z]=q),q.getGripSpace()},this.getHand=function(z){let q=g[z];return q===void 0&&(q=new ir,g[z]=q),q.getHandSpace()},this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){l=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(z){a=z},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",T),i.addEventListener("selectstart",T),i.addEventListener("selectend",T),i.addEventListener("squeeze",T),i.addEventListener("squeezestart",T),i.addEventListener("squeezeend",T),i.addEventListener("end",D),i.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:i.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Yn(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let q=null,ye=null,H=null;y.depth&&(H=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=y.stencil?ws:Ni,ye=y.stencil?Ui:ai);let I={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:r};d=new XRWebGLBinding(i,t),p=d.createProjectionLayer(I),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Yn(p.textureWidth,p.textureHeight,{format:Ln,type:Di,depthTexture:new Ro(p.textureWidth,p.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(M).__ignoreDepthValues=p.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(h),a=null,o=await i.requestReferenceSpace(l),O.setContext(i),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let B=new L,J=new L;function Y(z,q){q===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(q.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;A.near=b.near=v.near=z.near,A.far=b.far=v.far=z.far,C===A.near&&N===A.far||(i.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,N=A.far);let q=z.parent,ye=A.cameras;Y(A,q);for(let H=0;H<ye.length;H++)Y(ye[H],q);ye.length===2?(function(H,I,X){B.setFromMatrixPosition(I.matrixWorld),J.setFromMatrixPosition(X.matrixWorld);let ce=B.distanceTo(J),F=I.projectionMatrix.elements,ae=X.projectionMatrix.elements,j=F[14]/(F[10]-1),$=F[14]/(F[10]+1),re=(F[9]+1)/F[5],fe=(F[9]-1)/F[5],ie=(F[8]-1)/F[0],P=(ae[8]+1)/ae[0],de=j*ie,te=j*P,ne=ce/(-ie+P),me=ne*-ie;I.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(me),H.translateZ(ne),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let Se=j+ne,Re=$+ne,Ie=de-me,Xe=te+(ce-me),Ue=re*$/Re*Se,K=fe*$/Re*Se;H.projectionMatrix.makePerspective(Ie,Xe,Ue,K,Se,Re),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()})(A,v,b):A.projectionMatrix.copy(v.projectionMatrix),(function(H,I,X){X===null?H.matrix.copy(I.matrixWorld):(H.matrix.copy(X.matrixWorld),H.matrix.invert(),H.matrix.multiply(I.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(I.projectionMatrix),H.projectionMatrixInverse.copy(I.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=2*lr*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)})(z,A,q)},this.getCamera=function(){return A},this.getFoveation=function(){if(p!==null||u!==null)return h},this.setFoveation=function(z){h=z,p!==null&&(p.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)};let W=null,O=new cd;O.setAnimationLoop((function(z,q){if(c=q.getViewerPose(a||o),f=q,c!==null){let ye=c.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let H=!1;ye.length!==A.cameras.length&&(A.cameras.length=0,H=!0);for(let I=0;I<ye.length;I++){let X=ye[I],ce=null;if(u!==null)ce=u.getViewport(X);else{let ae=d.getViewSubImage(p,X);ce=ae.viewport,I===0&&(e.setRenderTargetTextures(M,ae.colorTexture,p.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(M))}let F=R[I];F===void 0&&(F=new Ot,F.layers.enable(I),F.viewport=new ft,R[I]=F),F.matrix.fromArray(X.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(X.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(ce.x,ce.y,ce.width,ce.height),I===0&&(A.matrix.copy(F.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),H===!0&&A.cameras.push(F)}}for(let ye=0;ye<g.length;ye++){let H=E[ye],I=g[ye];H!==null&&I!==void 0&&I.update(H,q,a||o)}W&&W(z,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),f=null})),this.setAnimationLoop=function(z){W=z},this.dispose=function(){}}};function Bp(s,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===Kt&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===Kt&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let o=e.get(r).envMap;if(o&&(i.envMap.value=o,i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;let l=s._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*l,t(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,ld(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,o,l,h){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(i,r):r.isMeshToonMaterial?(n(i,r),(function(a,c){c.gradientMap&&(a.gradientMap.value=c.gradientMap)})(i,r)):r.isMeshPhongMaterial?(n(i,r),(function(a,c){a.specular.value.copy(c.specular),a.shininess.value=Math.max(c.shininess,1e-4)})(i,r)):r.isMeshStandardMaterial?(n(i,r),(function(a,c){a.metalness.value=c.metalness,c.metalnessMap&&(a.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,a.metalnessMapTransform)),a.roughness.value=c.roughness,c.roughnessMap&&(a.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,a.roughnessMapTransform)),e.get(c).envMap&&(a.envMapIntensity.value=c.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(a,c,d){a.ior.value=c.ior,c.sheen>0&&(a.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),a.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(a.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,a.sheenColorMapTransform)),c.sheenRoughnessMap&&(a.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,a.sheenRoughnessMapTransform))),c.clearcoat>0&&(a.clearcoat.value=c.clearcoat,a.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(a.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,a.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(a.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,a.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(a.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,a.clearcoatNormalMapTransform),a.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Kt&&a.clearcoatNormalScale.value.negate())),c.iridescence>0&&(a.iridescence.value=c.iridescence,a.iridescenceIOR.value=c.iridescenceIOR,a.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],a.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(a.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,a.iridescenceMapTransform)),c.iridescenceThicknessMap&&(a.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,a.iridescenceThicknessMapTransform))),c.transmission>0&&(a.transmission.value=c.transmission,a.transmissionSamplerMap.value=d.texture,a.transmissionSamplerSize.value.set(d.width,d.height),c.transmissionMap&&(a.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,a.transmissionMapTransform)),a.thickness.value=c.thickness,c.thicknessMap&&(a.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,a.thicknessMapTransform)),a.attenuationDistance.value=c.attenuationDistance,a.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(a.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(a.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,a.anisotropyMapTransform))),a.specularIntensity.value=c.specularIntensity,a.specularColor.value.copy(c.specularColor),c.specularColorMap&&(a.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,a.specularColorMapTransform)),c.specularIntensityMap&&(a.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,a.specularIntensityMapTransform))})(i,r,h)):r.isMeshMatcapMaterial?(n(i,r),(function(a,c){c.matcap&&(a.matcap.value=c.matcap)})(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),(function(a,c){let d=e.get(c).light;a.referencePosition.value.setFromMatrixPosition(d.matrixWorld),a.nearDistance.value=d.shadow.camera.near,a.farDistance.value=d.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?((function(a,c){a.diffuse.value.copy(c.color),a.opacity.value=c.opacity,c.map&&(a.map.value=c.map,t(c.map,a.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(a,c){a.dashSize.value=c.dashSize,a.totalSize.value=c.dashSize+c.gapSize,a.scale.value=c.scale})(i,r)):r.isPointsMaterial?(function(a,c,d,p){a.diffuse.value.copy(c.color),a.opacity.value=c.opacity,a.size.value=c.size*d,a.scale.value=.5*p,c.map&&(a.map.value=c.map,t(c.map,a.uvTransform)),c.alphaMap&&(a.alphaMap.value=c.alphaMap,t(c.alphaMap,a.alphaMapTransform)),c.alphaTest>0&&(a.alphaTest.value=c.alphaTest)})(i,r,o,l):r.isSpriteMaterial?(function(a,c){a.diffuse.value.copy(c.color),a.opacity.value=c.opacity,a.rotation.value=c.rotation,c.map&&(a.map.value=c.map,t(c.map,a.mapTransform)),c.alphaMap&&(a.alphaMap.value=c.alphaMap,t(c.alphaMap,a.alphaMapTransform)),c.alphaTest>0&&(a.alphaTest.value=c.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function kp(s,e,t,n){let i={},r={},o=[],l=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(d,p,u,f){let y=d.value,m=p+"_"+u;if(f[m]===void 0)return f[m]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let M=f[m];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return f[m]=y,!0}else if(M.equals(y)===!1)return M.copy(y),!0}return!1}function a(d){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=48,p.storage=48):d.isMatrix4?(p.boundary=64,p.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),p}function c(d){let p=d.target;p.removeEventListener("dispose",c);let u=o.indexOf(p.__bindingPointIndex);o.splice(u,1),s.deleteBuffer(i[p.id]),delete i[p.id],delete r[p.id]}return{bind:function(d,p){let u=p.program;n.uniformBlockBinding(d,u)},update:function(d,p){let u=i[d.id];u===void 0&&((function(m){let M=m.uniforms,g=0,E=16;for(let _=0,v=M.length;_<v;_++){let b=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,A=b.length;R<A;R++){let C=b[R],N=Array.isArray(C.value)?C.value:[C.value];for(let T=0,D=N.length;T<D;T++){let U=a(N[T]),B=g%E;B!==0&&E-B<U.boundary&&(g+=E-B),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=g,g+=U.storage}}}let x=g%E;x>0&&(g+=E-x),m.__size=g,m.__cache={}})(d),u=(function(m){let M=(function(){for(let _=0;_<l;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=M;let g=s.createBuffer(),E=m.__size,x=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,g),s.bufferData(s.UNIFORM_BUFFER,E,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,g),g})(d),i[d.id]=u,d.addEventListener("dispose",c));let f=p.program;n.updateUBOMapping(d,f);let y=e.render.frame;r[d.id]!==y&&((function(m){let M=i[m.id],g=m.uniforms,E=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let x=0,_=g.length;x<_;x++){let v=Array.isArray(g[x])?g[x]:[g[x]];for(let b=0,R=v.length;b<R;b++){let A=v[b];if(h(A,x,b,E)===!0){let C=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],T=0;for(let D=0;D<N.length;D++){let U=N[D],B=a(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,C+T,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(d),r[d.id]=y)},dispose:function(){for(let d in i)s.deleteBuffer(i[d]);o=[],i={},r={}}}}var Bi=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:a=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1}=e,p;this.isWebGLRenderer=!0,p=n!==null?n.getContextAttributes().alpha:o;let u=new Uint32Array(4),f=new Int32Array(4),y=null,m=null,M=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this._useLegacyLights=!1,this.toneMapping=hi,this.toneMappingExposure=1;let E=this,x=!1,_=0,v=0,b=null,R=-1,A=null,C=new ft,N=new ft,T=null,D=new be(0),U=0,B=t.width,J=t.height,Y=1,W=null,O=null,z=new ft(0,0,B,J),q=new ft(0,0,B,J),ye=!1,H=new Ss,I=!1,X=!1,ce=null,F=new Je,ae=new Ee,j=new L,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function re(){return b===null?Y:1}let fe,ie,P,de,te,ne,me,Se,Re,Ie,Xe,Ue,K,ve,De,ge,_e,we,Et,lt,V,Ae,Oe,Ve,oe=n;function it(S,G){for(let Z=0;Z<S.length;Z++){let ue=S[Z],pe=t.getContext(ue,G);if(pe!==null)return pe}return null}try{let S={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:a,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",an,!1),t.addEventListener("webglcontextrestored",tn,!1),t.addEventListener("webglcontextcreationerror",At,!1),oe===null){let G=["webgl2","webgl","experimental-webgl"];if(E.isWebGL1Renderer===!0&&G.shift(),oe=it(G,S),oe===null)throw it(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&oe instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),oe.getShaderPrecisionFormat===void 0&&(oe.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}function rt(){fe=new xu(oe),ie=new gu(oe,fe,e),fe.init(ie),Ae=new Np(oe,fe,ie),P=new Dp(oe,fe,ie),de=new wu(oe),te=new Tp,ne=new Up(oe,fe,P,te,ie,Ae,de),me=new Eu(E),Se=new vu(E),Re=new uu(oe,ie),Oe=new fu(oe,fe,Re,ie),Ie=new _u(oe,Re,de,Oe),Xe=new Ru(oe,Ie,Re,de),Et=new Su(oe,ie,ne),ge=new yu(te),Ue=new bp(E,me,Se,fe,ie,Oe,ge),K=new Bp(E,te),ve=new Rp,De=new Lp(fe,ie),we=new pu(E,me,Se,P,Xe,p,h),_e=new Ip(E,Xe,ie),Ve=new kp(oe,de,ie,P),lt=new mu(oe,fe,de,ie),V=new Mu(oe,fe,de,ie),de.programs=Ue.programs,E.capabilities=ie,E.extensions=fe,E.properties=te,E.renderLists=ve,E.shadowMap=_e,E.state=P,E.info=de}rt();let pt=new yl(E,oe);function an(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function tn(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let S=de.autoReset,G=_e.enabled,Z=_e.autoUpdate,ue=_e.needsUpdate,pe=_e.type;rt(),de.autoReset=S,_e.enabled=G,_e.autoUpdate=Z,_e.needsUpdate=ue,_e.type=pe}function At(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ct(S){let G=S.target;G.removeEventListener("dispose",Ct),(function(Z){(function(ue){let pe=te.get(ue).programs;pe!==void 0&&(pe.forEach((function(xe){Ue.releaseProgram(xe)})),ue.isShaderMaterial&&Ue.releaseShaderCache(ue))})(Z),te.remove(Z)})(G)}function On(S,G,Z){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=Kt,S.needsUpdate=!0,wi(S,G,Z),S.side=ui,S.needsUpdate=!0,wi(S,G,Z),S.side=2):wi(S,G,Z)}this.xr=pt,this.getContext=function(){return oe},this.getContextAttributes=function(){return oe.getContextAttributes()},this.forceContextLoss=function(){let S=fe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=fe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(S){S!==void 0&&(Y=S,this.setSize(B,J,!1))},this.getSize=function(S){return S.set(B,J)},this.setSize=function(S,G,Z=!0){pt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(B=S,J=G,t.width=Math.floor(S*Y),t.height=Math.floor(G*Y),Z===!0&&(t.style.width=S+"px",t.style.height=G+"px"),this.setViewport(0,0,S,G))},this.getDrawingBufferSize=function(S){return S.set(B*Y,J*Y).floor()},this.setDrawingBufferSize=function(S,G,Z){B=S,J=G,Y=Z,t.width=Math.floor(S*Z),t.height=Math.floor(G*Z),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(z)},this.setViewport=function(S,G,Z,ue){S.isVector4?z.set(S.x,S.y,S.z,S.w):z.set(S,G,Z,ue),P.viewport(C.copy(z).multiplyScalar(Y).floor())},this.getScissor=function(S){return S.copy(q)},this.setScissor=function(S,G,Z,ue){S.isVector4?q.set(S.x,S.y,S.z,S.w):q.set(S,G,Z,ue),P.scissor(N.copy(q).multiplyScalar(Y).floor())},this.getScissorTest=function(){return ye},this.setScissorTest=function(S){P.setScissorTest(ye=S)},this.setOpaqueSort=function(S){W=S},this.setTransparentSort=function(S){O=S},this.getClearColor=function(S){return S.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(S=!0,G=!0,Z=!0){let ue=0;if(S){let pe=!1;if(b!==null){let xe=b.texture.format;pe=xe===id||xe===nd||xe===td}if(pe){let xe=b.texture.type,He=xe===Di||xe===ai||xe===Ql||xe===Ui||xe===Kh||xe===Qh,Le=we.getClearColor(),ke=we.getClearAlpha(),Ge=Le.r,Fe=Le.g,Ne=Le.b;He?(u[0]=Ge,u[1]=Fe,u[2]=Ne,u[3]=ke,oe.clearBufferuiv(oe.COLOR,0,u)):(f[0]=Ge,f[1]=Fe,f[2]=Ne,f[3]=ke,oe.clearBufferiv(oe.COLOR,0,f))}else ue|=oe.COLOR_BUFFER_BIT}G&&(ue|=oe.DEPTH_BUFFER_BIT),Z&&(ue|=oe.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",an,!1),t.removeEventListener("webglcontextrestored",tn,!1),t.removeEventListener("webglcontextcreationerror",At,!1),ve.dispose(),De.dispose(),te.dispose(),me.dispose(),Se.dispose(),Xe.dispose(),Oe.dispose(),Ve.dispose(),Ue.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",En),pt.removeEventListener("sessionend",An),ce&&(ce.dispose(),ce=null),Cn.stop()},this.renderBufferDirect=function(S,G,Z,ue,pe,xe){G===null&&(G=$);let He=pe.isMesh&&pe.matrixWorld.determinant()<0,Le=(function(_t,fn,nn,et,nt){fn.isScene!==!0&&(fn=$),ne.resetTextureUnits();let zs=fn.fog,aa=et.isMeshStandardMaterial?fn.environment:null,Hd=b===null?E.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:qn,Tr=(et.isMeshStandardMaterial?Se:me).get(et.envMap||aa),Ld=et.vertexColors===!0&&!!nn.attributes.color&&nn.attributes.color.itemSize===4,Id=!!nn.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Dd=!!nn.morphAttributes.position,Ud=!!nn.morphAttributes.normal,Nd=!!nn.morphAttributes.color,lc=hi;et.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(lc=E.toneMapping));let cc=nn.morphAttributes.position||nn.morphAttributes.normal||nn.morphAttributes.color,Gd=cc!==void 0?cc.length:0,st=te.get(et),Bd=m.state.lights;if(I===!0&&(X===!0||_t!==A)){let mn=_t===A&&et.id===R;ge.setState(et,_t,mn)}let vn=!1;et.version===st.__version?st.needsLights&&st.lightsStateVersion!==Bd.state.version||st.outputColorSpace!==Hd||nt.isBatchedMesh&&st.batching===!1?vn=!0:nt.isBatchedMesh||st.batching!==!0?nt.isInstancedMesh&&st.instancing===!1?vn=!0:nt.isInstancedMesh||st.instancing!==!0?nt.isSkinnedMesh&&st.skinning===!1?vn=!0:nt.isSkinnedMesh||st.skinning!==!0?nt.isInstancedMesh&&st.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&st.instancingColor===!1&&nt.instanceColor!==null||st.envMap!==Tr||et.fog===!0&&st.fog!==zs?vn=!0:st.numClippingPlanes===void 0||st.numClippingPlanes===ge.numPlanes&&st.numIntersection===ge.numIntersection?(st.vertexAlphas!==Ld||st.vertexTangents!==Id||st.morphTargets!==Dd||st.morphNormals!==Ud||st.morphColors!==Nd||st.toneMapping!==lc||ie.isWebGL2===!0&&st.morphTargetsCount!==Gd)&&(vn=!0):vn=!0:vn=!0:vn=!0:vn=!0:(vn=!0,st.__version=et.version);let bi=st.currentProgram;vn===!0&&(bi=wi(et,fn,nt));let hc=!1,Vs=!1,la=!1,Wt=bi.getUniforms(),Ti=st.uniforms;if(P.useProgram(bi.program)&&(hc=!0,Vs=!0,la=!0),et.id!==R&&(R=et.id,Vs=!0),hc||A!==_t){Wt.setValue(oe,"projectionMatrix",_t.projectionMatrix),Wt.setValue(oe,"viewMatrix",_t.matrixWorldInverse);let mn=Wt.map.cameraPosition;mn!==void 0&&mn.setValue(oe,j.setFromMatrixPosition(_t.matrixWorld)),ie.logarithmicDepthBuffer&&Wt.setValue(oe,"logDepthBufFC",2/(Math.log(_t.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Wt.setValue(oe,"isOrthographic",_t.isOrthographicCamera===!0),A!==_t&&(A=_t,Vs=!0,la=!0)}if(nt.isSkinnedMesh){Wt.setOptional(oe,nt,"bindMatrix"),Wt.setOptional(oe,nt,"bindMatrixInverse");let mn=nt.skeleton;mn&&(ie.floatVertexTextures?(mn.boneTexture===null&&mn.computeBoneTexture(),Wt.setValue(oe,"boneTexture",mn.boneTexture,ne)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}nt.isBatchedMesh&&(Wt.setOptional(oe,nt,"batchingTexture"),Wt.setValue(oe,"batchingTexture",nt._matricesTexture,ne));let ca=nn.morphAttributes;(ca.position!==void 0||ca.normal!==void 0||ca.color!==void 0&&ie.isWebGL2===!0)&&Et.update(nt,nn,bi),(Vs||st.receiveShadow!==nt.receiveShadow)&&(st.receiveShadow=nt.receiveShadow,Wt.setValue(oe,"receiveShadow",nt.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Ti.envMap.value=Tr,Ti.flipEnvMap.value=Tr.isCubeTexture&&Tr.isRenderTargetTexture===!1?-1:1),Vs&&(Wt.setValue(oe,"toneMappingExposure",E.toneMappingExposure),st.needsLights&&(xn=la,(Pn=Ti).ambientLightColor.needsUpdate=xn,Pn.lightProbe.needsUpdate=xn,Pn.directionalLights.needsUpdate=xn,Pn.directionalLightShadows.needsUpdate=xn,Pn.pointLights.needsUpdate=xn,Pn.pointLightShadows.needsUpdate=xn,Pn.spotLights.needsUpdate=xn,Pn.spotLightShadows.needsUpdate=xn,Pn.rectAreaLights.needsUpdate=xn,Pn.hemisphereLights.needsUpdate=xn),zs&&et.fog===!0&&K.refreshFogUniforms(Ti,zs),K.refreshMaterialUniforms(Ti,et,Y,J,ce),xs.upload(oe,Q(st),Ti,ne));var Pn,xn;if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(xs.upload(oe,Q(st),Ti,ne),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Wt.setValue(oe,"center",nt.center),Wt.setValue(oe,"modelViewMatrix",nt.modelViewMatrix),Wt.setValue(oe,"normalMatrix",nt.normalMatrix),Wt.setValue(oe,"modelMatrix",nt.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let mn=et.uniformsGroups;for(let ha=0,kd=mn.length;ha<kd;ha++)if(ie.isWebGL2){let dc=mn[ha];Ve.update(dc,bi),Ve.bind(dc,bi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return bi})(S,G,Z,ue,pe);P.setMaterial(ue,He);let ke=Z.index,Ge=1;if(ue.wireframe===!0){if(ke=Ie.getWireframeAttribute(Z),ke===void 0)return;Ge=2}let Fe=Z.drawRange,Ne=Z.attributes.position,qe=Fe.start*Ge,Ye=(Fe.start+Fe.count)*Ge;xe!==null&&(qe=Math.max(qe,xe.start*Ge),Ye=Math.min(Ye,(xe.start+xe.count)*Ge)),ke!==null?(qe=Math.max(qe,0),Ye=Math.min(Ye,ke.count)):Ne!=null&&(qe=Math.max(qe,0),Ye=Math.min(Ye,Ne.count));let ut=Ye-qe;if(ut<0||ut===1/0)return;let Pt;Oe.setup(pe,ue,Le,Z,ke);let tt=lt;if(ke!==null&&(Pt=Re.get(ke),tt=V,tt.setIndex(Pt)),pe.isMesh)ue.wireframe===!0?(P.setLineWidth(ue.wireframeLinewidth*re()),tt.setMode(oe.LINES)):tt.setMode(oe.TRIANGLES);else if(pe.isLine){let _t=ue.linewidth;_t===void 0&&(_t=1),P.setLineWidth(_t*re()),pe.isLineSegments?tt.setMode(oe.LINES):pe.isLineLoop?tt.setMode(oe.LINE_LOOP):tt.setMode(oe.LINE_STRIP)}else pe.isPoints?tt.setMode(oe.POINTS):pe.isSprite&&tt.setMode(oe.TRIANGLES);if(pe.isBatchedMesh)tt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else if(pe.isInstancedMesh)tt.renderInstances(qe,ut,pe.count);else if(Z.isInstancedBufferGeometry){let _t=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,fn=Math.min(Z.instanceCount,_t);tt.renderInstances(qe,ut,fn)}else tt.render(qe,ut)},this.compile=function(S,G,Z=null){Z===null&&(Z=S),m=De.get(Z),m.init(),g.push(m),Z.traverseVisible((function(pe){pe.isLight&&pe.layers.test(G.layers)&&(m.pushLight(pe),pe.castShadow&&m.pushShadow(pe))})),S!==Z&&S.traverseVisible((function(pe){pe.isLight&&pe.layers.test(G.layers)&&(m.pushLight(pe),pe.castShadow&&m.pushShadow(pe))})),m.setupLights(E._useLegacyLights);let ue=new Set;return S.traverse((function(pe){let xe=pe.material;if(xe)if(Array.isArray(xe))for(let He=0;He<xe.length;He++){let Le=xe[He];On(Le,Z,pe),ue.add(Le)}else On(xe,Z,pe),ue.add(xe)})),g.pop(),m=null,ue},this.compileAsync=function(S,G,Z=null){let ue=this.compile(S,G,Z);return new Promise((pe=>{function xe(){ue.forEach((function(He){te.get(He).currentProgram.isReady()&&ue.delete(He)})),ue.size!==0?setTimeout(xe,10):pe(S)}fe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)}))};let pn=null;function En(){Cn.stop()}function An(){Cn.start()}let Cn=new cd;function Os(S,G,Z,ue){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||H.intersectsSprite(S)){ue&&j.setFromMatrixPosition(S.matrixWorld).applyMatrix4(F);let xe=Xe.update(S),He=S.material;He.visible&&y.push(S,xe,He,Z,j.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||H.intersectsObject(S))){let xe=Xe.update(S),He=S.material;if(ue&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),j.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),j.copy(xe.boundingSphere.center)),j.applyMatrix4(S.matrixWorld).applyMatrix4(F)),Array.isArray(He)){let Le=xe.groups;for(let ke=0,Ge=Le.length;ke<Ge;ke++){let Fe=Le[ke],Ne=He[Fe.materialIndex];Ne&&Ne.visible&&y.push(S,xe,Ne,Z,j.z,Fe)}}else He.visible&&y.push(S,xe,He,Z,j.z,null)}}let pe=S.children;for(let xe=0,He=pe.length;xe<He;xe++)Os(pe[xe],G,Z,ue)}function Yi(S,G,Z,ue){let pe=S.opaque,xe=S.transmissive,He=S.transparent;m.setupLightsView(Z),I===!0&&ge.setGlobalState(E.clippingPlanes,Z),xe.length>0&&(function(Le,ke,Ge,Fe){if((Ge.isScene===!0?Ge.overrideMaterial:null)!==null)return;let qe=ie.isWebGL2;ce===null&&(ce=new Yn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")?ar:Di,minFilter:lo,samples:qe?4:0})),E.getDrawingBufferSize(ae),qe?ce.setSize(ae.x,ae.y):ce.setSize(go(ae.x),go(ae.y));let Ye=E.getRenderTarget();E.setRenderTarget(ce),E.getClearColor(D),U=E.getClearAlpha(),U<1&&E.setClearColor(16777215,.5),E.clear();let ut=E.toneMapping;E.toneMapping=hi,Mi(Le,Ge,Fe),ne.updateMultisampleRenderTarget(ce),ne.updateRenderTargetMipmap(ce);let Pt=!1;for(let tt=0,_t=ke.length;tt<_t;tt++){let fn=ke[tt],nn=fn.object,et=fn.geometry,nt=fn.material,zs=fn.group;if(nt.side===2&&nn.layers.test(Fe.layers)){let aa=nt.side;nt.side=Kt,nt.needsUpdate=!0,Fs(nn,Ge,Fe,et,nt,zs),nt.side=aa,nt.needsUpdate=!0,Pt=!0}}Pt===!0&&(ne.updateMultisampleRenderTarget(ce),ne.updateRenderTargetMipmap(ce)),E.setRenderTarget(Ye),E.setClearColor(D,U),E.toneMapping=ut})(pe,xe,G,Z),ue&&P.viewport(C.copy(ue)),pe.length>0&&Mi(pe,G,Z),xe.length>0&&Mi(xe,G,Z),He.length>0&&Mi(He,G,Z),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Mi(S,G,Z){let ue=G.isScene===!0?G.overrideMaterial:null;for(let pe=0,xe=S.length;pe<xe;pe++){let He=S[pe],Le=He.object,ke=He.geometry,Ge=ue===null?He.material:ue,Fe=He.group;Le.layers.test(Z.layers)&&Fs(Le,G,Z,ke,Ge,Fe)}}function Fs(S,G,Z,ue,pe,xe){S.onBeforeRender(E,G,Z,ue,pe,xe),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),pe.onBeforeRender(E,G,Z,ue,S,xe),pe.transparent===!0&&pe.side===2&&pe.forceSinglePass===!1?(pe.side=Kt,pe.needsUpdate=!0,E.renderBufferDirect(Z,G,ue,pe,S,xe),pe.side=ui,pe.needsUpdate=!0,E.renderBufferDirect(Z,G,ue,pe,S,xe),pe.side=2):E.renderBufferDirect(Z,G,ue,pe,S,xe),S.onAfterRender(E,G,Z,ue,pe,xe)}function wi(S,G,Z){G.isScene!==!0&&(G=$);let ue=te.get(S),pe=m.state.lights,xe=m.state.shadowsArray,He=pe.state.version,Le=Ue.getParameters(S,pe.state,xe,G,Z),ke=Ue.getProgramCacheKey(Le),Ge=ue.programs;ue.environment=S.isMeshStandardMaterial?G.environment:null,ue.fog=G.fog,ue.envMap=(S.isMeshStandardMaterial?Se:me).get(S.envMap||ue.environment),Ge===void 0&&(S.addEventListener("dispose",Ct),Ge=new Map,ue.programs=Ge);let Fe=Ge.get(ke);if(Fe!==void 0){if(ue.currentProgram===Fe&&ue.lightsStateVersion===He)return le(S,Le),Fe}else Le.uniforms=Ue.getUniforms(S),S.onBuild(Z,Le,E),S.onBeforeCompile(Le,E),Fe=Ue.acquireProgram(Le,ke),Ge.set(ke,Fe),ue.uniforms=Le.uniforms;let Ne=ue.uniforms;return(S.isShaderMaterial||S.isRawShaderMaterial)&&S.clipping!==!0||(Ne.clippingPlanes=ge.uniform),le(S,Le),ue.needsLights=(function(qe){return qe.isMeshLambertMaterial||qe.isMeshToonMaterial||qe.isMeshPhongMaterial||qe.isMeshStandardMaterial||qe.isShadowMaterial||qe.isShaderMaterial&&qe.lights===!0})(S),ue.lightsStateVersion=He,ue.needsLights&&(Ne.ambientLightColor.value=pe.state.ambient,Ne.lightProbe.value=pe.state.probe,Ne.directionalLights.value=pe.state.directional,Ne.directionalLightShadows.value=pe.state.directionalShadow,Ne.spotLights.value=pe.state.spot,Ne.spotLightShadows.value=pe.state.spotShadow,Ne.rectAreaLights.value=pe.state.rectArea,Ne.ltc_1.value=pe.state.rectAreaLTC1,Ne.ltc_2.value=pe.state.rectAreaLTC2,Ne.pointLights.value=pe.state.point,Ne.pointLightShadows.value=pe.state.pointShadow,Ne.hemisphereLights.value=pe.state.hemi,Ne.directionalShadowMap.value=pe.state.directionalShadowMap,Ne.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Ne.spotShadowMap.value=pe.state.spotShadowMap,Ne.spotLightMatrix.value=pe.state.spotLightMatrix,Ne.spotLightMap.value=pe.state.spotLightMap,Ne.pointShadowMap.value=pe.state.pointShadowMap,Ne.pointShadowMatrix.value=pe.state.pointShadowMatrix),ue.currentProgram=Fe,ue.uniformsList=null,Fe}function Q(S){if(S.uniformsList===null){let G=S.currentProgram.getUniforms();S.uniformsList=xs.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function le(S,G){let Z=te.get(S);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}Cn.setAnimationLoop((function(S){pn&&pn(S)})),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(S){pn=S,pt.setAnimationLoop(S),S===null?Cn.stop():Cn.start()},pt.addEventListener("sessionstart",En),pt.addEventListener("sessionend",An),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(x===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(G),G=pt.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,G,b),m=De.get(S,g.length),m.init(),g.push(m),F.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H.setFromProjectionMatrix(F),X=this.localClippingEnabled,I=ge.init(this.clippingPlanes,X),y=ve.get(S,M.length),y.init(),M.push(y),Os(S,G,0,E.sortObjects),y.finish(),E.sortObjects===!0&&y.sort(W,O),this.info.render.frame++,I===!0&&ge.beginShadows();let Z=m.state.shadowsArray;if(_e.render(Z,S,G),I===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),we.render(y,S),m.setupLights(E._useLegacyLights),G.isArrayCamera){let ue=G.cameras;for(let pe=0,xe=ue.length;pe<xe;pe++){let He=ue[pe];Yi(y,S,He,He.viewport)}}else Yi(y,S,G);b!==null&&(ne.updateMultisampleRenderTarget(b),ne.updateRenderTargetMipmap(b)),S.isScene===!0&&S.onAfterRender(E,S,G),Oe.resetDefaultState(),R=-1,A=null,g.pop(),m=g.length>0?g[g.length-1]:null,M.pop(),y=M.length>0?M[M.length-1]:null},this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(S,G,Z){te.get(S.texture).__webglTexture=G,te.get(S.depthTexture).__webglTexture=Z;let ue=te.get(S);ue.__hasExternalTextures=!0,ue.__hasExternalTextures&&(ue.__autoAllocateDepthBuffer=Z===void 0,ue.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,G){let Z=te.get(S);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(S,G=0,Z=0){b=S,_=G,v=Z;let ue=!0,pe=null,xe=!1,He=!1;if(S){let Le=te.get(S);Le.__useDefaultFramebuffer!==void 0?(P.bindFramebuffer(oe.FRAMEBUFFER,null),ue=!1):Le.__webglFramebuffer===void 0?ne.setupRenderTarget(S):Le.__hasExternalTextures&&ne.rebindTextures(S,te.get(S.texture).__webglTexture,te.get(S.depthTexture).__webglTexture);let ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(He=!0);let Ge=te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(pe=Array.isArray(Ge[G])?Ge[G][Z]:Ge[G],xe=!0):pe=ie.isWebGL2&&S.samples>0&&ne.useMultisampledRTT(S)===!1?te.get(S).__webglMultisampledFramebuffer:Array.isArray(Ge)?Ge[Z]:Ge,C.copy(S.viewport),N.copy(S.scissor),T=S.scissorTest}else C.copy(z).multiplyScalar(Y).floor(),N.copy(q).multiplyScalar(Y).floor(),T=ye;if(P.bindFramebuffer(oe.FRAMEBUFFER,pe)&&ie.drawBuffers&&ue&&P.drawBuffers(S,pe),P.viewport(C),P.scissor(N),P.setScissorTest(T),xe){let Le=te.get(S.texture);oe.framebufferTexture2D(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,oe.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,Z)}else if(He){let Le=te.get(S.texture),ke=G||0;oe.framebufferTextureLayer(oe.FRAMEBUFFER,oe.COLOR_ATTACHMENT0,Le.__webglTexture,Z||0,ke)}R=-1},this.readRenderTargetPixels=function(S,G,Z,ue,pe,xe,He){if(!S||!S.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&He!==void 0&&(Le=Le[He]),Le){P.bindFramebuffer(oe.FRAMEBUFFER,Le);try{let ke=S.texture,Ge=ke.format,Fe=ke.type;if(Ge!==Ln&&Ae.convert(Ge)!==oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ne=Fe===ar&&(fe.has("EXT_color_buffer_half_float")||ie.isWebGL2&&fe.has("EXT_color_buffer_float"));if(!(Fe===Di||Ae.convert(Fe)===oe.getParameter(oe.IMPLEMENTATION_COLOR_READ_TYPE)||Fe===li&&(ie.isWebGL2||fe.has("OES_texture_float")||fe.has("WEBGL_color_buffer_float"))||Ne))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");G>=0&&G<=S.width-ue&&Z>=0&&Z<=S.height-pe&&oe.readPixels(G,Z,ue,pe,Ae.convert(Ge),Ae.convert(Fe),xe)}finally{let ke=b!==null?te.get(b).__webglFramebuffer:null;P.bindFramebuffer(oe.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(S,G,Z=0){let ue=Math.pow(2,-Z),pe=Math.floor(G.image.width*ue),xe=Math.floor(G.image.height*ue);ne.setTexture2D(G,0),oe.copyTexSubImage2D(oe.TEXTURE_2D,Z,0,0,S.x,S.y,pe,xe),P.unbindTexture()},this.copyTextureToTexture=function(S,G,Z,ue=0){let pe=G.image.width,xe=G.image.height,He=Ae.convert(Z.format),Le=Ae.convert(Z.type);ne.setTexture2D(Z,0),oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,Z.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,Z.unpackAlignment),G.isDataTexture?oe.texSubImage2D(oe.TEXTURE_2D,ue,S.x,S.y,pe,xe,He,Le,G.image.data):G.isCompressedTexture?oe.compressedTexSubImage2D(oe.TEXTURE_2D,ue,S.x,S.y,G.mipmaps[0].width,G.mipmaps[0].height,He,G.mipmaps[0].data):oe.texSubImage2D(oe.TEXTURE_2D,ue,S.x,S.y,He,Le,G.image),ue===0&&Z.generateMipmaps&&oe.generateMipmap(oe.TEXTURE_2D),P.unbindTexture()},this.copyTextureToTexture3D=function(S,G,Z,ue,pe=0){if(E.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let xe=S.max.x-S.min.x+1,He=S.max.y-S.min.y+1,Le=S.max.z-S.min.z+1,ke=Ae.convert(ue.format),Ge=Ae.convert(ue.type),Fe;if(ue.isData3DTexture)ne.setTexture3D(ue,0),Fe=oe.TEXTURE_3D;else{if(!ue.isDataArrayTexture&&!ue.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ne.setTexture2DArray(ue,0),Fe=oe.TEXTURE_2D_ARRAY}oe.pixelStorei(oe.UNPACK_FLIP_Y_WEBGL,ue.flipY),oe.pixelStorei(oe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),oe.pixelStorei(oe.UNPACK_ALIGNMENT,ue.unpackAlignment);let Ne=oe.getParameter(oe.UNPACK_ROW_LENGTH),qe=oe.getParameter(oe.UNPACK_IMAGE_HEIGHT),Ye=oe.getParameter(oe.UNPACK_SKIP_PIXELS),ut=oe.getParameter(oe.UNPACK_SKIP_ROWS),Pt=oe.getParameter(oe.UNPACK_SKIP_IMAGES),tt=Z.isCompressedTexture?Z.mipmaps[pe]:Z.image;oe.pixelStorei(oe.UNPACK_ROW_LENGTH,tt.width),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,tt.height),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,S.min.x),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,S.min.y),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,S.min.z),Z.isDataTexture||Z.isData3DTexture?oe.texSubImage3D(Fe,pe,G.x,G.y,G.z,xe,He,Le,ke,Ge,tt.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),oe.compressedTexSubImage3D(Fe,pe,G.x,G.y,G.z,xe,He,Le,ke,tt.data)):oe.texSubImage3D(Fe,pe,G.x,G.y,G.z,xe,He,Le,ke,Ge,tt),oe.pixelStorei(oe.UNPACK_ROW_LENGTH,Ne),oe.pixelStorei(oe.UNPACK_IMAGE_HEIGHT,qe),oe.pixelStorei(oe.UNPACK_SKIP_PIXELS,Ye),oe.pixelStorei(oe.UNPACK_SKIP_ROWS,ut),oe.pixelStorei(oe.UNPACK_SKIP_IMAGES,Pt),pe===0&&ue.generateMipmaps&&oe.generateMipmap(Fe),P.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?ne.setTextureCube(S,0):S.isData3DTexture?ne.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ne.setTexture2DArray(S,0):ne.setTexture2D(S,0),P.unbindTexture()},this.resetState=function(){_=0,v=0,b=null,P.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ec?"display-p3":"srgb",t.unpackColorSpace=ht.workingColorSpace===Yo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Mt?Gi:rd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Gi?Mt:qn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},El=class extends Bi{};El.prototype.isWebGL1Renderer=!0;var Ao=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},vl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=el,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new L,Co=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},dr=class extends Sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,Ys=new L,ps=new L,fs=new L,ms=new Ee,Zs=new Ee,md=new Je,qr=new L,Js=new L,Yr=new L,Sh=new Ee,Oa=new Ee,Rh=new Ee,Po=class extends yt{constructor(e=new dr){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vl(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new Co(n,3,0,!1)),us.setAttribute("uv",new Co(n,2,3,!1))}this.geometry=us,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-fs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Zr(qr.set(-.5,-.5,0),fs,o,ps,i,r),Zr(Js.set(.5,-.5,0),fs,o,ps,i,r),Zr(Yr.set(.5,.5,0),fs,o,ps,i,r),Sh.set(0,0),Oa.set(1,0),Rh.set(1,1);let l=e.ray.intersectTriangle(qr,Js,Yr,!1,Ys);if(l===null&&(Zr(Js.set(-.5,.5,0),fs,o,ps,i,r),Oa.set(0,1),l=e.ray.intersectTriangle(qr,Yr,Js,!1,Ys),l===null))return;let h=e.ray.origin.distanceTo(Ys);h<e.near||h>e.far||t.push({distance:h,point:Ys.clone(),uv:ci.getInterpolation(Ys,qr,Js,Yr,Sh,Oa,Rh,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zr(s,e,t,n,i,r){ms.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Zs.x=r*ms.x-i*ms.y,Zs.y=i*ms.x+r*ms.y):Zs.copy(ms),s.copy(e),s.x+=Zs.x,s.y+=Zs.y,s.applyMatrix4(md)}var S0=new L,R0=new L;var A0=new L,C0=new ft,P0=new ft,H0=new L,L0=new Je,I0=new L,D0=new Tn,U0=new Je,N0=new Zn;var Ho=class extends hn{constructor(e=null,t=1,n=1,i,r,o,l,h,a=1003,c=1003,d,p){super(null,o,l,h,a,c,i,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},G0=new Je,B0=new Je;var Lo=class extends It{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new Je,Ah=new Je,Jr=[],Ch=new un,Op=new Je,Ks=new w,Qs=new Tn,Kn=class extends w{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Op)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Ch.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Qs.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),Ah.multiplyMatrices(n,gs),Ks.matrixWorld=Ah,Ks.raycast(e,Jr);for(let o=0,l=Jr.length;o<l;o++){let h=Jr[o];h.instanceId=r,h.object=this,t.push(h)}Jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var xl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];i.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var k0=new Je,O0=new Je,F0=new Je,z0=new Je,V0=new Ss,W0=new un,X0=new Tn,j0=new L,$0=new xl,q0=new w;var Io=class extends Sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ph=new L,Hh=new L,Lh=new Je,Fa=new Zn,Kr=new Tn,_l=class extends yt{constructor(e=new ot,t=new Io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ph.fromBufferAttribute(t,i-1),Hh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ph.distanceTo(Hh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=r,e.ray.intersectsSphere(Kr)===!1)return;Lh.copy(i).invert(),Fa.copy(e.ray).applyMatrix4(Lh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,a=new L,c=new L,d=new L,p=new L,u=this.isLineSegments?2:1,f=n.index,y=n.attributes.position;if(f!==null)for(let m=Math.max(0,o.start),M=Math.min(f.count,o.start+o.count)-1;m<M;m+=u){let g=f.getX(m),E=f.getX(m+1);if(a.fromBufferAttribute(y,g),c.fromBufferAttribute(y,E),Fa.distanceSqToSegment(a,c,p,d)>h)continue;p.applyMatrix4(this.matrixWorld);let x=e.ray.origin.distanceTo(p);x<e.near||x>e.far||t.push({distance:x,point:d.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,o.start),M=Math.min(y.count,o.start+o.count)-1;m<M;m+=u){if(a.fromBufferAttribute(y,m),c.fromBufferAttribute(y,m+1),Fa.distanceSqToSegment(a,c,p,d)>h)continue;p.applyMatrix4(this.matrixWorld);let g=e.ray.origin.distanceTo(p);g<e.near||g>e.far||t.push({distance:g,point:d.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}},Ih=new L,Dh=new L,Ml=class extends _l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ih.fromBufferAttribute(t,i),Dh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ih.distanceTo(Dh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fi=class extends Sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new Je,wl=new Zn,Qr=new Tn,eo=new L,ki=class extends yt{constructor(e=new ot,t=new fi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(i),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;Uh.copy(i).invert(),wl.copy(e.ray).applyMatrix4(Uh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,a=n.index,c=n.attributes.position;if(a!==null)for(let d=Math.max(0,o.start),p=Math.min(a.count,o.start+o.count);d<p;d++){let u=a.getX(d);eo.fromBufferAttribute(c,u),Nh(eo,u,h,i,e,t,this)}else for(let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);d<p;d++)eo.fromBufferAttribute(c,d),Nh(eo,d,h,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function Nh(s,e,t,n,i,r,o){let l=wl.distanceSqToPoint(s);if(l<t){let h=new L;wl.closestPointToPoint(s,h),h.applyMatrix4(n);let a=i.ray.origin.distanceTo(h);if(a<i.near||a>i.far)return;r.push({distance:a,distanceToRay:Math.sqrt(l),point:h,index:e,face:null,object:o})}}var Oi=class extends hn{constructor(e,t,n,i,r,o,l,h,a){super(e,t,n,i,r,o,l,h,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;o=t||e*n[r-1];let l,h=0,a=r-1;for(;h<=a;)if(i=Math.floor(h+(a-h)/2),l=n[i]-o,l<0)h=i+1;else{if(!(l>0)){a=i;break}a=i-1}if(i=a,n[i]===o)return i/(r-1);let c=n[i];return(i+(o-c)/(n[i+1]-c))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),l=this.getPoint(r),h=t||(o.isVector2?new Ee:new L);return h.copy(l).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,i=[],r=[],o=[],l=new L,h=new Je;for(let u=0;u<=e;u++){let f=u/e;i[u]=this.getTangentAt(f,new L)}r[0]=new L,o[0]=new L;let a=Number.MAX_VALUE,c=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);c<=a&&(a=c,n.set(1,0,0)),d<=a&&(a=d,n.set(0,1,0)),p<=a&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],l),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),l.crossVectors(i[u-1],i[u]),l.length()>Number.EPSILON){l.normalize();let f=Math.acos(Lt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(h.makeRotationAxis(l,f))}o[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(Lt(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(l.crossVectors(r[0],r[e]))>0&&(u=-u);for(let f=1;f<=e;f++)r[f].applyMatrix4(h.makeRotationAxis(i[f],u*f)),o[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends yn{constructor(e=0,t=0,n=1,i=1,r=0,o=2*Math.PI,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=h}getPoint(e,t){let n=t||new Ee,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=o?0:i),this.aClockwise!==!0||o||(r===i?r=-i:r-=i);let l=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(l),a=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=h-this.aX,u=a-this.aY;h=p*c-u*d+this.aX,a=p*d+u*c+this.aY}return n.set(h,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends ur{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nc(){let s=0,e=0,t=0,n=0;function i(r,o,l,h){s=r,e=l,t=-3*r+3*o-2*l-h,n=2*r-2*o+l+h}return{initCatmullRom:function(r,o,l,h,a){i(o,l,a*(l-r),a*(h-o))},initNonuniformCatmullRom:function(r,o,l,h,a,c,d){let p=(o-r)/a-(l-r)/(a+c)+(l-o)/c,u=(l-o)/c-(h-o)/(c+d)+(h-l)/d;p*=c,u*=c,i(o,l,p,u)},calc:function(r){let o=r*r;return s+e*r+t*o+n*(o*r)}}}var to=new L,za=new nc,Va=new nc,Wa=new nc,Tl=class extends yn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,l,h,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1),this.closed||a>0?l=i[(a-1)%r]:(to.subVectors(i[0],i[1]).add(i[0]),l=to);let d=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(to.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=to),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),za.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,f,y,m),Va.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,f,y,m),Wa.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,f,y,m)}else this.curveType==="catmullrom"&&(za.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Va.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Wa.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(za.calc(c),Va.calc(c),Wa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gh(s,e,t,n,i){let r=.5*(n-e),o=.5*(i-t),l=s*s;return(2*t-2*n+r+o)*(s*l)+(-3*t+3*n-2*r-o)*l+r*s+t}function sr(s,e,t,n){return(function(i,r){let o=1-i;return o*o*r})(s,e)+(function(i,r){return 2*(1-i)*i*r})(s,t)+(function(i,r){return i*i*r})(s,n)}function rr(s,e,t,n,i){return(function(r,o){let l=1-r;return l*l*l*o})(s,e)+(function(r,o){let l=1-r;return 3*l*l*r*o})(s,t)+(function(r,o){return 3*(1-r)*r*r*o})(s,n)+(function(r,o){return r*r*r*o})(s,i)}var Do=class extends yn{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(rr(e,i.x,r.x,o.x,l.x),rr(e,i.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends yn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(rr(e,i.x,r.x,o.x,l.x),rr(e,i.y,r.y,o.y,l.y),rr(e,i.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends yn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends yn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends yn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(sr(e,i.x,r.x,o.x),sr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends yn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(sr(e,i.x,r.x,o.x),sr(e,i.y,r.y,o.y),sr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),l=r-o,h=i[o===0?o:o-1],a=i[o],c=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Gh(l,h.x,a.x,c.x,d.x),Gh(l,h.y,a.y,c.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:Tl,CubicBezierCurve:Do,CubicBezierCurve3:Sl,EllipseCurve:ur,LineCurve:Uo,LineCurve3:Rl,QuadraticBezierCurve:No,QuadraticBezierCurve3:Go,SplineCurve:Bo}),Al=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,l=this.curves[r],h=l.getLength(),a=h===0?0:1-o/h;return l.getPointAt(a,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],l=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(l);for(let a=0;a<h.length;a++){let c=h[a];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ko[i.type]().fromJSON(i))}return this}},pr=class extends Al{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uo(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new No(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let l=new Do(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+l,t+h,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,l,h){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+a,t+c,n,i,r,o,l,h),this}absellipse(e,t,n,i,r,o,l,h){let a=new ur(e,t,n,i,r,o,l,h);if(this.curves.length>0){let d=a.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(a);let c=a.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oo=class s extends ot{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Lt(i,0,2*Math.PI);let r=[],o=[],l=[],h=[],a=[],c=1/t,d=new L,p=new Ee,u=new L,f=new L,y=new L,m=0,M=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,M=e[g+1].y-e[g].y,u.x=1*M,u.y=-m,u.z=0*M,y.copy(u),u.normalize(),h.push(u.x,u.y,u.z);break;case e.length-1:h.push(y.x,y.y,y.z);break;default:m=e[g+1].x-e[g].x,M=e[g+1].y-e[g].y,u.x=1*M,u.y=-m,u.z=0*M,f.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),h.push(u.x,u.y,u.z),y.copy(f)}for(let g=0;g<=t;g++){let E=n+g*c*i,x=Math.sin(E),_=Math.cos(E);for(let v=0;v<=e.length-1;v++){d.x=e[v].x*x,d.y=e[v].y,d.z=e[v].x*_,o.push(d.x,d.y,d.z),p.x=g/t,p.y=v/(e.length-1),l.push(p.x,p.y);let b=h[3*v+0]*x,R=h[3*v+1],A=h[3*v+0]*_;a.push(b,R,A)}}for(let g=0;g<t;g++)for(let E=0;E<e.length-1;E++){let x=E+g*e.length,_=x,v=x+e.length,b=x+e.length+1,R=x+1;r.push(_,v,R),r.push(b,R,v)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(l,2)),this.setAttribute("normal",new We(a,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Cl=class s extends Oo{constructor(e=1,t=1,n=4,i=8){let r=new pr;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},As=class s extends ot{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],l=[],h=[],a=new L,c=new Ee;o.push(0,0,0),l.push(0,0,1),h.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let u=n+d/t*i;a.x=e*Math.cos(u),a.y=e*Math.sin(u),o.push(a.x,a.y,a.z),l.push(0,0,1),c.x=(o[p]/e+1)/2,c.y=(o[p+1]/e+1)/2,h.push(c.x,c.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ee=class s extends ot{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,l=0,h=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:h};let a=this;i=Math.floor(i),r=Math.floor(r);let c=[],d=[],p=[],u=[],f=0,y=[],m=n/2,M=0;function g(E){let x=f,_=new Ee,v=new L,b=0,R=E===!0?e:t,A=E===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,m*A,0),p.push(0,A,0),u.push(.5,.5),f++;let C=f;for(let N=0;N<=i;N++){let T=N/i*h+l,D=Math.cos(T),U=Math.sin(T);v.x=R*U,v.y=m*A,v.z=R*D,d.push(v.x,v.y,v.z),p.push(0,A,0),_.x=.5*D+.5,_.y=.5*U*A+.5,u.push(_.x,_.y),f++}for(let N=0;N<i;N++){let T=x+N,D=C+N;E===!0?c.push(D,D+1,T):c.push(D+1,D,T),b+=3}a.addGroup(M,b,E===!0?1:2),M+=b}(function(){let E=new L,x=new L,_=0,v=(t-e)/n;for(let b=0;b<=r;b++){let R=[],A=b/r,C=A*(t-e)+e;for(let N=0;N<=i;N++){let T=N/i,D=T*h+l,U=Math.sin(D),B=Math.cos(D);x.x=C*U,x.y=-A*n+m,x.z=C*B,d.push(x.x,x.y,x.z),E.set(U,v,B).normalize(),p.push(E.x,E.y,E.z),u.push(T,1-A),R.push(f++)}y.push(R)}for(let b=0;b<i;b++)for(let R=0;R<r;R++){let A=y[R][b],C=y[R+1][b],N=y[R+1][b+1],T=y[R][b+1];c.push(A,C,T),c.push(C,N,T),_+=6}a.addGroup(M,_,0),M+=_})(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(c),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qe=class s extends ee{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,l=2*Math.PI){super(0,e,t,n,i,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fi=class s extends ot{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];function l(p,u,f,y){let m=y+1,M=[];for(let g=0;g<=m;g++){M[g]=[];let E=p.clone().lerp(f,g/m),x=u.clone().lerp(f,g/m),_=m-g;for(let v=0;v<=_;v++)M[g][v]=v===0&&g===m?E:E.clone().lerp(x,v/_)}for(let g=0;g<m;g++)for(let E=0;E<2*(m-g)-1;E++){let x=Math.floor(E/2);E%2==0?(h(M[g][x+1]),h(M[g+1][x]),h(M[g][x])):(h(M[g][x+1]),h(M[g+1][x+1]),h(M[g+1][x]))}}function h(p){r.push(p.x,p.y,p.z)}function a(p,u){let f=3*p;u.x=e[f+0],u.y=e[f+1],u.z=e[f+2]}function c(p,u,f,y){y<0&&p.x===1&&(o[u]=p.x-1),f.x===0&&f.z===0&&(o[u]=y/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}(function(p){let u=new L,f=new L,y=new L;for(let m=0;m<t.length;m+=3)a(t[m+0],u),a(t[m+1],f),a(t[m+2],y),l(u,f,y,p)})(i),(function(p){let u=new L;for(let f=0;f<r.length;f+=3)u.x=r[f+0],u.y=r[f+1],u.z=r[f+2],u.normalize().multiplyScalar(p),r[f+0]=u.x,r[f+1]=u.y,r[f+2]=u.z})(n),(function(){let p=new L;for(let f=0;f<r.length;f+=3){p.x=r[f+0],p.y=r[f+1],p.z=r[f+2];let y=d(p)/2/Math.PI+.5,m=(u=p,Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))/Math.PI+.5);o.push(y,1-m)}var u;(function(){let f=new L,y=new L,m=new L,M=new L,g=new Ee,E=new Ee,x=new Ee;for(let _=0,v=0;_<r.length;_+=9,v+=6){f.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),m.set(r[_+6],r[_+7],r[_+8]),g.set(o[v+0],o[v+1]),E.set(o[v+2],o[v+3]),x.set(o[v+4],o[v+5]),M.copy(f).add(y).add(m).divideScalar(3);let b=d(M);c(g,v+0,f,b),c(E,v+2,y,b),c(x,v+4,m,b)}})(),(function(){for(let f=0;f<o.length;f+=6){let y=o[f+0],m=o[f+2],M=o[f+4],g=Math.max(y,m,M),E=Math.min(y,m,M);g>.9&&E<.1&&(y<.2&&(o[f+0]+=1),m<.2&&(o[f+2]+=1),M<.2&&(o[f+4]+=1))}})()})(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},wt=class s extends Fi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},no=new L,io=new L,Xa=new L,so=new ci,Pl=class extends ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Es*t),o=e.getIndex(),l=e.getAttribute("position"),h=o?o.count:l.count,a=[0,0,0],c=["a","b","c"],d=new Array(3),p={},u=[];for(let f=0;f<h;f+=3){o?(a[0]=o.getX(f),a[1]=o.getX(f+1),a[2]=o.getX(f+2)):(a[0]=f,a[1]=f+1,a[2]=f+2);let{a:y,b:m,c:M}=so;if(y.fromBufferAttribute(l,a[0]),m.fromBufferAttribute(l,a[1]),M.fromBufferAttribute(l,a[2]),so.getNormal(Xa),d[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(M.x*i)},${Math.round(M.y*i)},${Math.round(M.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let E=(g+1)%3,x=d[g],_=d[E],v=so[c[g]],b=so[c[E]],R=`${x}_${_}`,A=`${_}_${x}`;A in p&&p[A]?(Xa.dot(p[A].normal)<=r&&(u.push(v.x,v.y,v.z),u.push(b.x,b.y,b.z)),p[A]=null):R in p||(p[R]={index0:a[g],index1:a[E],normal:Xa.clone()})}}for(let f in p)if(p[f]){let{index0:y,index1:m}=p[f];no.fromBufferAttribute(l,y),io.fromBufferAttribute(l,m),u.push(no.x,no.y,no.z),u.push(io.x,io.y,io.z)}this.setAttribute("position",new We(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qn=class extends pr{constructor(e){super(e),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new pr().fromJSON(i))}return this}},Fp=function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Bh(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,h,a,c,d,p,u;if(n&&(r=(function(f,y,m,M){let g=[],E,x,_,v,b;for(E=0,x=y.length;E<x;E++)_=y[E]*M,v=E<x-1?y[E+1]*M:f.length,b=Bh(f,_,v,M,!1),b===b.next&&(b.steiner=!0),g.push(Yp(b));for(g.sort(jp),E=0;E<g.length;E++)m=$p(g[E],m);return m})(s,e,r,t)),s.length>80*t){l=a=s[0],h=c=s[1];for(let f=t;f<i;f+=t)d=s[f],p=s[f+1],d<l&&(l=d),p<h&&(h=p),d>a&&(a=d),p>c&&(c=p);u=Math.max(a-l,c-h),u=u!==0?32767/u:0}return fr(r,o,t,l,h,u,0),o};function Bh(s,e,t,n,i){let r,o;if(i===(function(l,h,a,c){let d=0;for(let p=h,u=a-c;p<a;p+=c)d+=(l[u]-l[p])*(l[p+1]+l[u+1]),u=p;return d})(s,e,t,n)>0)for(r=e;r<t;r+=n)o=kh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=kh(r,s[r],s[r+1],o);return o&&Jo(o,o.next)&&(gr(o),o=o.next),o}function zi(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!Jo(n,n.next)&&xt(n.prev,n,n.next)!==0)n=n.next;else{if(gr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function fr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&(function(c,d,p,u){let f=c;do f.z===0&&(f.z=Hl(f.x,f.y,d,p,u)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==c);f.prevZ.nextZ=null,f.prevZ=null,(function(y){let m,M,g,E,x,_,v,b,R=1;do{for(M=y,y=null,x=null,_=0;M;){for(_++,g=M,v=0,m=0;m<R&&(v++,g=g.nextZ,g);m++);for(b=R;v>0||b>0&&g;)v!==0&&(b===0||!g||M.z<=g.z)?(E=M,M=M.nextZ,v--):(E=g,g=g.nextZ,b--),x?x.nextZ=E:y=E,E.prevZ=x,x=E;M=g}x.nextZ=null,R*=2}while(_>1)})(f)})(s,n,i,r);let l,h,a=s;for(;s.prev!==s.next;)if(l=s.prev,h=s.next,r?Vp(s,n,i,r):zp(s))e.push(l.i/t|0),e.push(s.i/t|0),e.push(h.i/t|0),gr(s),s=h.next,a=h.next;else if((s=h)===a){o?o===1?fr(s=Wp(zi(s),e,t),e,t,n,i,r,2):o===2&&Xp(s,e,t,n,i,r):fr(zi(s),e,t,n,i,r,1);break}}function zp(s){let e=s.prev,t=s,n=s.next;if(xt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,l=e.y,h=t.y,a=n.y,c=i<r?i<o?i:o:r<o?r:o,d=l<h?l<a?l:a:h<a?h:a,p=i>r?i>o?i:o:r>o?r:o,u=l>h?l>a?l:a:h>a?h:a,f=n.next;for(;f!==e;){if(f.x>=c&&f.x<=p&&f.y>=d&&f.y<=u&&ys(i,l,r,h,o,a,f.x,f.y)&&xt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Vp(s,e,t,n){let i=s.prev,r=s,o=s.next;if(xt(i,r,o)>=0)return!1;let l=i.x,h=r.x,a=o.x,c=i.y,d=r.y,p=o.y,u=l<h?l<a?l:a:h<a?h:a,f=c<d?c<p?c:p:d<p?d:p,y=l>h?l>a?l:a:h>a?h:a,m=c>d?c>p?c:p:d>p?d:p,M=Hl(u,f,e,t,n),g=Hl(y,m,e,t,n),E=s.prevZ,x=s.nextZ;for(;E&&E.z>=M&&x&&x.z<=g;){if(E.x>=u&&E.x<=y&&E.y>=f&&E.y<=m&&E!==i&&E!==o&&ys(l,c,h,d,a,p,E.x,E.y)&&xt(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=u&&x.x<=y&&x.y>=f&&x.y<=m&&x!==i&&x!==o&&ys(l,c,h,d,a,p,x.x,x.y)&&xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=M;){if(E.x>=u&&E.x<=y&&E.y>=f&&E.y<=m&&E!==i&&E!==o&&ys(l,c,h,d,a,p,E.x,E.y)&&xt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=g;){if(x.x>=u&&x.x<=y&&x.y>=f&&x.y<=m&&x!==i&&x!==o&&ys(l,c,h,d,a,p,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Wp(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Jo(i,r)&&gd(i,n,n.next,r)&&mr(i,r)&&mr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),gr(n),gr(n.next),n=s=r),n=n.next}while(n!==s);return zi(n)}function Xp(s,e,t,n,i,r){let o=s;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Zp(o,l)){let h=yd(o,l);return o=zi(o,o.next),h=zi(h,h.next),fr(o,e,t,n,i,r,0),void fr(h,e,t,n,i,r,0)}l=l.next}o=o.next}while(o!==s)}function jp(s,e){return s.x-e.x}function $p(s,e){let t=(function(i,r){let o,l=r,h=-1/0,a=i.x,c=i.y;do{if(c<=l.y&&c>=l.next.y&&l.next.y!==l.y){let m=l.x+(c-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(m<=a&&m>h&&(h=m,o=l.x<l.next.x?l:l.next,m===a))return o}l=l.next}while(l!==r);if(!o)return null;let d=o,p=o.x,u=o.y,f,y=1/0;l=o;do a>=l.x&&l.x>=p&&a!==l.x&&ys(c<u?a:h,c,p,u,c<u?h:a,c,l.x,l.y)&&(f=Math.abs(c-l.y)/(a-l.x),mr(l,i)&&(f<y||f===y&&(l.x>o.x||l.x===o.x&&qp(o,l)))&&(o=l,y=f)),l=l.next;while(l!==d);return o})(s,e);if(!t)return e;let n=yd(t,s);return zi(n,n.next),zi(t,t.next)}function qp(s,e){return xt(s.prev,s,e.prev)<0&&xt(e.next,s,s.next)<0}function Hl(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Yp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ys(s,e,t,n,i,r,o,l){return(i-o)*(e-l)>=(s-o)*(r-l)&&(s-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(i-o)*(n-l)}function Zp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&gd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(s,e)&&(mr(s,e)&&mr(e,s)&&(function(t,n){let i=t,r=!1,o=(t.x+n.x)/2,l=(t.y+n.y)/2;do i.y>l!=i.next.y>l&&i.next.y!==i.y&&o<(i.next.x-i.x)*(l-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r})(s,e)&&(xt(s.prev,s,e.prev)||xt(s,e.prev,e))||Jo(s,e)&&xt(s.prev,s,s.next)>0&&xt(e.prev,e,e.next)>0)}function xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Jo(s,e){return s.x===e.x&&s.y===e.y}function gd(s,e,t,n){let i=oo(xt(s,e,t)),r=oo(xt(s,e,n)),o=oo(xt(t,n,s)),l=oo(xt(t,n,e));return i!==r&&o!==l||!(i!==0||!ro(s,t,e))||!(r!==0||!ro(s,n,e))||!(o!==0||!ro(t,s,n))||!(l!==0||!ro(t,e,n))}function ro(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function oo(s){return s>0?1:s<0?-1:0}function mr(s,e){return xt(s.prev,s,s.next)<0?xt(s,e,s.next)>=0&&xt(s,s.prev,e)>=0:xt(s,e,s.prev)<0||xt(s,s.next,e)<0}function yd(s,e){let t=new Ll(s.i,s.x,s.y),n=new Ll(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kh(s,e,t,n){let i=new Ll(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function gr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ll(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var di=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Oh(e),Fh(n,e);let o=e.length;t.forEach(Oh);for(let h=0;h<t.length;h++)i.push(o),o+=t[h].length,Fh(n,t[h]);let l=Fp(n,i);for(let h=0;h<l.length;h+=3)r.push(l.slice(h,h+3));return r}};function Oh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Fh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var mi=class s extends ot{constructor(e=new Qn([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let l=0,h=e.length;l<h;l++)o(e[l]);function o(l){let h=[],a=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,M=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Jp,E,x,_,v,b,R=!1;M&&(E=M.getSpacedPoints(c),R=!0,p=!1,x=M.computeFrenetFrames(c,!1),_=new L,v=new L,b=new L),p||(m=0,u=0,f=0,y=0);let A=l.extractPoints(a),C=A.shape,N=A.holes;if(!di.isClockWise(C)){C=C.reverse();for(let j=0,$=N.length;j<$;j++){let re=N[j];di.isClockWise(re)&&(N[j]=re.reverse())}}let T=di.triangulateShape(C,N),D=C;for(let j=0,$=N.length;j<$;j++){let re=N[j];C=C.concat(re)}function U(j,$,re){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector($,re)}let B=C.length,J=T.length;function Y(j,$,re){let fe,ie,P,de=j.x-$.x,te=j.y-$.y,ne=re.x-j.x,me=re.y-j.y,Se=de*de+te*te,Re=de*me-te*ne;if(Math.abs(Re)>Number.EPSILON){let Ie=Math.sqrt(Se),Xe=Math.sqrt(ne*ne+me*me),Ue=$.x-te/Ie,K=$.y+de/Ie,ve=((re.x-me/Xe-Ue)*me-(re.y+ne/Xe-K)*ne)/(de*me-te*ne);fe=Ue+de*ve-j.x,ie=K+te*ve-j.y;let De=fe*fe+ie*ie;if(De<=2)return new Ee(fe,ie);P=Math.sqrt(De/2)}else{let Ie=!1;de>Number.EPSILON?ne>Number.EPSILON&&(Ie=!0):de<-Number.EPSILON?ne<-Number.EPSILON&&(Ie=!0):Math.sign(te)===Math.sign(me)&&(Ie=!0),Ie?(fe=-te,ie=de,P=Math.sqrt(Se)):(fe=de,ie=te,P=Math.sqrt(Se/2))}return new Ee(fe/P,ie/P)}let W=[];for(let j=0,$=D.length,re=$-1,fe=j+1;j<$;j++,re++,fe++)re===$&&(re=0),fe===$&&(fe=0),W[j]=Y(D[j],D[re],D[fe]);let O=[],z,q=W.concat();for(let j=0,$=N.length;j<$;j++){let re=N[j];z=[];for(let fe=0,ie=re.length,P=ie-1,de=fe+1;fe<ie;fe++,P++,de++)P===ie&&(P=0),de===ie&&(de=0),z[fe]=Y(re[fe],re[P],re[de]);O.push(z),q=q.concat(z)}for(let j=0;j<m;j++){let $=j/m,re=u*Math.cos($*Math.PI/2),fe=f*Math.sin($*Math.PI/2)+y;for(let ie=0,P=D.length;ie<P;ie++){let de=U(D[ie],W[ie],fe);I(de.x,de.y,-re)}for(let ie=0,P=N.length;ie<P;ie++){let de=N[ie];z=O[ie];for(let te=0,ne=de.length;te<ne;te++){let me=U(de[te],z[te],fe);I(me.x,me.y,-re)}}}let ye=f+y;for(let j=0;j<B;j++){let $=p?U(C[j],q[j],ye):C[j];R?(v.copy(x.normals[0]).multiplyScalar($.x),_.copy(x.binormals[0]).multiplyScalar($.y),b.copy(E[0]).add(v).add(_),I(b.x,b.y,b.z)):I($.x,$.y,0)}for(let j=1;j<=c;j++)for(let $=0;$<B;$++){let re=p?U(C[$],q[$],ye):C[$];R?(v.copy(x.normals[j]).multiplyScalar(re.x),_.copy(x.binormals[j]).multiplyScalar(re.y),b.copy(E[j]).add(v).add(_),I(b.x,b.y,b.z)):I(re.x,re.y,d/c*j)}for(let j=m-1;j>=0;j--){let $=j/m,re=u*Math.cos($*Math.PI/2),fe=f*Math.sin($*Math.PI/2)+y;for(let ie=0,P=D.length;ie<P;ie++){let de=U(D[ie],W[ie],fe);I(de.x,de.y,d+re)}for(let ie=0,P=N.length;ie<P;ie++){let de=N[ie];z=O[ie];for(let te=0,ne=de.length;te<ne;te++){let me=U(de[te],z[te],fe);R?I(me.x,me.y+E[c-1].y,E[c-1].x+re):I(me.x,me.y,d+re)}}}function H(j,$){let re=j.length;for(;--re>=0;){let fe=re,ie=re-1;ie<0&&(ie=j.length-1);for(let P=0,de=c+2*m;P<de;P++){let te=B*P,ne=B*(P+1);ce($+fe+te,$+ie+te,$+ie+ne,$+fe+ne)}}}function I(j,$,re){h.push(j),h.push($),h.push(re)}function X(j,$,re){F(j),F($),F(re);let fe=i.length/3,ie=g.generateTopUV(n,i,fe-3,fe-2,fe-1);ae(ie[0]),ae(ie[1]),ae(ie[2])}function ce(j,$,re,fe){F(j),F($),F(fe),F($),F(re),F(fe);let ie=i.length/3,P=g.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);ae(P[0]),ae(P[1]),ae(P[3]),ae(P[1]),ae(P[2]),ae(P[3])}function F(j){i.push(h[3*j+0]),i.push(h[3*j+1]),i.push(h[3*j+2])}function ae(j){r.push(j.x),r.push(j.y)}(function(){let j=i.length/3;if(p){let $=0,re=B*$;for(let fe=0;fe<J;fe++){let ie=T[fe];X(ie[2]+re,ie[1]+re,ie[0]+re)}$=c+2*m,re=B*$;for(let fe=0;fe<J;fe++){let ie=T[fe];X(ie[0]+re,ie[1]+re,ie[2]+re)}}else{for(let $=0;$<J;$++){let re=T[$];X(re[2],re[1],re[0])}for(let $=0;$<J;$++){let re=T[$];X(re[0]+B*c,re[1]+B*c,re[2]+B*c)}}n.addGroup(j,i.length/3-j,0)})(),(function(){let j=i.length/3,$=0;H(D,$),$+=D.length;for(let re=0,fe=N.length;re<fe;re++){let ie=N[re];H(ie,$),$+=ie.length}n.addGroup(j,i.length/3-j,1)})()}this.setAttribute("position",new We(i,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,o=t.length;r<o;r++){let l=t[r];i.shapes.push(l.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ko[i.type]().fromJSON(i)),new s(n,e.options)}},Jp={generateTopUV:function(s,e,t,n,i){let r=e[3*t],o=e[3*t+1],l=e[3*n],h=e[3*n+1],a=e[3*i],c=e[3*i+1];return[new Ee(r,o),new Ee(l,h),new Ee(a,c)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[3*t],l=e[3*t+1],h=e[3*t+2],a=e[3*n],c=e[3*n+1],d=e[3*n+2],p=e[3*i],u=e[3*i+1],f=e[3*i+2],y=e[3*r],m=e[3*r+1],M=e[3*r+2];return Math.abs(l-c)<Math.abs(o-a)?[new Ee(o,1-h),new Ee(a,1-d),new Ee(p,1-f),new Ee(y,1-M)]:[new Ee(l,1-h),new Ee(c,1-d),new Ee(u,1-f),new Ee(m,1-M)]}},yr=class s extends Fi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Dt=class s extends Fi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Er=class s extends ot{constructor(e=.5,t=1,n=32,i=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n);let l=[],h=[],a=[],c=[],d=e,p=(t-e)/(i=Math.max(1,i)),u=new L,f=new Ee;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let M=r+m/n*o;u.x=d*Math.cos(M),u.y=d*Math.sin(M),h.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,c.push(f.x,f.y)}d+=p}for(let y=0;y<i;y++){let m=y*(n+1);for(let M=0;M<n;M++){let g=M+m,E=g,x=g+n+1,_=g+n+2,v=g+1;l.push(E,x,v),l.push(x,_,v)}}this.setIndex(l),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Il=class s extends ot{constructor(e=new Qn([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],l=0,h=0;if(Array.isArray(e)===!1)a(e);else for(let c=0;c<e.length;c++)a(e[c]),this.addGroup(l,h,c),l+=h,h=0;function a(c){let d=i.length/3,p=c.extractPoints(t),u=p.shape,f=p.holes;di.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,M=f.length;m<M;m++){let g=f[m];di.isClockWise(g)===!0&&(f[m]=g.reverse())}let y=di.triangulateShape(u,f);for(let m=0,M=f.length;m<M;m++){let g=f[m];u=u.concat(g)}for(let m=0,M=u.length;m<M;m++){let g=u[m];i.push(g.x,g.y,0),r.push(0,0,1),o.push(g.x,g.y)}for(let m=0,M=y.length;m<M;m++){let g=y[m],E=g[0]+d,x=g[1]+d,_=g[2]+d;n.push(E,x,_),h+=3}}this.setIndex(n),this.setAttribute("position",new We(i,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let o=t[i];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}},Pe=class s extends ot{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+l,Math.PI),a=0,c=[],d=new L,p=new L,u=[],f=[],y=[],m=[];for(let M=0;M<=n;M++){let g=[],E=M/n,x=0;M===0&&o===0?x=.5/t:M===n&&h===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let v=_/t;d.x=-e*Math.cos(i+v*r)*Math.sin(o+E*l),d.y=e*Math.cos(o+E*l),d.z=e*Math.sin(i+v*r)*Math.sin(o+E*l),f.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),m.push(v+x,1-E),g.push(a++)}c.push(g)}for(let M=0;M<n;M++)for(let g=0;g<t;g++){let E=c[M][g+1],x=c[M][g],_=c[M+1][g],v=c[M+1][g+1];(M!==0||o>0)&&u.push(E,x,v),(M!==n-1||h<Math.PI)&&u.push(x,_,v)}this.setIndex(u),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Dl=class s extends Fi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ft=class s extends ot{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],h=[],a=[],c=new L,d=new L,p=new L;for(let u=0;u<=n;u++)for(let f=0;f<=i;f++){let y=f/i*r,m=u/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),c.x=e*Math.cos(y),c.y=e*Math.sin(y),p.subVectors(d,c).normalize(),h.push(p.x,p.y,p.z),a.push(f/i),a.push(u/n)}for(let u=1;u<=n;u++)for(let f=1;f<=i;f++){let y=(i+1)*u+f-1,m=(i+1)*(u-1)+f-1,M=(i+1)*(u-1)+f,g=(i+1)*u+f;o.push(y,m,g),o.push(m,M,g)}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ul=class s extends ot{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let l=[],h=[],a=[],c=[],d=new L,p=new L,u=new L,f=new L,y=new L,m=new L,M=new L;for(let E=0;E<=n;++E){let x=E/n*r*Math.PI*2;g(x,r,o,e,u),g(x+.01,r,o,e,f),m.subVectors(f,u),M.addVectors(f,u),y.crossVectors(m,M),M.crossVectors(y,m),y.normalize(),M.normalize();for(let _=0;_<=i;++_){let v=_/i*Math.PI*2,b=-t*Math.cos(v),R=t*Math.sin(v);d.x=u.x+(b*M.x+R*y.x),d.y=u.y+(b*M.y+R*y.y),d.z=u.z+(b*M.z+R*y.z),h.push(d.x,d.y,d.z),p.subVectors(d,u).normalize(),a.push(p.x,p.y,p.z),c.push(E/n),c.push(_/i)}}for(let E=1;E<=n;E++)for(let x=1;x<=i;x++){let _=(i+1)*(E-1)+(x-1),v=(i+1)*E+(x-1),b=(i+1)*E+x,R=(i+1)*(E-1)+x;l.push(_,v,R),l.push(v,b,R)}function g(E,x,_,v,b){let R=Math.cos(E),A=Math.sin(E),C=_/x*E,N=Math.cos(C);b.x=v*(2+N)*.5*R,b.y=v*(2+N)*A*.5,b.z=v*Math.sin(C)*.5}this.setIndex(l),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Nl=class s extends ot{constructor(e=new Go(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new L,h=new L,a=new Ee,c=new L,d=[],p=[],u=[],f=[];function y(m){c=e.getPointAt(m/t,c);let M=o.normals[m],g=o.binormals[m];for(let E=0;E<=i;E++){let x=E/i*Math.PI*2,_=Math.sin(x),v=-Math.cos(x);h.x=v*M.x+_*g.x,h.y=v*M.y+_*g.y,h.z=v*M.z+_*g.z,h.normalize(),p.push(h.x,h.y,h.z),l.x=c.x+n*h.x,l.y=c.y+n*h.y,l.z=c.z+n*h.z,d.push(l.x,l.y,l.z)}}(function(){for(let m=0;m<t;m++)y(m);y(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let M=0;M<=i;M++)a.x=m/t,a.y=M/i,u.push(a.x,a.y)})(),(function(){for(let m=1;m<=t;m++)for(let M=1;M<=i;M++){let g=(i+1)*(m-1)+(M-1),E=(i+1)*m+(M-1),x=(i+1)*m+M,_=(i+1)*(m-1)+M;f.push(g,E,_),f.push(E,x,_)}})()})(),this.setIndex(f),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Gl=class extends ot{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new L,r=new L;if(e.index!==null){let o=e.attributes.position,l=e.index,h=e.groups;h.length===0&&(h=[{start:0,count:l.count,materialIndex:0}]);for(let a=0,c=h.length;a<c;++a){let d=h[a],p=d.start;for(let u=p,f=p+d.count;u<f;u+=3)for(let y=0;y<3;y++){let m=l.getX(u+y),M=l.getX(u+(y+1)%3);i.fromBufferAttribute(o,m),r.fromBufferAttribute(o,M),zh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let l=0,h=o.count/3;l<h;l++)for(let a=0;a<3;a++){let c=3*l+a,d=3*l+(a+1)%3;i.fromBufferAttribute(o,c),r.fromBufferAttribute(o,d),zh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new We(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function zh(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Y0=Object.freeze({__proto__:null,BoxGeometry:k,CapsuleGeometry:Cl,CircleGeometry:As,ConeGeometry:Qe,CylinderGeometry:ee,DodecahedronGeometry:wt,EdgesGeometry:Pl,ExtrudeGeometry:mi,IcosahedronGeometry:yr,LatheGeometry:Oo,OctahedronGeometry:Dt,PlaneGeometry:rn,PolyhedronGeometry:Fi,RingGeometry:Er,ShapeGeometry:Il,SphereGeometry:Pe,TetrahedronGeometry:Dl,TorusGeometry:Ft,TorusKnotGeometry:Ul,TubeGeometry:Nl,WireframeGeometry:Gl});var Rt=class extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fo=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zo=class extends Sn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function ao(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Cs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(e>=r)break e;{let l=t[1];e<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0}}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends Cs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,l=i[r],h=i[o];if(l===void 0)switch(this.getSettings_().endingStart){case kc:r=e,l=2*t-n;break;case Oc:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case kc:o=e,h=2*n-t;break;case Oc:o=1,h=n+i[1]-i[0];break;default:o=e-1,h=t}let a=.5*(n-t),c=this.valueSize;this._weightPrev=a/(t-l),this._weightNext=a/(h-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,a=h-l,c=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),y=f*f,m=y*f,M=-p*m+2*p*y-p*f,g=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*f+1,E=(-1-u)*m+(1.5+u)*y+.5*f,x=u*m-u*y;for(let _=0;_!==l;++_)r[_]=M*o[c+_]+g*o[a+_]+E*o[h+_]+x*o[d+_];return r}},kl=class extends Cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,a=h-l,c=(n-t)/(i-t),d=1-c;for(let p=0;p!==l;++p)r[p]=o[a+p]*d+o[h+p]*c;return r}},Ol=class extends Cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case co:t=this.InterpolantFactoryMethodDiscrete;break;case ho:t=this.InterpolantFactoryMethodLinear;break;case ya:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,h,o),e=!1;break}o=h}if(i!==void 0&&Kp(i))for(let l=0,h=i.length;l!==h;++l){let a=i[l];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ya,r=e.length-1,o=1;for(let l=1;l<r;++l){let h=!1,a=e[l];if(a!==e[l+1]&&(l!==1||a!==e[0]))if(i)h=!0;else{let c=l*n,d=c-n,p=c+n;for(let u=0;u!==n;++u){let f=t[c+u];if(f!==t[d+u]||f!==t[p+u]){h=!0;break}}}if(h){if(l!==o){e[o]=e[l];let c=l*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[c+p]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,h=o*n,a=0;a!==n;++a)t[h+a]=t[l+a];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};bn.prototype.TimeBufferType=Float32Array,bn.prototype.ValueBufferType=Float32Array,bn.prototype.DefaultInterpolation=ho;var Li=class extends bn{};Li.prototype.ValueTypeName="bool",Li.prototype.ValueBufferType=Array,Li.prototype.DefaultInterpolation=co,Li.prototype.InterpolantFactoryMethodLinear=void 0,Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends bn{};Fl.prototype.ValueTypeName="color";var zl=class extends bn{};zl.prototype.ValueTypeName="number";var Vl=class extends Cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=(n-t)/(i-t),a=e*l;for(let c=a+l;a!==c;a+=4)dn.slerpFlat(r,0,o,a-l,o,a,h);return r}},or=class extends bn{InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};or.prototype.ValueTypeName="quaternion",or.prototype.DefaultInterpolation=ho,or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends bn{};Ii.prototype.ValueTypeName="string",Ii.prototype.ValueBufferType=Array,Ii.prototype.DefaultInterpolation=co,Ii.prototype.InterpolantFactoryMethodLinear=void 0,Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends bn{};Wl.prototype.ValueTypeName="vector";var Xl=class{constructor(e,t,n){let i=this,r,o=!1,l=0,h=0,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){h++,o===!1&&i.onStart!==void 0&&i.onStart(c,l,h),o=!0},this.itemEnd=function(c){l++,i.onProgress!==void 0&&i.onProgress(c,l,h),l===h&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,d){return a.push(c,d),this},this.removeHandler=function(c){let d=a.indexOf(c);return d!==-1&&a.splice(d,2),this},this.getHandler=function(c){for(let d=0,p=a.length;d<p;d+=2){let u=a[d],f=a[d+1];if(u.global&&(u.lastIndex=0),u.test(c))return f}return null}}},Qp=new Xl,jl=class{constructor(e){this.manager=e!==void 0?e:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,r){n.load(e,i,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Vo=class extends Ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ja=new Je,Vh=new L,Wh=new L,Wo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xh=new Je,er=new L,$a=new L,$l=class extends Wo{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),er.setFromMatrixPosition(e.matrixWorld),n.position.copy(er),$a.copy(n.position),$a.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($a),n.updateMatrixWorld(),i.makeTranslation(-er.x,-er.y,-er.z),Xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh)}},Xo=class extends Ps{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $l}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ql=class extends Wo{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jo=class extends Ps{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Z0=new Je,J0=new Je,K0=new Je;var $o=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=jh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function jh(){return(typeof performance>"u"?Date:performance).now()}var Q0=new L,ef=new dn,tf=new L,nf=new L;var sf=new L,rf=new dn,of=new L,af=new L;var ic="\\[\\]\\.:\\/",e0=new RegExp("["+ic+"]","g"),qa="[^"+ic+"]",t0="[^"+ic.replace("\\.","")+"]",n0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",qa)+/(WCOD+)?/.source.replace("WCOD",t0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qa)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qa)+"$"),i0=["material","materials","bones","map"],vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(e){let t=n0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);i0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let a=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===a){a=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(a!==void 0){if(e[a]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[a]}}let o=e[i];if(o===void 0){let a=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",e)}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=class{constructor(s,e,t){let n=t||vt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,n)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray],vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lf=new Float32Array(1);var Hs=class{constructor(e,t,n=0,i=1/0){this.ray=new Zn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Yl(e,this,n,t),n.sort($h),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Yl(e[i],this,n,t);return n.sort($h),n}};function $h(s,e){return s.distance-e.distance}function Yl(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)Yl(i[r],e,t,!0)}}var vr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cf=new Ee;var hf=new L,df=new L;var uf=new L;var pf=new L,ff=new Je,mf=new Je;var gf=new L,yf=new be,Ef=new be;var xr=class extends Ml{constructor(e=10,t=10,n=4473924,i=8947848){n=new be(n),i=new be(i);let r=t/2,o=e/t,l=e/2,h=[],a=[];for(let d=0,p=0,u=-l;d<=t;d++,u+=o){h.push(-l,0,u,l,0,u),h.push(u,0,-l,u,0,l);let f=d===r?n:i;f.toArray(a,p),p+=3,f.toArray(a,p),p+=3,f.toArray(a,p),p+=3,f.toArray(a,p),p+=3}let c=new ot;c.setAttribute("position",new We(h,3)),c.setAttribute("color",new We(a,3)),super(c,new Io({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var vf=new L,xf=new L,_f=new L;var Mf=new L,wf=new hr;var bf=new un;var Tf=new L;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Qo=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],Bt={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,feedBoost:.2,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,feedBoost:.35,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,feedBoost:.5,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,feedBoost:.65,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,feedBoost:.8,color:"#f97316",leafColor:"#3d7c54"}},bt={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72,favCrop:"corn",byproduct:{id:"prod_egg_chicken",name:"\u65B0\u9BAE\u96DE\u86CB",icon:"\u{1F95A}",sellPrice:22,intervalSec:720}},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8,favCrop:"tomato",byproduct:{id:"prod_egg_duck",name:"\u65B0\u9BAE\u9D28\u86CB",icon:"\u{1F95A}\u2728",sellPrice:38,intervalSec:1080}},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96,favCrop:"sweet_potato",byproduct:null},sheep:{id:"sheep",name:"\u5C0F\u7DBF\u7F8A",eggName:"\u7DBF\u7F8A\u86CB",icon:"\u{1F411}",animalIcon:"\u{1F411}",eggPrice:90,hatchSec:3e3,growSec:10800,meatId:"meat_sheep",meatName:"\u9BAE\u5AE9\u7F8A\u8089",meatIcon:"\u{1F356}",meatSellPrice:210,bodyColor:"#f8fafc",accentColor:"#cbd5e1",scale:.94,favCrop:"strawberry",byproduct:{id:"prod_wool",name:"\u84EC\u9B06\u7F8A\u6BDB",icon:"\u{1F9F6}",sellPrice:95,intervalSec:1680}},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12,favCrop:"pumpkin",byproduct:{id:"prod_milk",name:"\u9999\u9187\u9BAE\u5976",icon:"\u{1F95B}",sellPrice:65,intervalSec:1440}}},Is=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_omelet",name:"\u6D77\u5CF6\u5AE9\u714E\u86CB\u6372",icon:"\u{1F373}\u{1F345}",station:"campfire",ingredients:{prod_egg_chicken:1,crop_tomato:1},sellPrice:85,desc:"\u65B0\u9BAE\u96DE\u86CB\u642D\u914D\u591A\u6C41\u756A\u8304\u714E\u51FA\u7684\u91D1\u9EC3\u86CB\u6372\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_salted_duck_egg",name:"\u9EC3\u91D1\u9E79\u9D28\u86CB",icon:"\u{1F95A}\u{1F525}",station:"kitchen",ingredients:{prod_egg_duck:1},sellPrice:65,desc:"\u6CB9\u9999\u8D77\u6C99\u7684\u79D8\u88FD\u6D77\u5CF6\u9E79\u9D28\u86CB\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_strawberry_milk",name:"\u6D77\u5CF6\u8349\u8393\u725B\u5976",icon:"\u{1F353}\u{1F95B}",station:"kitchen",ingredients:{prod_milk:1,crop_strawberry:1},sellPrice:185,desc:"\u9999\u9187\u9BAE\u5976\u8ABF\u548C\u9BAE\u751C\u8349\u8393\uFF0C\u71DF\u5730\u4EBA\u6C23\u98F2\u54C1\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_creamy_pumpkin_soup",name:"\u5976\u6CB9\u6FC3\u90C1\u5357\u74DC\u6E6F",icon:"\u{1F95B}\u{1F383}",station:"kitchen",ingredients:{prod_milk:1,crop_pumpkin:1},sellPrice:280,desc:"\u52A0\u5165\u9BAE\u5976\u71AC\u716E\u7684\u6975\u81F4\u6FC3\u90C1\u5357\u74DC\u6E6F\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_roast_lamb",name:"\u8FF7\u8FED\u9999\u70E4\u7F8A\u6392",icon:"\u{1F356}\u{1F33F}",station:"kitchen",ingredients:{meat_sheep:1},sellPrice:340,desc:"\u5916\u7126\u88E1\u5AE9\u7684\u6D77\u5CF6\u9999\u8349\u70E4\u7F8A\u6392\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],Tt={pine:{id:"pine",name:"\u677E\u6A39",seedlingName:"\u677E\u6A39\u82D7",icon:"\u{1F332}",seedPrice:12,growSec:720,woodId:"wood_pine",woodName:"\u677E\u6728\u539F\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_pine",decorName:"\u88DD\u98FE\u677E\u6A39",sellPrice:12},oak:{id:"oak",name:"\u6A61\u6A39",seedlingName:"\u6A61\u6A39\u82D7",icon:"\u{1F333}",seedPrice:35,growSec:2100,woodId:"wood_oak",woodName:"\u6A61\u6728\u539A\u677F",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_oak",decorName:"\u88DD\u98FE\u6A61\u6A39",sellPrice:35},sakura:{id:"sakura",name:"\u6AFB\u82B1\u6A39",seedlingName:"\u6AFB\u82B1\u6A39\u82D7",icon:"\u{1F338}",seedPrice:80,growSec:5400,woodId:"wood_sakura",woodName:"\u73CD\u7A00\u6AFB\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_sakura",decorName:"\u88DD\u98FE\u6AFB\u82B1\u6A39",sellPrice:75}},Ds=[{id:"craft_chair",name:"\u539F\u6728\u4F11\u9592\u6905",icon:"\u{1FA91}",ingredients:{wood_pine:2},sellPrice:36,desc:"\u677E\u6728\u88FD\u6210\u7684\u8F15\u5DE7\u4F11\u9592\u6728\u6905\uFF0C\u5BA4\u5167\u5916\u7686\u53EF\u64FA\u653E\u3002"},{id:"craft_bench",name:"\u7F8A\u6BDB\u9577\u6905",icon:"\u{1F6CB}\uFE0F",ingredients:{wood_pine:2,prod_wool:1},sellPrice:120,desc:"\u92EA\u4E0A\u84EC\u9B06\u7F8A\u6BDB\u5750\u588A\u7684\u96D9\u4EBA\u9577\u6905\uFF0C\u67D4\u8EDF\u8212\u9069\u3002"},{id:"craft_fence",name:"\u6A61\u6728\u82B1\u67B6\u6B04",icon:"\u{1FAB4}",ingredients:{wood_oak:2},sellPrice:85,desc:"\u8CEA\u611F\u539A\u5BE6\u7684\u6A61\u6728\u82B1\u69FD\u570D\u6B04\uFF0C\u70BA\u71DF\u5730\u589E\u6DFB\u751F\u6C23\u3002"},{id:"craft_carpet",name:"\u6696\u5FC3\u7F8A\u6BDB\u6BEF",icon:"\u{1F9F6}",ingredients:{prod_wool:2},sellPrice:190,desc:"\u7D14\u624B\u5DE5\u7DE8\u7E54\u7684\u539A\u5BE6\u7F8A\u6BDB\u5730\u6BEF\uFF0C\u6EAB\u6696\u53C8\u6C23\u6D3E\u3002"},{id:"craft_table",name:"\u6A61\u6728\u5713\u9910\u684C",icon:"\u{1FAB5}",ingredients:{wood_oak:3,wood_pine:1},sellPrice:140,desc:"\u539A\u5BE6\u6A61\u6728\u62FC\u63A5\u7684\u5713\u5F62\u9910\u684C\uFF0C\u805A\u6703\u91CE\u9910\u5FC5\u5099\u3002"},{id:"craft_swing",name:"\u6AFB\u82B1\u96D9\u4EBA\u97A6\u97C6",icon:"\u{1F338}",ingredients:{wood_sakura:2,prod_wool:1},sellPrice:260,desc:"\u5922\u5E7B\u6AFB\u6728\u6253\u9020\u7684\u96D9\u4EBA\u5EAD\u5712\u97A6\u97C6\uFF0C\u5CF6\u5DBC\u4EBA\u6C23\u9020\u666F\u3002"},{id:"craft_gazebo",name:"\u6AFB\u6728\u548C\u98A8\u6DBC\u4EAD",icon:"\u{1F3EE}",ingredients:{wood_sakura:3,wood_oak:2,prod_wool:2},sellPrice:520,desc:"\u73CD\u7A00\u6AFB\u6728\u8207\u7F8A\u6BDB\u7E54\u5E33\u6253\u9020\u7684\u5962\u83EF\u6D77\u5CF6\u6DBC\u4EAD\uFF01"}],ea=[{id:"shop_tv",name:"\u5FA9\u53E4\u6620\u50CF\u7BA1\u96FB\u8996",icon:"\u{1F4FA}",price:4800,desc:"\u5546\u8239\u5E36\u4F86\u7684\u5F69\u8272\u96FB\u8996\uFF0C\u5929\u7DDA\u9084\u6536\u5F97\u5230\u6D77\u5CF6\u983B\u9053\uFF01"},{id:"shop_fridge",name:"\u96D9\u9580\u5C0F\u51B0\u7BB1",icon:"\u{1F9CA}",price:6800,desc:"\u5FA9\u53E4\u8584\u8377\u7DA0\u96FB\u51B0\u7BB1\uFF0C\u51B0\u93AE\u679C\u6C41\u8207\u98DF\u6750\u5FC5\u5099\u3002"},{id:"shop_gramophone",name:"\u9ED1\u81A0\u7559\u8072\u6A5F",icon:"\u{1F4FB}",price:3500,desc:"\u9EC3\u9285\u5587\u53ED\u7559\u8072\u6A5F\uFF0C\u70BA\u71DF\u5730\u8207\u5C0F\u5C4B\u64AD\u653E\u7235\u58EB\u6A02\u3002"},{id:"shop_coffee",name:"\u7FA9\u5F0F\u5496\u5561\u6A5F",icon:"\u2615",price:5600,desc:"\u4E0D\u93FD\u92FC\u6FC3\u7E2E\u5496\u5561\u6A5F\uFF0C\u65E9\u6668\u4F86\u676F\u9999\u9187\u6D77\u5CF6\u62FF\u9435\u3002"},{id:"shop_arcade",name:"\u8FF7\u4F60\u8857\u6A5F\u53F0",icon:"\u{1F579}\uFE0F",price:9500,desc:"\u61F7\u820A\u50CF\u7D20\u98A8\u904A\u6232\u6A5F\u53F0\uFF0C\u87A2\u5E55\u9583\u720D\u9713\u8679\u5149\u5F69\uFF01"},{id:"shop_aquarium",name:"\u73CA\u745A\u71B1\u5E36\u9B5A\u7F38",icon:"\u{1F420}",price:12e3,desc:"\u767C\u5149\u85CD\u6D77\u73BB\u7483\u6C34\u65CF\u7BB1\uFF0C\u88E1\u9762\u6709\u71B1\u5E36\u9B5A\u60A0\u6E38\u3002"}],Rn=[...Ds,...ea],$e={};Object.values(Bt).forEach(s=>{$e[`seed_${s.id}`]={id:`seed_${s.id}`,name:s.seedName,icon:`${s.icon}\u{1F331}`,category:"seed",cropId:s.id,buyPrice:s.seedPrice,sellPrice:0},$e[`crop_${s.id}`]={id:`crop_${s.id}`,name:s.name,icon:s.icon,category:"crop",cropId:s.id,sellPrice:s.sellPrice,feedBoost:s.feedBoost}});Object.values(Tt).forEach(s=>{$e[`seedling_${s.id}`]={id:`seedling_${s.id}`,name:s.seedlingName,icon:`${s.icon}\u{1F331}`,category:"seedling",treeId:s.id,buyPrice:s.seedPrice,sellPrice:0},$e[s.woodId]={id:s.woodId,name:s.woodName,icon:s.woodIcon,category:"wood",treeId:s.id,sellPrice:s.sellPrice},$e[s.decorId]={id:s.decorId,name:s.decorName,icon:s.icon,category:"decor_tree",treeId:s.id,sellPrice:s.sellPrice*2}});Ds.forEach(s=>{$e[s.id]={id:s.id,name:s.name,icon:s.icon,category:"craft_furn",furnId:s.id,sellPrice:s.sellPrice}});ea.forEach(s=>{$e[s.id]={id:s.id,name:s.name,icon:s.icon,category:"shop_furn",furnId:s.id,buyPrice:s.price,sellPrice:Math.floor(s.price*.5)}});Object.values(bt).forEach(s=>{$e[`egg_${s.id}`]={id:`egg_${s.id}`,name:s.eggName,icon:s.icon,category:"egg",animalId:s.id,buyPrice:s.eggPrice,sellPrice:Math.floor(s.eggPrice*.5)},$e[s.meatId]={id:s.meatId,name:s.meatName,icon:s.meatIcon,category:"meat",animalId:s.id,sellPrice:s.meatSellPrice},s.byproduct&&($e[s.byproduct.id]={id:s.byproduct.id,name:s.byproduct.name,icon:s.byproduct.icon,category:"byproduct",animalId:s.id,sellPrice:s.byproduct.sellPrice})});Is.forEach(s=>{$e[s.id]={id:s.id,name:s.name,icon:s.icon,category:"dish",sellPrice:s.sellPrice}});var gi=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:450,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:500,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:1200,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"farm_greenhouse",name:"\u6649\u7D1A\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E00\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}",price:2800,requires:"farm_12",desc:"\u70BA\u7B2C\u4E00\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E00\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"farm2_unlock",name:"\u958B\u95E2\u7B2C\u4E8C\u8FB2\u7530\uFF08\u89E3\u9396 6 \u683C\uFF09",icon:"\u{1F33E}\u2728",price:1500,desc:"\u5728\u7A7A\u5CF6\u5317\u5074\u7368\u7ACB\u958B\u95E2\u7B2C\u4E8C\u5EA7\u8FB2\u7530\uFF0C\u984D\u5916\u7372\u5F97 6 \u683C\u53EF\u8015\u4F5C\u571F\u5730\uFF08\u8207\u7B2C\u4E00\u8FB2\u7530\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"farm2_9",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:2200,requires:"farm2_unlock",desc:"\u958B\u58BE\u7B2C\u4E8C\u8FB2\u7530\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u64F4\u5145\u81F3 9 \u683C\u4F5C\u7269\u3002"},{id:"farm2_12",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:3200,requires:"farm2_9",desc:"\u89E3\u9396\u7B2C\u4E8C\u8FB2\u7530\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\u3002"},{id:"farm2_greenhouse",name:"\u6649\u7D1A\u7B2C\u4E8C\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E8C\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}\u2728",price:4500,requires:"farm2_12",desc:"\u70BA\u7B2C\u4E8C\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E8C\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"forest_6",name:"\u64F4\u5EFA\u6797\u5834\uFF084 \u2192 6 \u683C\uFF09",icon:"\u{1F332}",price:600,desc:"\u64F4\u5927\u5CF6\u5DBC\u6797\u5834\u9762\u7A4D\uFF0C\u540C\u6642\u683D\u7A2E\u6700\u591A 6 \u68F5\u6A39\u6728\u3002"},{id:"forest_9",name:"\u6649\u7D1A\u5927\u578B\u6797\u5834\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F333}",price:1500,requires:"forest_6",desc:"\u5C07\u6797\u5834\u64F4\u5EFA\u81F3 9 \u683C\u6EFF\u7DE8\uFF0C\u7A69\u5B9A\u7522\u51FA\u5927\u91CF\u9AD8\u7D1A\u6728\u6750\u8207\u88DD\u98FE\u6A39\uFF01"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:750,desc:"\u64F4\u5927\u7B2C\u4E00\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen_9",name:"\u6649\u7D1A\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:1800,requires:"pen_6",desc:"\u5927\u5E45\u64F4\u5EFA\u7B2C\u4E00\u7267\u5834\u8349\u5730\u8207\u570D\u6B04\u7A7A\u9593\uFF0C\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen_nursery",name:"\u6649\u7D1A\u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u7B2C\u4E00\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}",price:3500,requires:"pen_9",desc:"\u70BA\u7B2C\u4E00\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u68DA\uFF0C\u7B2C\u4E00\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"pen2_unlock",name:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\uFF08\u89E3\u9396 3 \u96BB\uFF09",icon:"\u{1F3E1}\u2728",price:2e3,desc:"\u5728\u7A7A\u5CF6\u5357\u5074\u8349\u5730\u7368\u7ACB\u64F4\u5EFA\u7B2C\u4E8C\u5EA7\u7267\u5834\uFF0C\u984D\u5916\u7372\u5F97 3 \u96BB\u52D5\u7269\u98FC\u990A\u7A7A\u9593\uFF08\u8207\u7B2C\u4E00\u7267\u5834\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"pen2_6",name:"\u64F4\u5145\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:2800,requires:"pen2_unlock",desc:"\u64F4\u5927\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u53EF\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen2_9",name:"\u6649\u7D1A\u7B2C\u4E8C\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:4e3,requires:"pen2_6",desc:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\u8349\u5730\u7A7A\u9593\uFF0C\u7B2C\u4E8C\u7267\u5834\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen2_nursery",name:"\u6649\u7D1A\u7B2C\u4E8C\u6046\u6EAB\u7267\u5834\uFF08\u7B2C\u4E8C\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}\u2728",price:5500,requires:"pen2_9",desc:"\u70BA\u7B2C\u4E8C\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:350,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"},{id:"chest_60",name:"\u64F4\u5EFA\u5927\u578B\u5132\u7269\u7BB1\uFF0840 \u2192 60 \u683C\uFF09",icon:"\u{1F4E6}",price:800,requires:"chest_40",desc:"\u52A0\u88DD\u96D9\u5C64\u5BE6\u6728\u5132\u7269\u6AC3\uFF0C\u5BB9\u91CF\u63D0\u5347\u81F3 60 \u683C\u3002"},{id:"chest_80",name:"\u5347\u7D1A\u8C6A\u83EF\u5132\u7269\u5EAB\uFF0860 \u2192 80 \u683C\uFF09",icon:"\u{1F5C4}\uFE0F",price:1500,requires:"chest_60",desc:"\u6253\u9020\u5206\u985E\u4FDD\u9BAE\u5132\u7269\u5EAB\uFF0C\u8F15\u9B06\u5B58\u653E 80 \u4EF6\u7269\u8CC7\u3002"},{id:"chest_100",name:"\u6649\u7D1A\u7D42\u6975\u9B54\u6676\u5009\u5EAB\uFF0880 \u2192 100 \u683C\uFF09",icon:"\u{1F48E}\u{1F4E6}",price:2500,requires:"chest_80",desc:"\u6CE8\u5165\u9B54\u6676\u4FDD\u9BAE\u6280\u8853\u7684\u9802\u7D1A\u5009\u5EAB\uFF0C\u6700\u5927\u5BB9\u91CF\u64F4\u5145\u81F3 100 \u683C\uFF01"},{id:"tent_lv2",name:"\u5347\u7D1A\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7\uFF08Lv.1 \u2192 Lv.2\uFF09",icon:"\u26FA",price:2500,requires:["farm_9","pen_6"],desc:"\u689D\u4EF6\uFF1A\u7B2C\u4E00\u8FB2\u7530 9 \u683C + \u7B2C\u4E00\u7267\u5834 6 \u96BB\u3002\u5347\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +30 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +5%\u3011\uFF01"},{id:"tent_lv3",name:"\u6539\u5EFA\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B\uFF08Lv.2 \u2192 Lv.3\uFF09",icon:"\u{1FAB5}",price:6500,requires:["tent_lv2","farm2_unlock","pen2_unlock"],desc:"\u689D\u4EF6\uFF1ALv.2 \u5927\u5E33\u7BF7 + \u7B2C\u4E8C\u8FB2\u7530 + \u7B2C\u4E8C\u7267\u5834\u3002\u6539\u5EFA\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +80 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +12%\u3011\uFF01"},{id:"tent_lv4",name:"\u6649\u7D1A\u77F3\u780C\u838A\u5712\u5B85\u90B8\uFF08Lv.3 \u2192 Lv.4\uFF09",icon:"\u{1F3F0}",price:15e3,requires:["tent_lv3","farm_greenhouse","pen_nursery"],desc:"\u689D\u4EF6\uFF1ALv.3 \u5C0F\u5C4B + \u7B2C\u4E00\u6EAB\u5BA4 + \u7B2C\u4E00\u6046\u6EAB\u7267\u5834\u3002\u6649\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +200 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +25%\u3011\uFF01"}],Ed=[{id:"tent_group",name:"\u5E33\u7BF7\u8207\u5C0F\u5C4B\u5347\u7D1A",icon:"\u26FA",steps:["tent_lv2","tent_lv3","tent_lv4"]},{id:"kitchen_group",name:"\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",steps:["kitchen"]},{id:"farm_group",name:"\u7B2C\u4E00\u8FB2\u7530\u64F4\u5145\u8207\u6EAB\u5BA4",icon:"\u{1F33E}",steps:["farm_9","farm_12","farm_greenhouse"]},{id:"farm2_group",name:"\u7B2C\u4E8C\u8FB2\u7530\u958B\u767C\u8207\u6EAB\u5BA4",icon:"\u{1F33E}\u2728",steps:["farm2_unlock","farm2_9","farm2_12","farm2_greenhouse"]},{id:"forest_group",name:"\u5CF6\u5DBC\u6797\u5834\u64F4\u5EFA",icon:"\u{1F332}",steps:["forest_6","forest_9"]},{id:"pen_group",name:"\u7B2C\u4E00\u7267\u5834\u64F4\u5EFA\u8207\u6046\u6EAB",icon:"\u{1F3E1}",steps:["pen_6","pen_9","pen_nursery"]},{id:"pen2_group",name:"\u7B2C\u4E8C\u7267\u5834\u958B\u767C\u8207\u6046\u6EAB",icon:"\u{1F3E1}\u2728",steps:["pen2_unlock","pen2_6","pen2_9","pen2_nursery"]},{id:"chest_group",name:"\u5E33\u7BF7\u5132\u7269\u7BB1\u64F4\u5BB9",icon:"\u{1F4E6}",steps:["chest_40","chest_60","chest_80","chest_100"]}];function zt(s){let e=Math.max(0,Math.ceil(s));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60;return t>0?`${t}\u6642${n>0?n+"\u5206":""}`:n>0?`${n}\u5206${i>0&&n<5?i+"\u79D2":""}`:`${i}\u79D2`}var s0="tower_camp_v3_";function xd(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:24},(s,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),forestPlots:Array.from({length:9},(s,e)=>({index:e,treeId:null,plantedAt:0,watered:!1})),placedDecors:[],incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0},updatedAt:0}}function vd(s){let e=xd();if(!s||typeof s!="object")return e;let t=Array.from({length:24},(l,h)=>{let a=Array.isArray(s.plots)&&s.plots[h]?s.plots[h]:null;return{index:h,cropId:a&&Bt[a.cropId]?a.cropId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered)}}),n=Array.from({length:9},(l,h)=>{let a=Array.isArray(s.forestPlots)&&s.forestPlots[h]?s.forestPlots[h]:null;return{index:h,treeId:a&&Tt[a.treeId]?a.treeId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered)}}),i=Array.isArray(s.placedDecors)?s.placedDecors.filter(l=>l&&typeof l=="object"&&l.uid&&(Tt[l.treeId]||Rn.some(h=>h.id===l.furnId))).map(l=>{let h=!!Tt[l.treeId];return{uid:String(l.uid),itemId:String(l.itemId||(h?Tt[l.treeId].decorId:l.furnId)),...h?{treeId:String(l.treeId)}:{furnId:String(l.furnId)},x:Number(l.x)||0,z:Number(l.z)||0,rot:Number(l.rot)||0}}):[],r=new Set([...e.ownedFurniture,...Array.isArray(s.ownedFurniture)?s.ownedFurniture:[]]),o=Array.isArray(s.placedFurniture)?[...new Set(s.placedFurniture)].filter(l=>Qo.some(h=>h.id===l)):[...e.placedFurniture];return{version:3,ownedFurniture:[...r],placedFurniture:o,upgrades:Array.isArray(s.upgrades)?[...new Set(s.upgrades)]:[],plots:t,forestPlots:n,placedDecors:i,incubators:Array.isArray(s.incubators)?s.incubators.filter(l=>l&&bt[l.animalId]):[],animals:Array.isArray(s.animals)?s.animals.filter(l=>l&&bt[l.animalId]):[],bag:s.bag&&typeof s.bag=="object"?{...s.bag}:{...e.bag},chest:s.chest&&typeof s.chest=="object"?{...s.chest}:{},stats:{...e.stats,...s.stats||{}},lastTentClaimAt:Number(s.lastTentClaimAt)||0,tentLayout:s.tentLayout&&typeof s.tentLayout=="object"?{placed:s.tentLayout.placed&&typeof s.tentLayout.placed=="object"?{...s.tentLayout.placed}:{},customPlaced:Array.isArray(s.tentLayout.customPlaced)?s.tentLayout.customPlaced.map(l=>({...l})):[],themeIdx:typeof s.tentLayout.themeIdx=="number"?s.tentLayout.themeIdx:null}:null,campLayout:s.campLayout&&typeof s.campLayout=="object"?s.campLayout:null,updatedAt:Number(s.updatedAt)||0}}var ta=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="day",this.camp=xd(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._lastCampMutationAt=0,this._lastSyncReason="",this._sessionInitialized=!1,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${s0}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=vd(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object"))if(t.type==="TOWER_SESSION_SNAPSHOT"){let n=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`;this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this._hasAuthSnapshot=!!(t.isAuthenticated&&t.playerId),this.guestId=t.guestId||"guest";let i=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`,r=!this._sessionInitialized||n!==i;(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let o=t.playerData||{};if(Number.isFinite(Number(o.coins))&&(this.coins=Math.max(0,Math.round(Number(o.coins)))),o.nickname&&(this.nickname=String(o.nickname)),typeof o.lastClaimDate=="string"&&(this.lastClaimDate=o.lastClaimDate),Array.isArray(o.logs)&&(this.logs=o.logs.slice(0,30)),!(!r&&(!!this._syncTimer||Date.now()-(this._lastCampMutationAt||0)<2500))&&(r&&this._loadLocalFallback(),o.camp)){let h=vd(o.camp),a=Number(this.camp&&this.camp.updatedAt)||0,c=Number(h.updatedAt)||0;a===0||c>=a?this.camp=h:this._hasAuthSnapshot&&this._flushSync()}this._sessionInitialized=!0,this._saveLocal(),this.emit()}else t.type==="TOWER_HUB_BADGES"&&(Number.isFinite(Number(t.unreadSocial))&&(this.unreadSocial=Math.max(0,Number(t.unreadSocial))),Number.isFinite(Number(t.onlineCount))&&(this.onlineCount=Math.max(0,Number(t.onlineCount))),this.emit())}),this.isEmbedded){let e=()=>{this._syncTimer&&this._flushSync()};window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&e()});try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}}openHubModal(e){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_OPEN_MODAL",modal:e},"*");return}catch{}window.location.href="../index.html"}claimDaily(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_DAILY"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u6BCF\u65E5\u7C3D\u5230\uFF01")}claimRelief(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_RELIEF"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u7834\u7522\u6551\u6FDF\u91D1\uFF01")}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}_flushSync(){if(this._syncTimer&&(clearTimeout(this._syncTimer),this._syncTimer=null),!!this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,fromAuth:!!this._hasAuthSnapshot,expectedPlayerId:this.playerId||"",persistCloud:!!this._hasAuthSnapshot,reason:this._lastSyncReason||""},"*")}catch{}}persist(e=""){let t=Date.now();this._lastCampMutationAt=t,this._lastSyncReason=e,this.camp&&typeof this.camp=="object"&&(this.camp.updatedAt=Math.max(t,(Number(this.camp.updatedAt)||0)+1)),this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>this._flushSync(),120))}exitToLobby(){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist("\u524D\u5F80\u7A7A\u5CF6\u5927\u5EF3\u7E3D\u89BD"),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"OVERVIEW"},"*"):window.location.href="../index.html"}flyToFloor(e){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist(`\u642D\u4E58\u98DB\u8247\u524D\u5F80 ${e}`),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_SWITCH_FLOOR",targetFloor:e},"*"):window.location.href=`../index.html?floor=${encodeURIComponent(e)}`}addLog(e,t){let n={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[n,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let n=Math.round(this.coins+e);return n<0?!1:(this.coins=n,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}hasSecondFarm(){return this.hasUpgrade("farm2_unlock")}hasSecondPen(){return this.hasUpgrade("pen2_unlock")}getFarm1UnlockedCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getFarm2UnlockedCount(){return this.hasSecondFarm()?this.hasUpgrade("farm2_12")?12:this.hasUpgrade("farm2_9")?9:6:0}isPlotUnlocked(e){return e>=0&&e<12?e<this.getFarm1UnlockedCount():e>=12&&e<24?e-12<this.getFarm2UnlockedCount():!1}getUnlockedPlotCount(){return this.getFarm1UnlockedCount()+this.getFarm2UnlockedCount()}getPen1Capacity(){return this.hasUpgrade("pen_9")?9:this.hasUpgrade("pen_6")?6:3}getPen2Capacity(){return this.hasSecondPen()?this.hasUpgrade("pen2_9")?9:this.hasUpgrade("pen2_6")?6:3:0}getPenCapacity(){return this.getPen1Capacity()+this.getPen2Capacity()}getChestCapacity(){return this.hasUpgrade("chest_100")?100:this.hasUpgrade("chest_80")?80:this.hasUpgrade("chest_60")?60:this.hasUpgrade("chest_40")?40:20}getTentLevel(){return this.hasUpgrade("tent_lv4")?4:this.hasUpgrade("tent_lv3")?3:this.hasUpgrade("tent_lv2")?2:1}getTentBuffs(){let e=this.getTentLevel();return e===4?{level:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",incomePerHour:200,maxHours:24,sellBonusPct:25}:e===3?{level:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",incomePerHour:80,maxHours:12,sellBonusPct:12}:e===2?{level:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",incomePerHour:30,maxHours:12,sellBonusPct:5}:{level:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",incomePerHour:0,maxHours:0,sellBonusPct:0}}getTentAccumulatedIncome(e=Date.now()){let t=this.getTentBuffs();if(t.incomePerHour<=0)return{coins:0,hours:0,maxCoins:0,...t};let n=Number(this.camp.lastTentClaimAt)||e,i=Math.min(t.maxHours,Math.max(0,(e-n)/36e5));return{coins:Math.floor(i*t.incomePerHour),hours:i,maxCoins:t.incomePerHour*t.maxHours,...t}}claimTentIncome(){let e=this.getTentAccumulatedIncome();return e.incomePerHour<=0?(this.toast("\u26FA \u5347\u7D1A\u81F3 Lv.2 \u5927\u5E33\u7BF7\u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\uFF01"),0):e.coins<=0?(this.toast(`\u23F3 \u76EE\u524D\u7D2F\u7A4D\u4E2D\uFF0C\u6BCF\u5C0F\u6642\u7522\u51FA +${e.incomePerHour} \u5E63\uFF01`),0):(this.camp.lastTentClaimAt=Date.now(),this.mutateCoins(e.coins,`\u5E33\u7BF7\u56FA\u5B9A\u6536\u76CA\uFF08Lv.${e.level}\uFF09`),this.toast(`\u{1F3E0} \u9818\u53D6\u71DF\u5730\u56FA\u5B9A\u6536\u76CA +${e.coins} \u5E63\uFF01`),e.coins)}getSellPriceWithBuff(e){let t=this.getTentBuffs().sellBonusPct;return Math.round(e*(1+t/100))}saveTentLayout(e){this.camp.tentLayout=e,this.persist("\u8ABF\u6574\u5E33\u7BF7\u5167\u88DD")}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}getTotalItemCount(e){return(this.camp.bag[e]||0)+(this.camp.chest[e]||0)}consumeItem(e,t=1){if(t<=0||this.getTotalItemCount(e)<t)return!1;let n=this.camp.bag[e]||0,i=Math.min(n,t),r=t-i;return i>0&&this.addItem("bag",e,-i),r>0&&this.addItem("chest",e,-r),!0}addItem(e,t,n=1){let i=e==="chest"?this.camp.chest:this.camp.bag;i[t]=(i[t]||0)+n,i[t]<=0&&delete i[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let i=(OUTFIT_SLOTS[e]||[]).find(o=>o.id===t);if(!i)return!1;let r=this.camp.ownedOutfits.includes(t);if(!r){if(this.coins<i.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.price} \u5E63`),!1;this.mutateCoins(-i.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${i.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(r?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${i.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${i.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=Qo.find(r=>r.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let i=this.camp.placedFurniture.indexOf(e);return i>=0?(this.camp.placedFurniture.splice(i,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}hasGreenhouse(){return this.hasUpgrade("farm_greenhouse")}hasGreenhouse2(){return this.hasUpgrade("farm2_greenhouse")}hasNursery(){return this.hasUpgrade("pen_nursery")}hasNursery2(){return this.hasUpgrade("pen2_nursery")}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let n=Bt[e.cropId],i=e.index>=12?this.hasGreenhouse2():this.hasGreenhouse(),r=1;i&&(r*=.65),e.watered&&(r*=.8);let o=n.growSec*r,l=Math.max(0,(t-e.plantedAt)/1e3),h=Math.min(1,l/o);return{state:h>=1?"ready":"growing",pct:h,remSec:Math.max(0,o-l)}}plantPlot(e,t){if(!this.isPlotUnlocked(e))return!1;let n=this.camp.plots[e],i=Bt[t];if(!n||!i||n.cropId)return!1;let r=`seed_${t}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice!==0)if(this.coins>=i.seedPrice)this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${i.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${i.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return n.cropId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u7A2E\u690D ${i.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${i.icon} ${i.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let n=Bt[t.cropId];return this.addItem("bag",`crop_${n.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${n.name}`),this.toast(`\u{1F389} \u6536\u6210 ${n.icon} ${n.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let n=0;n<24;n++){if(!this.isPlotUnlocked(n))continue;let i=this.camp.plots[n];i.cropId&&this.getPlotProgress(i,t).state==="ready"&&(this.addItem("bag",`crop_${Bt[i.cropId].id}`,1),i.cropId=null,i.plantedAt=0,i.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}cookRecipe(e,t=!1){let n=Is.find(i=>i.id===e);if(!n)return!1;if(n.station==="kitchen"&&!this.hasUpgrade("kitchen")){let i=gi.find(r=>r.id==="kitchen")?.price??450;return this.toast(`\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08${i} \u5E63\uFF09\uFF01`),!1}if(!this.canCook(n))return this.toast("\u{1F9FA} \u98DF\u6750\u4E0D\u8DB3\uFF0C\u5FEB\u53BB\u8FB2\u5730\u6216\u7267\u5834\u63A1\u6536\u5427\uFF01"),!1;if(Object.entries(n.ingredients).forEach(([i,r])=>this.consumeItem(i,r)),this.addItem("bag",n.id,1),this.camp.stats.cookedDishes+=1,t){let i=Math.max(5,Math.round(n.sellPrice*.25));this.mutateCoins(i,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${n.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${n.icon} ${n.name}\uFF0C\u984D\u5916\u7372\u5F97 +${i} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${n.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${n.icon} ${n.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}getPenSlotsUsed(e=1){let t=n=>(n.pen===2?2:1)===e;return this.camp.incubators.filter(t).length+this.camp.animals.filter(t).length}startIncubate(e,t=null){let n=bt[e];if(!n)return!1;let i=t===2?2:t===1?1:null;if(i||(this.getPenSlotsUsed(1)<this.getPen1Capacity()?i=1:this.hasSecondPen()&&this.getPenSlotsUsed(2)<this.getPen2Capacity()?i=2:i=1),i===2&&!this.hasSecondPen())return!1;let r=i===2?this.getPen2Capacity():this.getPen1Capacity();if(this.getPenSlotsUsed(i)>=r)return this.toast(`\u{1F3E1} \u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${r} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let o=`egg_${e}`;return this.getTotalItemCount(o)<=0?!1:(this.consumeItem(o,1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,pen:i,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${n.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${n.eggName} \u653E\u9032\u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let n=bt[e.animalId],r=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,o=n.hatchSec*r,l=Math.max(0,(t-e.startAt)/1e3),h=Math.min(1,l/o);return{ready:h>=1,pct:h,remSec:Math.max(0,o-l)}}hatchEgg(e){let t=this.camp.incubators.findIndex(o=>o.uid===e);if(t<0)return!1;let n=this.camp.incubators[t];if(!this.getEggProgress(n).ready)return!1;let i=bt[n.animalId],r=n.pen===2?2:1;return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:n.animalId,pen:r,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${i.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${i.animalIcon} ${i.name} \u9032\u5165\u7B2C${r===2?"\u4E8C":"\u4E00"}\u7267\u5834\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let n=bt[e.animalId],i=typeof e.fedBoost=="number"?e.fedBoost:e.fedCount>0?.5:0,o=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,l=i>0?Math.max(.1,1-i):1,h=n.growSec*o*l,a=Math.max(0,(t-e.bornAt)/1e3),c=Math.min(1,a/h);return{ready:c>=1,pct:c,remSec:Math.max(0,h-a),boost:i,effectiveGrowSec:h}}feedAnimal(e,t=null){let n=this.camp.animals.find(d=>d.uid===e);if(!n||n.fedCount>0||this.getAnimalProgress(n).ready)return!1;let i=null;if(t){let d=t.startsWith("crop_")?t:`crop_${t}`;this.getTotalItemCount(d)>0&&$e[d]?.category==="crop"&&(i=d)}else i=Object.keys($e).find(d=>d.startsWith("crop_")&&$e[d]?.category==="crop"&&this.getTotalItemCount(d)>0);if(!i)return this.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1;let r=bt[n.animalId],o=Bt[$e[i].cropId],l=o?.feedBoost??.5,h=!!(o&&r?.favCrop===o.id),a=h?Math.min(.9,l*1.5):l,c=Math.round(a*100);return this.consumeItem(i,1),n.fedCount=1,n.fedCropId=o?.id||null,n.fedBoost=a,n.fedFav=h,this.persist(`\u9935\u98DF\u52D5\u7269\uFF1A${o?o.name:$e[i].name}`),this.toast(h?`\u{1F496} \u6700\u611B\u98FC\u6599\uFF01\u9935\u98DF ${o.icon}${o.name} \u6210\u9577\u52A0\u901F ${c}%\uFF01`:`${o?o.icon:"\u{1F955}"} \u9935\u98DF ${$e[i].name}\uFF08\u50F9\u503C ${o?.sellPrice??0} \u5E63\uFF09\u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F ${c}%\uFF01`),!0}getByproductProgress(e,t=Date.now()){let n=bt[e.animalId];if(!n?.byproduct)return null;let i=this.getAnimalProgress(e,t);if(!i.ready)return null;let r=typeof e.lastProdAt=="number"?e.lastProdAt:e.bornAt+i.effectiveGrowSec*1e3,o=Math.max(0,(t-r)/1e3),l=Math.min(1,o/n.byproduct.intervalSec);return{ready:l>=1,pct:l,remSec:Math.max(0,n.byproduct.intervalSec-o),byproduct:n.byproduct}}collectByproduct(e){let t=this.camp.animals.find(i=>i.uid===e);if(!t)return!1;let n=this.getByproductProgress(t);return!n||!n.ready?!1:(t.lastProdAt=Date.now(),this.addItem("bag",n.byproduct.id,1),this.persist(`\u63A1\u6536\u526F\u7522\u7269\uFF1A${n.byproduct.name}`),this.toast(`\u{1F9FA} \u63A1\u6536\u6210\u529F\uFF01\u7372\u5F97 ${n.byproduct.icon} ${n.byproduct.name} x1\uFF01`),!0)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.animals[t];if(!this.getAnimalProgress(n).ready)return!1;let i=bt[n.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",i.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${i.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${i.meatIcon} ${i.meatName} x1\uFF01`),!0}buyItem(e,t=1){let n=$e[e];if(!n||typeof n.buyPrice!="number")return!1;let i=n.buyPrice*t;return i>0&&this.coins<i?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i} \u5E63`),!1):(i>0&&this.mutateCoins(-i,`\u8CFC\u8CB7 ${n.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${n.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${n.icon} ${n.name} x${t}`),!0)}sellItem(e,t=1){let n=$e[e],i=this.camp.bag[e]||0;if(!n||!n.sellPrice||i<t)return!1;this.addItem("bag",e,-t);let r=this.getSellPriceWithBuff(n.sellPrice)*t;return this.mutateCoins(r,`\u8CA9\u8CE3 ${n.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${n.name} x${t}\uFF0C\u7372\u5F97 +${r} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([n,i])=>{let r=$e[n];!r||!r.sellPrice||i<=0||(r.category==="crop"||r.category==="meat"||r.category==="dish"||r.category==="byproduct")&&(this.addItem("bag",n,-i),e+=this.getSellPriceWithBuff(r.sellPrice)*i,t+=i)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=gi.find(r=>r.id===e);if(!t||this.hasUpgrade(e))return!1;let i=(t.requires?Array.isArray(t.requires)?t.requires:[t.requires]:[]).filter(r=>!this.hasUpgrade(r));if(i.length>0){let r=i.map(o=>gi.find(l=>l.id===o)?.name||o).join("\u3001");return this.toast(`\u{1F512} \u9700\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF1A${r}`),!1}return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),e.startsWith("tent_lv")&&!this.camp.lastTentClaimAt&&(this.camp.lastTentClaimAt=Date.now()),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}saveCampLayout(e){this.camp.campLayout=e&&typeof e=="object"?JSON.parse(JSON.stringify(e)):null,this.persist("\u8ABF\u6574\u71DF\u5730\u914D\u7F6E")}resetCampLayout(){this.camp.campLayout=null,this.persist("\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}getUnlockedForestCount(){return this.hasUpgrade("forest_9")?9:this.hasUpgrade("forest_6")?6:4}isForestPlotUnlocked(e){return e>=0&&e<this.getUnlockedForestCount()}getForestProgress(e,t=Date.now()){if(!e||!e.treeId||!Tt[e.treeId])return{state:"empty",pct:0,remSec:0};let i=Tt[e.treeId].growSec*(e.watered?.8:1),r=Math.max(0,(t-e.plantedAt)/1e3),o=Math.min(1,r/i);return{state:o>=1?"ready":"growing",pct:o,remSec:Math.max(0,i-r),effectiveGrowSec:i}}plantTree(e,t){if(!this.isForestPlotUnlocked(e))return!1;let n=this.camp.forestPlots[e],i=Tt[t];if(!n||n.treeId||!i)return!1;let r=`seedling_${i.id}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice>0){if(this.coins<i.seedPrice)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.seedPrice.toLocaleString()} \u5E63\u8CFC\u8CB7${i.seedlingName}`),!1;this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7${i.seedlingName}`)}return n.treeId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u6797\u5834\u683D\u7A2E\uFF1A${i.name}`),!0}waterForestPlot(e){let t=this.camp.forestPlots[e];return!t||!t.treeId||t.watered?!1:(t.watered=!0,this.persist("\u6797\u5834\u6F86\u6C34"),!0)}chopForestPlot(e,t=!1){let n=this.camp.forestPlots[e];if(!n||!n.treeId||this.getForestProgress(n).state!=="ready")return!1;let r=Tt[n.treeId];return this.addItem("bag",r.woodId,r.woodQty),n.treeId=null,n.plantedAt=0,n.watered=!1,t||(this.persist(`\u780D\u4F10${r.name}`),this.toast(`\u{1FA93} \u780D\u4F10\u5B8C\u6210\uFF01\u7372\u5F97 ${r.woodIcon} ${r.woodName} \xD7${r.woodQty}`)),!0}transplantForestPlot(e){let t=this.camp.forestPlots[e];if(!t||!t.treeId||this.getForestProgress(t).state!=="ready")return!1;let i=Tt[t.treeId];return this.addItem("bag",i.decorId,1),t.treeId=null,t.plantedAt=0,t.watered=!1,this.persist(`\u79FB\u690D\u88DD\u98FE\u6A39\uFF1A${i.decorName}`),this.toast(`\u{1F332} \u5DF2\u79FB\u690D\u300C${i.decorName}\u300D\u9032\u80CC\u5305\uFF0C\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u64FA\u653E\uFF01`),!0}chopAllForestReady(){let e=0,t=Date.now();for(let n=0;n<9;n++){if(!this.isForestPlotUnlocked(n))continue;let i=this.camp.forestPlots[n];i&&i.treeId&&this.getForestProgress(i,t).state==="ready"&&this.chopForestPlot(n,!0)&&e++}return e>0?(this.persist(`\u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728`),this.toast(`\u{1FA93} \u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728\uFF0C\u6728\u6750\u5DF2\u5B58\u5165\u80CC\u5305\uFF01`)):this.toast("\u{1F332} \u76EE\u524D\u6C92\u6709\u6210\u719F\u7684\u6A39\u6728\u53EF\u780D\u4F10"),e}chopNativePine(){this.addItem("bag","wood_pine",2),this.toast("\u{1FA93} \u5DF2\u780D\u9664\u677E\u6A39\uFF01\u7372\u5F97 \u{1FAB5} \u677E\u6728\u539F\u6728 \xD72")}canCraftFurniture(e){return!e||!e.ingredients?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}craftFurniture(e){let t=Ds.find(n=>n.id===e);return t?this.canCraftFurniture(t)?(Object.entries(t.ingredients).forEach(([n,i])=>{this.consumeItem(n,i)}),this.addItem("bag",t.id,1),this.persist(`\u88FD\u4F5C\u5BB6\u5177\uFF1A${t.name}`),this.toast(`\u{1F528} \u6210\u529F\u88FD\u4F5C\u300C${t.icon} ${t.name}\u300D\uFF01\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u6216\u5E33\u7BF7\u5167\u64FA\u653E`),!0):(this.toast("\u{1FAB5} \u6750\u6599\u4E0D\u8DB3\uFF01\u8ACB\u5148\u53BB\u6797\u5834\u780D\u4F10\u6728\u6750\u6216\u7267\u5834\u63A1\u96C6\u7F8A\u6BDB"),!1):!1}placeDecorTree(e,t,n,i=0){let r=$e[e],o=!!(r&&r.category==="decor_tree"&&Tt[r.treeId]),l=!!(r&&(r.category==="craft_furn"||r.category==="shop_furn")&&r.furnId);if(!o&&!l)return null;if((this.camp.placedDecors||[]).length>=50)return this.toast("\u26A0\uFE0F \u5CF6\u4E0A\u88DD\u98FE\u7269\u8207\u5BB6\u5177\u5DF2\u9054\u4E0A\u9650\uFF0850 \u4EF6\uFF09\uFF0C\u8ACB\u5148\u6536\u8D77\u90E8\u5206\u64FA\u8A2D"),null;if(this.getTotalItemCount(e)<=0)return this.toast(`\u80CC\u5305\u6C92\u6709\u300C${r.name}\u300D`),null;this.consumeItem(e,1);let a={uid:`${o?"decor":"cfurn"}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,itemId:e,...o?{treeId:r.treeId}:{furnId:r.furnId},x:Math.round(t*100)/100,z:Math.round(n*100)/100,rot:Math.round(i*1e3)/1e3};return Array.isArray(this.camp.placedDecors)||(this.camp.placedDecors=[]),this.camp.placedDecors.push(a),this.persist(`\u64FA\u653E\u88DD\u98FE\uFF1A${r.name}`),a}updateDecorTreeTransform(e,t,n,i){let r=(this.camp.placedDecors||[]).find(o=>o.uid===e);return r?(r.x=Math.round(t*100)/100,r.z=Math.round(n*100)/100,r.rot=Math.round(i*1e3)/1e3,this.persist("\u8ABF\u6574\u88DD\u98FE\u7269\u4F4D\u7F6E"),!0):!1}storeDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(i=>i.uid===e);if(t<0)return!1;let n=this.camp.placedDecors[t];return this.camp.placedDecors.splice(t,1),this.addItem("bag",n.itemId,1),this.persist(`\u6536\u56DE\u64FA\u8A2D\uFF1A${$e[n.itemId]?.name||"\u88DD\u98FE\u7269"}`),this.toast(`\u{1F4E6} \u5DF2\u5C07\u300C${$e[n.itemId]?.name||"\u88DD\u98FE\u7269"}\u300D\u6536\u56DE\u80CC\u5305`),!0}chopDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.placedDecors[t],i=Tt[n.treeId];return this.camp.placedDecors.splice(t,1),i&&(this.addItem("bag",i.woodId,i.woodQty),this.persist(`\u780D\u4F10\u88DD\u98FE\u6A39\uFF1A${i.name}`),this.toast(`\u{1FA93} \u5DF2\u780D\u9664\uFF01\u7372\u5F97 ${i.woodIcon} ${i.woodName} \xD7${i.woodQty}`)),!0}};var _d={type:"change"},sc={type:"start"},Md={type:"end"},na=new Zn,wd=new Jt,r0=Math.cos(70*dt.DEG2RAD),ia=class extends Nn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$t.ROTATE,MIDDLE:$t.DOLLY,RIGHT:$t.PAN},this.touches={ONE:on.ROTATE,TWO:on.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(V){V.addEventListener("keydown",K),this._domElementKeyEvents=V},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",K),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(_d),n.update(),r=i.NONE},this.update=(function(){let V=new L,Ae=new dn().setFromUnitVectors(e.up,new L(0,1,0)),Oe=Ae.clone().invert(),Ve=new L,oe=new dn,it=new L,rt=2*Math.PI;return function(an=null){let tn=n.object.position;V.copy(tn).sub(n.target),V.applyQuaternion(Ae),l.setFromVector3(V),n.autoRotate&&r===i.NONE&&N(A(an)),n.enableDamping?(l.theta+=h.theta*n.dampingFactor,l.phi+=h.phi*n.dampingFactor):(l.theta+=h.theta,l.phi+=h.phi);let At=n.minAzimuthAngle,Ct=n.maxAzimuthAngle;isFinite(At)&&isFinite(Ct)&&(At<-Math.PI?At+=rt:At>Math.PI&&(At-=rt),Ct<-Math.PI?Ct+=rt:Ct>Math.PI&&(Ct-=rt),At<=Ct?l.theta=Math.max(At,Math.min(Ct,l.theta)):l.theta=l.theta>(At+Ct)/2?Math.max(At,l.theta):Math.min(Ct,l.theta)),l.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,l.phi)),l.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(c,n.dampingFactor):n.target.add(c),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&v||n.object.isOrthographicCamera?l.radius=O(l.radius):l.radius=O(l.radius*a),V.setFromSpherical(l),V.applyQuaternion(Oe),tn.copy(n.target).add(V),n.object.lookAt(n.target),n.enableDamping===!0?(h.theta*=1-n.dampingFactor,h.phi*=1-n.dampingFactor,c.multiplyScalar(1-n.dampingFactor)):(h.set(0,0,0),c.set(0,0,0));let On=!1;if(n.zoomToCursor&&v){let pn=null;if(n.object.isPerspectiveCamera){let En=V.length();pn=O(En*a);let An=En-pn;n.object.position.addScaledVector(x,An),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let En=new L(_.x,_.y,0);En.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/a)),n.object.updateProjectionMatrix(),On=!0;let An=new L(_.x,_.y,0);An.unproject(n.object),n.object.position.sub(An).add(En),n.object.updateMatrixWorld(),pn=V.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;pn!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(pn).add(n.object.position):(na.origin.copy(n.object.position),na.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(na.direction))<r0?e.lookAt(n.target):(wd.setFromNormalAndCoplanarPoint(n.object.up,n.target),na.intersectPlane(wd,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/a)),n.object.updateProjectionMatrix(),On=!0);return a=1,v=!1,On||Ve.distanceToSquared(n.object.position)>o||8*(1-oe.dot(n.object.quaternion))>o||it.distanceToSquared(n.target)>0?(n.dispatchEvent(_d),Ve.copy(n.object.position),oe.copy(n.object.quaternion),it.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",ge),n.domElement.removeEventListener("pointerdown",me),n.domElement.removeEventListener("pointercancel",Re),n.domElement.removeEventListener("wheel",Ue),n.domElement.removeEventListener("pointermove",Se),n.domElement.removeEventListener("pointerup",Re),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",K),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,o=1e-6,l=new vr,h=new vr,a=1,c=new L,d=new Ee,p=new Ee,u=new Ee,f=new Ee,y=new Ee,m=new Ee,M=new Ee,g=new Ee,E=new Ee,x=new L,_=new Ee,v=!1,b=[],R={};function A(V){return V!==null?2*Math.PI/60*n.autoRotateSpeed*V:2*Math.PI/60/60*n.autoRotateSpeed}function C(V){let Ae=Math.abs(V)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*Ae)}function N(V){h.theta-=V}function T(V){h.phi-=V}let D=(function(){let V=new L;return function(Oe,Ve){V.setFromMatrixColumn(Ve,0),V.multiplyScalar(-Oe),c.add(V)}})(),U=(function(){let V=new L;return function(Oe,Ve){n.screenSpacePanning===!0?V.setFromMatrixColumn(Ve,1):(V.setFromMatrixColumn(Ve,0),V.crossVectors(n.object.up,V)),V.multiplyScalar(Oe),c.add(V)}})(),B=(function(){let V=new L;return function(Oe,Ve){let oe=n.domElement;if(n.object.isPerspectiveCamera){let it=n.object.position;V.copy(it).sub(n.target);let rt=V.length();rt*=Math.tan(n.object.fov/2*Math.PI/180),D(2*Oe*rt/oe.clientHeight,n.object.matrix),U(2*Ve*rt/oe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(D(Oe*(n.object.right-n.object.left)/n.object.zoom/oe.clientWidth,n.object.matrix),U(Ve*(n.object.top-n.object.bottom)/n.object.zoom/oe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function J(V){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?a/=V:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(V){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?a*=V:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function W(V,Ae){if(!n.zoomToCursor)return;v=!0;let Oe=n.domElement.getBoundingClientRect(),Ve=V-Oe.left,oe=Ae-Oe.top,it=Oe.width,rt=Oe.height;_.x=Ve/it*2-1,_.y=-(oe/rt)*2+1,x.set(_.x,_.y,1).unproject(n.object).sub(n.object.position).normalize()}function O(V){return Math.max(n.minDistance,Math.min(n.maxDistance,V))}function z(V){d.set(V.clientX,V.clientY)}function q(V){W(V.clientX,V.clientX),M.set(V.clientX,V.clientY)}function ye(V){f.set(V.clientX,V.clientY)}function H(V){p.set(V.clientX,V.clientY),u.subVectors(p,d).multiplyScalar(n.rotateSpeed);let Ae=n.domElement;N(2*Math.PI*u.x/Ae.clientHeight),T(2*Math.PI*u.y/Ae.clientHeight),d.copy(p),n.update()}function I(V){g.set(V.clientX,V.clientY),E.subVectors(g,M),E.y>0?J(C(E.y)):E.y<0&&Y(C(E.y)),M.copy(g),n.update()}function X(V){y.set(V.clientX,V.clientY),m.subVectors(y,f).multiplyScalar(n.panSpeed),B(m.x,m.y),f.copy(y),n.update()}function ce(V){W(V.clientX,V.clientY),V.deltaY<0?Y(C(V.deltaY)):V.deltaY>0&&J(C(V.deltaY)),n.update()}function F(V){let Ae=!1;switch(V.code){case n.keys.UP:V.ctrlKey||V.metaKey||V.shiftKey?T(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(0,n.keyPanSpeed),Ae=!0;break;case n.keys.BOTTOM:V.ctrlKey||V.metaKey||V.shiftKey?T(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(0,-n.keyPanSpeed),Ae=!0;break;case n.keys.LEFT:V.ctrlKey||V.metaKey||V.shiftKey?N(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(n.keyPanSpeed,0),Ae=!0;break;case n.keys.RIGHT:V.ctrlKey||V.metaKey||V.shiftKey?N(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):B(-n.keyPanSpeed,0),Ae=!0;break}Ae&&(V.preventDefault(),n.update())}function ae(V){if(b.length===1)d.set(V.pageX,V.pageY);else{let Ae=lt(V),Oe=.5*(V.pageX+Ae.x),Ve=.5*(V.pageY+Ae.y);d.set(Oe,Ve)}}function j(V){if(b.length===1)f.set(V.pageX,V.pageY);else{let Ae=lt(V),Oe=.5*(V.pageX+Ae.x),Ve=.5*(V.pageY+Ae.y);f.set(Oe,Ve)}}function $(V){let Ae=lt(V),Oe=V.pageX-Ae.x,Ve=V.pageY-Ae.y,oe=Math.sqrt(Oe*Oe+Ve*Ve);M.set(0,oe)}function re(V){n.enableZoom&&$(V),n.enablePan&&j(V)}function fe(V){n.enableZoom&&$(V),n.enableRotate&&ae(V)}function ie(V){if(b.length==1)p.set(V.pageX,V.pageY);else{let Oe=lt(V),Ve=.5*(V.pageX+Oe.x),oe=.5*(V.pageY+Oe.y);p.set(Ve,oe)}u.subVectors(p,d).multiplyScalar(n.rotateSpeed);let Ae=n.domElement;N(2*Math.PI*u.x/Ae.clientHeight),T(2*Math.PI*u.y/Ae.clientHeight),d.copy(p)}function P(V){if(b.length===1)y.set(V.pageX,V.pageY);else{let Ae=lt(V),Oe=.5*(V.pageX+Ae.x),Ve=.5*(V.pageY+Ae.y);y.set(Oe,Ve)}m.subVectors(y,f).multiplyScalar(n.panSpeed),B(m.x,m.y),f.copy(y)}function de(V){let Ae=lt(V),Oe=V.pageX-Ae.x,Ve=V.pageY-Ae.y,oe=Math.sqrt(Oe*Oe+Ve*Ve);g.set(0,oe),E.set(0,Math.pow(g.y/M.y,n.zoomSpeed)),J(E.y),M.copy(g);let it=(V.pageX+Ae.x)*.5,rt=(V.pageY+Ae.y)*.5;W(it,rt)}function te(V){n.enableZoom&&de(V),n.enablePan&&P(V)}function ne(V){n.enableZoom&&de(V),n.enableRotate&&ie(V)}function me(V){n.enabled!==!1&&(b.length===0&&(n.domElement.setPointerCapture(V.pointerId),n.domElement.addEventListener("pointermove",Se),n.domElement.addEventListener("pointerup",Re)),_e(V),V.pointerType==="touch"?ve(V):Ie(V))}function Se(V){n.enabled!==!1&&(V.pointerType==="touch"?De(V):Xe(V))}function Re(V){we(V),b.length===0&&(n.domElement.releasePointerCapture(V.pointerId),n.domElement.removeEventListener("pointermove",Se),n.domElement.removeEventListener("pointerup",Re)),n.dispatchEvent(Md),r=i.NONE}function Ie(V){let Ae;switch(V.button){case 0:Ae=n.mouseButtons.LEFT;break;case 1:Ae=n.mouseButtons.MIDDLE;break;case 2:Ae=n.mouseButtons.RIGHT;break;default:Ae=-1}switch(Ae){case $t.DOLLY:if(n.enableZoom===!1)return;q(V),r=i.DOLLY;break;case $t.ROTATE:if(V.ctrlKey||V.metaKey||V.shiftKey){if(n.enablePan===!1)return;ye(V),r=i.PAN}else{if(n.enableRotate===!1)return;z(V),r=i.ROTATE}break;case $t.PAN:if(V.ctrlKey||V.metaKey||V.shiftKey){if(n.enableRotate===!1)return;z(V),r=i.ROTATE}else{if(n.enablePan===!1)return;ye(V),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(sc)}function Xe(V){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;H(V);break;case i.DOLLY:if(n.enableZoom===!1)return;I(V);break;case i.PAN:if(n.enablePan===!1)return;X(V);break}}function Ue(V){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(V.preventDefault(),n.dispatchEvent(sc),ce(V),n.dispatchEvent(Md))}function K(V){n.enabled===!1||n.enablePan===!1||F(V)}function ve(V){switch(Et(V),b.length){case 1:switch(n.touches.ONE){case on.ROTATE:if(n.enableRotate===!1)return;ae(V),r=i.TOUCH_ROTATE;break;case on.PAN:if(n.enablePan===!1)return;j(V),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case on.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;re(V),r=i.TOUCH_DOLLY_PAN;break;case on.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;fe(V),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(sc)}function De(V){switch(Et(V),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;ie(V),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;P(V),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;te(V),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ne(V),n.update();break;default:r=i.NONE}}function ge(V){n.enabled!==!1&&V.preventDefault()}function _e(V){b.push(V.pointerId)}function we(V){delete R[V.pointerId];for(let Ae=0;Ae<b.length;Ae++)if(b[Ae]==V.pointerId){b.splice(Ae,1);return}}function Et(V){let Ae=R[V.pointerId];Ae===void 0&&(Ae=new Ee,R[V.pointerId]=Ae),Ae.set(V.pageX,V.pageY)}function lt(V){let Ae=V.pointerId===b[0]?b[1]:b[0];return R[Ae]}n.domElement.addEventListener("contextmenu",ge),n.domElement.addEventListener("pointerdown",me),n.domElement.addEventListener("pointercancel",Re),n.domElement.addEventListener("wheel",Ue,{passive:!1}),this.update()}};var o0={2025:[1,29],2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],2031:[1,23],2032:[2,11],2033:[1,31],2034:[2,19],2035:[2,8]},a0={2025:[10,6],2026:[9,25],2027:[9,15],2028:[10,3],2029:[9,22],2030:[9,12],2031:[10,1],2032:[9,19],2033:[9,8],2034:[9,27],2035:[9,16]},Us={christmas:{id:"christmas",label:"\u{1F384} \u8056\u8A95\u51AC\u96EA\u5B63"},lunar_new_year:{id:"lunar_new_year",label:"\u{1F3EE} \u8FB2\u66C6\u6625\u7BC0"},halloween:{id:"halloween",label:"\u{1F383} \u842C\u8056\u591C"},mid_autumn:{id:"mid_autumn",label:"\u{1F315} \u4E2D\u79CB\u4F73\u7BC0"}};function Ns(s,e,t,n,i=10){let r=Date.UTC(s.getFullYear(),s.getMonth(),s.getDate()),o=Date.UTC(e,t-1,n);return Math.abs(r-o)/864e5<=i}function bd(s=new Date){try{if(typeof window<"u"){let n=[];try{window.location&&window.location.search&&n.push(window.location.search)}catch{}try{window.parent&&window.parent!==window&&window.parent.location&&window.parent.location.search&&n.push(window.parent.location.search)}catch{}try{window.top&&window.top!==window&&window.top.location&&window.top.location.search&&n.push(window.top.location.search)}catch{}for(let i of n){let r=new URLSearchParams(i).get("festival");if(r==="none")return null;if(r&&Us[r])return Us[r]}}}catch{}let e=s.getFullYear();if(Ns(s,e,12,25,10)||Ns(s,e-1,12,25,10)||Ns(s,e+1,12,25,10))return Us.christmas;for(let n of[e-1,e,e+1]){let i=o0[n];if(i&&Ns(s,n,i[0],i[1],10))return Us.lunar_new_year}let t=a0[e];return t&&Ns(s,e,t[0],t[1],10)?Us.mid_autumn:Ns(s,e,10,31,10)?Us.halloween:null}var Be=(s,e={})=>new Rt({color:s,roughness:e.roughness??.82,metalness:e.metalness??.06,...e}),Gs={craft_chair:{halfW:.42,halfD:.42,radius:.72},craft_bench:{halfW:.78,halfD:.42,radius:.95},craft_fence:{halfW:.65,halfD:.34,radius:.85},craft_carpet:{halfW:1.05,halfD:.82,radius:1.15},craft_table:{halfW:.68,halfD:.68,radius:.92},craft_swing:{halfW:.95,halfD:.62,radius:1.15},craft_gazebo:{halfW:1.25,halfD:1.25,radius:1.55},shop_tv:{halfW:.48,halfD:.36,radius:.72},shop_fridge:{halfW:.42,halfD:.4,radius:.72},shop_gramophone:{halfW:.36,halfD:.36,radius:.62},shop_coffee:{halfW:.38,halfD:.34,radius:.62},shop_arcade:{halfW:.44,halfD:.44,radius:.75},shop_aquarium:{halfW:.68,halfD:.38,radius:.88}};function Wi(s){let e=new Te,t=Be(13935475,{roughness:.82}),n=Be(9263922,{roughness:.8}),i=Be(15902648,{roughness:.78}),r=Be(10312803,{roughness:.82}),o=Be(16710127,{roughness:.94}),l=Be(16020150,{roughness:.9}),h=Be(5086040,{roughness:.85});if(s==="craft_chair"){let a=new ee(.032,.024,.42,8);[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]].forEach(([y,m])=>{let M=new w(a,t);M.position.set(y,.21,m),M.castShadow=!0,e.add(M)});let c=new w(new k(.44,.03,.03),t);c.position.set(0,.14,0);let d=new w(new k(.56,.06,.54),t);d.position.y=.43,d.castShadow=!0;let p=new w(new k(.48,.04,.46),o);p.position.set(0,.475,.01);let u=new ee(.028,.028,.5,8);[-.22,.22].forEach(y=>{let m=new w(u,t);m.position.set(y,.7,-.23),m.castShadow=!0;let M=new w(new ee(.024,.024,.22,8),t);M.position.set(y,.56,.18);let g=new w(new k(.06,.04,.46),t);g.position.set(y,.67,-.02),g.castShadow=!0,e.add(m,M,g)}),[-.1,0,.1].forEach(y=>{let m=new w(new k(.045,.42,.025),t);m.position.set(y,.68,-.23),e.add(m)});let f=new w(new k(.54,.08,.05),t);f.position.set(0,.94,-.23),f.castShadow=!0,e.add(c,d,p,f)}else if(s==="craft_bench"){[-.56,.56].forEach(f=>{let y=new w(new k(.08,.38,.08),t);y.position.set(f,.19,.24),y.castShadow=!0;let m=new w(new k(.08,.78,.08),t);m.position.set(f,.39,-.26),m.castShadow=!0;let M=new w(new k(.09,.05,.58),t);M.position.set(f,.58,-.01),M.castShadow=!0;let g=new w(new k(.06,.2,.06),t);g.position.set(f,.48,.22),e.add(y,m,M,g)});let a=new w(new k(1.26,.07,.56),t);a.position.set(0,.38,0),a.castShadow=!0;let c=new w(new k(1.12,.1,.48),o);c.position.set(0,.46,.02),c.castShadow=!0;let d=new w(new k(.26,.24,.1),l);d.position.set(-.38,.61,-.15),d.rotation.x=-.2,d.rotation.z=.12;let p=new w(new k(.26,.24,.1),Be(16498468,{roughness:.9}));p.position.set(.38,.61,-.15),p.rotation.x=-.2,p.rotation.z=-.12;for(let f=-.45;f<=.46;f+=.15){let y=new w(new k(.06,.36,.03),t);y.position.set(f,.58,-.26),e.add(y)}let u=new w(new k(1.26,.08,.06),t);u.position.set(0,.78,-.26),u.castShadow=!0,e.add(a,c,d,p,u)}else if(s==="craft_fence"){[-.54,.54].forEach(p=>{let u=new w(new k(.1,.56,.48),Be(7029286,{roughness:.85}));u.position.set(p,.28,0),u.castShadow=!0;let f=new w(new k(.13,.05,.52),n);f.position.set(p,.57,0),e.add(u,f)});let a=new w(new k(1.04,.44,.42),n);a.position.y=.24,a.castShadow=!0;let c=new w(new k(1.1,.05,.48),Be(10776904,{roughness:.8}));c.position.y=.47;let d=new w(new k(.96,.06,.34),Be(4927003,{roughness:.95}));d.position.y=.48,e.add(a,c,d),[-.3,0,.3].forEach((p,u)=>{let f=new w(new wt(.19,1),h);f.position.set(p,.62,0),f.castShadow=!0;let y=u===1?Be(16498468):u===0?l:Be(16007006),m=new w(new Pe(.05,8,8),y);m.position.set(p,.78,.05);let M=m.clone();M.position.set(p+.08,.72,-.06),e.add(f,m,M)})}else if(s==="craft_carpet"){let a=new w(new k(1.86,.035,1.4),o);a.position.y=.018,a.receiveShadow=!0;let c=new w(new k(1.66,.04,1.2),Be(14251782,{roughness:.92}));c.position.y=.02;let d=new w(new k(1.42,.044,.96),Be(16096779,{roughness:.92}));d.position.y=.022;let p=new w(new k(.62,.048,.62),o);p.position.y=.025,p.rotation.y=Math.PI/4;let u=new w(new k(.32,.052,.32),l);u.position.y=.027,u.rotation.y=Math.PI/4;for(let f=-.58;f<=.6;f+=.16)[-.97,.97].forEach(y=>{let m=new w(new ee(.014,.014,.1,6),o);m.rotation.z=Math.PI/2,m.position.set(y,.015,f),e.add(m)});e.add(a,c,d,p,u)}else if(s==="craft_table"){let a=new w(new ee(.64,.61,.08,24),n);a.position.y=.66,a.castShadow=!0,a.receiveShadow=!0;let c=new w(new ee(.52,.52,.06,20),Be(7029286));c.position.y=.6;let d=new w(new ee(.11,.15,.5,12),n);d.position.y=.34,d.castShadow=!0;let p=new w(new ee(.18,.18,.06,12),Be(7029286));p.position.y=.12;for(let M=0;M<4;M++){let g=M/4*Math.PI*2+Math.PI/4,E=new w(new k(.1,.08,.36),n);E.position.set(Math.cos(g)*.22,.04,Math.sin(g)*.22),E.rotation.y=-g+Math.PI/2,e.add(E)}let u=new w(new Pe(.1,10,10),Be(3718648,{roughness:.25}));u.scale.set(1,.85,1),u.position.set(-.08,.77,-.04);let f=new w(new Pe(.035,8,8),o);f.position.set(-.08,.86,-.04);let y=new w(new ee(.045,.035,.07,10),o);y.position.set(.18,.735,.12);let m=y.clone();m.position.set(.06,.735,.22),e.add(a,c,d,p,u,f,y,m)}else if(s==="craft_swing"){let a=new ee(.055,.068,1.82,8);[[-.86,-.38],[-.86,.38],[.86,-.38],[.86,.38]].forEach(([m,M])=>{let g=new w(a,r);g.position.set(m,.88,M),g.rotation.z=m<0?-.12:.12,g.rotation.x=M<0?.18:-.18,g.castShadow=!0,e.add(g)}),[-.78,.78].forEach(m=>{let M=new w(new k(.06,.06,.65),r);M.position.set(m,.42,0),e.add(M)});let c=new w(new ee(.06,.06,1.92,8),r);c.rotation.z=Math.PI/2,c.position.y=1.72,c.castShadow=!0;let d=new w(new k(1.78,.06,.88),i);d.position.set(0,1.84,0),d.rotation.x=.08,d.castShadow=!0;let p=new w(new k(1.08,.07,.48),i);p.position.y=.5,p.castShadow=!0;let u=new w(new k(1.08,.36,.06),i);u.position.set(0,.68,-.22),u.rotation.x=-.12;let f=new w(new k(.98,.08,.4),o);f.position.set(0,.56,.02);let y=new ee(.018,.018,1.18,6);[[-.46,-.16],[-.46,.16],[.46,-.16],[.46,.16]].forEach(([m,M])=>{let g=new w(y,Be(15197668));g.position.set(m,1.12,M*.5),e.add(g)}),e.add(c,d,p,u,f)}else if(s==="craft_gazebo"){let a=new w(new ee(1.22,1.28,.14,8),n);a.position.y=.07,a.receiveShadow=!0,a.castShadow=!0;let c=new w(new k(.7,.08,.24),Be(10776904));c.position.set(0,.04,1.24),e.add(a,c);let d=new ee(.065,.075,1.68,8);for(let M=0;M<4;M++){let g=M/4*Math.PI*2+Math.PI/4,E=new w(d,r);E.position.set(Math.cos(g)*.9,.92,Math.sin(g)*.9),E.castShadow=!0,e.add(E)}[[0,-.92,0],[-.92,0,Math.PI/2],[.92,0,Math.PI/2]].forEach(([M,g,E])=>{let x=new w(new k(1.18,.06,.06),r);x.position.set(M,.56,g),x.rotation.y=E;let _=new w(new k(1.18,.04,.04),n);_.position.set(M,.28,g),_.rotation.y=E,e.add(x,_)});let p=new w(new Qe(1.48,.56,8),i);p.position.y=1.98,p.castShadow=!0;let u=new w(new Qe(.95,.48,8),Be(16020150,{roughness:.72}));u.position.y=2.34,u.castShadow=!0;let f=new w(new Pe(.1,10,10),Be(16498468,{metalness:.65}));f.position.y=2.62;let y=new w(new ee(.11,.11,.22,8),Be(16707722,{emissive:16096779,emissiveIntensity:.95}));y.position.y=1.56;let m=new w(new ee(.92,.95,.2,8,1,!0),o);m.position.y=1.66,e.add(p,u,f,y,m)}else if(s==="shop_tv"){[[-.36,-.2],[.36,-.2],[-.36,.2],[.36,.2]].forEach(([E,x])=>{let _=new w(new ee(.025,.018,.14,8),n);_.position.set(E,.07,x),e.add(_)});let a=new w(new k(.86,.22,.48),n);a.position.y=.25,a.castShadow=!0;let c=new w(new k(.76,.1,.44),Be(4137748));c.position.set(0,.24,.03);let d=new w(new k(.78,.56,.44),Be(8138002,{roughness:.65}));d.position.y=.64,d.castShadow=!0;let p=new w(new k(.54,.44,.04),Be(1976635,{roughness:.4}));p.position.set(-.08,.64,.21);let u=new w(new k(.46,.36,.05),Be(165063,{emissive:3718648,emissiveIntensity:.8,roughness:.15}));u.position.set(-.08,.64,.215);for(let E=.48;E<=.56;E+=.04){let x=new w(new k(.12,.015,.02),Be(4528643));x.position.set(.28,E,.22),e.add(x)}let f=new w(new ee(.042,.042,.04,10),Be(16498468,{metalness:.7}));f.rotation.x=Math.PI/2,f.position.set(.28,.76,.22);let y=f.clone();y.position.y=.65;let m=new w(new ee(.05,.06,.04,8),Be(3359061));m.position.set(0,.94,0);let M=new w(new ee(.01,.012,.46,6),Be(14870768,{metalness:.85}));M.position.set(-.12,1.12,0),M.rotation.z=.5;let g=M.clone();g.position.x=.12,g.rotation.z=-.5,e.add(a,c,d,p,u,f,y,m,M,g)}else if(s==="shop_fridge"){let a=Be(7268279,{roughness:.32,metalness:.18}),c=Be(14870768,{metalness:.8,roughness:.2});[[-.26,-.22],[.26,-.22],[-.26,.22],[.26,.22]].forEach(([E,x])=>{let _=new w(new ee(.035,.03,.08,8),c);_.position.set(E,.04,x),e.add(_)});let d=new w(new k(.7,1.24,.6),a);d.position.y=.7,d.castShadow=!0;let p=new w(new k(.66,.36,.05),a);p.position.set(0,1.11,.31);let u=new w(new k(.66,.78,.05),a);u.position.set(0,.5,.31);let f=new w(new k(.16,.03,.02),c);f.position.set(0,1.21,.34);let y=new w(new k(.04,.2,.06),c);y.position.set(-.22,1.1,.36);let m=new w(new k(.04,.32,.06),c);m.position.set(-.22,.68,.36);let M=new w(new k(.11,.11,.01),Be(16707722));M.position.set(.14,.72,.34),M.rotation.z=.08;let g=new w(new Pe(.022,8,8),Be(15680580));g.position.set(.14,.76,.345),e.add(d,p,u,f,y,m,M,g)}else if(s==="shop_gramophone"){let a=Be(7153687,{roughness:.55}),c=Be(16498468,{metalness:.82,roughness:.22}),d=new w(new k(.58,.28,.58),a);d.position.y=.14,d.castShadow=!0;let p=new w(new k(.62,.04,.62),n);p.position.y=.29;let u=new w(new ee(.22,.22,.02,20),c);u.position.y=.32;let f=new w(new ee(.2,.2,.018,20),Be(988970,{roughness:.25}));f.position.y=.335;let y=new w(new ee(.065,.065,.02,14),Be(14427686));y.position.y=.338;let m=new w(new k(.12,.02,.02),c);m.position.set(.32,.16,0);let M=new w(new k(.18,.018,.02),c);M.position.set(.12,.37,-.1),M.rotation.y=.5;let g=new w(new ee(.032,.045,.34,10),c);g.position.set(-.16,.48,-.16);let E=new w(new Qe(.28,.42,8,1,!0),Be(16096779,{metalness:.8,roughness:.22,side:Gn}));E.position.set(-.01,.74,-.01),E.rotation.x=Math.PI*.62,E.rotation.z=-.35,e.add(d,p,u,f,y,m,M,g,E)}else if(s==="shop_coffee"){let a=Be(14870768,{metalness:.82,roughness:.2}),c=Be(1976635,{metalness:.55,roughness:.35}),d=Be(12131356,{metalness:.25,roughness:.32}),p=Be(4137748,{roughness:.45}),u=new w(new k(.76,.46,.58),n);u.position.y=.23,u.castShadow=!0,u.receiveShadow=!0;let f=new w(new k(.8,.05,.62),Be(6044193,{roughness:.72}));f.position.y=.47,f.castShadow=!0;let y=new w(new k(.58,.44,.22),d);y.position.set(0,.71,-.09),y.castShadow=!0;let m=new w(new k(.58,.06,.24),a);m.position.set(0,.52,.12),m.castShadow=!0;let M=new w(new k(.52,.015,.18),c);M.position.set(0,.555,.12);let g=new w(new k(.6,.14,.4),a);g.position.set(0,.9,0),g.castShadow=!0;let E=new w(new k(.56,.05,.36),d);E.position.set(0,.98,0);let x=new w(new k(.54,.025,.02),a);x.position.set(0,1.03,.16),[-.14,.14].forEach(C=>{let N=new w(new ee(.06,.06,.05,12),a);N.position.set(C,.81,.1);let T=new w(new ee(.055,.045,.04,12),c);T.position.set(C,.77,.1);let D=new w(new ee(.016,.022,.14,8),c);D.rotation.x=Math.PI/2,D.position.set(C,.77,.19);let U=new w(new ee(.048,.036,.08,10),o);U.position.set(C,.6,.11);let B=new w(new ee(.04,.04,.01,10),p);B.position.set(C,.64,.11),e.add(N,T,D,U,B)});let _=new w(new ee(.05,.05,.02,14),Be(16498468,{metalness:.75}));_.rotation.x=Math.PI/2,_.position.set(0,.9,.205);let v=new w(new ee(.038,.038,.024,14),o);v.rotation.x=Math.PI/2,v.position.set(0,.9,.207);let b=new w(new ee(.01,.01,.2,8),a);b.position.set(.25,.73,.14),b.rotation.z=-.35,b.rotation.x=.2;let R=new w(new ee(.085,.045,.16,12),Be(7877903,{transparent:!0,opacity:.85,roughness:.25}));R.position.set(-.18,1.08,-.06);let A=new w(new ee(.09,.09,.02,12),c);A.position.set(-.18,1.17,-.06),e.add(u,f,y,m,M,g,E,x,_,v,b,R,A)}else if(s==="shop_arcade"){let a=Be(1973067,{roughness:.45}),c=Be(16007006,{roughness:.4}),d=new w(new k(.7,.78,.64),a);d.position.set(0,.39,-.02),d.castShadow=!0;let p=new w(new k(.38,.36,.04),Be(3359061,{metalness:.6}));p.position.set(0,.36,.31),[-.08,.08].forEach(M=>{let g=new w(new k(.06,.08,.02),Be(16347926,{emissive:15357964,emissiveIntensity:.7}));g.position.set(M,.4,.33),e.add(g)});let u=new w(new k(.74,.1,.34),Be(3223169,{roughness:.4}));u.position.set(0,.8,.18),u.rotation.x=.14,u.castShadow=!0,[-.2,.12].forEach(M=>{let g=new w(new ee(.016,.016,.09,6),Be(14870768,{metalness:.8}));g.position.set(M,.89,.2);let E=new w(new Pe(.036,8,8),Be(M<0?15680580:3900150));E.position.set(M,.94,.2),e.add(g,E)}),[2278750,16436245,15680580].forEach((M,g)=>{let E=new w(new ee(.022,.022,.025,8),Be(M,{emissive:M,emissiveIntensity:.3}));E.position.set(-.04+g*.055,.86,.24),e.add(E)});let f=new w(new k(.7,.68,.46),a);f.position.set(0,1.12,-.1),f.castShadow=!0,[-.36,.36].forEach(M=>{let g=new w(new k(.03,1.44,.04),c);g.position.set(M,.74,.29),e.add(g)});let y=new w(new k(.54,.42,.04),Be(132631,{emissive:15485081,emissiveIntensity:.85,roughness:.18}));y.position.set(0,1.12,.13),y.rotation.x=-.16;let m=new w(new k(.68,.16,.14),Be(16436245,{emissive:16096779,emissiveIntensity:.75}));m.position.set(0,1.44,.18),m.rotation.x=.2,e.add(d,p,u,f,y,m)}else if(s==="shop_aquarium"){let a=Be(14870768,{metalness:.75}),c=new w(new k(1.2,.5,.6),n);c.position.y=.25,c.castShadow=!0,c.receiveShadow=!0,[-.28,.28].forEach(x=>{let _=new w(new k(.5,.4,.04),Be(7029286));_.position.set(x,.25,.3);let v=new w(new Pe(.025,8,8),a);v.position.set(x+(x<0?.18:-.18),.26,.33),e.add(_,v)});let d=new w(new k(1.08,.08,.48),Be(16639626,{roughness:.95}));d.position.y=.54;let p=new w(new wt(.14,0),Be(6583435));p.position.set(.24,.62,-.04);let u=new w(new wt(.12,0),l);u.position.set(-.32,.64,.04);let f=new w(new Qe(.08,.22,6),Be(11032055));f.position.set(-.14,.66,-.08);let y=new w(new ee(.02,.03,.36,6),h);y.position.set(.38,.72,.06),y.rotation.z=.15;let m=new w(new k(1.14,.72,.54),Be(165063,{emissive:959977,emissiveIntensity:.38,transparent:!0,opacity:.55,roughness:.12}));m.position.y=.88;let M=(x,_,v,b)=>{let R=new Te,A=new w(new Pe(.065,8,8),Be(b,{emissive:b,emissiveIntensity:.3}));A.scale.set(1.45,.85,.6);let C=new w(new Qe(.045,.07,4),Be(b));return C.rotation.z=-Math.PI/2,C.position.x=-.1,R.add(A,C),R.position.set(x,_,v),R},g=new w(new k(1.18,.07,.58),Be(988970));g.position.y=1.26;let E=new w(new k(.9,.02,.18),Be(12248829,{emissive:8246268,emissiveIntensity:.9}));E.position.y=1.22,e.add(c,d,p,u,f,y,m,M(-.08,.94,.06,16347926),M(.22,.84,-.04,16436245),M(-.28,1.02,-.06,3718648),g,E)}return e}function ji(s,e=1,t=1){let n=document.createElement("canvas");n.width=256,n.height=256,s(n.getContext("2d"),256);let i=new Oi(n);return i.wrapS=i.wrapT=pi,i.repeat.set(e,t),i.colorSpace=Mt,i}var ze=(s,e={})=>new Rt({color:s,roughness:e.roughness??.84,metalness:e.metalness??.05,...e});function Td(s){let e=new Te;e.position.set(1.2,0,-11);let t=(a=.72,c=.68,d=5387035)=>{let p=new Te,u=ze(d,{roughness:.85}),f=new w(new k(a,c,.1),u),y=new w(new k(a-.14,c-.14,.12),ze(1981023,{emissive:16498468,emissiveIntensity:.85,roughness:.25})),m=new w(new k(a-.1,.05,.13),u),M=new w(new k(.05,c-.1,.13),u);return p.add(f,y,m,M),p},n=(a=16498468,c=16096779)=>{let d=new Te,p=new w(new ee(.06,.11,.06,6),ze(3359061,{metalness:.6}));p.position.y=.11;let u=new w(new ee(.08,.07,.16,6),ze(a,{emissive:c,emissiveIntensity:1.5,roughness:.2}));return d.add(p,u),d},i=new Te;{let a=ze(15786436,{roughness:.9,side:Gn}),c=ze(14205851,{roughness:.9}),d=ze(8146219,{roughness:.85}),p=new w(new k(3.2,.14,3.2),ze(9263922,{roughness:.88}));p.position.y=.07,p.receiveShadow=!0;let u=new Qn;u.moveTo(-1.25,0),u.lineTo(1.25,0),u.lineTo(0,1.85),u.closePath();let f=new mi(u,{depth:2.5,bevelEnabled:!1});f.translate(0,.12,-1.25);let y=new w(f,a);y.castShadow=!0,y.receiveShadow=!0;let m=new w(new ee(.045,.045,2.85,8),d);m.rotation.x=Math.PI/2,m.position.set(0,1.98,0);let M=new w(new ee(.04,.05,1.95,8),d);M.position.set(0,1.04,1.32);let g=new w(new Qe(.55,1.28,3),ze(1976635,{roughness:.95}));g.scale.set(.95,1,.15),g.position.set(0,.76,1.24);let E=new w(new ee(.11,.13,1.15,8),c);E.position.set(-.46,.7,1.28),E.rotation.z=-.35;let x=E.clone();x.position.x=.46,x.rotation.z=.35;let _=n(6220500,1357990);_.position.set(0,1.7,1.38);let v=new w(new k(.46,.38,.46),d);v.position.set(1.38,.31,.55),v.castShadow=!0,i.add(p,y,m,M,g,E,x,_,v)}let r=new Te;{let a=ze(15918799,{roughness:.9}),c=ze(5401919,{roughness:.85,side:Gn}),d=ze(14337699,{roughness:.9}),p=ze(7029286,{roughness:.85}),u=new w(new k(3.2,.14,3.4),ze(9263922,{roughness:.85}));u.position.set(0,.07,.16),u.receiveShadow=!0,u.castShadow=!0;let f=new Qn;f.moveTo(-1.38,0),f.lineTo(1.38,0),f.lineTo(1.18,.82),f.lineTo(0,2.02),f.lineTo(-1.18,.82),f.closePath();let y=new mi(f,{depth:2.35,bevelEnabled:!1});y.translate(0,.14,-1.35);let m=new w(y,a);m.castShadow=!0,m.receiveShadow=!0;let M=new w(new k(1.75,.06,3.25),c);M.position.set(-.72,1.6,.12),M.rotation.z=.78,M.castShadow=!0;let g=new w(new k(1.75,.06,3.25),c);g.position.set(.72,1.6,.12),g.rotation.z=-.78,g.castShadow=!0;let E=new w(new ee(.045,.045,3.35,8),p);E.rotation.x=Math.PI/2,E.position.set(0,2.22,.12);let x=new w(new ee(.04,.045,2.15,8),p);x.position.set(0,1.16,1.68);let _=new w(new k(.76,1.25,.08),ze(1976635,{roughness:.95}));_.position.set(0,.78,1);let v=new w(new ee(.11,.13,1.25,8),d);v.position.set(-.46,.78,1.05),v.rotation.z=-.18;let b=v.clone();b.position.x=.46,b.rotation.z=.18;let R=n();R.position.set(0,1.93,1.56),r.add(u,m,M,g,E,x,_,v,b,R),[-1.12,1.12].forEach(A=>{let C=new w(new ee(.035,.04,1.15,8),p);C.position.set(A,.66,1.62),C.castShadow=!0,r.add(C)})}let o=new Te;{let a=ji((U,B)=>{U.fillStyle="#b68456",U.fillRect(0,0,B,B);for(let J=0;J<8;J++)U.fillStyle=J%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",U.fillRect(0,J*32,B,29),U.fillStyle="#6b4226",U.fillRect(0,J*32+29,B,3)}),c=ji((U,B)=>{U.fillStyle="#6d3a24",U.fillRect(0,0,B,B);for(let J=0;J<10;J++)U.fillStyle="#432214",U.fillRect(0,J*25.6+22,B,3)}),d=ze(16777215,{map:a,roughness:.84}),p=ze(5123865,{roughness:.86}),u=ze(16777215,{map:c,roughness:.82}),f=ze(7898779,{roughness:.9,flatShading:!0}),y=new w(new k(3.4,.24,3.4),f);y.position.set(0,.12,0),y.receiveShadow=!0,y.castShadow=!0;let m=new w(new k(2.9,1.65,2.8),d);m.position.set(0,1.06,0),m.castShadow=!0,m.receiveShadow=!0,o.add(y,m),[[-1.45,-1.4],[1.45,-1.4],[-1.45,1.4],[1.45,1.4]].forEach(([U,B])=>{let J=new w(new k(.18,1.7,.18),p);J.position.set(U,1.06,B),J.castShadow=!0,o.add(J)});let M=new w(new k(3.08,.12,.14),p);M.position.set(0,1.88,1.4);let g=new w(new k(2.05,.16,3.3),u);g.position.set(-.85,2.34,0),g.rotation.z=.56,g.castShadow=!0;let E=new w(new k(2.05,.16,3.3),u);E.position.set(.85,2.34,0),E.rotation.z=-.56,E.castShadow=!0;let x=new Qn;x.moveTo(-1.45,0),x.lineTo(1.45,0),x.lineTo(0,.96),x.closePath();let _=new mi(x,{depth:2.78,bevelEnabled:!1});_.translate(0,1.88,-1.39);let v=new w(_,ze(14202249,{roughness:.85})),b=new w(new k(.58,2.75,.58),f);b.position.set(1.22,1.61,-.55),b.castShadow=!0;let R=new w(new k(.7,.14,.7),f);R.position.set(1.22,3.01,-.55);let A=new w(new k(.78,1.24,.12),p);A.position.set(-.45,.86,1.42);let C=new w(new k(1.1,.14,.5),p);C.position.set(-.45,.14,1.65);let N=t(.76,.68,5387035);N.position.set(.65,1.11,1.41);let T=t(.84,.72,5387035);T.rotation.y=Math.PI/2,T.position.set(-1.46,1.11,0);let D=n();D.position.set(-.98,1.31,1.48),o.add(M,g,E,v,b,R,A,C,N,T,D)}let l=new Te;{let a=ze(6583435,{roughness:.9,flatShading:!0}),c=ze(9741240,{roughness:.85}),d=ze(15195336,{roughness:.88}),p=ze(4138516,{roughness:.86}),u=ze(3359061,{roughness:.75}),f=new w(new k(4,.3,4),a);f.position.set(0,.15,0),f.receiveShadow=!0,f.castShadow=!0;let y=new w(new k(1.4,.14,.55),c);y.position.set(0,.08,2.2);let m=new w(new k(3.5,1.45,3.2),a);m.position.set(0,1.02,-.1),m.castShadow=!0,m.receiveShadow=!0;let M=new w(new k(3.4,.85,3.1),d);M.position.set(0,2.16,-.1),M.castShadow=!0,l.add(f,y,m,M),[[-1.72,-1.68],[1.72,-1.68],[-1.72,1.48],[1.72,1.48]].forEach(([J,Y])=>{let W=new w(new k(.22,2.35,.22),p);W.position.set(J,1.46,Y),W.castShadow=!0,l.add(W)});let g=new w(new k(3.62,.14,3.32),p);g.position.set(0,1.76,-.1);let E=new Qn;E.moveTo(-1.82,0),E.lineTo(1.82,0),E.lineTo(0,1.35),E.closePath();let x=new mi(E,{depth:3.14,bevelEnabled:!1});x.translate(0,2.58,-1.67);let _=new w(x,d),v=new w(new k(2.55,.18,3.65),u);v.position.set(-1.05,3.2,-.1),v.rotation.z=.65,v.castShadow=!0;let b=new w(new k(2.55,.18,3.65),u);b.position.set(1.05,3.2,-.1),b.rotation.z=-.65,b.castShadow=!0;let R=new w(new k(.76,2.4,.76),a);R.position.set(1.52,1.34,-.65),R.castShadow=!0;let A=new w(new k(.58,1.85,.58),a);A.position.set(1.52,3.14,-.65),A.castShadow=!0;let C=new w(new k(.74,.14,.74),c);C.position.set(1.52,4.09,-.65);let N=new w(new k(.92,1.36,.14),p);N.position.set(0,.99,1.51);let T=new w(new k(1.45,.12,.65),u);T.position.set(0,1.8,1.76),T.rotation.x=.22;let D=t(.68,.74,4138516);D.position.set(-1.05,1.09,1.52);let U=t(.68,.74,4138516);U.position.set(1.05,1.09,1.52);let B=t(.64,.64,4138516);B.position.set(0,2.19,1.46),l.add(g,_,v,b,R,A,C,N,T,D,U,B),[-.78,.78].forEach(J=>{let Y=n(16707722,16096779);Y.position.set(J,1.39,1.62);let W=new w(new ee(.18,.14,.26,8),c);W.position.set(J*1.15,.44,1.75);let O=new w(new wt(.24,0),ze(1483594));O.position.set(J*1.15,.66,1.75),l.add(Y,W,O)})}let h={1:i,2:r,3:o,4:l};return Object.values(h).forEach(a=>{a.visible=!1,a.traverse(c=>{c.isMesh&&s(c,"tent")}),e.add(a)}),i.visible=!0,{group:e,levels:h}}var Xi=[{lv:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",size:6,wallH:3.8,camD:17.8,targetY:1.45,floorTex:"woodFloor",floorBaseColor:4929057,wallTex:"wallCanvas",trimColor:8740412,showBackWin:!1,showSideWin:!1,showBaseboard:!1},{lv:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",size:7,wallH:4.2,camD:18.6,targetY:1.5,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallCanvas",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",size:8,wallH:4.6,camD:19.5,targetY:1.6,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallWood",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",size:9.5,wallH:5.2,camD:21.2,targetY:1.75,floorTex:"stoneFloor",floorBaseColor:4674921,wallTex:"wallWood",trimColor:4860950,showBackWin:!0,showSideWin:!0,showBaseboard:!0}],Bs=[{id:"bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",defaultX:-2.2,defaultZ:-2.2,halfW:.8,halfD:1.1},{id:"rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",defaultX:.5,defaultZ:.5,halfW:1.35,halfD:1.05},{id:"lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",defaultX:-3,defaultZ:1.8,halfW:.52,halfD:.38},{id:"table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",defaultX:.5,defaultZ:.5,halfW:.72,halfD:.72},{id:"plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",defaultX:2.8,defaultZ:-2.6,halfW:.42,halfD:.42},{id:"trophy",name:"\u9EC3\u91D1\u9B54\u6676",icon:"\u{1F48E}",defaultX:2.8,defaultZ:2.4,halfW:.4,halfD:.4},{id:"hearth",name:"\u77F3\u780C\u6696\u58C1\u7210",icon:"\u{1F525}",defaultX:1,defaultZ:-3.2,halfW:.8,halfD:.45},{id:"chest",name:"\u9435\u7B8D\u5132\u7269\u7BB1",icon:"\u{1F4E6}",defaultX:-3,defaultZ:.2,halfW:.52,halfD:.36}];function Sd({scene:s,camera:e,controls:t,canvas:n,store:i,onOpenChest:r,onExit:o}){let l={woodFloor:ji((Q,le)=>{Q.fillStyle="#b78352",Q.fillRect(0,0,le,le);for(let S=0;S<le;S+=32)Q.fillStyle=S/32%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",Q.fillRect(0,S,le,30),Q.fillStyle="rgba(65,34,12,0.35)",Q.fillRect(0,S+30,le,2),Q.fillRect(S*7%180+36,S,2,30)},3,3),stoneFloor:ji((Q,le)=>{Q.fillStyle="#64748b",Q.fillRect(0,0,le,le);for(let S=0;S<le;S+=64)for(let G=0;G<le;G+=64)Q.fillStyle=(G+S)/64%2===0?"#7c8ea3":"#6c7e93",Q.fillRect(G+2,S+2,60,60)},3,3),wallWood:ji((Q,le)=>{Q.fillStyle="#d9b991",Q.fillRect(0,0,le,le);for(let S=0;S<le;S+=32)Q.fillStyle=S/32%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",Q.fillRect(S,0,30,le),Q.fillStyle="rgba(92,55,25,0.22)",Q.fillRect(S+30,0,2,le)},3,1.5),wallCanvas:ji((Q,le)=>{Q.fillStyle="#efe2cc",Q.fillRect(0,0,le,le),Q.strokeStyle="rgba(140,105,65,0.12)";for(let S=0;S<le;S+=16)Q.beginPath(),Q.moveTo(S,0),Q.lineTo(S,le),Q.stroke(),Q.beginPath(),Q.moveTo(0,S),Q.lineTo(le,S),Q.stroke()},3,2.5),rug:ji((Q,le)=>{Q.fillStyle="#ea580c",Q.fillRect(0,0,le,le),Q.strokeStyle="#fde68a",Q.lineWidth=10,Q.strokeRect(18,18,le-36,le-36),Q.fillStyle="#fed7aa",Q.beginPath(),Q.moveTo(le/2,48),Q.lineTo(le-48,le/2),Q.lineTo(le/2,le-48),Q.lineTo(48,le/2),Q.closePath(),Q.fill()},1,1)},h=new Te;h.visible=!1,s.add(h);let a=ze(6044193,{roughness:.9}),c=new w(new k(1,.4,1),a);c.position.y=-.2,c.receiveShadow=!0,h.add(c);let d=ze(16777215,{map:l.woodFloor,roughness:.78}),p=new w(new k(1,.04,1),d);p.position.y=.02,p.receiveShadow=!0,h.add(p);let u=new xr(8,8,6220500,9741240);u.position.y=.045,u.material.transparent=!0,u.material.opacity=.35,u.visible=!1,h.add(u);let f=ze(16777215,{map:l.wallWood,roughness:.85}),y=new w(new k(1,1,.2),f);y.receiveShadow=!0,y.castShadow=!0;let m=new w(new k(.2,1,1),f);m.receiveShadow=!0,m.castShadow=!0,h.add(y,m);let M=ze(7029286,{roughness:.85}),g=new w(new k(.26,1,.26),M),E=new w(new k(1,.16,.26),M),x=new w(new k(.26,.16,1),M),_=new w(new k(1,.36,.08),M),v=new w(new k(.08,.36,1),M);h.add(g,E,x,_,v);let b=()=>{let Q=new Te,le=new w(new k(1.8,1.55,.24),M),S=new w(new k(1.48,1.26,.26),ze(1981023,{emissive:3718648,emissiveIntensity:.45,roughness:.2})),G=new w(new k(1.52,.07,.28),M),Z=new w(new k(.07,1.28,.28),M);return Q.add(le,S,G,Z),Q},R=b(),A=b();A.rotation.y=Math.PI/2,h.add(R,A);let C=new Te,N=new Ut({color:16498468,side:Gn}),T=new w(new rn(1,.08),N);T.rotation.x=-Math.PI/2;let D=new w(new rn(1,.08),N);D.rotation.x=-Math.PI/2;let U=new w(new rn(.08,1),N);U.rotation.x=-Math.PI/2;let B=new w(new rn(.08,1),N);B.rotation.x=-Math.PI/2,C.add(T,D,U,B),C.position.y=.065,C.visible=!1,h.add(C);let J=[];function Y(Q){let le=new Te,S=ze(9263922,{roughness:.85}),G=ze(5387035,{roughness:.88}),Z=ze(4674921,{roughness:.35,metalness:.8}),ue=ze(16498468,{roughness:.25,metalness:.78}),pe=ze(16710127,{roughness:.92});if(Q==="bed"){[[-.7,-.98],[.7,-.98],[-.7,.98],[.7,.98]].forEach(([Ye,ut])=>{let Pt=ut<0,tt=new w(new ee(.055,.065,Pt?.96:.56,8),G);tt.position.set(Ye,Pt?.48:.28,ut),tt.castShadow=!0;let _t=new w(new Pe(.07,8,8),S);_t.position.set(Ye,Pt?.98:.58,ut),le.add(tt,_t)});let xe=new w(new k(1.44,.18,1.98),G);xe.position.y=.22,xe.castShadow=!0;let He=new w(new k(1.44,.1,.08),G);He.position.set(0,.84,-.98);for(let Ye=-.45;Ye<=.46;Ye+=.225){let ut=new w(new k(.07,.46,.04),S);ut.position.set(Ye,.58,-.98),le.add(ut)}let Le=new w(new k(1.44,.22,.07),G);Le.position.set(0,.4,.98);let ke=new w(new k(1.34,.18,1.88),ze(16317180,{roughness:.9}));ke.position.y=.38;let Ge=new w(new k(1.4,.2,1.24),ze(165063,{roughness:.85}));Ge.position.set(0,.4,.34),Ge.castShadow=!0;let Fe=new w(new k(1.42,.06,.22),ze(12248829,{roughness:.88}));Fe.position.set(0,.49,-.2);let Ne=new w(new k(.56,.13,.36),pe);Ne.position.set(-.34,.52,-.7),Ne.rotation.x=.16;let qe=Ne.clone();qe.position.x=.34,le.add(xe,He,Le,ke,Ge,Fe,Ne,qe)}else if(Q==="rug"){let xe=new w(new k(2.56,.03,1.96),ze(16777215,{map:l.rug,roughness:.95}));xe.position.y=.045,xe.receiveShadow=!0,le.add(xe);for(let He=-.84;He<=.86;He+=.18)[-1.33,1.33].forEach(Le=>{let ke=new w(new ee(.015,.015,.11,6),pe);ke.rotation.z=Math.PI/2,ke.position.set(Le,.04,He),le.add(ke)})}else if(Q==="lantern"){let xe=new w(new ee(.24,.3,.1,8),G);xe.position.y=.05;let He=new w(new ee(.14,.2,.1,8),Z);He.position.y=.14;let Le=new w(new ee(.04,.055,1.72,10),Z);Le.position.y=1,Le.castShadow=!0;let ke=new w(new k(.46,.05,.05),Z);ke.position.set(.2,1.82,0);let Ge=new w(new k(.26,.035,.035),Z);Ge.position.set(.12,1.7,0),Ge.rotation.z=.72;let Fe=new w(new ee(.015,.015,.14,6),Z);Fe.position.set(.38,1.74,0);let Ne=new w(new Qe(.18,.12,6),Z);Ne.position.set(.38,1.66,0);let qe=new w(new ee(.14,.12,.05,6),Z);qe.position.set(.38,1.34,0);let Ye=new w(new Dt(.12,0),ze(6220500,{emissive:1357990,emissiveIntensity:1.8,roughness:.15}));Ye.position.set(.38,1.5,0),le.add(xe,He,Le,ke,Ge,Fe,Ne,qe,Ye),J.push({type:"spin",mesh:Ye})}else if(Q==="table"){let xe=new w(new ee(.68,.65,.08,24),S);xe.position.y=.62,xe.castShadow=!0,xe.receiveShadow=!0;let He=new w(new ee(.55,.55,.06,20),G);He.position.y=.56;let Le=new w(new ee(.09,.13,.48,12),G);Le.position.y=.32,Le.castShadow=!0;for(let ut=0;ut<4;ut++){let Pt=ut/4*Math.PI*2+Math.PI/4,tt=new w(new k(.09,.07,.34),G);tt.position.set(Math.cos(Pt)*.2,.04,Math.sin(Pt)*.2),tt.rotation.y=-Pt+Math.PI/2,le.add(tt)}let ke=new w(new ee(.11,.08,.02,12),pe);ke.position.set(.22,.67,.14);let Ge=new w(new ee(.07,.06,.12,10),ze(3718648));Ge.position.set(.22,.73,.14);let Fe=new w(new k(.32,.05,.22),ze(11817737));Fe.position.set(-.2,.685,-.08),Fe.rotation.y=.35;let Ne=new w(new k(.28,.04,.2),ze(1920728));Ne.position.set(-.18,.73,-.06),Ne.rotation.y=.18;let qe=new w(new ee(.035,.04,.12,8),pe);qe.position.set(.05,.72,-.22);let Ye=new w(new Qe(.022,.06,6),new Ut({color:16498468}));Ye.position.set(.05,.8,-.22),le.add(xe,He,Le,ke,Ge,Fe,Ne,qe,Ye)}else if(Q==="plant"){let xe=new w(new ee(.27,.19,.34,14),ze(11817737,{roughness:.78}));xe.position.y=.17,xe.castShadow=!0;let He=new w(new ee(.3,.28,.07,14),ze(12730636,{roughness:.75}));He.position.y=.35;let Le=new w(new ee(.25,.25,.04,12),ze(4137748,{roughness:.95}));Le.position.y=.36;let ke=new w(new ee(.035,.045,.28,8),ze(5078031));ke.position.y=.48,le.add(xe,He,Le,ke);for(let Ge=0;Ge<8;Ge++){let Fe=Ge/8*Math.PI*2,Ne=new w(new Pe(.16,8,6),ze(Ge%2===0?2278750:1483594,{roughness:.75}));Ne.scale.set(.75,.22,1.75),Ne.position.set(Math.cos(Fe)*.2,.56+Ge%2*.12,Math.sin(Fe)*.2),Ne.rotation.y=-Fe+Math.PI/2,Ne.rotation.x=Ge%2===0?.45:.25,Ne.castShadow=!0,le.add(Ne)}}else if(Q==="trophy"){let xe=new w(new ee(.32,.36,.12,8),ze(3359061));xe.position.y=.06;let He=new w(new ee(.24,.28,.5,8),ze(4674921));He.position.y=.36,He.castShadow=!0;let Le=new w(new ee(.3,.26,.08,8),ue);Le.position.y=.64;let ke=new w(new k(.22,.12,.03),ue);ke.position.set(0,.36,.26);let Ge=new w(new Dt(.24,0),ze(16436245,{emissive:16096779,emissiveIntensity:1.25,metalness:.4,roughness:.15}));Ge.position.y=.96,le.add(xe,He,Le,ke,Ge),J.push({type:"spin",mesh:Ge})}else if(Q==="hearth"){let xe=ze(6583435,{roughness:.92,flatShading:!0}),He=ze(4674921,{roughness:.94,flatShading:!0}),Le=new w(new k(1.66,.12,.92),He);Le.position.set(0,.06,.06),Le.receiveShadow=!0;let ke=new w(new k(1.48,1.18,.7),xe);ke.position.y=.68,ke.castShadow=!0;let Ge=new w(new k(1.64,.12,.8),G);Ge.position.set(0,1.32,.02),Ge.castShadow=!0;let Fe=new w(new ee(.34,.52,2,4),xe);Fe.rotation.y=Math.PI/4,Fe.position.y=2.34,Fe.castShadow=!0;let Ne=new w(new k(.84,.62,.26),ze(988970));Ne.position.set(0,.44,.26);let qe=new w(new ee(.06,.06,.56,8),G);qe.rotation.z=Math.PI/2,qe.position.set(0,.18,.3);let Ye=new w(new Qe(.22,.44,7),new Ut({color:16747039}));Ye.position.set(0,.4,.32),[-.52,.52].forEach(Pt=>{let tt=new w(new ee(.03,.05,.14,8),ue);tt.position.set(Pt,1.45,.1),le.add(tt)});let ut=new w(new k(.36,.28,.04),G);ut.position.set(0,1.54,.12),le.add(Le,ke,Ge,Fe,Ne,qe,Ye,ut),J.push({type:"flame",mesh:Ye})}else if(Q==="chest"){[[-.42,-.24],[.42,-.24],[-.42,.24],[.42,.24]].forEach(([Ne,qe])=>{let Ye=new w(new k(.11,.08,.11),Z);Ye.position.set(Ne,.04,qe),le.add(Ye)});let xe=new w(new k(.92,.42,.58),G);xe.position.y=.27,xe.castShadow=!0,xe.receiveShadow=!0;let He=new w(new k(.94,.04,.6),S);He.position.y=.27;let Le=new w(new ee(.29,.29,.92,16,1,!1,0,Math.PI),S);Le.rotation.z=Math.PI/2,Le.position.y=.48,Le.castShadow=!0,[-.27,.27].forEach(Ne=>{let qe=new w(new k(.075,.44,.61),Z);qe.position.set(Ne,.28,0);let Ye=new w(new ee(.302,.302,.075,16,1,!1,0,Math.PI),Z);Ye.rotation.z=Math.PI/2,Ye.position.set(Ne,.48,0);let ut=new w(new Pe(.018,6,6),ue);ut.position.set(Ne,.32,.31);let Pt=ut.clone();Pt.position.z=-.31,le.add(qe,Ye,ut,Pt)}),[-.47,.47].forEach(Ne=>{let qe=new w(new k(.03,.14,.14),Z);qe.position.set(Ne,.3,0);let Ye=new w(new Ft(.065,.014,6,12),ue);Ye.rotation.y=Math.PI/2,Ye.position.set(Ne+(Ne<0?-.02:.02),.26,0),le.add(qe,Ye)});let ke=new w(new k(.95,.055,.61),Z);ke.position.y=.48;let Ge=new w(new k(.14,.18,.04),ue);Ge.position.set(0,.45,.31);let Fe=new w(new k(.03,.06,.02),ze(988970));Fe.position.set(0,.43,.33),le.add(xe,He,Le,ke,Ge,Fe)}return le}let W=0,O=Xi[0].size,z=Xi[0].wallH,q=O/2,ye=!1,H=null,I=null,X=new Map;function ce(Q){let le=X.get(Q);if(le&&le.customFurnId){let S=Rn.find(Z=>Z.id===le.customFurnId),G=Gs[le.customFurnId]||{halfW:.6,halfD:.6};return S?{id:S.id,name:S.name,icon:S.icon,halfW:G.halfW,halfD:G.halfD}:null}return Bs.find(S=>S.id===Q)||null}function F(Q,le=0){let S=ce(Q);if(!S)return{hw:.6,hd:.6};let G=Math.abs(Math.cos(le)),Z=Math.abs(Math.sin(le));return{hw:S.halfW*G+S.halfD*Z,hd:S.halfW*Z+S.halfD*G}}function ae(Q,le,S,G,Z=!1){let{hw:ue,hd:pe}=F(Q,le),He=Xi[W].showBaseboard?.08:.04,Le=-q+He+ue,ke=q-.04-ue,Ge=-q+He+pe,Fe=q-.04-pe,Ne=Z?Math.round(S*2)/2:S,qe=Z?Math.round(G*2)/2:G;return{x:dt.clamp(Ne,Le,ke),z:dt.clamp(qe,Ge,Fe)}}let j="";function $(){let Q={},le=[];X.forEach((G,Z)=>{let ue={x:Math.round(G.group.position.x*1e3)/1e3,z:Math.round(G.group.position.z*1e3)/1e3,rotRad:Math.round((Number(G.rotRad)||0)*1e4)/1e4};G.customFurnId?le.push({uid:Z,furnId:G.customFurnId,...ue}):Q[Z]=ue});let S={placed:Q,customPlaced:le,themeIdx:I};j=JSON.stringify(S),i.saveTentLayout(S)}function re(){if(!H||!X.has(H)){C.visible=!1;return}let Q=X.get(H),{hw:le,hd:S}=F(H,Q.rotRad),G=le*2,Z=S*2;T.scale.set(G+.08,1,1),T.position.set(0,0,-S),D.scale.set(G+.08,1,1),D.position.set(0,0,S),U.scale.set(1,Z+.08,1),U.position.set(-le,0,0),B.scale.set(1,Z+.08,1),B.position.set(le,0,0),C.position.set(Q.group.position.x,.065,Q.group.position.z),C.visible=!0}let fe=document.getElementById("tentFurnCatalog"),ie=document.getElementById("tentSelBar"),P=document.getElementById("tentSelTitle"),de=document.getElementById("tentLevelBadge"),te=document.getElementById("btnRotateFloat"),ne=document.getElementById("tentRotSlider"),me=document.getElementById("tentRotDeg");function Se(){if(!H||!X.has(H))return;let Q=X.get(H),le=(Math.round((Number(Q.rotRad)||0)*180/Math.PI)%360+360)%360;ne&&document.activeElement!==ne&&(ne.value=String(le)),me&&(me.textContent=`${le}\xB0`)}function Re(){if(fe){let Q=Bs.map(G=>{let Z=X.has(G.id),ue=H===G.id;return`<button type="button" class="tent-furn-chip ${Z?"placed":""} ${ue?"selected":""}" data-fid="${G.id}"><span>${G.icon}</span><small>${G.name}</small></button>`}).join(""),le=i.camp?.bag||{},S=Rn.filter(G=>(le[G.id]||0)>0).map(G=>`<button type="button" class="tent-furn-chip" data-cfurn="${G.id}"><span>${G.icon}</span><small>${G.name} \xD7${le[G.id]}</small></button>`).join("");fe.innerHTML=Q+S,fe.querySelectorAll("[data-fid]").forEach(G=>{G.onclick=()=>Ue(G.dataset.fid)}),fe.querySelectorAll("[data-cfurn]").forEach(G=>{G.onclick=()=>Xe(G.dataset.cfurn)})}if(ie)if(H&&X.has(H)){let Q=ce(H);ie.classList.add("show"),P&&(P.textContent=Q?`${Q.icon} ${Q.name}`:"\u5BB6\u5177"),Se()}else ie.classList.remove("show")}function Ie(Q){H=Q,u.visible=!!Q,re(),Re()}function Xe(Q){let le=Rn.find(ue=>ue.id===Q);if(!le)return;if(i.getTotalItemCount(Q)<=0){i.toast(`\u80CC\u5305\u6C92\u6709\u300C${le.name}\u300D`);return}i.consumeItem(Q,1);let S=`cfurn_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,G=Wi(Q);G.traverse(ue=>{ue.isMesh&&(ue.userData.furnId=S)}),h.add(G),X.set(S,{group:G,rotRad:0,customFurnId:Q});let Z=ae(S,0,0,0,!1);G.position.set(Z.x,0,Z.z),Ie(S),$(),i.toast(`\u5DF2\u64FA\u653E\u300C${le.name}\u300D`)}function Ue(Q){let le=Bs.find(S=>S.id===Q);if(le)if(X.has(Q))Ie(Q),i.toast(`\u5DF2\u9078\u53D6\u300C${le.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`);else{let S=Y(Q),G=ae(Q,0,le.defaultX,le.defaultZ,!1);S.position.set(G.x,0,G.z),S.traverse(Z=>{Z.isMesh&&(Z.userData.furnId=Q)}),h.add(S),X.set(Q,{group:S,rotRad:0}),Ie(Q),$(),i.toast(`\u5DF2\u64FA\u653E\u300C${le.name}\u300D`)}}function K(){X.forEach(le=>h.remove(le.group)),X.clear();let Q=i.camp.tentLayout||null;j=JSON.stringify(Q),Q&&Q.placed&&typeof Q.placed=="object"?(I=typeof Q.themeIdx=="number"?Q.themeIdx:null,Object.entries(Q.placed).forEach(([le,S])=>{if(!Bs.some(pe=>pe.id===le))return;let G=Y(le),Z=Number.isFinite(Number(S.rotRad))?Number(S.rotRad):(Number(S.rotIdx)||0)*(Math.PI/2),ue=ae(le,Z,Number(S.x)||0,Number(S.z)||0,!1);G.position.set(ue.x,0,ue.z),G.rotation.y=Z,G.traverse(pe=>{pe.isMesh&&(pe.userData.furnId=le)}),h.add(G),X.set(le,{group:G,rotRad:Z})}),Array.isArray(Q.customPlaced)&&Q.customPlaced.forEach(le=>{if(!(!le||!le.uid||!Rn.some(S=>S.id===le.furnId)))try{let S=Wi(le.furnId),G=Number(le.rotRad)||0;S.traverse(ue=>{ue.isMesh&&(ue.userData.furnId=le.uid)}),h.add(S),X.set(le.uid,{group:S,rotRad:G,customFurnId:le.furnId});let Z=ae(le.uid,G,Number(le.x)||0,Number(le.z)||0,!1);S.position.set(Z.x,0,Z.z),S.rotation.y=G}catch(S){console.warn("Failed to restore custom tent furniture:",le,S)}})):(I=null,["rug","bed","table","lantern","plant","chest"].forEach(le=>{let S=Bs.find(ue=>ue.id===le),G=Y(le),Z=ae(le,0,S.defaultX,S.defaultZ,!1);G.position.set(Z.x,0,Z.z),G.traverse(ue=>{ue.isMesh&&(ue.userData.furnId=le)}),h.add(G),X.set(le,{group:G,rotRad:0})})),Re()}function ve(){let Q=Xi[W],S=window.innerWidth/Math.max(1,window.innerHeight)<1?Q.camD:Q.camD*.76;t.target.set(0,Q.targetY,0),e.position.set(S*.58,Q.targetY+S*.58,S*.58),t.minDistance=8,t.maxDistance=30,t.minPolarAngle=Math.PI*.16,t.maxPolarAngle=Math.PI*.44,t.minAzimuthAngle=Math.PI*.06,t.maxAzimuthAngle=Math.PI*.44,t.enablePan=!1,t.update()}function De(Q){Q===0?(d.map=l.woodFloor,f.map=l.wallWood):Q===1?(d.map=l.woodFloor,f.map=l.wallCanvas):(d.map=l.stoneFloor,f.map=l.wallWood),d.map.repeat.set(O/2.6,O/2.6),f.map.repeat.set(O/2.6,z/3),d.needsUpdate=!0,f.needsUpdate=!0}let ge=-1;function _e(Q){let le=Math.max(0,Math.min(Xi.length-1,(Q||1)-1));if(le===ge)return;ge=le,W=le;let S=Xi[le];O=S.size,z=S.wallH,q=O/2,c.scale.set(O+.4,1,O+.4),a.color.setHex(S.floorBaseColor),p.scale.set(O,1,O),d.map=l[S.floorTex],d.map.repeat.set(O/2.6,O/2.6),d.needsUpdate=!0,y.scale.set(O+.2,z,1),y.position.set(0,z/2,-q-.1),m.scale.set(1,z,O+.2),m.position.set(-q-.1,z/2,0),f.map=l[S.wallTex],f.map.repeat.set(O/2.6,z/3),f.needsUpdate=!0,I!==null&&De(I),M.color.setHex(S.trimColor),g.scale.set(1,z+.12,1),g.position.set(-q-.09,z/2+.04,-q-.09),E.scale.set(O+.28,1,1),E.position.set(0,z+.04,-q-.1),x.scale.set(1,1,O+.28),x.position.set(-q-.1,z+.04,0),_.visible=S.showBaseboard,v.visible=S.showBaseboard,_.scale.set(O,1,1),_.position.set(0,.2,-q+.02),v.scale.set(1,1,O),v.position.set(-q+.02,.2,0),R.visible=S.showBackWin,S.showBackWin&&R.position.set(-1,2.6,-q-.09),A.visible=S.showSideWin,S.showSideWin&&A.position.set(-q-.09,2.6,.8);let G=u.visible;h.remove(u),u=new xr(O,Math.round(O),6220500,9741240),u.position.y=.045,u.material.transparent=!0,u.material.opacity=.35,u.visible=G,h.add(u),X.forEach((Z,ue)=>{let pe=ae(ue,Z.rotRad,Z.group.position.x,Z.group.position.z,!1);Z.group.position.set(pe.x,0,pe.z)}),re(),de&&(de.textContent=`\u26FA Lv.${S.lv} ${S.name} (${S.size}\xD7${S.size})`)}let we=new Hs,Et=new Ee,lt=new Jt(new L(0,1,0),-.04),V=new L,Ae=new L,Oe=null,Ve=null,oe=!1,it=Q=>{Et.x=Q.clientX/window.innerWidth*2-1,Et.y=-(Q.clientY/window.innerHeight)*2+1,we.setFromCamera(Et,e)},rt=()=>{let Q=[];return X.forEach(le=>le.group.traverse(S=>{S.isMesh&&Q.push(S)})),Q};n.addEventListener("pointerdown",Q=>{if(ye&&(Oe={x:Q.clientX,y:Q.clientY},oe=!1,H&&X.has(H))){it(Q);let le=we.intersectObjects(rt(),!1);if(le.length>0&&le[0].object.userData.furnId===H){Ve=H,t.enabled=!1;let S=X.get(Ve);we.ray.intersectPlane(lt,V)?Ae.set(S.group.position.x-V.x,0,S.group.position.z-V.z):Ae.set(0,0,0);try{n.setPointerCapture(Q.pointerId)}catch{}Q.stopPropagation()}}},{capture:!0}),n.addEventListener("pointermove",Q=>{if(!(!ye||!Ve||!X.has(Ve))&&(it(Q),we.ray.intersectPlane(lt,V))){let le=X.get(Ve),S=ae(Ve,le.rotRad,V.x+Ae.x,V.z+Ae.z,!0);(le.group.position.x!==S.x||le.group.position.z!==S.z)&&(le.group.position.set(S.x,0,S.z),C.position.set(S.x,.065,S.z),oe=!0)}});let pt=Q=>{if(!ye)return;if(Ve){Ve=null,t.enabled=!0;try{n.releasePointerCapture(Q.pointerId)}catch{}oe&&($(),i.toast("\u5DF2\u79FB\u52D5\u4F4D\u7F6E")),Oe=null;return}if(!Oe||Math.hypot(Q.clientX-Oe.x,Q.clientY-Oe.y)>8){Oe=null;return}Oe=null,it(Q);let le=we.intersectObjects(rt(),!1);if(le.length>0&&le[0].object.userData.furnId){let S=le[0].object.userData.furnId;if(S!==H){let G=ce(S);Ie(S),G&&i.toast(`\u5DF2\u9078\u53D6\u300C${G.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`)}}else H&&Ie(null)};n.addEventListener("pointerup",pt),n.addEventListener("pointercancel",()=>{Ve&&(Ve=null,t.enabled=!0),Oe=null});let an=(Q,le=!0)=>{if(!H||!X.has(H))return;let S=X.get(H),G=(Math.round(Number(Q)||0)%360+360)%360;S.rotRad=G*(Math.PI/180),S.group.rotation.y=S.rotRad;let Z=ae(H,S.rotRad,S.group.position.x,S.group.position.z,!1);S.group.position.set(Z.x,0,Z.z),re(),ne&&document.activeElement!==ne&&(ne.value=String(G)),me&&(me.textContent=`${G}\xB0`),le&&$()},tn=0,At=Q=>{Q&&(Q.stopPropagation(),Q.preventDefault());let le=Date.now();if(le-tn<140||(tn=le,!H||!X.has(H)))return;let S=X.get(H),G=Math.round((Number(S.rotRad)||0)*180/Math.PI);an(G+15,!0)};ne&&(ne.addEventListener("pointerdown",Q=>Q.stopPropagation()),ne.addEventListener("input",()=>an(ne.value,!1)),ne.addEventListener("change",()=>an(ne.value,!0))),te&&(te.addEventListener("pointerdown",Q=>Q.stopPropagation()),te.addEventListener("pointerup",At),te.onclick=At);let Ct=document.getElementById("btnTentRotateBar");Ct&&(Ct.addEventListener("pointerdown",Q=>Q.stopPropagation()),Ct.onclick=At);let On=document.getElementById("btnTentStore");On&&(On.onclick=()=>{if(!H||!X.has(H))return;let Q=X.get(H);h.remove(Q.group),X.delete(H),Q.customFurnId&&i.addItem("bag",Q.customFurnId,1),i.toast("\u{1F4E6} \u5DF2\u5C07\u50A2\u4FF1\u6536\u56DE\u5132\u85CF\u5BA4"),Ie(null),$()});let pn=document.getElementById("btnTentDone");pn&&(pn.onclick=()=>Ie(null));let En=document.getElementById("btnTentResetCam");En&&(En.onclick=()=>ve());let An=document.getElementById("btnTentTheme");An&&(An.onclick=()=>{I=((I??0)+1)%3,De(I),$(),i.toast(["\u4E3B\u984C\uFF1A\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B","\u4E3B\u984C\uFF1A\u7D93\u5178\u7C73\u767D\u5E06\u5E03\u5E33\u7BF7","\u4E3B\u984C\uFF1A\u5192\u96AA\u77F3\u78DA\u5730\u677F"][I])});let Cn=document.getElementById("btnExitTent");Cn&&(Cn.onclick=()=>{Ie(null),o&&o()});let Os=document.getElementById("btnTentChest");Os&&(Os.onclick=()=>r&&r()),_e(i.getTentLevel()),K();let Yi=new L,Mi=-9999,Fs=-9999;function wi(){if(Ve)return;_e(i.getTentLevel()),JSON.stringify(i.camp.tentLayout||null)!==j&&(K(),De(I!==null?I:Xi[W].theme))}return{tentGroup:h,applyLevel:_e,resetCamera:ve,syncFromState:wi,getBuiltInCatalogStatus(){return Bs.map(Q=>({id:Q.id,name:Q.name,icon:Q.icon,placed:X.has(Q.id)}))},togglePlaceFurniture:Ue,placeCraftFurnitureInTent:Xe,setActive(Q){ye=Q,h.visible=Q,document.body.classList.toggle("in-tent",Q);let le=document.getElementById("tentDecorOverlay");le&&le.classList.toggle("show",Q);let S=document.querySelector(".top-hud");S&&(S.style.display=Q?"none":"");let G=document.querySelector(".control-hint");if(G&&(G.style.display=Q?"none":""),Q){let Z=document.getElementById("campBuildOverlay");Z&&Z.classList.remove("show"),document.body.classList.remove("in-build"),_e(i.getTentLevel()),wi(),ve()}else Ie(null),t.enablePan=!0,te&&te.classList.remove("show")},update(Q,le){if(ye&&(J.forEach(S=>{S.type==="spin"&&(S.mesh.rotation.y+=Q*1.4),S.type==="flame"&&S.mesh.scale.set(1,.85+Math.sin(le*10)*.2,1)}),te))if(H&&X.has(H)&&!Ve){let S=X.get(H);Yi.set(S.group.position.x,.06,S.group.position.z).project(e);let G=Math.round((Yi.x*.5+.5)*window.innerWidth),Z=Math.round((-Yi.y*.5+.5)*window.innerHeight+42);(Math.abs(G-Mi)>=1||Math.abs(Z-Fs)>=1)&&(Mi=G,Fs=Z,te.style.left=`${G}px`,te.style.top=`${Z}px`),te.classList.add("show")}else te.classList.remove("show")}}}var yi=[{id:"tent",label:"\u26FA \u5192\u96AA\u5E33\u7BF7",pos:new L(1.2,0,-11),labelY:2.8},{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new L(-2.4,0,-1.8),labelY:3.3},{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",pos:new L(6.6,0,5.2),labelY:2.8},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new L(3.4,0,-7.2),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new L(-2.4,0,5.2),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new L(-2.8,0,-12.8),labelY:2.3},{id:"airship",label:"\u{1F388} \u98DB\u8247\u78BC\u982D",pos:new L(7.5,.2,-1.6),labelY:2.9}];function l0(s){s&&s.traverse(e=>{e.geometry&&typeof e.geometry.dispose=="function"&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n&&(e.isSprite&&n.map&&typeof n.map.dispose=="function"&&n.map.dispose(),typeof n.dispose=="function"&&n.dispose())})})}function ei(s){if(s)for(;s.children.length;){let e=s.children[0];s.remove(e),l0(e)}}function Vt(s,e,t=1,n=1){let i=document.createElement("canvas");i.width=s,i.height=s;let r=i.getContext("2d");e(r,s);let o=new Oi(i);return o.wrapS=pi,o.wrapT=pi,o.repeat.set(t,n),o.colorSpace=Mt,o.needsUpdate=!0,o}var je=(()=>{let s=(x,_,v,b,R,A)=>{let C=x.createRadialGradient(_,v,0,_,v,b);C.addColorStop(0,R),C.addColorStop(1,A),x.fillStyle=C,x.beginPath(),x.arc(_,v,b,0,Math.PI*2),x.fill()},e=(x,_,v,b,R,A,C)=>{let N=[0],T=[0];v-R<0&&N.push(_),v+R>_&&N.push(-_),b-R<0&&T.push(_),b+R>_&&T.push(-_);for(let D of N)for(let U of T)s(x,v+D,b+U,R,A,C)},t=Vt(1024,(x,_)=>{x.fillStyle="#3f8258",x.fillRect(0,0,_,_);for(let v=0;v<140;v++){let b=(Math.sin(v*12.9898)*43758.5453%1+1)%1*_,R=(Math.sin(v*78.233)*19283.13%1+1)%1*_,A=48+v%64;e(x,_,b,R,A,v%2===0?"rgba(92,168,112,0.18)":"rgba(38,88,56,0.16)","rgba(63,130,88,0)")}for(let v=0;v<520;v++){let b=(Math.sin(v*45.1)*9182.3%1+1)%1*_,R=(Math.sin(v*91.7)*3719.7%1+1)%1*_,A=6+v%10;e(x,_,b,R,A,v%3===0?"rgba(167,243,208,0.14)":"rgba(74,158,104,0.16)","rgba(63,130,88,0)")}x.lineCap="round";for(let v=0;v<900;v++){let b=(Math.sin(v*27.3+.7)*51823.7%1+1)%1*_,R=(Math.sin(v*63.9+1.9)*29173.3%1+1)%1*_,A=7+v%9,C=((Math.sin(v*11.1)+1)*.5-.5)*6,N=v%3===0?"rgba(134,239,172,0.22)":v%2===0?"rgba(52,120,76,0.25)":"rgba(92,175,118,0.22)",T=[0],D=[0];b-A<0&&T.push(_),b+A>_&&T.push(-_),R-A<0&&D.push(_),R+A>_&&D.push(-_),x.strokeStyle=N,x.lineWidth=1.6+v%2*.8;for(let U of T)for(let B of D)x.beginPath(),x.moveTo(b+U,R+B),x.lineTo(b+U+C,R+B-A),x.stroke()}},4,4);t.anisotropy=4;let n=Vt(256,(x,_)=>{x.fillStyle="#cfd8e3",x.fillRect(0,0,_,_);for(let v=0;v<80;v++){let b=(Math.sin(v*19.7)*24182.3%1+1)%1*_,R=(Math.sin(v*53.3)*17192.7%1+1)%1*_,A=16+v%28;s(x,b,R,A,v%2===0?"rgba(100,116,139,0.22)":"rgba(248,250,252,0.24)","rgba(207,216,227,0)")}for(let v=0;v<140;v++){let b=(Math.sin(v*31.3)*11923.1%1+1)%1*_,R=(Math.sin(v*67.1)*28192.7%1+1)%1*_;s(x,b,R,4+v%5,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},2,2),i=Vt(256,(x,_)=>{x.fillStyle="#9b6d43",x.fillRect(0,0,_,_);let v=32;for(let b=0;b<_/v;b++){let R=b*v,A=x.createLinearGradient(0,R,0,R+v);A.addColorStop(0,"rgba(69,26,3,0.16)"),A.addColorStop(.15,b%2===0?"rgba(255,235,205,0.07)":"rgba(69,26,3,0.04)"),A.addColorStop(.85,"rgba(0,0,0,0)"),A.addColorStop(1,"rgba(45,20,6,0.26)"),x.fillStyle=A,x.fillRect(0,R,_,v);for(let C=0;C<10;C++)s(x,(C*37+b*23)%_,R+8+C*7%16,14,"rgba(69,26,3,0.08)","rgba(69,26,3,0)")}},1,1),r=Vt(256,(x,_)=>{let b=_/8;for(let R=0;R<8;R++){let A=x.createLinearGradient(R*b,0,(R+1)*b,0),C=R%2===0?"#dc2626":"#fef3c7",N=R%2===0?"#b91c1c":"#fde68a";A.addColorStop(0,N),A.addColorStop(.5,C),A.addColorStop(1,N),x.fillStyle=A,x.fillRect(R*b,0,b+1,_)}},1,1),o=Vt(128,(x,_)=>{x.fillStyle="#ffffff",x.fillRect(0,0,_,_);for(let v=0;v<_;v+=20){let b=x.createLinearGradient(0,v,0,v+20);b.addColorStop(0,"rgba(0,0,0,0.14)"),b.addColorStop(.5,"rgba(0,0,0,0)"),b.addColorStop(1,"rgba(0,0,0,0.14)"),x.fillStyle=b,x.fillRect(0,v,_,20)}for(let v=0;v<40;v++)s(x,v*37%_,v*53%_,6,"rgba(0,0,0,0.08)","rgba(0,0,0,0)")},1,1),l=Vt(256,(x,_)=>{let v=x.createLinearGradient(0,0,0,_);v.addColorStop(0,"#d6c5b8"),v.addColorStop(.6,"#c2ac9b"),v.addColorStop(1,"#a68e7c"),x.fillStyle=v,x.fillRect(0,0,_,_);for(let b=0;b<_;b+=64)x.fillStyle="rgba(80,60,45,0.12)",x.fillRect(b,0,2,_);for(let b=0;b<40;b++)s(x,b*41%_,b*67%_,18,"rgba(255,248,242,0.1)","rgba(255,248,242,0)")},1,1),h=Vt(128,(x,_)=>{x.fillStyle="#ffffff",x.fillRect(0,0,_,_);for(let v=0;v<55;v++){let b=(Math.sin(v*19.1)*19283.7%1+1)%1*_,R=(Math.sin(v*47.7)*43758.5%1+1)%1*_;s(x,b,R,14,v%2===0?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.18)","rgba(255,255,255,0)")}},1,1),a=Vt(128,(x,_)=>{x.fillStyle="#ffffff",x.fillRect(0,0,_,_);for(let v=0;v<65;v++){let b=(Math.sin(v*23.1)*19283.7%1+1)%1*_,R=(Math.sin(v*61.7)*43758.5%1+1)%1*_;s(x,b,R,12,v%2===0?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.14)","rgba(255,255,255,0)")}},1,1),c=Vt(128,(x,_)=>{x.fillStyle="#f8fafc",x.fillRect(0,0,_,_),[[26,30,22],[90,38,24],[54,88,25],[108,98,17]].forEach(([b,R,A])=>{s(x,b,R,A,"rgba(30,41,59,0.94)","rgba(30,41,59,0)")})},1,1),d=Vt(128,(x,_)=>{x.clearRect(0,0,_,_);let v=x.createRadialGradient(_*.5,_*.72,4,_*.5,_*.52,_*.48);v.addColorStop(0,"rgba(255,255,235,1)"),v.addColorStop(.32,"rgba(253,224,71,0.92)"),v.addColorStop(.62,"rgba(249,115,22,0.58)"),v.addColorStop(.88,"rgba(239,68,68,0.14)"),v.addColorStop(1,"rgba(239,68,68,0)"),x.fillStyle=v,x.fillRect(0,0,_,_)},1,1),p=Vt(128,(x,_)=>{x.fillStyle="#6d3b1a",x.fillRect(0,0,_,_);for(let v=0;v<_;v+=12){let b=x.createLinearGradient(v,0,v+12,0);b.addColorStop(0,"rgba(30,15,5,0.22)"),b.addColorStop(.5,"rgba(180,110,60,0.12)"),b.addColorStop(1,"rgba(30,15,5,0.22)"),x.fillStyle=b,x.fillRect(v,0,12,_)}},1,1),u=Vt(128,(x,_)=>{x.fillStyle="#ffffff",x.fillRect(0,0,_,_);for(let v=0;v<70;v++){let b=(Math.sin(v*15.7)*29182.3%1+1)%1*_,R=(Math.sin(v*49.3)*18293.7%1+1)%1*_;s(x,b,R,16,v%2===0?"rgba(20,83,45,0.2)":"rgba(134,239,172,0.18)","rgba(255,255,255,0)")}},1,1),f=Vt(128,(x,_)=>{let v=x.createLinearGradient(0,0,_,_);v.addColorStop(0,"#d4dce6"),v.addColorStop(.5,"#eef2f6"),v.addColorStop(1,"#bfc9d6"),x.fillStyle=v,x.fillRect(0,0,_,_);for(let b=0;b<_;b+=2)x.fillStyle=b%4===0?"rgba(255,255,255,0.12)":"rgba(30,41,59,0.07)",x.fillRect(0,b,_,1)},1,1),y=Vt(128,(x,_)=>{let v=x.createLinearGradient(0,0,0,_);v.addColorStop(0,"#ffffff"),v.addColorStop(1,"#e2e8f0"),x.fillStyle=v,x.fillRect(0,0,_,_);for(let b=0;b<160;b++){let R=(Math.sin(b*31.7)*19283.7%1+1)%1*_,A=(Math.sin(b*73.1)*43758.5%1+1)%1*_;x.fillStyle=b%2===0?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.09)",x.fillRect(R,A,2,2)}},1,1),m=Vt(256,(x,_)=>{x.fillStyle="#e3b57c",x.fillRect(0,0,_,_);let v=8,b=_/v;for(let R=0;R<v;R++){let A=R*b,C=x.createLinearGradient(0,A,0,A+b);C.addColorStop(0,"rgba(120,53,15,0.18)"),C.addColorStop(.14,R%2===0?"rgba(254,243,199,0.16)":"rgba(217,119,6,0.08)"),C.addColorStop(.88,"rgba(0,0,0,0)"),C.addColorStop(1,"rgba(92,45,14,0.24)"),x.fillStyle=C,x.fillRect(0,A,_,b);for(let N=0;N<6;N++)x.fillStyle="rgba(120,53,15,0.12)",x.fillRect((N*43+R*29)%(_-18),A+b*.45,16,1.5)}},1,1),M=Vt(128,(x,_)=>{x.fillStyle="#262c36",x.fillRect(0,0,_,_);for(let v=0;v<220;v++){let b=(Math.sin(v*17.3)*29182.3%1+1)%1*_,R=(Math.sin(v*53.9)*18293.7%1+1)%1*_;x.fillStyle=v%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.18)",x.fillRect(b,R,2,2)}},1,1),g=Vt(128,(x,_)=>{x.fillStyle="#54ccf6",x.fillRect(0,0,_,_);for(let v=0;v<16;v++)x.fillStyle=v%2===0?"rgba(255,255,255,0.34)":"rgba(224,242,254,0.22)",x.fillRect(v*19%(_-8),v*23%_,5,24)},1,2),E=Vt(128,(x,_)=>{x.fillStyle="#54ccf6",x.fillRect(0,0,_,_);for(let v=0;v<24;v++){let b=(Math.sin(v*17.1)*19283.7%1+1)%1*_,R=(Math.sin(v*43.3)*43758.5%1+1)%1*_;s(x,b,R,12+v%8,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},1,1);return{grass:t,rock:n,wood:i,awning:r,soil:o,tent:l,feather:h,fur:a,cowSpots:c,flame:d,bark:p,foliage:u,metalBrushed:f,enamelCoat:y,bambooTop:m,castIron:M,water:g,poolWater:E}})(),c0=(()=>{let s=new Uint8Array([122,168,216,255]),e=new Ho(s,4,1,ed);return e.minFilter=sn,e.magFilter=sn,e.needsUpdate=!0,e})();function se(s,e=.82,t=.06,n={}){if(t>=.38||n.transparent)return new Rt({color:s,roughness:e,metalness:t,flatShading:!1,...n});let i={...n};return delete i.roughness,delete i.metalness,new zo({color:s,gradientMap:c0,...i})}var rc=new Map;function h0(s){if(!rc.has(s)){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle="rgba(15, 23, 42, 0.78)",i.beginPath(),i.arc(64,58,44,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 255, 0.75)",i.lineWidth=4,i.stroke(),i.beginPath(),i.moveTo(52,98),i.lineTo(64,118),i.lineTo(76,98),i.closePath(),i.fill(),i.font="54px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,64,60);let r=new Oi(n);r.colorSpace=Mt,rc.set(s,r)}let e=new dr({map:rc.get(s),transparent:!0,depthTest:!1}),t=new Po(e);return t.scale.set(.46,.46,1),t}function d0(s,e){let t=bt[s]||bt.chicken,n=new Te,i=s==="chicken"||s==="duck",r=i?je.feather:s==="cow"?je.cowSpots:je.fur,o=se(s==="cow"?16777215:t.bodyColor,.72,.04,{map:r}),l=se(t.accentColor,.58,.05),h=se(1579035,.15,.05),a=se(16777215,.1,0,{emissive:16777215,emissiveIntensity:.35}),c=se(16622767,.85,0),d=null,p=null,u={},f=[],y=(m,M,g,E,x=.026)=>{let _=new w(new Pe(x,8,8),h);_.position.set(M,g,E),m.add(_);let v=new w(new Pe(x*.38,6,6),a);v.position.set(M+(M>=0?x*.25:-x*.25),g+x*.32,E+x*.78),m.add(v)};if(i){let m=s==="duck",M=new w(new Pe(.255,14,10),o);M.scale.set(m?.92:.96,m?.8:.88,m?1.28:1.15),M.position.set(0,.27,0),M.castShadow=!0,n.add(M);let g=new w(new Pe(.175,10,8),se(m?16710083:16776171,.78,.02));g.scale.set(.92,.95,.85),g.position.set(0,.26,.14),n.add(g);for(let _ of[-1,1]){let v=new w(new Pe(.145,10,8),o);v.scale.set(.42,.72,1.35),v.position.set(_*.22,.29,-.02),v.rotation.z=_*-.22,v.rotation.x=.14,v.castShadow=!0,n.add(v),f.push({mesh:v,side:_,baseZ:_*-.22});let b=new w(new Pe(.085,8,6),o);b.scale.set(.35,.55,1.15),b.position.set(_*.22,.25,-.14),b.rotation.z=_*-.15,n.add(b);let R=new Te;R.position.set(_*.085,.14,.02),n.add(R),u[_<0?"l":"r"]=R;let A=new w(new ee(.022,.018,.14,6),l);if(A.position.set(0,-.07,0),R.add(A),m){let C=new w(new ee(.055,.068,.016,3),l);C.scale.set(1,1,1.35),C.position.set(0,-.13,.04),C.rotation.y=Math.PI,R.add(C)}else for(let C of[-.42,0,.42]){let N=new w(new ee(.009,.007,.065,5),l);N.rotation.x=Math.PI/2,N.rotation.z=C,N.position.set(Math.sin(C)*.025,-.128,.025+Math.cos(C)*.015),R.add(N)}}let E=new Te;E.position.set(0,.34,-.26);for(let _=-1;_<=1;_++){let v=new w(new Qe(.055,m?.18:.24,6),o);v.position.set(_*.045,.06-Math.abs(_)*.02,-.05),v.rotation.x=m?-.78:-.58,v.rotation.z=_*-.25,E.add(v)}n.add(E),p=E,d=new Te,d.position.set(0,.42,.15),n.add(d);let x=new w(new Pe(.155,12,10),o);if(x.scale.set(.96,.96,1.04),x.position.set(0,.08,.03),x.castShadow=!0,d.add(x),m){let _=new w(new Pe(.082,10,8),l);_.scale.set(1.08,.34,1.32),_.position.set(0,.058,.19),d.add(_);let v=new w(new Pe(.07,8,6),l);v.scale.set(.95,.24,1.15),v.position.set(0,.036,.18),d.add(v)}else{let _=se(14427686,.55);for(let[R,A,C,N]of[[0,.23,.06,.044],[0,.245,.01,.05],[0,.22,-.04,.04]]){let T=new w(new Pe(N,8,6),_);T.scale.set(.65,1.15,1),T.position.set(R,A,C),d.add(T)}let v=new w(new Pe(.034,8,6),_);v.scale.set(.7,1.25,.85),v.position.set(0,-.005,.155),d.add(v);let b=new w(new Qe(.046,.115,7),l);b.position.set(0,.058,.2),b.rotation.x=Math.PI/2,d.add(b)}for(let _ of[-1,1]){y(d,_*.095,.11,.135,.024);let v=new w(new Pe(.032,6,6),c);v.scale.set(.6,.7,.5),v.position.set(_*.115,.065,.11),d.add(v)}}else{let m=s==="sheep",M=s==="cow",g=s==="pig";if(M){let _=new w(new ee(.24,.25,.52,12),o);_.rotation.x=Math.PI/2,_.scale.set(.95,1,1.12),_.position.set(0,.41,0),_.castShadow=!0,n.add(_);let v=new w(new Pe(.245,12,10),o);v.scale.set(.92,1.08,.9),v.position.set(0,.41,.22),v.castShadow=!0,n.add(v);let b=new w(new Pe(.25,12,10),o);b.scale.set(.96,1.06,.92),b.position.set(0,.42,-.22),b.castShadow=!0,n.add(b);let R=new w(new ee(.135,.18,.24,10),o);R.position.set(0,.47,.34),R.rotation.x=.62,R.castShadow=!0,n.add(R);let A=se(16502760,.68,.02),C=new w(new Pe(.105,10,8),A);C.scale.set(1,.72,1.08),C.position.set(0,.185,-.15),n.add(C)}else{let _=new w(new Pe(.31,14,12),o);_.scale.set(.92,.86,1.18),_.position.set(0,.35,0),_.castShadow=!0,n.add(_)}if(m){let _=se(16711422,.92,.02),v=[[0,.43,.06,.25],[0,.41,-.14,.24],[-.18,.37,.08,.2],[.18,.37,.08,.2],[-.19,.36,-.12,.2],[.19,.36,-.12,.2],[-.12,.48,-.02,.19],[.12,.48,-.02,.19],[0,.37,-.27,.2],[0,.36,.22,.21],[-.12,.28,0,.17],[.12,.28,0,.17]];for(let[b,R,A,C]of v){let N=new w(new Pe(C,10,8),_);N.position.set(b,R,A),N.castShadow=!0,n.add(N)}}d=new Te,d.position.set(0,M?.51:.44,M?.38:.26),n.add(d);let E=m?se(3359061,.76):o,x=new w(new Pe(m?.17:M?.175:.205,12,10),E);if(x.scale.set(M?.86:.95,M?.9:.92,M?1.24:1.02),x.position.set(0,.04,.12),x.castShadow=!0,d.add(x),m){let _=new w(new Pe(.135,10,8),se(16711422,.92,.02));_.scale.set(1.08,.75,.95),_.position.set(0,.185,.1),d.add(_);let v=new w(new Pe(.095,10,8),se(4674921,.75));v.scale.set(1.05,.78,.9),v.position.set(0,-.015,.24),d.add(v)}else if(g){let _=new w(new ee(.082,.09,.07,12),l);_.rotation.x=Math.PI/2,_.scale.set(1.15,1,.85),_.position.set(0,0,.305),d.add(_);for(let v of[-1,1]){let b=new w(new Pe(.017,6,6),h);b.position.set(v*.032,.006,.34),d.add(b)}}else if(M){let _=new w(new Pe(.115,10,8),se(16502760,.65,.02));_.scale.set(1.12,.72,.84),_.position.set(0,-.03,.28),d.add(_);for(let v of[-1,1]){let b=new w(new Pe(.016,6,6),h);b.position.set(v*.048,-.01,.365),d.add(b)}}for(let _ of[-1,1]){let v=new w(new Pe(.082,8,6),E);if(v.scale.set(1.15,.55,.68),v.position.set(_*(m?.175:M?.18:.205),g?.14:.11,.09),v.rotation.z=_*(m?-.62:g?-.35:-.45),v.rotation.y=_*.22,d.add(v),M){let J=new w(new Qe(.032,.135,8),se(16708551,.45));J.position.set(_*.11,.2,.1),J.rotation.z=_*-.45,J.rotation.x=.2,d.add(J)}if(y(d,_*(m?.092:M?.095:.105),.085,M?.255:.245,.024),g){let J=new w(new Pe(.042,6,6),c);J.scale.set(.65,.75,.6),J.position.set(_*.145,.02,.22),d.add(J)}let b=m?se(3359061,.8):o,R=se(g?10424889:1976635,.55),A=M?.26:.21,C=M?.135:.11,N=C+A*.5-.01,T=_*(M?.14:.145),D=M?.042:.048,U=M?.035:.042,B=M?[-.24,.23]:[-.19,.19];for(let J=0;J<B.length;J++){let Y=B[J],W=(J===1?"f":"b")+(_<0?"l":"r"),O=new Te;O.position.set(T,N,Y),n.add(O),u[W]=O;let z=new w(new ee(D,U,A,8),b);z.position.set(0,C-N,0),z.castShadow=!0,O.add(z);let q=new w(new ee(U+.003,U+.006,.045,8),R);q.position.set(0,.023-N,0),O.add(q)}}if(g){let _=new w(new Ft(.048,.016,6,12,Math.PI*1.45),l);_.position.set(0,.39,-.35),_.rotation.y=Math.PI/2,n.add(_),p=_}else if(m){let _=new w(new Pe(.08,8,6),se(16711422,.92));_.position.set(0,.34,-.36),n.add(_),p=_}else{let _=new Te;_.position.set(0,.48,-.44);let v=new w(new ee(.018,.014,.24,6),o);v.position.set(0,-.09,-.05),v.rotation.x=.45,_.add(v);let b=new w(new Qe(.038,.08,6),se(1976635,.7));b.position.set(0,-.2,-.1),b.rotation.x=Math.PI+.45,_.add(b),n.add(_),p=_}}return n.userData={animalId:s,headGroup:d,tail:p,legs:u,wings:f,headBaseY:d?d.position.y:0,headBaseZ:d?d.position.z:0},n.scale.setScalar(t.scale*(e?.92:.56)),n}function u0(s,e){let t=Bt[s]||Bt.sweet_potato,n=new Te,i=se(t.leafColor,.76,.03,{map:je.foliage}),r=se(6660877,.72,.03,{map:je.foliage}),o=se(1409085,.82,.02,{map:je.foliage}),l=se(t.color,.46,.06),h=(a,c,d,p,u,f,y=.14,m=.22,M=i)=>{let g=new w(new Pe(.5,8,6),M);g.scale.set(y*2,.04,m*2),g.position.set(a,c,d),g.rotation.set(p,u,f),g.castShadow=!0,n.add(g)};if(s==="sweet_potato"){for(let a=0;a<10;a++){let c=a/10*Math.PI*2+a%2*.25,d=.12+a%3*.07;h(Math.cos(c)*d,.09+a%2*.04,Math.sin(c)*d,.38,-c+Math.PI/2,0,.1,.14,a%2===0?i:r)}for(let a=0;a<5;a++){let c=a/5*Math.PI*2+.3;h(Math.cos(c)*.07,.18,Math.sin(c)*.07,.25,-c+Math.PI/2,0,.085,.11,r)}if(e.pct>.4){let a=[[-.12,.055,.09,.4],[.13,.06,.05,-.5],[.02,.05,-.13,1.1]];for(let[c,d,p,u]of a){let f=new w(new Pe(.085,10,8),l);f.scale.set(1.42,.76,.78),f.position.set(c,d,p),f.rotation.set(.18,u,.12),f.castShadow=!0,n.add(f)}}}else if(s==="corn"){let a=new w(new ee(.032,.048,.68,8),o);a.position.y=.34,a.castShadow=!0,n.add(a);for(let d=0;d<7;d++){let p=d/7*Math.PI*2+d*.4,u=.16+d*.068,f=new w(new Qe(.065,.36,5),d%2===0?i:r);f.scale.set(1.1,1,.25),f.position.set(Math.cos(p)*.14,u,Math.sin(p)*.14),f.rotation.y=-p+Math.PI/2,f.rotation.x=1.05,f.castShadow=!0,n.add(f)}let c=se(16639626,.78);for(let d=0;d<4;d++){let p=d/4*Math.PI*2,u=new w(new Qe(.018,.16,5),c);u.position.set(Math.cos(p)*.025,.73,Math.sin(p)*.025),u.rotation.z=Math.cos(p)*-.3,u.rotation.x=Math.sin(p)*.3,n.add(u)}if(e.pct>.42){let d=[[.075,.38,.02,.38,.25],[-.07,.46,-.02,-.35,-.22]];for(let[p,u,f,y,m]of d){let M=new Te;M.position.set(p,u,f),M.rotation.set(0,m,y);let g=new w(new ee(.044,.05,.18,10),l);g.position.y=.06,g.castShadow=!0,M.add(g);let E=new w(new Pe(.044,8,6),l);E.position.y=.15,M.add(E);for(let x of[-1,1]){let _=new w(new Qe(.042,.16,5),r);_.scale.set(1,1,.35),_.position.set(x*.04,.04,0),_.rotation.z=x*-.32,M.add(_)}n.add(M)}}}else if(s==="tomato"){let a=se(9584654,.85),c=new w(new ee(.024,.028,.74,6),a);c.position.set(-.04,.37,-.03),c.castShadow=!0,n.add(c);let d=new w(new ee(.022,.034,.62,6),o);d.position.set(.01,.31,.01),n.add(d);for(let p=0;p<10;p++){let u=p/10*Math.PI*2+p*.5,f=.14+p/10*.44;h(Math.cos(u)*.11,f,Math.sin(u)*.11,.45,-u+Math.PI/2,0,.075,.105,p%2===0?i:o)}if(e.pct>.25&&e.pct<=.75){let p=se(16707722,.5);for(let[u,f,y]of[[.14,.46,.08],[-.12,.35,.1]]){let m=new w(new Pe(.03,6,6),p);m.position.set(u,f,y),n.add(m)}}if(e.pct>.42){let p=[[.14,.28,.09],[-.12,.38,.11],[.1,.47,-.09],[-.08,.23,-.12]];for(let[u,f,y]of p){let m=new w(new Pe(.072,10,8),l);m.scale.set(1.05,.88,1.05),m.position.set(u,f,y),m.castShadow=!0,n.add(m);let M=new w(new Qe(.032,.03,5),o);M.position.set(u,f+.068,y),M.rotation.x=Math.PI,n.add(M)}}}else if(s==="strawberry"){for(let d=0;d<10;d++){let p=d/10*Math.PI*2,u=.11+d%2*.05;h(Math.cos(p)*u,.09+d%2*.03,Math.sin(p)*u,.42,-p+Math.PI/2,0,.085,.105,d%2===0?i:r)}let a=se(16777215,.55),c=se(16436245,.5);for(let[d,p,u]of[[.11,.18,.06],[-.1,.19,-.05]]){let f=new w(new Pe(.036,7,6),a);f.scale.set(1.2,.35,1.2),f.position.set(d,p,u),n.add(f);let y=new w(new Pe(.016,6,6),c);y.position.set(d,p+.012,u),n.add(y)}if(e.pct>.42){let d=[[.14,.085,.1],[-.14,.09,.08],[.04,.085,-.15],[-.07,.095,-.11]];for(let[p,u,f]of d){let y=new w(new Qe(.055,.11,8),l);y.rotation.x=Math.PI,y.position.set(p,u,f),y.castShadow=!0,n.add(y);let m=new w(new Qe(.048,.03,5),o);m.position.set(p,u+.052,f),n.add(m)}}}else{for(let c=0;c<7;c++){let d=c/7*Math.PI*2+.3,p=.2+c%2*.06;h(Math.cos(d)*p,.09+c%2*.04,Math.sin(d)*p,.32,-d+Math.PI/2,0,.12,.14,c%2===0?i:o)}let a=new w(new Ft(.07,.014,5,10,Math.PI*1.4),r);if(a.position.set(-.18,.06,.14),a.rotation.x=Math.PI/2,n.add(a),e.pct>.42){let c=new Te;c.position.set(0,.13,0);for(let p=0;p<8;p++){let u=p/8*Math.PI*2,f=new w(new Pe(.105,10,8),l);f.scale.set(.76,.88,1.15),f.position.set(Math.cos(u)*.048,0,Math.sin(u)*.048),f.rotation.y=-u,f.castShadow=!0,c.add(f)}let d=new w(new ee(.02,.034,.11,6),o);d.position.set(.01,.11,0),d.rotation.z=-.28,c.add(d),n.add(c)}}if(e.state==="ready"){let a=s==="corn"||s==="tomato"?.92:.64,c=new w(new Dt(.11),se(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));c.position.y=a,n.add(c)}return n.scale.setScalar(.38+e.pct*.62),n}var sa=class{constructor(e,t,n,i={}){this.canvas=e,this.labelsContainer=t,this.store=n,this.callbacks=i,this.mode="island",this.clock=new $o,this.elapsed=0,this.raycaster=new Hs,this.pointer=new Ee,this.plotMeshes=[],this.forestMeshes=[],this.placedDecorGroups=new Map,this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this.activeFestival=bd(),this.festivalSkyLanterns=[],this.festivalPoints=null,this.festivalGroup=null,this.buildSelectedId=null,this.buildDragging=!1,this.buildDragLastValid=null,this.buildGroundPlane=new Jt(new L(0,1,0),0),this.buildHighlightMesh=null,this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new Rs,this.scene.background=new be(727340),this.scene.fog=new Ao(13101307,36,98),this.camera=new Ot(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new Bi({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});let e="ontouchstart"in window||navigator.maxTouchPoints>0;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.5:2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Zl,this.renderer.toneMapping=Kl,this.renderer.toneMappingExposure=1.08,this._contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this._contextLost=!0},!1),this.canvas.addEventListener("webglcontextrestored",()=>{this._contextLost=!1,this.applySkyMode(this.store.skyMode),this.syncFromState(),this._updateCameraPose(),this.renderer.render(this.scene,this.camera)},!1),this._fixedAzimuth=Math.PI/4,this._fixedPolar=Math.acos(.68/Math.hypot(.56,.68,.56)),this.camGestureMode="pan",this.controls=new ia(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.enablePan=!0,this.controls.zoomSpeed=.9,this.controls.addEventListener("change",()=>{this.mode!=="tent"&&this.controls&&(this.controls.target.x=dt.clamp(this.controls.target.x,-14,14),this.controls.target.z=dt.clamp(this.controls.target.z,-14,14))}),this._applyControlsMode(!1)}setCamGestureMode(e){return this.camGestureMode=e==="rotate"?"rotate":"pan",this.mode!=="tent"&&this._applyControlsMode(!1),this.camGestureMode}resetCampCamera(){this.mode!=="tent"&&this._updateCameraPose()}_applyControlsMode(e){if(this.controls)if(e)this.controls.enableRotate=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.mouseButtons={LEFT:$t.ROTATE,MIDDLE:$t.DOLLY,RIGHT:$t.PAN},this.controls.touches={ONE:on.ROTATE,TWO:on.DOLLY_PAN};else{let t=this.camGestureMode==="rotate";this.controls.enableRotate=!0,this.controls.enablePan=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2,this.controls.screenSpacePanning=!1,this.controls.panSpeed=1.05,this.controls.rotateSpeed=.78,this.controls.mouseButtons={LEFT:t?$t.ROTATE:$t.PAN,MIDDLE:$t.DOLLY,RIGHT:t?$t.PAN:$t.ROTATE},this.controls.touches={ONE:t?on.ROTATE:on.PAN,TWO:t?on.DOLLY_PAN:on.DOLLY_ROTATE}}}_initLighting(){this.hemiLight=new Vo(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new Vi(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let e=21;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new Xo(16747556,2.4,9),this.fireLight.position.set(3.4,1.2,-7.2),this.scene.add(this.fireLight);let t=new ot,n=[];for(let i=0;i<180;i++)n.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);t.setAttribute("position",new We(n,3)),this.stars=new ki(t,new fi({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}_updateFogRange(){if(!this.scene.fog||!this.camera)return;let e=this.camera.position.length();this.scene.fog.near=e+11,this.scene.fog.far=e+68}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8702965:1714762),this.scene.fog.color.setHex(t?13101307:2373724),this._updateFogRange(),this.hemiLight.color.setHex(t?16776171:8038133),this.hemiLight.groundColor.setHex(t?8040602:1516864),this.hemiLight.intensity=t?1.12:.85,this.sunLight.color.setHex(t?16773316:12901631),this.sunLight.intensity=t?1.75:1.3,this.stars&&(this.stars.visible=!t)}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800,n=e/t;if(this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){this.tentCtrl&&this.tentCtrl.resetCamera();return}let i=0,r=0,o=-.5,l=n<1?46:34;this.camera.position.set(i+l*.56,r+l*.68,o+l*.56),this.controls?(this.controls.target.set(i,r,o),this.controls.minDistance=16,this.controls.maxDistance=68,this.controls.update()):this.camera.lookAt(i,r,o),this._updateFogRange()}_buildIslandScene(){this.islandGroup=new Te,this.scene.add(this.islandGroup);let e=K=>1+.11*Math.sin(K*2+.4)+.08*Math.cos(K*3-.9)+.05*Math.sin(K*5+1.2),t=16.5;this._islandScaleFn=e;let n=-2.1,i=t*e(n),r=Math.cos(n)*i,o=Math.sin(n)*i;this.airshipDockMeta={x:r,z:o,ang:n};let l=yi.find(K=>K.id==="airship");l&&(l.pos.set(r+Math.cos(n)*3.5,.2,o+Math.sin(n)*3.5),l.labelY=8.8);let h=r-Math.cos(n)*2.2+Math.sin(n)*3.1,a=o-Math.sin(n)*2.2-Math.cos(n)*3.1;this.merchantMeta={x:h,z:a};let c=yi.find(K=>K.id==="merchant");c&&c.pos.set(h,0,a);let d=[{x:1.2,z:-11,rx:2.3,rz:2.3},{x:4.1,z:-7.2,rx:2.4,rz:1.6},{x:-2.4,z:-1.8,rx:2.9,rz:2.4},{x:2.4,z:-1.8,rx:2.9,rz:2.4},{x:0,z:5.2,rx:8.4,rz:3.8},{x:6.6,z:5.2,rx:2.4,rz:2.4},{x:h,z:a,rx:2.2,rz:2},{x:r,z:o,rx:2.6,rz:2.2},{x:-10.5,z:-4.5,rx:1.1,rz:1.1},{x:-10.5,z:1.5,rx:1.1,rz:1.1},{x:10.5,z:-3.2,rx:1.1,rz:1.1},{x:10.5,z:1.5,rx:1,rz:1},{x:7.8,z:11.4,rx:1.1,rz:1.1}],p=(K,ve,De)=>{let ge=De>.86?dt.clamp((1-De)/.14,0,1):1;for(let _e of d){let we=Math.hypot((K-_e.x)/_e.rx,(ve-_e.z)/_e.rz);we<1.35&&(ge*=dt.clamp((we-.85)/.5,0,1))}return ge},u=48,f=14,y=4,m=[],M=[],g=[],E=[],x=new be(16777215),_=new be(16187368),v=new be(13823446),b=new be(7049054),R=new be(2972236),A=new be,C=(K,ve,De,ge)=>(m.push(K,ve,De),M.push(K/32+.5,De/32+.5),g.push(ge.r,ge.g,ge.b),m.length/3-1),N=(K,ve,De=Math.hypot(K,ve)/t)=>{let ge=p(K,ve,De);return(.24*Math.sin(K*.48+.5)*Math.cos(ve*.45-.3)+.14*Math.sin((K+ve)*.65)+.08*Math.cos((K-ve)*.9))*ge},T=C(0,0,0,x),D=[];for(let K=1;K<=f;K++){D.push(m.length/3);let ve=K/f;for(let De=0;De<u;De++){let ge=De/u*Math.PI*2,_e=t*ve*e(ge),we=Math.cos(ge)*_e,Et=Math.sin(ge)*_e,lt=N(we,Et,ve);A.copy(x),lt>.02?A.lerp(_,Math.min(1,lt*2.5)):lt<-.02&&A.lerp(v,Math.min(1,-lt*3)),C(we,lt,Et,A)}}for(let K=0;K<u;K++){let ve=(K+1)%u;E.push(T,D[0]+ve,D[0]+K)}for(let K=0;K<f-1;K++){let ve=D[K],De=D[K+1];for(let ge=0;ge<u;ge++){let _e=(ge+1)%u;E.push(ve+ge,ve+_e,De+_e),E.push(ve+ge,De+_e,De+ge)}}let U=[];for(let K=0;K<=y;K++){U.push(m.length/3);let ve=K/y,De=dt.lerp(1,.92,ve);for(let ge=0;ge<u;ge++){let _e=ge/u*Math.PI*2,we=t*e(_e)*De,Et=Math.cos(_e)*we,lt=Math.sin(_e)*we,V=.16*Math.sin(_e*5+.7)+.1*Math.cos(_e*9-.4)+.06*Math.sin(_e*13+1.1),Ae=-.82*ve+V*ve;A.copy(x).lerp(b,ve),C(Et,Ae,lt,A)}}for(let K=0;K<y;K++){let ve=U[K],De=U[K+1];for(let ge=0;ge<u;ge++){let _e=(ge+1)%u;E.push(ve+ge,De+_e,ve+_e),E.push(ve+ge,De+ge,De+_e)}}let B=new ot;B.setAttribute("position",new We(m,3)),B.setAttribute("uv",new We(M,2)),B.setAttribute("color",new We(g,3)),B.setIndex(E),B.computeVertexNormals();let J=new w(B,se(16777215,.88,.04,{map:je.grass,vertexColors:!0}));J.receiveShadow=!0,this.islandGroup.add(J);let Y=[11187910,10135738,12635096],W=14,O=new Qe(t+.1,W,48,12),z=O.attributes.position,q=new Float32Array(z.count*3),ye=new L,H=new be(6589538),I=new be(10137764),X=new be(12109524),ce=new be(8294307),F=new be;for(let K=0;K<z.count;K++){ye.fromBufferAttribute(z,K);let ve=Math.hypot(ye.x,ye.z),De=1-dt.clamp((ye.y+W*.5)/W,0,1);if(ve>.15){let ge=Math.atan2(-ye.z,ye.x),_e=1+(e(ge)-1)*(.25+.75*De),we=Math.atan2(ye.z,ye.x),Et=1-Math.pow(De,3)*.72,lt=(Math.sin(we*4+ye.y*.45)*.58+Math.cos(we*7-ye.y*.6)*.28)*Et,V=Math.sin(ye.y*1.15+we*2)*.32*Math.sin(De*Math.PI),Ae=Math.max(.42,_e*((ve+lt+V)/ve));ye.x*=Ae,ye.z*=Ae,z.setXYZ(K,ye.x,ye.y,ye.z)}De>.88?F.copy(I).lerp(H,(De-.88)/.12):De>.5?F.copy(X).lerp(I,(De-.5)/.38):F.copy(ce).lerp(X,De/.5),q[K*3]=F.r,q[K*3+1]=F.g,q[K*3+2]=F.b}O.setAttribute("color",new It(q,3)),O.computeVertexNormals();let ae=new w(O,se(16777215,.92,.04,{map:je.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));ae.rotation.x=Math.PI,ae.position.y=-7.18,ae.castShadow=!0,ae.receiveShadow=!1,this.islandGroup.add(ae);for(let K=0;K<3;K++){let ve=K/3*Math.PI*2+.5,De=new Qe(1.25,3.6,12,4),ge=new w(De,se(Y[(K+1)%3],.92,.04,{map:je.rock}));ge.rotation.x=Math.PI+(K%2===0?.08:-.08),ge.rotation.z=K%2===0?-.08:.08,ge.position.set(Math.cos(ve)*1.95,-12.6-K%2*.35,Math.sin(ve)*1.95),this.islandGroup.add(ge);let _e=new w(new yr(.46+K%2*.16,1),se(Y[K%3],.9,.04,{map:je.rock}));_e.scale.set(1.15,.85,1),_e.position.set(Math.cos(ve+.6)*(4.8+K%2*1.4),-12.8-K%3*.5,Math.sin(ve+.6)*(4.8+K%2*1.4)),this.islandGroup.add(_e)}let j=se(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let K=0;K<8;K++){let ve=K/8*Math.PI*2+.35,De=new w(new Dt(.9,0),j);De.scale.set(.62,1.7,.62);let ge=K%2===0?10.6:7.4,_e=K%2===0?-4.4:-7.6;De.position.set(Math.cos(ve)*ge,_e,Math.sin(ve)*ge),De.rotation.set(Math.sin(ve)*.45,ve,Math.cos(ve)*.45),this.islandGroup.add(De),this.crystals.push(De)}this.getGrassHeight=N,this.pasturePathStones=[],this.secondPasturePathStones=[],this.secondPasturePathGroup=null,this.swayingFlora=[];let $=se(5021279,.86,.02),re=se(6601332,.86,.02),fe=se(4164178,.9,.02),P=[16707722,16622767,16317180,14202110].map(K=>se(K,.68,.02)),de=[],te=[],ne=(K,ve)=>{let De=Math.atan2(ve,K),ge=Math.hypot(K,ve);if(ge<.8||ge>15*e(De))return!1;for(let _e of d)if(Math.hypot((K-_e.x)/(_e.rx+.42),(ve-_e.z)/(_e.rz+.42))<1)return!1;for(let[_e,we]of te)if(Math.hypot(K-_e,ve-we)<.98)return!1;for(let[_e,we]of de)if(Math.hypot(K-_e,ve-we)<.68)return!1;return!0},me=new Qe(.068,.34,4);me.translate(0,.16,0);let Se=new wt(.15,0),Re=new wt(.062,0);for(let K=0;K<750&&de.length<96;K++){let ve=Math.sin(K*12.9898+1.7)*43758.5453%1,De=Math.sin(K*78.233+3.1)*19283.13%1,ge=((ve+1)%1-.5)*32,_e=((De+1)%1-.5)*32;if(!ne(ge,_e))continue;de.push([ge,_e]);let we=new Te,Et=N(ge,_e);we.position.set(ge,Et-.025,_e);let lt=.88+K%4*.16;we.scale.setScalar(lt);let V=new w(Se,fe);V.scale.set(1.45,.34,1.35),V.position.y=.02,we.add(V);let Ae=10+K%4;for(let Oe=0;Oe<Ae;Oe++){let Ve=Oe/Ae*Math.PI*2+K*.37+Oe%2*.2,oe=Oe%2===0,it=new w(me,Oe%3===0?re:$),rt=oe?.09:.035,pt=oe?.52+Oe%3*.08:.18+Oe%3*.06;it.position.set(Math.cos(Ve)*rt,0,Math.sin(Ve)*rt),it.rotation.order="YXZ",it.rotation.y=-Ve,it.rotation.x=pt;let an=oe?.68+Oe%3*.14:.92+Oe%3*.18;it.scale.set(1+Oe%2*.25,an,.72),we.add(it)}if(K%3===0){let Oe=P[K%P.length],Ve=P[(K+2)%P.length],oe=4+K%3;for(let it=0;it<oe;it++){let rt=it/oe*Math.PI*2+K*.7,pt=.06+it%2*.08,an=.17+it%3*.065,tn=new w(me,$);tn.scale.set(.42,an/.32,.42),tn.position.set(Math.cos(rt)*pt,0,Math.sin(rt)*pt),tn.rotation.z=Math.cos(rt)*.12,tn.rotation.x=Math.sin(rt)*.12;let At=new w(Re,it%3===0?Ve:Oe),Ct=.75+it%3*.22;At.scale.set(Ct*1.15,Ct*.62,Ct*1.15),At.position.set(Math.cos(rt)*(pt+.015),an,Math.sin(rt)*(pt+.015)),we.add(tn,At)}}this.islandGroup.add(we),this.swayingFlora.push({group:we,phase:ge*.45+_e*.35+K*.2,amp:.075+K%3*.02})}this.pineTrees=[],[[-10.5,-4.5,.95],[-10.5,1.5,.88],[10.5,-3.2,.88],[10.5,1.5,.72],[7.8,11.4,.84]].forEach(([K,ve,De],ge)=>{let _e=this._makePineTree();_e.position.set(K,0,ve),_e.scale.setScalar(De);let we=new w(new ee(1,1,2.8,8),new Ut({visible:!1}));we.position.y=1.4,_e.add(we),this.islandGroup.add(_e),this.pineTrees.push({id:`tree_${ge}`,label:`\u{1F332} \u677E\u6A39 #${ge+1}`,group:_e,hitMesh:we,defaultPos:{x:K,z:ve,rot:0}})}),[[-4.8,-1.9,8.7,-.35],[3,-2.05,8.6,.3],[4.5,-2.35,7.6,.55]].forEach(([K,ve,De,ge],_e)=>{let we=new w(new Dt(.52,0),j);we.scale.set(.62,1.7,.62),we.position.set(K,ve,De),we.rotation.set(.35,ge,(_e%2===0?1:-1)*.25),this.islandGroup.add(we),this.crystals.push(we)});let Xe=se(16775920,.95),Ue=se(14675196,.95);for(let K=0;K<22;K++){let ve=new Te,De=4+K%2;for(let we=0;we<De;we++){let Et=new w(new wt(1.35+we%3*.42,1),we===0?Ue:Xe);Et.position.set((we-De*.5)*1.15,we%2*.32-(we===0?.35:0),(we*37%3-1)*.55),Et.scale.set(1.45,.62,1.15),ve.add(Et)}let ge=K/22*Math.PI*2,_e=15.2+K%4*5.2;ve.position.set(Math.cos(ge)*_e,-3.2-K%3*1.35,Math.sin(ge)*_e),ve.userData={angle:ge,dist:_e,speed:.015+K%3*.008},this.scene.add(ve),this.clouds.push(ve)}this.zoneHitMeshes=[],(this.pineTrees||[]).forEach(K=>{this._registerHit(K.hitMesh,null,{buildId:K.id})}),this._buildTentZone(),this._buildFarmZone(),this._buildForestZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone(),this._buildAirshipDockZone(),this._buildDistantIslands(),this.applyCampLayout(),this._buildFestivalScenery()}_buildDistantIslands(){this.distantIslands=[],this.distantSpinners=[];let e=(N,T,D,U=3.2,B=3.8,J=.5)=>{let Y=new Te,W=ie=>1+.13*Math.sin(ie*2+J)+.09*Math.cos(ie*3-J*1.4)+.05*Math.sin(ie*5+J*.7),O=new ee(U,U*1.05,.42,24,2),z=O.attributes.position,q=new L;for(let ie=0;ie<z.count;ie++){if(q.fromBufferAttribute(z,ie),Math.hypot(q.x,q.z)>.2){let P=W(Math.atan2(q.z,q.x));q.x*=P,q.z*=P}z.setXYZ(ie,q.x,q.y,q.z)}O.computeVertexNormals();let ye=new w(O,se(N,.88,.04,{map:je.grass}));ye.position.y=-.2,Y.add(ye);let H=new Qe(U*.98,B,24,6),I=H.attributes.position,X=new Float32Array(I.count*3),ce=new L,F=new be(T).lerp(new be(11583183),.35),ae=new be(T).lerp(new be(8096670),.35),j=new be;for(let ie=0;ie<I.count;ie++){ce.fromBufferAttribute(I,ie);let P=Math.atan2(ce.z,ce.x),de=dt.clamp((ce.y+B*.5)/B,0,1),te=1+Math.sin(P*4+de*3.5+J)*.09*(1-de*.4),ne=W(P);ce.x*=ne*te,ce.z*=ne*te,I.setXYZ(ie,ce.x,ce.y,ce.z),j.copy(ae).lerp(F,de),X[ie*3]=j.r,X[ie*3+1]=j.g,X[ie*3+2]=j.b}H.setAttribute("color",new It(X,3)),H.computeVertexNormals();let $=new w(H,se(16777215,.92,.04,{map:je.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));$.rotation.x=Math.PI,$.position.y=-.38-B*.5,Y.add($);let re=se(D,.22,.25,{emissive:D,emissiveIntensity:1.05});for(let ie=0;ie<3;ie++){let P=ie/3*Math.PI*2+J,de=new w(new Dt(.32,0),re);de.scale.set(.58,1.55,.58),de.rotation.z=ie%2===0?.25:-.25,de.position.set(Math.cos(P)*U*.65,-1.35-ie%2*.35,Math.sin(P)*U*.65),Y.add(de)}let fe=se(T,.92,.04,{map:je.rock});for(let ie=0;ie<3;ie++){let P=ie/3*Math.PI*2+J+.9,de=new w(new wt(.28+ie%2*.12,0),fe);de.scale.set(1.1,.75,.95),de.position.set(Math.cos(P)*(U+.85),-.9-ie*.45,Math.sin(P)*(U+.85)),Y.add(de)}return Y},t=e(3436620,4674921,3003583,3.2,3.8,.4),n=new w(new k(1.75,.12,1.45),se(9263922,.88,.04,{map:je.wood}));n.position.set(-.55,.06,-.25);let i=new w(new k(1.35,.88,1.05),se(10186051,.85,.04,{map:je.wood}));i.position.set(-.55,.52,-.25);let r=new w(new Qe(1.12,.78,4),se(3359061,.82));r.rotation.y=Math.PI/4,r.position.set(-.55,1.32,-.25);let o=se(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.3}),l=new w(new k(.32,.3,.06),o);l.position.set(-.55,.56,.28),t.add(n,i,r,l);let h=this._makePineTree();h.scale.setScalar(.46),h.position.set(-1.65,0,.85);let a=this._makePineTree();a.scale.setScalar(.36),a.position.set(.35,0,-1.35),t.add(h,a);let c=new Te;c.position.set(1.05,0,.55);let d=new w(new Dt(.34,0),se(3718648,.2,.25,{emissive:3003583,emissiveIntensity:1.35}));d.position.y=.82;let p=new w(new Ft(.56,.035,6,18),se(3003583,.2,.3,{emissive:3003583,emissiveIntensity:.9}));p.rotation.x=Math.PI/2,p.position.y=.82,c.add(d,p),this.distantSpinners.push({mesh:d,speed:.9});for(let N=0;N<5;N++){let T=N/5*Math.PI*2,D=new w(new k(.16,.48+N%2*.16,.16),se(6583435,.9));D.position.set(Math.cos(T)*.85,.24,Math.sin(T)*.85),D.rotation.y=-T,c.add(D)}t.add(c),t.position.set(6.2,2.2,-34),t.userData={baseY:2.2,phase:.3},this.islandGroup.add(t),this.distantIslands.push(t);let u=e(5781052,3879738,16347926,3.4,4.1,1.8),f=se(4674921,.88,.05),y=new w(new k(3.2,.18,1.9),f);y.position.set(0,.09,0);let m=new w(new k(2.6,.16,1.35),f);m.position.set(0,.26,0),u.add(y,m);let M=se(12131356,.6,.18),g=se(16498468,.28,.65,{emissive:14251782,emissiveIntensity:.65});for(let N of[-.95,.95]){let T=new w(new ee(.34,.38,.26,8),f);T.position.set(N,.45,0);let D=new w(new ee(.21,.26,2.25,10),M);D.position.set(N,1.55,0);let U=new w(new Dt(.28,0),g);U.position.set(N,2.82,0);let B=new w(new Pe(.14,8,8),se(16707722,.2,.1,{emissive:16347926,emissiveIntensity:1.4}));B.position.set(N*.65,1.82,.22),u.add(T,D,U,B)}let E=new w(new k(2.55,.2,.38),M);E.position.set(0,2.15,0);let x=new w(new k(2.95,.22,.48),g);x.position.set(0,2.52,0);let _=new w(new Dt(.28,1),g);_.position.set(0,1.48,0),this.distantSpinners.push({mesh:_,speed:1.1}),u.add(E,x,_),u.position.set(11.8,0,-24),u.rotation.y=-.35,u.userData={baseY:0,phase:1.9},this.islandGroup.add(u),this.distantIslands.push(u);let v=e(3029838,2568255,11032055,3.6,4.5,3.1),b=se(4148320,.88,.08),R=se(12616956,.2,.2,{emissive:11032055,emissiveIntensity:1.3});for(let N=0;N<4;N++){let T=N/4*Math.PI*2+.35,D=Math.cos(T)*1.45,U=Math.sin(T)*1.45,B=1.7+N%2*.45,J=new w(new ee(.12,.28,B,4),b);J.position.set(D,B*.5,U),J.rotation.y=T+Math.PI/4,J.rotation.z=N%2===0?.06:-.06;let Y=new w(new k(.32,.1,.32),R);Y.position.set(D,B*.58,U),Y.rotation.y=T,v.add(J,Y)}let A=new w(new Ft(.75,.06,8,22),se(11032055,.2,.25,{emissive:12616956,emissiveIntensity:1.3}));A.position.set(0,1.15,0),this.distantSpinners.push({mesh:A,speed:.7}),v.add(A);let C=se(13358561,.95,0,{transparent:!0,opacity:.24,depthWrite:!1});for(let N=0;N<6;N++){let T=N/6*Math.PI*2,D=new w(new wt(1.1,1),C);D.scale.set(1.85,.32,1.45),D.position.set(Math.cos(T)*2.25,.1+N%2*.22,Math.sin(T)*2.25),v.add(D)}v.position.set(13.5,2.6,-46),v.userData={baseY:2.6,phase:3.4},this.islandGroup.add(v),this.distantIslands.push(v)}_makePineTree(){let e=this.activeFestival?this.activeFestival.id:null,t=new Te,n=se(8144936,.92,.04,{map:je.bark});for(let x=0;x<4;x++){let _=x/4*Math.PI*2+.25,v=new w(new ee(.05,.11,.34,7),n);v.position.set(Math.cos(_)*.15,.09,Math.sin(_)*.15),v.rotation.z=-Math.cos(_)*.65,v.rotation.x=Math.sin(_)*.65,t.add(v)}let i=new w(new ee(.035,.22,2.48,10),n);i.position.y=1.24,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let r=[],o=new L(0,1,0);[{y:.84,count:6,len:.92,droop:-.14,r:.042},{y:1.2,count:6,len:.76,droop:-.06,r:.036},{y:1.54,count:5,len:.58,droop:.06,r:.03},{y:1.86,count:5,len:.42,droop:.16,r:.025},{y:2.16,count:4,len:.26,droop:.28,r:.02}].forEach((x,_)=>{for(let v=0;v<x.count;v++){let b=v/x.count*Math.PI*2+_*.52,R=new L(Math.cos(b),x.droop,Math.sin(b)).normalize(),A=new L(0,x.y,0),C=A.clone().addScaledVector(R,x.len),N=new w(new ee(x.r*.45,x.r,x.len,6),n);N.position.copy(A).lerp(C,.5),N.quaternion.setFromUnitVectors(o,R),N.castShadow=!0,t.add(N),r.push({pos:A.clone().lerp(C,.55),tier:_}),r.push({pos:C,tier:_})}}),r.push({pos:new L(0,2.44,0),tier:4});let h=[],a=211,c=()=>(a=a*16807%2147483647,(a-1)/2147483646);r.forEach(({pos:x,tier:_})=>{let v=_>=4?10:7;for(let b=0;b<v;b++){let R=c()*Math.PI*2,A=.04+c()*(.24-_*.025),C=(c()-.45)*.14,N=.085+c()*.065;h.push({x:x.x+Math.cos(R)*A,y:x.y+C,z:x.z+Math.sin(R)*A,sc:N,rx:(c()-.5)*.8,ry:c()*Math.PI*2,rz:(c()-.5)*.8})}});let d=new Qe(.85,1.9,5),p=se(16777215,.84,.03),u=new Kn(d,p,h.length);u.castShadow=!0,u.receiveShadow=!0;let f=new yt,y=new be(e==="halloween"?3874130:e==="christmas"?1458734:1786674),m=new be(e==="halloween"?10105874:e==="christmas"?2254918:2976335),M=new be(e==="halloween"?15357964:e==="christmas"?3837795:5420936),g=new be(15857145),E=new be;if(h.forEach((x,_)=>{f.position.set(x.x,x.y,x.z),f.rotation.set(x.rx,x.ry,x.rz),f.scale.set(x.sc*1.2,x.sc*.9,x.sc*1.2),f.updateMatrix(),u.setMatrixAt(_,f.matrix);let v=dt.clamp((x.y-.72)/1.8,0,1);v<.5?E.lerpColors(y,m,v*2):E.lerpColors(m,M,(v-.5)*2),e==="christmas"&&v>.68&&E.lerp(g,(v-.68)/.32*.72),u.setColorAt(_,E)}),u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),t.add(u),e==="christmas"){let x=new Rt({color:16638023,emissive:16096779,emissiveIntensity:.9,roughness:.25,metalness:.5}),_=new w(new Dt(.22,0),x);_.position.y=2.66,_.scale.set(1,1.2,.5),t.add(_);let v=[15680580,16498468,3718648,16020150];for(let b=0;b<8;b++){let R=.22+b/7*.56,A=b*2.35,C=1.05-R*.75,N=.88+R*1.35,T=v[b%v.length],D=new w(new Pe(.09,8,8),new Rt({color:T,emissive:T,emissiveIntensity:.55,roughness:.22,metalness:.35}));D.position.set(Math.cos(A)*C,N,Math.sin(A)*C),t.add(D)}}else if(e==="lunar_new_year"){let x=new Rt({color:14427686,emissive:15680580,emissiveIntensity:.7,roughness:.35});for(let _=0;_<4;_++){let v=.28+_%2*.22,b=_*(Math.PI*.5)+.4,R=1-v*.65,A=.92+v*1.2,C=new w(new Pe(.11,8,8),x);C.scale.set(1,1.25,1),C.position.set(Math.cos(b)*R,A,Math.sin(b)*R),t.add(C)}}return t}_makeOakTree(){let e=new Te,t=se(7028257,.92,.04,{map:je.bark});for(let E=0;E<4;E++){let x=E/4*Math.PI*2+.3,_=new w(new ee(.1,.17,.44,7),t);_.position.set(Math.cos(x)*.2,.13,Math.sin(x)*.2),_.rotation.z=-Math.cos(x)*.58,_.rotation.x=Math.sin(x)*.58,_.castShadow=!0,e.add(_)}let n=new w(new ee(.2,.32,1.15,10),t);n.position.y=.58,n.castShadow=!0,n.receiveShadow=!0,e.add(n);let i=[],r=new L(0,1.08,0),o=new L(0,1,0);[{dir:new L(-.98,.62,.3),len:.96,r:.095},{dir:new L(.96,.66,-.26),len:.98,r:.095},{dir:new L(.22,.68,.95),len:.92,r:.09},{dir:new L(-.26,.7,-.94),len:.92,r:.09},{dir:new L(.04,1,.04),len:.78,r:.085}].forEach((E,x)=>{let _=E.dir.clone().normalize(),v=r.clone().addScaledVector(_,E.len),b=new w(new ee(E.r*.55,E.r,E.len,7),t);b.position.copy(r).lerp(v,.5),b.quaternion.setFromUnitVectors(o,_),b.castShadow=!0,e.add(b),i.push(v);for(let R=0;R<3;R++){let A=r.clone().lerp(v,.52+R*.22),C=x*2.1+R*2.09,N=new L(_.x*.72+Math.cos(C)*.55,.24+(R===1?.34:.1),_.z*.72+Math.sin(C)*.55).normalize(),T=.4+R%2*.12,D=A.clone().addScaledVector(N,T),U=new w(new ee(.02,.042,T,6),t);U.position.copy(A).lerp(D,.5),U.quaternion.setFromUnitVectors(o,N),U.castShadow=!0,e.add(U),i.push(D),i.push(A.clone().lerp(D,.55))}});let h=[],a=313,c=()=>(a=a*16807%2147483647,(a-1)/2147483646);i.forEach(E=>{for(let x=0;x<14;x++){let _=c()*Math.PI*2,v=.05+Math.pow(c(),.75)*.34,b=(c()-.38)*.24,R=.08+c()*.07;h.push({x:E.x+Math.cos(_)*v,y:E.y+b,z:E.z+Math.sin(_)*v,sc:R,rx:c()*Math.PI,ry:c()*Math.PI})}});let d=new wt(1,0),p=se(16777215,.84,.03),u=new Kn(d,p,h.length);u.castShadow=!0,u.receiveShadow=!0;let f=new yt,y=new be(2381874),m=new be(4165454),M=new be(7652968),g=new be;return h.forEach((E,x)=>{f.position.set(E.x,E.y,E.z),f.rotation.set(E.rx,E.ry,0),f.scale.set(E.sc*1.2,E.sc*.85,E.sc*1.2),f.updateMatrix(),u.setMatrixAt(x,f.matrix);let _=dt.clamp((E.y-1.15)/1.1,0,1),v=dt.clamp(Math.hypot(E.x,E.z)/1.4,0,1),b=dt.clamp(_*.65+v*.35,0,1);b<.5?g.lerpColors(y,m,b*2):g.lerpColors(m,M,(b-.5)*2),u.setColorAt(x,g)}),u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),e.add(u),e}_makeSakuraTree(){let e=new Te,t=se(4138018,.9,.05,{map:je.bark});for(let b=0;b<4;b++){let R=b/4*Math.PI*2+.4,A=new w(new ee(.06,.12,.36,7),t);A.position.set(Math.cos(R)*.16,.1,Math.sin(R)*.16),A.rotation.z=-Math.cos(R)*.65,A.rotation.x=Math.sin(R)*.65,e.add(A)}let n=new w(new ee(.14,.23,.78,10),t);n.position.set(-.04,.38,0),n.rotation.z=-.14,n.castShadow=!0;let i=new w(new ee(.1,.14,.72,10),t);i.position.set(.06,.98,.03),i.rotation.z=.2,i.rotation.x=.06,i.castShadow=!0,e.add(n,i);let r=[],o=[{dir:new L(-.95,.58,.36),len:1.08,r:.075},{dir:new L(1.02,.65,-.26),len:1.12,r:.075},{dir:new L(.24,.68,.96),len:1.02,r:.07},{dir:new L(-.3,.72,-.92),len:1.02,r:.07},{dir:new L(.08,.98,.08),len:.78,r:.065}],l=new L(.12,1.24,.05),h=new L(0,1,0);o.forEach((b,R)=>{let A=b.dir.clone().normalize(),C=l.clone().addScaledVector(A,b.len),N=l.clone().lerp(C,.5),T=new w(new ee(b.r*.55,b.r,b.len,7),t);T.position.copy(N),T.quaternion.setFromUnitVectors(h,A),T.castShadow=!0,e.add(T),r.push(C);for(let D=0;D<3;D++){let U=l.clone().lerp(C,.55+D*.2),B=R*2.1+D*2.09,J=new L(A.x*.7+Math.cos(B)*.55,.25+(D===1?.32:.08),A.z*.7+Math.sin(B)*.55).normalize(),Y=.42+D%2*.14,W=U.clone().addScaledVector(J,Y),O=new w(new ee(.014,.032,Y,6),t);O.position.copy(U).lerp(W,.5),O.quaternion.setFromUnitVectors(h,J),O.castShadow=!0,e.add(O),r.push(W),r.push(U.clone().lerp(W,.55))}});let a=[],c=137,d=()=>(c=c*16807%2147483647,(c-1)/2147483646);r.forEach(b=>{for(let A=0;A<14;A++){let C=d()*Math.PI*2,N=.06+Math.pow(d(),.75)*.34,T=(d()-.38)*.24,D=b.x+Math.cos(C)*N,U=b.y+T,B=b.z+Math.sin(C)*N,J=.075+d()*.075;a.push({x:D,y:U,z:B,sc:J,rx:d()*Math.PI,ry:d()*Math.PI})}});for(let b=0;b<6;b++){let R=r[b*3]||r[0];for(let A=1;A<=4;A++)a.push({x:R.x*1.06+(d()-.5)*.08,y:R.y-A*.11,z:R.z*1.06+(d()-.5)*.08,sc:.085-A*.01,rx:d()*Math.PI,ry:d()*Math.PI})}let p=new wt(1,0),u=se(16777215,.72,.02),f=new Kn(p,u,a.length);f.castShadow=!0,f.receiveShadow=!0;let y=new yt,m=new be(16020150),M=new be(16361684),g=new be(16773623),E=new be;a.forEach((b,R)=>{y.position.set(b.x,b.y,b.z),y.rotation.set(b.rx,b.ry,0),y.scale.set(b.sc*1.25,b.sc*.78,b.sc*1.25),y.updateMatrix(),f.setMatrixAt(R,y.matrix);let A=dt.clamp((b.y-1.25)/1.05,0,1),C=dt.clamp(Math.hypot(b.x,b.z)/1.45,0,1),N=dt.clamp(A*.65+C*.35,0,1);N<.5?E.lerpColors(m,M,N*2):E.lerpColors(M,g,(N-.5)*2),f.setColorAt(R,E)}),f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),e.add(f);let x=new As(.065,6);x.rotateX(-Math.PI/2);let _=se(16502760,.72,.02),v=se(16773623,.72,.02);return[[-.55,.03,.45],[.62,.03,.38],[-.38,.03,-.58],[.44,.03,-.52],[.12,.03,.74],[-.78,.03,-.14],[.82,.03,-.08],[-.18,.03,.52]].forEach(([b,R,A],C)=>{let N=new w(x,C%2===0?_:v);N.position.set(b,R,A),e.add(N)}),e}_makeTreeById(e){return e==="oak"?this._makeOakTree():e==="sakura"?this._makeSakuraTree():this._makePineTree()}_buildFestivalScenery(){if(!this.activeFestival)return;let e=this.activeFestival.id,t=new Te;this.festivalGroup=t,this.islandGroup.add(t);let n=this.getBuildSpecs(),i=this.airshipDockMeta||{x:-7.1,z:-12.1},r=[...this.getBuildLayoutOccupiedPads(),{x:i.x,z:i.z,rx:2.9,rz:2.5}],o=(a,c)=>{if(Math.hypot(a,c)>13)return!1;for(let d of r)if(Math.hypot((a-d.x)/d.rx,(c-d.z)/d.rz)<.92)return!1;return!0},l=(a,c,d,p,u=0)=>{if(!a||!a.group||!a.visible())return!1;let f=a.group.rotation.y||0,y=a.group.position.x+c*Math.cos(f)+d*Math.sin(f),m=a.group.position.z-c*Math.sin(f)+d*Math.cos(f),M=Math.atan2(m,y),g=this._islandScaleFn?this._islandScaleFn(M):1;if(Math.hypot(y,m)>13.6*g)return!1;let E=this.getGrassHeight?this.getGrassHeight(y,m):0;return p.position.set(y,E,m),p.rotation.y=f+u,t.add(p),!0},h=(a,c,d,p=0)=>{if(!o(a,c))return!1;let u=this.getGrassHeight?this.getGrassHeight(a,c):0;return d.position.set(a,u,c),d.rotation.y=p,t.add(d),!0};if(e==="christmas"){let c=new Float32Array(720),d=new Float32Array(240);for(let g=0;g<240;g++)c[g*3]=(Math.random()-.5)*32,c[g*3+1]=-2+Math.random()*18,c[g*3+2]=-18+Math.random()*30,d[g]=1.1+Math.random()*1.4;let p=new ot;p.setAttribute("position",new It(c,3));let u=new fi({color:16777215,size:.28,transparent:!0,opacity:.9,depthWrite:!1});this.festivalPoints=new ki(p,u),this.festivalPoints.userData={mode:"fall",speeds:d,count:240},this.scene.add(this.festivalPoints);let f=(g=1)=>{let E=new Te,x=se(16317180,.85,.02),_=se(988970,.6),v=se(14427686,.65),b=se(6044193,.9),R=new w(new Pe(.42,14,12),x);R.position.y=.34,R.castShadow=!0;let A=new w(new Pe(.32,14,12),x);A.position.y=.8,A.castShadow=!0;let C=new w(new Pe(.24,14,12),x);C.position.y=1.22,C.castShadow=!0,[-.08,.08].forEach(O=>{let z=new w(new Pe(.028,6,6),_);z.position.set(O,1.26,.21),E.add(z)}),[.9,.78,.66].forEach(O=>{let z=new w(new Pe(.03,6,6),_);z.position.set(0,O,.3),E.add(z)});let N=new w(new Qe(.042,.2,8),se(16347926,.55));N.rotation.x=Math.PI*.5,N.position.set(0,1.21,.28);let T=new w(new Ft(.21,.055,8,16),v);T.rotation.x=Math.PI*.5,T.position.y=1.03;let D=new w(new k(.08,.26,.04),v);D.position.set(.11,.9,.22),D.rotation.z=-.18;let U=new w(new k(.07,.2,.04),v);U.position.set(.17,.92,.19),U.rotation.z=-.32,[-1,1].forEach(O=>{let z=new w(new ee(.02,.028,.44,6),b);z.position.set(O*.4,.88,.04),z.rotation.z=O*.95;let q=new w(new ee(.01,.014,.14,5),b);q.position.set(O*.56,.98,.04),q.rotation.z=O*.35,E.add(z,q)});let B=new w(new ee(.26,.26,.035,14),_);B.position.y=1.42;let J=new w(new ee(.17,.19,.26,14),_);J.position.y=1.56;let Y=new w(new ee(.192,.196,.055,14),v);Y.position.y=1.46;let W=new w(new Pe(.035,6,6),v);return W.position.set(.17,1.47,.12),E.add(R,A,C,N,T,D,U,B,J,Y,W),E.scale.setScalar(g),E},y=()=>{let g=new Te,E=se(7028257,.88),x=new w(new ee(.04,.055,1.05,8),E);x.position.y=.52,x.castShadow=!0,g.add(x);let _=.96,v=72,b=new Qe(.06,.17,5),R=se(16777215,.78,.03),A=new Kn(b,R,v),C=new yt,N=new be(1332013),T=new be(2278750),D=new be;for(let B=0;B<v;B++){let J=B/v*Math.PI*2,Y=.28+B%3*.035;C.position.set(Math.cos(J)*Y,_+Math.sin(J)*Y,B%2===0?.04:.07),C.rotation.set((B%3-1)*.25,0,J-Math.PI*.35),C.scale.set(1,1,.55),C.updateMatrix(),A.setMatrixAt(B,C.matrix),D.lerpColors(N,T,B%5/4),A.setColorAt(B,D)}A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),g.add(A);let U=se(15680580,.35,.15);for(let B=0;B<10;B++){let J=B/10*Math.PI*2,Y=new w(new Pe(.032,8,8),U);Y.position.set(Math.cos(J)*.3,_+Math.sin(J)*.3,.09),g.add(Y)}return[-.09,.09].forEach(B=>{let J=new w(new Ft(.075,.024,6,12),U);J.position.set(B,_+.32,.09),J.rotation.z=B<0?.35:-.35,g.add(J)}),g},m=(g,E,x)=>{let _=new Te,v=new w(new k(g,g*.84,g),se(E,.45,.12));v.position.y=g*.42,v.castShadow=!0;let b=new w(new k(g*1.06,g*.16,g*1.06),se(E,.42,.12));b.position.y=g*.82;let R=se(x,.32,.3),A=new w(new k(g*1.08,g*.92,g*.16),R);A.position.y=g*.46;let C=new w(new k(g*.16,g*.92,g*1.08),R);return C.position.y=g*.46,[-.08,.08].forEach(N=>{let T=new w(new Ft(g*.16,g*.045,6,10),R);T.position.set(N*g*2.2,g*.98,0),T.rotation.y=Math.PI*.25,_.add(T)}),_.add(v,b,A,C),_},M=()=>{let g=new Te,E=se(16777215,.45),x=se(15680580,.45),_=new w(new ee(.055,.08,1.48,10),E);_.position.y=.74,_.castShadow=!0,[.35,.75,1.15].forEach(R=>{let A=new w(new ee(.062,.064,.18,10),x);A.position.y=R,g.add(A)});let v=new w(new Ft(.18,.045,8,14,Math.PI),x);v.position.set(.18,1.48,0);let b=new w(new ee(.11,.09,.22,6),new Rt({color:16707722,emissive:16498468,emissiveIntensity:1.1,roughness:.22}));return b.position.set(.36,1.36,0),g.add(_,v,b),g};l(n.tent,-1.9,1.6,f(.95),.25),l(n.tent,1.9,1.6,y(),-.2),l(n.tent,1.4,1.9,m(.42,15680580,16638023),.35),l(n.tent,1.95,2.05,m(.3,2450411,16317180),-.4),l(n.merchant,-1.8,1.5,M(),.3),l(n.merchant,1.7,1.4,m(.38,1096065,16707722),.2),l(n.campfire,-1.7,1.3,f(.85),.4),l(n.farm1,-2.5,-2,M(),0),l(n.pasture1,2.7,2.1,M(),Math.PI),l(n.forest,-2.4,2.1,y(),.2),h(-1.3,-1.4,f(.95),.35),h(5.4,2.3,M(),-.5)}else if(e==="lunar_new_year"){let c=new Float32Array(450),d=new Float32Array(150);for(let m=0;m<150;m++)c[m*3]=(Math.random()-.5)*30,c[m*3+1]=-1+Math.random()*16,c[m*3+2]=-17+Math.random()*28,d[m]=.7+Math.random()*.9;let p=new ot;p.setAttribute("position",new It(c,3));let u=new fi({color:16498468,size:.25,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new ki(p,u),this.festivalPoints.userData={mode:"fall",speeds:d,count:150},this.scene.add(this.festivalPoints);let f=()=>{let m=new Te,M=se(8330525,.75),g=new Rt({color:14427686,emissive:15680580,emissiveIntensity:.9,roughness:.32}),E=se(16498468,.32,.55),x=new w(new ee(.16,.2,.16,8),se(6583435,.85));x.position.y=.08;let _=new w(new ee(.055,.07,1.75,8),M);_.position.y=.95,_.castShadow=!0;let v=new w(new k(.42,.06,.06),M);v.position.set(.18,1.78,0);let b=new w(new Pe(.22,14,10),g);b.scale.set(1.05,1.28,1.05),b.position.set(.34,1.48,0);let R=new w(new ee(.12,.14,.05,10),E);R.position.set(.34,1.75,0);let A=new w(new ee(.14,.1,.05,10),E);A.position.set(.34,1.2,0);let C=new w(new ee(.015,.055,.24,8),E);return C.position.set(.34,1.05,0),m.add(x,_,v,b,R,A,C),m},y=()=>{let m=new Te,M=new w(new ee(.28,.2,.34,12),se(12131356,.55));M.position.y=.17,M.castShadow=!0;let g=new w(new ee(.3,.29,.05,12),se(16498468,.35,.5));g.position.y=.34;let E=new w(new ee(.04,.06,.45,7),se(6044193,.9));E.position.y=.54,m.add(M,g,E);let x=42,_=new wt(.085,0),v=se(16777215,.78),b=new Kn(_,v,x),R=new yt,A=new be(1409085),C=new be(4906624),N=new be;for(let D=0;D<x;D++){let U=D*2.39996,B=.08+D%7/6*.24,J=.64+D/x*.36;R.position.set(Math.cos(U)*B,J,Math.sin(U)*B),R.rotation.set(D*.4,U,0),R.scale.set(1.2,.75,1.2),R.updateMatrix(),b.setMatrixAt(D,R.matrix),N.lerpColors(A,C,D/x),b.setColorAt(D,N)}b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0),m.add(b);let T=se(16347926,.45);for(let D=0;D<9;D++){let U=D*2.1,B=new w(new Pe(.055,8,8),T);B.position.set(Math.cos(U)*.24,.68+D%3*.11,Math.sin(U)*.24),m.add(B)}return m};l(n.tent,-1.9,1.6,f(),.2),l(n.tent,1.9,1.6,f(),Math.PI-.2),l(n.tent,1.35,1.75,y(),0),l(n.merchant,-1.8,1.5,f(),.4),l(n.merchant,1.7,1.4,y(),0),l(n.farm1,-2.5,-2,f(),0),l(n.pasture1,2.7,2.1,f(),Math.PI),l(n.forest,-2.4,2.1,y(),0),h(-1.3,-1.6,f(),0)}else if(e==="halloween"){let c=new Float32Array(360),d=new Float32Array(120);for(let m=0;m<120;m++)c[m*3]=(Math.random()-.5)*28,c[m*3+1]=-1+Math.random()*14,c[m*3+2]=-16+Math.random()*26,d[m]=.6+Math.random()*.8;let p=new ot;p.setAttribute("position",new It(c,3));let u=new fi({color:12616956,size:.26,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new ki(p,u),this.festivalPoints.userData={mode:"rise",speeds:d,count:120},this.scene.add(this.festivalPoints);let f=(m=1)=>{let M=new Te,g=se(15357964,.55,.05),E=new Rt({color:16707722,emissive:16498468,emissiveIntensity:1.5,roughness:.2}),x=se(1467700,.85);for(let R=0;R<10;R++){let A=R/10*Math.PI*2,C=new w(new Pe(.22,10,8),g);C.scale.set(.62,.88,.95),C.position.set(Math.cos(A)*.13,.21,Math.sin(A)*.13),C.rotation.y=-A,C.castShadow=!0,M.add(C)}[-.09,.09].forEach(R=>{let A=new w(new Qe(.045,.06,3),E);A.position.set(R,.25,.28),A.rotation.x=Math.PI*.45,M.add(A)});let _=new w(new k(.18,.045,.04),E);_.position.set(0,.14,.29);let v=new w(new ee(.03,.055,.16,6),x);v.position.set(0,.42,-.02),v.rotation.z=.25;let b=se(14251782,.85);for(let R=0;R<6;R++){let A=R/6*Math.PI*2,C=new w(new As(.08,5),b);C.rotation.x=-Math.PI/2,C.position.set(Math.cos(A)*.36,.02,Math.sin(A)*.36),M.add(C)}return M.add(_,v),M.scale.setScalar(m),M},y=()=>{let m=new Te,M=se(4140577,.92),g=new w(new ee(.05,.08,1.6,7),M);g.position.y=.8,g.rotation.z=.06,g.castShadow=!0;let E=new w(new k(.42,.055,.055),M);E.position.set(.16,1.56,0),E.rotation.z=-.1;let x=new w(new Dt(.14,0),new Rt({color:15324671,emissive:11032055,emissiveIntensity:1.5,roughness:.2}));return x.position.set(.32,1.32,0),m.add(g,E,x),m};l(n.tent,-1.75,1.65,f(1.05),.2),l(n.tent,1.75,1.65,f(.9),-.25),l(n.merchant,-1.8,1.5,y(),.3),l(n.campfire,-1.65,1.3,f(.95),.4),l(n.farm1,-2.5,-2,y(),0),l(n.pasture1,2.7,2.1,y(),Math.PI),l(n.forest,-2.3,2,f(1),.1),h(-1.3,-1.6,f(1),.3)}else if(e==="mid_autumn"){let a=new Rt({color:16498468,emissive:16347926,emissiveIntensity:.95,roughness:.38});for(let p=0;p<14;p++){let u=new Te,f=new w(new ee(.22,.14,.36,6),a),y=new w(new Pe(.06,6,6),new Ut({color:16707722}));y.position.y=-.14,u.add(f,y),u.position.set((Math.random()-.5)*24,1+Math.random()*14,-14+Math.random()*22),u.userData={speed:.55+Math.random()*.5,phase:Math.random()*Math.PI*2,baseX:u.position.x},this.scene.add(u),this.festivalSkyLanterns.push(u)}let c=()=>{let p=new Te,u=se(16317180,.85),f=se(16361684,.8),y=se(14427686,.4),m=new Rt({color:16707722,emissive:16638023,emissiveIntensity:.9,roughness:.25}),M=new w(new Pe(.23,12,10),u);M.scale.set(.95,1.1,1.15),M.position.y=.21,M.castShadow=!0;let g=new w(new Pe(.08,8,8),u);g.position.set(0,.14,-.24);let E=new w(new Pe(.16,12,10),u);E.position.set(0,.44,.1),E.castShadow=!0,[-.06,.06].forEach(v=>{let b=new w(new ee(.03,.04,.24,8),u);b.position.set(v,.64,.06),b.rotation.z=v<0?.15:-.15;let R=new w(new ee(.015,.02,.18,6),f);R.position.set(v,.64,.08),R.rotation.z=b.rotation.z;let A=new w(new Pe(.02,6,6),y);A.position.set(v*1.1,.47,.24),p.add(b,R,A)});let x=new w(new ee(.11,.08,.16,10),se(9741240,.85));x.position.set(-.26,.08,.2);let _=new w(new Pe(.2,14,12),m);return _.position.set(.36,.2,.1),p.add(M,g,E,x,_),p},d=()=>{let p=new Te,u=new w(new ee(.26,.19,.3,12),se(5387035,.85));u.position.y=.15,u.castShadow=!0;let f=new w(new ee(.035,.055,.5,8),se(6044193,.9));f.position.y=.5,p.add(u,f);let y=54,m=new Kn(new wt(.08,0),se(16777215,.8),y),M=new yt,g=new be(1467700),E=new be(4906624),x=new be;for(let v=0;v<y;v++){let b=v*2.39996,R=.06+v%7/6*.28,A=.65+v/y*.38;M.position.set(Math.cos(b)*R,A,Math.sin(b)*R),M.rotation.set(v*.35,b,0),M.scale.set(1.2,.72,1.2),M.updateMatrix(),m.setMatrixAt(v,M.matrix),x.lerpColors(g,E,v/y),m.setColorAt(v,x)}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),p.add(m);let _=se(16638023,.45);for(let v=0;v<16;v++){let b=v*1.95,R=new w(new Pe(.034,6,6),_);R.position.set(Math.cos(b)*.28,.7+v%4*.08,Math.sin(b)*.28),p.add(R)}return p};l(n.tent,-1.85,1.6,c(),.25),l(n.tent,1.85,1.6,d(),0),l(n.merchant,-1.75,1.5,d(),0),l(n.campfire,-1.65,1.3,c(),.4),l(n.forest,-2.3,2,d(),0),h(-1.3,-1.6,c(),.2)}}_registerHit(e,t,n={}){e.userData={zoneId:t,...n},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=Td((t,n)=>this._registerHit(t,n,{buildId:"tent"}));this.tentExtRoot=e.group,this.tentExteriors=e.levels,this.islandGroup.add(e.group)}_buildFarmZone(){let e=new Te;e.position.set(-2.4,0,-1.8),e.rotation.y=0,this.farmGroup=e;let t=new w(new k(4.8,.14,3.8),se(10120002,.9,.04,{map:je.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let m=0;m<12;m++){let M=m%4,g=Math.floor(m/4),E=(M-1.5)*1.1,x=(g-1)*1.1,_=new Te;_.position.set(E,.12,x);let v=new w(new k(.95,.12,.95),se(7029800,.95,.02,{map:je.soil}));v.receiveShadow=!0,_.add(v);let b=new Te;b.position.y=.08,_.add(b),this._registerHit(v,"farm",{plotIndex:m,buildId:"farm1"}),e.add(_),this.plotMeshes.push({slotGroup:_,soil:v,cropHolder:b,index:m})}this.greenhouseGroup=new Te;let n=se(14870768,.36,.62,{map:je.metalBrushed}),i=new Rt({color:11006928,transparent:!0,opacity:.18,roughness:.1,metalness:.15,depthWrite:!1,side:Gn}),r=se(16710083,.2,.1,{emissive:16638023,emissiveIntensity:.9}),o=1.62,l=2.28,h=2.36,a=1.86;[-h,0,h].forEach(m=>{[-a,a].forEach(E=>{let x=new w(new k(.08,o-.1,.08),n);x.position.set(m,(o+.1)*.5,E),x.castShadow=!0,this.greenhouseGroup.add(x)});let M=Math.hypot(a,l-o),g=Math.atan2(l-o,a);[-1,1].forEach(E=>{let x=new w(new k(.06,.06,M),n);x.position.set(m,(o+l)*.5,E*a*.5),x.rotation.x=-E*g,this.greenhouseGroup.add(x)})});let c=new w(new k(h*2+.1,.08,.08),n);c.position.set(0,l,0),this.greenhouseGroup.add(c);let d=new w(new k(h*1.75,.04,.09),r);d.position.set(0,l-.06,0),this.greenhouseGroup.add(d),[-a,a].forEach(m=>{let M=new w(new k(h*2+.08,.07,.07),n);M.position.set(0,o,m),this.greenhouseGroup.add(M)}),[-h,h].forEach(m=>{let M=new w(new k(.07,.07,a*2),n);M.position.set(m,o,0),this.greenhouseGroup.add(M)});let p=Math.hypot(a,l-o),u=Math.atan2(l-o,a);[-1,1].forEach(m=>{let M=new w(new rn(h*2,p),i);M.position.set(0,(o+l)*.5,m*a*.5),M.rotation.x=Math.PI/2-m*u,this.greenhouseGroup.add(M)}),[-h,h].forEach(m=>{let M=new w(new rn(a*2,o-.12),i);M.position.set(m,(o+.12)*.5,0),M.rotation.y=Math.PI/2,this.greenhouseGroup.add(M)});let f=new w(new rn(h*2,o-.12),i);f.position.set(0,(o+.12)*.5,-a),this.greenhouseGroup.add(f),this.greenhouseGroup.visible=!1,e.add(this.greenhouseGroup),this.islandGroup.add(e),this.secondFarmGroup=new Te,this.secondFarmGroup.position.set(2.4,0,-1.8),this.secondFarmGroup.rotation.y=0;let y=new w(new k(4.8,.14,3.8),se(10120002,.9,.04,{map:je.wood}));y.position.y=.04,y.receiveShadow=!0,this.secondFarmGroup.add(y);for(let m=0;m<12;m++){let M=m%4,g=Math.floor(m/4),E=(M-1.5)*1.1,x=(g-1)*1.1,_=new Te;_.position.set(E,.12,x);let v=new w(new k(.95,.12,.95),se(7029800,.95,.02,{map:je.soil}));v.receiveShadow=!0,_.add(v);let b=new Te;b.position.y=.08,_.add(b),this._registerHit(v,"farm",{plotIndex:12+m,buildId:"farm2"}),this.secondFarmGroup.add(_),this.plotMeshes.push({slotGroup:_,soil:v,cropHolder:b,index:12+m})}this.secondGreenhouseGroup=this.greenhouseGroup.clone(),this.secondGreenhouseGroup.visible=!1,this.secondFarmGroup.add(this.secondGreenhouseGroup),this.secondFarmGroup.visible=!1,this.islandGroup.add(this.secondFarmGroup)}_buildForestZone(){let e=new Te;e.position.set(6.6,0,5.2),e.rotation.y=0,this.forestGroup=e;let t=se(8147763,.9,.04,{map:je.wood}),n=new w(new k(4,.12,4),se(6061128,.92,.02,{map:je.grass}));n.position.y=.04,n.receiveShadow=!0,e.add(n),[[4,.1,.1,0,.36,-1.95],[4,.1,.1,0,.36,1.95],[.1,.1,4,-1.95,.36,0],[.1,.1,4,1.95,.36,0]].forEach(([h,a,c,d,p,u])=>{let f=new w(new k(h,a,c),t);f.position.set(d,p,u),f.castShadow=!0,e.add(f)}),[[-1.95,-1.95],[1.95,-1.95],[-1.95,1.95],[1.95,1.95]].forEach(([h,a])=>{let c=new w(new k(.16,.65,.16),t);c.position.set(h,.32,a),c.castShadow=!0,e.add(c)});let r=new w(new ee(.05,.06,.85,6),t);r.position.set(-1.6,.42,-2.12);let o=new w(new k(.75,.36,.08),se(14066802,.86,.04,{map:je.wood}));o.position.set(-1.6,.78,-2.12),e.add(r,o),this.forestMeshes=[];for(let h=0;h<9;h++){let a=h%3,c=Math.floor(h/3),d=(a-1)*1.15,p=(c-1)*1.15,u=new Te;u.position.set(d,.11,p);let f=new w(new ee(.42,.48,.1,10),se(5978916,.95,.02,{map:je.soil}));f.receiveShadow=!0,u.add(f);let y=new Te;y.position.y=.05,u.add(y),this._registerHit(f,"forest",{forestIndex:h,buildId:"forest"}),e.add(u),this.forestMeshes.push({slotGroup:u,soil:f,treeHolder:y,index:h})}let l=new w(new k(4,1.2,4),new Ut({visible:!1}));l.position.y=.6,e.add(l),this._registerHit(l,"forest",{buildId:"forest"}),this.islandGroup.add(e)}_buildCampfireZone(){let e=new Te;e.position.set(3.4,0,-7.2),this.campfireGroup=e;for(let W=0;W<7;W++){let O=W/7*Math.PI*2,z=new w(new wt(.2,0),se(9741240,.92,.05,{map:je.rock}));z.position.set(Math.cos(O)*.72,.13,Math.sin(O)*.72),z.castShadow=!0,e.add(z)}let t=se(7028257,.92,.04,{map:je.bark});for(let W=0;W<3;W++){let O=new w(new ee(.085,.1,1.1,6),t),z=W/3*Math.PI;O.position.set(Math.cos(z)*.05,.13+W*.02,Math.sin(z)*.05),O.rotation.z=Math.PI/2-.14,O.rotation.y=z,O.castShadow=!0,e.add(O)}let n=new w(new ee(.38,.44,.09,8),se(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));n.position.y=.07,e.add(n),this.flameParts=[];let i=new Ut({map:je.flame,transparent:!0,opacity:.92,blending:Jl,depthWrite:!1,side:Gn});for(let W=0;W<3;W++){let O=new w(new rn(.95,1.18),i);O.position.set(0,.58,0),O.rotation.y=W/3*Math.PI,e.add(O),this.flameParts.push(O)}let r=new w(new Pe(.18,12,10),new Ut({color:16707722,transparent:!0,opacity:.72,blending:Jl,depthWrite:!1}));r.scale.set(.85,1.45,.85),r.position.y=.38,e.add(r),this.flameParts.push(r),this.flameSparks=[];for(let W=0;W<4;W++){let O=new w(new Dt(.045,0),se(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));O.position.set((W-1.5)*.1,.6+W*.25,(W%2-.5)*.14),O.userData={baseX:O.position.x,baseZ:O.position.z,phase:W*1.6},e.add(O),this.flameSparks.push(O)}this.kitchenGroup=new Te,this.kitchenGroup.position.set(1.48,0,-.18);let o=se(14410990,.34,.72,{map:je.metalBrushed}),l=se(4674921,.42,.65,{map:je.metalBrushed}),h=se(5205842,.72,.12,{map:je.enamelCoat}),a=se(14074789,.74,.08,{map:je.enamelCoat}),c=se(16777215,.68,.04,{map:je.bambooTop}),d=se(16777215,.62,.45,{map:je.castIron}),p=se(1976635,.92,.02);[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]].forEach(([W,O])=>{let z=new w(new ee(.028,.028,.72,8),o);z.position.set(W,.36,O),z.castShadow=!0,this.kitchenGroup.add(z);let q=new w(new ee(.04,.044,.05,8),p);q.position.set(W,.025,O),this.kitchenGroup.add(q)}),[-.62,.62].forEach(W=>{let O=new w(new k(.026,.026,.76),l);O.position.set(W,.36,0),O.rotation.x=.62,this.kitchenGroup.add(O);let z=new w(new k(.026,.026,.76),l);z.position.set(W,.36,0),z.rotation.x=-.62,this.kitchenGroup.add(z)});let f=new w(new k(.64,.44,.62),h);f.position.set(-.28,.42,0),f.castShadow=!0,this.kitchenGroup.add(f);let y=new w(new k(.54,.34,.03),a);y.position.set(-.28,.42,.315),this.kitchenGroup.add(y);let m=new w(new k(.16,.03,.03),p);m.position.set(-.28,.5,.335),this.kitchenGroup.add(m);let M=new w(new k(.52,.035,.58),l);M.position.set(.34,.24,0),this.kitchenGroup.add(M);let g=new w(new k(.76,.06,.76),c);g.position.set(-.31,.73,0),g.castShadow=!0,g.receiveShadow=!0,this.kitchenGroup.add(g);let E=new w(new k(.66,.08,.74),o);E.position.set(.36,.74,0),E.castShadow=!0,this.kitchenGroup.add(E);let x=new w(new k(.42,.025,.34),se(16109737,.72,.03,{map:je.bambooTop}));x.position.set(-.32,.77,.06),this.kitchenGroup.add(x),[.2,.52].forEach(W=>{let O=new w(new Ft(.085,.016,6,14),se(3718648,.2,.1,{emissive:16347926,emissiveIntensity:.9}));O.rotation.x=Math.PI/2,O.position.set(W,.785,.02),this.kitchenGroup.add(O);let z=new w(new Ft(.125,.014,6,8),d);z.rotation.x=Math.PI/2,z.position.set(W,.805,.02),this.kitchenGroup.add(z);let q=new w(new ee(.028,.028,.03,10),se(14251782,.35,.5));q.rotation.x=Math.PI/2,q.position.set(W,.74,.38),this.kitchenGroup.add(q)});let _=new w(new k(.66,.24,.025),h);_.position.set(.36,.89,-.35),this.kitchenGroup.add(_),[-.32,.32].forEach(W=>{let O=new w(new k(.025,.24,.52),h);O.position.set(.36+W,.89,-.09),this.kitchenGroup.add(O)});let v=new w(new ee(.145,.13,.16,12),d);v.position.set(.2,.89,.02),v.castShadow=!0,this.kitchenGroup.add(v);let b=new w(new ee(.15,.15,.025,12),d);b.position.set(.2,.98,.02),this.kitchenGroup.add(b);let R=new w(new Pe(.026,8,8),se(16498468,.28,.7));R.position.set(.2,1.01,.02),this.kitchenGroup.add(R);let A=new w(new ee(.13,.11,.05,12),d);A.position.set(.52,.835,.02),this.kitchenGroup.add(A);let C=new w(new k(.03,.025,.22),c);C.position.set(.52,.845,.22),this.kitchenGroup.add(C);let N=new w(new ee(.02,.02,.82,8),o);N.position.set(-.62,1.14,-.32),this.kitchenGroup.add(N);let T=new w(new ee(.02,.02,.82,8),o);T.position.set(.02,1.14,-.32),this.kitchenGroup.add(T);let D=new w(new ee(.016,.016,.72,8),o);D.rotation.z=Math.PI/2,D.position.set(-.3,1.52,-.32),this.kitchenGroup.add(D),[-.44,-.28].forEach((W,O)=>{let z=new w(new ee(.008,.008,.2,6),o);z.position.set(W,1.4,-.32),this.kitchenGroup.add(z);let q=O===0?new w(new Pe(.032,8,6),o):new w(new k(.055,.07,.012),o);q.position.set(W,1.29,-.32),this.kitchenGroup.add(q)});let U=new w(new Qe(.08,.06,8),h);U.position.set(-.08,1.43,-.32),this.kitchenGroup.add(U);let B=new w(new ee(.048,.042,.1,8),se(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.4}));B.position.set(-.08,1.36,-.32),this.kitchenGroup.add(B);let J=new w(new k(1.5,1.5,.9),new Ut({visible:!1}));J.position.set(0,.75,0),this.kitchenGroup.add(J),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let Y=new w(new ee(1.4,1.4,1.2,10),new Ut({visible:!1}));Y.position.y=.6,e.add(Y),this._registerHit(Y,"campfire",{buildId:"campfire"}),this._registerHit(J,"campfire",{buildId:"campfire"}),this.islandGroup.add(e)}_buildAnimalZone(){let e=new Te;e.position.set(-4.4,0,6.2),e.rotation.y=0,this.firstPastureGroup=e;let t=new w(new k(4,.08,3.5),se(12121030,.9,.03,{map:je.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.pastureMesh=t,this.pastureFenceGroup=new Te,e.add(this.pastureFenceGroup);let n=new w(new Ft(.6,.16,6,12),se(14464092,.92));n.rotation.x=Math.PI/2,n.position.set(-1.05,.18,-.85),e.add(n);let i=se(15381256,.92,.02);this.hayStarter=new w(new ee(.24,.28,.24,8),i),this.hayStarter.position.set(1.48,.2,-1.25),this.hayStarter.castShadow=!0,e.add(this.hayStarter),this.pastureUpgradeGroup=new Te;let r=se(9263922,.88,.04,{map:je.wood}),o=se(12745544,.85,.04,{map:je.wood});this.pastureShelterGroup=new Te,[[-.72,-.62],[.72,-.62],[-.72,.62],[.72,.62]].forEach(([B,J])=>{let Y=new w(new k(.1,1.35,.1),r);Y.position.set(B,.72,J),Y.castShadow=!0,this.pastureShelterGroup.add(Y)});let l=new w(new k(1.75,.1,1.55),o);l.position.set(0,1.42,0),l.rotation.z=-.14,l.castShadow=!0,this.pastureShelterGroup.add(l),[[-.22,.26,-.05,0],[.2,.26,-.07,.3],[-.01,.56,-.06,-.2]].forEach(([B,J,Y,W])=>{let O=new w(new ee(.22,.22,.38,10),i);O.rotation.z=Math.PI/2,O.rotation.y=W,O.position.set(B,J,Y),O.castShadow=!0,this.pastureShelterGroup.add(O)}),this.pastureUpgradeGroup.add(this.pastureShelterGroup),this.pastureTroughGroup=new Te;let h=new w(new k(.85,.22,.38),r);h.position.set(0,.19,0),h.castShadow=!0;let a=new w(new k(.74,.06,.28),new Ut({color:5557494}));a.position.set(0,.28,0),this.pastureTroughGroup.add(h,a),this.pastureUpgradeGroup.add(this.pastureTroughGroup);let c=new w(new ee(.035,.04,1.15,6),r);c.position.set(-1.68,.65,-1.35);let d=new w(new k(.75,.05,.05),r);d.position.set(-1.35,1.2,-1.1),d.rotation.y=-.4;let p=new w(new Qe(.18,.18,8),se(14251782,.4,.4));p.position.set(-1.05,1.1,-.85);let u=new w(new Pe(.08,8,8),se(16638023,.2,.1,{emissive:16498468,emissiveIntensity:1.6}));u.position.set(-1.05,1,-.85),this.pastureUpgradeGroup.add(c,d,p,u),this.pastureUpgradeGroup.visible=!1,e.add(this.pastureUpgradeGroup),this.pastureNurseryGroup=new Te;let f=se(14251782,.65,.2),y=new Fo({color:16708551,transparent:!0,opacity:.34,roughness:.15,metalness:.05}),m=[-1.05,-.85];[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([B,J])=>{let Y=new w(new k(.07,1.38,.07),f);Y.position.set(m[0]+B,.72,m[1]+J),Y.castShadow=!0,this.pastureNurseryGroup.add(Y)});let M=new w(new Qe(1.08,.48,4),y);M.position.set(m[0],1.62,m[1]),M.rotation.y=Math.PI/4,this.pastureNurseryGroup.add(M);let g=new w(new Dt(.14,0),se(16096779,.2,.3,{emissive:16498468,emissiveIntensity:1.4}));g.position.set(m[0],1.88,m[1]),this.pastureNurseryGroup.add(g),this.pastureFeederGroup=new Te;let E=new w(new k(.76,.24,.42),r);E.position.set(0,.16,0),E.castShadow=!0;let x=new w(new k(.64,.08,.3),se(16436245,.85));x.position.set(0,.28,0);let _=new w(new ee(.16,.22,.46,8),se(14251782,.7,.15));_.position.set(-.22,.48,0),_.castShadow=!0,this.pastureFeederGroup.add(E,x,_),this.pastureNurseryGroup.add(this.pastureFeederGroup),this.pastureNurseryGroup.visible=!1,e.add(this.pastureNurseryGroup),this.eggsGroup=new Te,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new Te,e.add(this.animalsGroup),this._pastureTier=-1,this._applyPastureTier(0),this._registerHit(t,"animals",{buildId:"pasture1"}),this.islandGroup.add(e),this.secondPastureGroup=new Te,this.secondPastureGroup.position.set(.4,0,6.2),this.secondPastureGroup.rotation.y=0;let v=new w(new k(4.8,.08,4.2),se(12121030,.9,.03,{map:je.grass}));v.position.y=.04,v.receiveShadow=!0,this.secondPastureGroup.add(v),this.secondPastureMesh=v,this.secondPastureFenceGroup=new Te,this.secondPastureGroup.add(this.secondPastureFenceGroup);let b=n.clone();b.position.set(-1.05,.18,-.85),this.secondPastureGroup.add(b),this.spHayStarter=this.hayStarter.clone(),this.secondPastureGroup.add(this.spHayStarter);let R=se(12093013,.88,.04,{map:je.wood});this.secondPastureUpgradeGroup=new Te,this.spShelter=this.pastureShelterGroup.clone(),this.spTrough=this.pastureTroughGroup.clone();let A=c.clone(),C=d.clone(),N=p.clone(),T=u.clone();this.secondPastureUpgradeGroup.add(this.spShelter,this.spTrough,A,C,N,T),this.secondPastureUpgradeGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureUpgradeGroup),this.secondPastureNurseryGroup=new Te,[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([B,J])=>{let Y=new w(new k(.07,1.38,.07),f);Y.position.set(m[0]+B,.72,m[1]+J),Y.castShadow=!0,this.secondPastureNurseryGroup.add(Y)});let D=M.clone(),U=g.clone();this.spFeederGroup=this.pastureFeederGroup.clone(),this.secondPastureNurseryGroup.add(D,U,this.spFeederGroup),this.secondPastureNurseryGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureNurseryGroup),this.secondPastureEggsGroup=new Te,this.secondPastureEggsGroup.position.set(-1.05,.2,-.85),this.secondPastureGroup.add(this.secondPastureEggsGroup),this.secondPastureAnimalsGroup=new Te,this.secondPastureGroup.add(this.secondPastureAnimalsGroup),this._secondPastureTier=-1,this._applySecondPastureTier(0),this._registerHit(v,"animals",{buildId:"pasture2"}),this.secondPastureGroup.visible=!1,this.islandGroup.add(this.secondPastureGroup)}_applySecondPastureTier(e){if(this._secondPastureTier===e)return;this._secondPastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;for(this.secondPastureMesh.scale.set(t.w/4.8,1,t.d/4.2),this.secondPastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.secondPastureFenceGroup.children.length;)this.secondPastureFenceGroup.remove(this.secondPastureFenceGroup.children[0]);let r=se(12093013,.88,.04,{map:je.wood}),o=(a,c,d,p,u,f)=>{let y=new w(new k(a,c,d),r);y.position.set(p,u,f),y.castShadow=!0,this.secondPastureFenceGroup.add(y)},l=Math.max(.8,(t.w-1.2)*.5);o(l,.11,.1,-(n-l*.5),.48,-i),o(l,.11,.1,n-l*.5,.48,-i),o(t.w,.11,.1,0,.48,i),o(.1,.11,t.d,-n,.48,0),o(.1,.11,t.d,n,.48,0);let h=e===2?8:e===1?7:5;for(let a=0;a<h;a++){let c=-n+a/(h-1)*t.w;o(.14,.72,.14,c,.36,-i),o(.14,.72,.14,c,.36,i)}if(this.spHayStarter.position.set(n-.52,.2,-(i-.5)),this.spShelter.position.set(n-.95,0,-(i-.92)),this.spTrough.position.set(n-.55,0,i-.5),this.spFeederGroup.position.set(-(n-.78),0,i-.54),this.secondPastureDefaultPos={x:0+n,z:5.2},this.store?.camp?.campLayout?.pasture2||this.secondPastureGroup.position.set(0+n,0,5.2),this.secondPasturePathStones&&this.secondPasturePathStones.length>=2){let a=this.secondPastureGroup.position.x,c=this.secondPastureGroup.position.z;[[a,c-(i+1.35)],[a,c-(i+.56)]].forEach(([p,u],f)=>{let y=this.secondPasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(p,u):0;y.position.set(p,m+.03,u)})}}_applyPastureTier(e){if(this._pastureTier===e)return;this._pastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;if(this.firstPastureDefaultPos={x:0-n,z:5.2},this.firstPastureGroup&&!this.store?.camp?.campLayout?.pasture1){this.firstPastureGroup.position.set(0-n,0,5.2);let a=yi.find(c=>c.id==="animals");a&&a.pos.set(0-n,0,5.2)}for(this.pastureMesh.scale.set(t.w/4,1,t.d/3.5),this.pastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.pastureFenceGroup.children.length;)this.pastureFenceGroup.remove(this.pastureFenceGroup.children[0]);let r=se(12093013,.88,.04,{map:je.wood}),o=(a,c,d,p,u,f)=>{let y=new w(new k(a,c,d),r);y.position.set(p,u,f),y.castShadow=!0,this.pastureFenceGroup.add(y)},l=Math.max(.8,(t.w-1.2)*.5);o(l,.11,.1,-(n-l*.5),.48,-i),o(l,.11,.1,n-l*.5,.48,-i),o(t.w,.11,.1,0,.48,i),o(.1,.11,t.d,-n,.48,0),o(.1,.11,t.d,n,.48,0);let h=e===2?8:e===1?7:5;for(let a=0;a<h;a++){let c=-n+a/(h-1)*t.w;o(.14,.72,.14,c,.36,-i),o(.14,.72,.14,c,.36,i)}if(this.hayStarter.position.set(n-.52,.2,-(i-.5)),this.pastureShelterGroup.position.set(n-.95,0,-(i-.92)),this.pastureTroughGroup.position.set(n-.55,0,i-.5),this.pastureFeederGroup&&this.pastureFeederGroup.position.set(-(n-.78),0,i-.54),this.pasturePathStones&&this.pasturePathStones.length>=2){let a=0-n,c=5.2;[[a,c-(i+1.35)],[a,c-(i+.56)]].forEach(([p,u],f)=>{let y=this.pasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(p,u):0;y.position.set(p,m+.03,u)})}}_buildMerchantZone(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=new Te;t.position.set(e.x,0,e.z),t.rotation.y=.45,this.merchantGroup=t;let n=se(14066802,.86,.05,{map:je.wood}),i=se(9263922,.88,.05,{map:je.wood}),r=new w(new k(2.7,.22,2.8),n);r.position.set(0,.1,.2),r.receiveShadow=!0,t.add(r);for(let[u,f]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let y=new w(new ee(.1,.12,.55,7),i);y.position.set(u,.28,f),y.castShadow=!0,t.add(y)}let o=new w(new k(2.05,.78,.85),i);o.position.set(0,.52,-.35),o.castShadow=!0,t.add(o);let l=new w(new k(2.15,.1,.96),n);l.position.set(0,.92,-.35),l.castShadow=!0,t.add(l);let h=new w(new k(2.35,.14,1.3),se(16777215,.74,.04,{map:je.awning}));h.position.set(0,1.88,-.25),h.rotation.x=.2,h.castShadow=!0,t.add(h);for(let u of[-.95,.95]){let f=new w(new ee(.055,.06,1.78,6),i);f.position.set(u,1,-.7),f.castShadow=!0,t.add(f)}let a=new w(new Dt(.16,0),se(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));a.position.set(-.75,1.56,.22),t.add(a);let c=new w(new k(.54,.44,.54),n);c.position.set(-.62,1.18,-.35),c.castShadow=!0,t.add(c),[15680580,16498468,2278750].forEach((u,f)=>{let y=new w(new wt(.13,0),se(u,.55));y.position.set(.25+f*.28,1.08,-.32+f%2*.14),t.add(y)});let p=new w(new k(.76,.36,.06),n);p.position.set(.95,1.45,-.15),p.rotation.y=.25,t.add(p),this._registerHit(o,"merchant",{buildId:"merchant"}),this._registerHit(l,"merchant",{buildId:"merchant"}),this._registerHit(h,"merchant",{buildId:"merchant"}),this._registerHit(r,"merchant",{buildId:"merchant"}),this.islandGroup.add(t)}_buildAirshipDockZone(){let e=this.airshipDockMeta||{x:-9.24,z:-15.81,ang:-2.1},t=new Te;t.position.set(e.x,0,e.z),t.rotation.y=-e.ang;let n=se(14066802,.86,.05,{map:je.wood}),i=se(9263922,.88,.05,{map:je.wood}),r=new w(new k(5.2,.26,2.5),n);r.position.set(.8,.14,0),r.receiveShadow=!0,r.castShadow=!0,t.add(r);for(let[D,U]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]]){let B=new w(new ee(.11,.13,.95,7),i);B.position.set(D,.42,U),B.castShadow=!0,t.add(B)}for(let D of[-1.1,1.1]){let U=new w(new k(4.6,.09,.09),i);U.position.set(.9,.86,D),t.add(U)}for(let D of[-.95,.95]){let U=new w(new ee(.14,.16,.7,8),i);U.position.set(3.05,.56,D),t.add(U)}let o=new w(new ee(.06,.07,2,6),i);o.position.set(-1.1,1.12,-1),t.add(o);let l=new w(new Dt(.24,0),se(3718648,.2,.1,{emissive:959977,emissiveIntensity:1.6}));l.position.set(-1.1,2.18,-1),t.add(l);let h=new w(new k(2.8,.16,1.35),n);h.position.set(4.55,.34,0),h.rotation.z=.08,h.castShadow=!0,t.add(h);let a=se(14870768,.8,.05);for(let D of[-.95,.95]){let U=new w(new ee(.035,.035,3.2,5),a);U.rotation.z=Math.PI/2-.14,U.position.set(4.65,.82,D*.86),t.add(U)}let c=new Te;c.position.set(7.6,5.1,0),c.rotation.y=Math.PI/2-.18,c.scale.setScalar(4.7);let d=new Pe(.92,24,16);d.scale(1.65,.78,.92);let p=new w(d,se(16708551,.6,.06));p.castShadow=!0,c.add(p);let u=se(14251782,.42,.42),f=new w(new Pe(.14,12,10),u);f.scale.set(.7,1,1),f.position.set(1.48,0,0),c.add(f),[-.52,.52].forEach(D=>{let U=new w(new Ft(.7,.06,10,24),u);U.rotation.y=Math.PI/2,U.scale.set(.92,.78,1),U.position.set(D,0,0),c.add(U)});let y=se(889992,.56,.12);[-1,1].forEach(D=>{let U=new w(new k(.68,.08,.64),y);U.position.set(-.7,0,D*.88),U.rotation.x=D*.18,c.add(U);let B=new w(new k(.08,.09,.65),u);B.position.set(-.38,0,D*.88),B.rotation.x=D*.18,c.add(B)});let m=se(7877903,.8,.06),M=se(9584654,.72,.1),g=new w(new k(1.45,.44,.7),m);g.position.set(0,-1,0),g.castShadow=!0,c.add(g);let E=new w(new k(1.5,.07,.76),M);E.position.set(0,-.77,0),c.add(E);let x=new w(new k(1.36,.07,.58),M);x.position.set(0,-1.23,0),c.add(x);let _=se(16707722,.2,.2,{emissive:16498468,emissiveIntensity:.9}),v=new w(new k(.04,.16,.44),_);v.position.set(.73,-.95,0),c.add(v),[-.42,0,.42].forEach(D=>{[-1,1].forEach(U=>{let B=new w(new k(.2,.14,.03),_);B.position.set(D,-.96,U*.355),c.add(B)})});let b=se(13358561,.45,.2);[[-.44,-.28],[.44,-.28],[-.44,.28],[.44,.28]].forEach(([D,U])=>{let B=new w(new ee(.028,.028,.84,8),b);B.position.set(D,-.54,U),c.add(B)});let R=new w(new ee(.11,.14,.12,10),u);R.rotation.z=Math.PI/2,R.position.set(.76,-.92,0),c.add(R);let A=new w(new Pe(.12,10,10),se(16710083,.2,.1,{emissive:16498468,emissiveIntensity:2}));A.position.set(.84,-.92,0),c.add(A);let C=new Te;C.position.set(-.82,-.96,0);let N=se(16498468,.3,.6),T=new w(new Pe(.08,8,8),u);C.add(T,new w(new k(.04,.74,.11),N),new w(new k(.04,.11,.74),N)),c.add(C),t.add(c),this.airshipMesh=c,this.airshipBaseY=5.1,this.airshipProp=C,this.airshipProps=null,t.traverse(D=>{D.isMesh&&this._registerHit(D,"airship")}),this.islandGroup.add(t)}_buildTentInteriorScene(){this.tentCtrl=Sd({scene:this.scene,camera:this.camera,controls:this.controls,canvas:this.canvas,store:this.store,onOpenChest:()=>this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick("chest"),onExit:()=>this.setMode("island")}),this.tentGroup=this.tentCtrl.tentGroup,this.tentFurnMeshes={},this.tentHitMeshes=[]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},yi.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",n=>{n.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.clouds.forEach(n=>n.visible=!t),this.labelsContainer.style.display=t?"none":"block",this.tentCtrl&&this.tentCtrl.setActive(t),t||(this._applyControlsMode(!1),this._updateCameraPose())}getTentFurnitureStatus(){return this.tentCtrl?this.tentCtrl.getBuiltInCatalogStatus():[]}placeTentFurniture(e,t=!1){this.tentCtrl&&(t?this.tentCtrl.placeCraftFurnitureInTent(e):this.tentCtrl.togglePlaceFurniture(e))}syncFromState(){let e=this.store.camp,t=Date.now(),n=this.store.getTentLevel?this.store.getTentLevel():1;if(this.tentExteriors&&[1,2,3,4].forEach(T=>{this.tentExteriors[T]&&(this.tentExteriors[T].visible=T===n)}),this.tentCtrl&&(this.tentCtrl.syncFromState(),this.tentCtrl.applyLevel(n)),this.zoneLabels&&this.zoneLabels.tent){let T={1:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",2:"\u26FA Lv.2 \u96D9\u5C64\u5927\u5E33\u7BF7",3:"\u{1FAB5} Lv.3 \u539F\u6728\u5C0F\u5C4B",4:"\u{1F3F0} Lv.4 \u77F3\u780C\u5B85\u90B8"},D=this.store.getTentAccumulatedIncome?this.store.getTentAccumulatedIncome(t):{coins:0},U=T[n]||"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1";this.zoneLabels.tent.textContent=D.coins>0?`${U} (\u{1F4B0}+${D.coins})`:U}this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),this.greenhouseGroup&&(this.greenhouseGroup.visible=this.store.hasGreenhouse()),this.secondFarmGroup&&(this.secondFarmGroup.visible=this.store.hasSecondFarm()),this.secondGreenhouseGroup&&(this.secondGreenhouseGroup.visible=this.store.hasGreenhouse2()),Object.entries(this.tentFurnMeshes).forEach(([T,D])=>{D&&(D.visible=e.placedFurniture.includes(T))}),this.plotMeshes.forEach(T=>{if(T.index>=12&&!this.store.hasSecondFarm())return;let D=this.store.isPlotUnlocked(T.index),U=e.plots[T.index];if(T.soil.material.color.setHex(D?U.watered?4927260:7029800:4937059),ei(T.cropHolder),!D){let Y=new w(new k(.1,.34,.1),se(6583435));Y.position.y=.17,T.cropHolder.add(Y);return}if(!U||!U.cropId)return;let B=this.store.getPlotProgress(U,t),J=u0(U.cropId,B);T.cropHolder.add(J)});let i=this.store.hasUpgrade("pen_9")?2:this.store.hasUpgrade("pen_6")?1:0;this._applyPastureTier(i),this.pastureUpgradeGroup&&(this.pastureUpgradeGroup.visible=i>=1),this.pastureNurseryGroup&&(this.pastureNurseryGroup.visible=this.store.hasNursery());let r=this.store.hasSecondPen(),o=this.store.hasUpgrade("pen2_9")?2:this.store.hasUpgrade("pen2_6")?1:0;this._applySecondPastureTier(o),this.secondPastureGroup&&(this.secondPastureGroup.visible=r),this.secondPasturePathGroup&&(this.secondPasturePathGroup.visible=r),this.secondPastureUpgradeGroup&&(this.secondPastureUpgradeGroup.visible=o>=1),this.secondPastureNurseryGroup&&(this.secondPastureNurseryGroup.visible=this.store.hasNursery2()),ei(this.eggsGroup),this.secondPastureEggsGroup&&ei(this.secondPastureEggsGroup);let l=[],h=[];e.incubators.forEach(T=>{r&&this.secondPastureEggsGroup&&T.pen===2?h.push(T):l.push(T)});let a=(T,D)=>{let U=T.length;T.forEach((B,J)=>{let Y=bt[B.animalId],W=this.store.getEggProgress(B,t),O=new w(new wt(.16,0),se(W.ready?16498468:Y.bodyColor,.5));O.scale.set(.85,1.2,.85);let z=0,q=0;if(U===1)z=0,q=0;else if(U<=5){let ye=J/U*Math.PI*2;z=Math.cos(ye)*.25,q=Math.sin(ye)*.25}else if(J===0)z=0,q=0;else if(J<=4){let ye=(J-1)/Math.min(4,U-1)*Math.PI*2;z=Math.cos(ye)*.24,q=Math.sin(ye)*.24}else{let ye=U-5,H=(J-5)/Math.max(1,ye)*Math.PI*2+.4;z=Math.cos(H)*.44,q=Math.sin(H)*.44}O.position.set(z,.18,q),O.userData.wobble=W.ready?6:1.5,D.add(O)})};a(l,this.eggsGroup),this.secondPastureEggsGroup&&a(h,this.secondPastureEggsGroup);let c=new Map;(this.animalActors||[]).forEach(T=>{T&&T.uid&&c.set(T.uid,T)}),ei(this.animalsGroup),this.secondPastureAnimalsGroup&&ei(this.secondPastureAnimalsGroup),this.animalActors=[];let d=this.pastureBounds,p=this.secondPastureBounds||d,u=T=>[[T.maxX*.45,T.minZ*.45],[T.minX*.25,T.maxZ*.45],[T.maxX*.65,T.maxZ*.4],[T.minX*.6,T.maxZ*.35],[.2,-.15],[T.maxX*.72,-.1],[T.minX*.65,T.maxZ*.68],[.1,T.maxZ*.72],[T.maxX*.68,T.maxZ*.66]],f=u(d),y=u(p),m=0,M=0;e.animals.forEach((T,D)=>{let U=bt[T.animalId],B=this.store.getAnimalProgress(T,t),J=this.store.getByproductProgress(T,t),Y=d0(T.animalId,B.ready),W=r&&this.secondPastureAnimalsGroup&&T.pen===2,O=W?2:1,z=W?this.secondPastureAnimalsGroup:this.animalsGroup,q=W?p:d,ye=W?y:f,H=W?M++:m++,[I,X]=ye[H%ye.length],ce=T.uid||`idx_${D}`,F=c.get(ce),ae=Math.max(.32,Math.min(.62,(U?.scale||.85)*(B.ready?.52:.36))),j=I,$=X,re,fe;if(F&&F.group===O)j=dt.clamp(F.mesh.position.x,q.minX,q.maxX),$=dt.clamp(F.mesh.position.z,q.minZ,q.maxZ),Y.position.set(j,F.mesh.position.y||.08,$),Y.rotation.y=F.mesh.rotation.y||0,re=F.target?F.target.clone():new L(j,.08,$),fe=typeof F.wait=="number"?F.wait:1.5;else{Y.position.set(j,.08,$);let P=j,de=$,te=q.maxX-q.minX,ne=q.maxZ-q.minZ;for(let me=0;me<12;me++){let Se=q.minX+Math.random()*te,Re=q.minZ+Math.random()*ne;if(!(Math.hypot(Se- -1.05,Re- -.85)<.85+ae)&&Math.hypot(Se-j,Re-$)>=.7){P=Se,de=Re;break}}Y.rotation.y=Math.atan2(P-j,de-$),re=new L(P,.08,de),fe=2+Math.random()*2.5}let ie=null;if(J?.ready?ie=J.byproduct.icon:B.ready?ie="\u2728":T.fedFav?ie="\u{1F496}":T.fedCount===0&&(ie="\u{1F955}"),ie){let P=h0(ie);P.position.set(0,1.15,0),Y.add(P),Y.userData.statusSprite=P}z.add(Y),this.animalActors.push({uid:ce,mesh:Y,animalId:T.animalId,radius:ae,bounds:q,group:O,nestCenter:[-1.05,-.85],target:re,wait:fe,gaitPhase:F?.gaitPhase??Math.random()*Math.PI*2,idleMode:F?.idleMode??(Math.random()<.6?"graze":"look"),idleTimer:F?.idleTimer??1.8+Math.random()*2.5})});let g=e.plots.filter(T=>this.store.isPlotUnlocked(T.index)&&T.cropId&&this.store.getPlotProgress(T,t).state==="ready").length,E=e.incubators.filter(T=>this.store.getEggProgress(T,t).ready).length,x=e.animals.filter(T=>this.store.getAnimalProgress(T,t).ready).length,_=e.animals.filter(T=>this.store.getByproductProgress(T,t)?.ready).length,v=this.store.hasSecondFarm()?this.store.hasGreenhouse()&&this.store.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530":this.store.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530":"\u{1F331} \u6236\u5916\u8FB2\u5730";this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=g>0?`${v} (\u2728${g}\u53EF\u6536)`:v);let b=this.store.hasSecondPen()?this.store.hasNursery()&&this.store.hasNursery2()?"\u{1F31F} \u96D9\u5340\u6046\u6EAB\u7267\u5834":"\u{1F3E1} \u96D9\u5340\u7267\u5834":this.store.hasNursery()?"\u{1F31F} \u6046\u6EAB\u7267\u5834":"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834";if(this.zoneLabels.animals){let T=E+x+_;this.zoneLabels.animals.textContent=T>0?`${b} (\u2728${T}\u5C31\u7DD2)`:b}let R=e.forestPlots||[],A=0;for(let T of this.forestMeshes){let D=R[T.index],U=this.store.isForestPlotUnlocked(T.index);if(T.soil.material.color.setHex(U?5978916:3879725),ei(T.treeHolder),U&&D&&D.treeId){let B=this.store.getForestProgress(D,t);B.state==="ready"&&A++;let J=this._makeTreeById(D.treeId),Y=B.state==="ready"?.62:.24+(B.pct||0)*.36;J.scale.setScalar(Y),T.treeHolder.add(J)}}this.zoneLabels.forest&&(this.zoneLabels.forest.textContent=A>0?`\u{1F332} \u5CF6\u5DBC\u6797\u5834 (\u2728${A}\u53EF\u63A1)`:"\u{1F332} \u5CF6\u5DBC\u6797\u5834");let C=Array.isArray(e.placedDecors)?e.placedDecors:[],N=new Set(C.map(T=>T.uid));for(let[T,D]of this.placedDecorGroups.entries())N.has(T)||(ei(D.group),this.islandGroup.remove(D.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(U=>U.userData?.buildId!==T),this.placedDecorGroups.delete(T));for(let T of C){let D=this.placedDecorGroups.get(T.uid);if(!D||D.treeId!==T.treeId||D.furnId!==T.furnId){D&&(ei(D.group),this.islandGroup.remove(D.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(z=>z.userData?.buildId!==T.uid));let B=new Te,J=T.furnId?Wi(T.furnId):this._makeTreeById(T.treeId);J.position.set(0,0,0),B.add(J);let Y=T.furnId?Gs[T.furnId]?.radius||.95:1.05,W=T.furnId?1.8:2.8,O=new w(new ee(Y*.92,Y,W,10),new Ut({visible:!1}));O.position.y=W*.5,B.add(O),this._registerHit(O,null,{buildId:T.uid}),this.islandGroup.add(B),D={group:B,treeId:T.treeId||null,furnId:T.furnId||null,hitMesh:O,data:T},this.placedDecorGroups.set(T.uid,D)}else D.data=T}this.applyCampLayout()}_getPastureHw(e){let t=e===2?this._secondPastureTier>=0?this._secondPastureTier:0:this._pastureTier>=0?this._pastureTier:0;return([{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][t]||{w:4.8,d:4.2}).w*.5}getBuildSpecs(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=this.firstPastureDefaultPos?this.firstPastureDefaultPos.x:-this._getPastureHw(1),n=this.secondPastureDefaultPos?this.secondPastureDefaultPos.x:this._getPastureHw(2),i={tent:{id:"tent",label:"\u26FA \u5E33\u7BF7",group:this.tentExtRoot,radius:2.15,defaultPos:{x:1.2,z:-11,rot:0},zoneId:"tent",visible:()=>!0},campfire:{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",group:this.campfireGroup,radius:1.85,defaultPos:{x:3.4,z:-7.2,rot:0},zoneId:"campfire",visible:()=>!0},merchant:{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",group:this.merchantGroup,radius:1.85,defaultPos:{x:e.x,z:e.z,rot:.45},zoneId:"merchant",visible:()=>!0},farm1:{id:"farm1",label:"\u{1F331} \u7B2C\u4E00\u8FB2\u7530",group:this.farmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:-2.4,z:-1.8,rot:0},zoneId:"farm",visible:()=>!0},farm2:{id:"farm2",label:"\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530",group:this.secondFarmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:2.4,z:-1.8,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondFarm?.()},pasture1:{id:"pasture1",label:"\u{1F95A} \u7B2C\u4E00\u7267\u5834",group:this.firstPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:t,z:5.2,rot:0},zoneId:"animals",visible:()=>!0},pasture2:{id:"pasture2",label:"\u{1F3E1} \u7B2C\u4E8C\u7267\u5834",group:this.secondPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:n,z:5.2,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondPen?.()},forest:{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",group:this.forestGroup,radius:2.35,defaultPos:{x:6.6,z:5.2,rot:0},zoneId:"forest",visible:()=>!0}};return(this.pineTrees||[]).forEach(r=>{i[r.id]={id:r.id,label:r.label,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:r.defaultPos,zoneId:null,isTree:!0,visible:()=>!this.store?.camp?.campLayout?.[r.id]?.removed}}),this.placedDecorGroups.forEach((r,o)=>{if(r.furnId){let l=Rn.find(a=>a.id===r.furnId),h=Gs[r.furnId]?.radius||.95;i[o]={id:o,label:`${l?.icon||"\u{1FA91}"} ${l?.name||"\u81EA\u88FD\u5BB6\u5177"}`,group:r.group,radius:h,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,isPlacedFurn:!0,visible:()=>!0}}else{let l=Tt[r.treeId]?.name||"\u88DD\u98FE\u6A39",h=Tt[r.treeId]?.icon||"\u{1F332}";i[o]={id:o,label:`${h} ${l}`,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,visible:()=>!0}}}),i}getBuildLayoutOccupiedPads(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{},n=[];return Object.values(e).forEach(i=>{if(!i.visible())return;let r=i.isPlacedDecor?null:t[i.id],o=r&&Number.isFinite(Number(r.x))?Number(r.x):i.group?i.group.position.x:i.defaultPos.x,l=r&&Number.isFinite(Number(r.z))?Number(r.z):i.group?i.group.position.z:i.defaultPos.z,h=i.radius+.45;n.push({x:o,z:l,rx:h,rz:h})}),n}applyCampLayout(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{};if(Object.values(e).forEach(n=>{if(!n.group)return;let i=n.isPlacedDecor?null:t[n.id];if(n.isTree&&(n.group.visible=!(i&&i.removed),!n.group.visible))return;let r=i&&Number.isFinite(Number(i.x))?Number(i.x):n.defaultPos.x,o=i&&Number.isFinite(Number(i.z))?Number(i.z):n.defaultPos.z,l=i&&Number.isFinite(Number(i.rot))?Number(i.rot):n.defaultPos.rot,h=this.getGrassHeight?this.getGrassHeight(r,o):0;if(n.group.position.set(r,h,o),n.group.rotation.y=l,n.zoneId){let a=yi.find(c=>c.id===n.zoneId);a&&a.pos.set(r,h,o)}n.id==="campfire"&&this.fireLight&&this.fireLight.position.set(r,h+1.2,o)}),this.buildSelectedId&&this._updateBuildHighlight(),this.activeFestival&&this.mode!=="build"){let n=JSON.stringify(t);this._lastFestLayoutSig!==n&&(this._lastFestLayoutSig=n,this._rebuildFestivalScenery())}}setBuildMode(e){this.mode==="tent"&&e||(this.mode=e?"build":"island",this.buildDragging=!1,this.buildDragLastValid=null,this.controls&&(this.controls.enabled=!0),this.labelsContainer&&(this.labelsContainer.style.display=e?"none":"block"),this.selectBuildItem(null),e||this._rebuildFestivalScenery())}selectBuildItem(e){let t=this.getBuildSpecs(),n=e&&t[e]&&t[e].visible()?t[e]:null;if(this.buildSelectedId=n?n.id:null,this._updateBuildHighlight(),this.callbacks.onBuildSelect){let i=n&&n.group?(Math.round((Number(n.group.rotation.y)||0)*180/Math.PI)%360+360)%360:0;this.callbacks.onBuildSelect(n?{id:n.id,label:n.label,isTree:!!n.isTree,isPlacedDecor:!!n.isPlacedDecor,isPlacedFurn:!!n.isPlacedFurn,rotDeg:i}:null)}}setSelectedBuildRotationDeg(e,t=!0){if(!this.buildSelectedId)return 0;let i=this.getBuildSpecs()[this.buildSelectedId];if(!i||!i.group)return 0;let r=(Math.round(Number(e)||0)%360+360)%360;return i.group.rotation.y=r*(Math.PI/180),t&&this.saveCurrentCampLayout(),r}rotateSelectedBuildItem(){if(!this.buildSelectedId)return 0;let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group)return 0;let n=Math.round((Number(t.group.rotation.y)||0)*180/Math.PI);return this.setSelectedBuildRotationDeg(n+15,!0)}removeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isTree&&!t.isPlacedDecor||!t.group||(t.isTree?(t.group.visible=!1,this.saveCurrentCampLayout(t.id),this.store.chopNativePine()):t.isPlacedDecor&&(this.store.chopDecorTree(t.id),this.syncFromState()),this.selectBuildItem(null))}storeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isPlacedDecor||(this.store.storeDecorTree(t.id),this.syncFromState(),this.selectBuildItem(null))}placeDecorItemFromCatalog(e){let t=this.getBuildSpecs(),n=this.airshipDockMeta||{x:-7.1,z:-12.1},i=Gs[e]?.radius||1.05,r=(c,d)=>{let p=Math.atan2(d,c),u=this._islandScaleFn?this._islandScaleFn(p):1,f=Math.max(4,14.2*u-i*.45);if(Math.hypot(c,d)>f||Math.hypot(c-n.x,d-n.z)<i+2.4)return!1;for(let y of Object.values(t)){if(!y.visible()||!y.group)continue;let m=(i+y.radius)*.88;if(Math.hypot(c-y.group.position.x,d-y.group.position.z)<m)return!1}return!0},o=0,l=0,h=r(0,0);if(!h)e:for(let c=1.6;c<=12;c+=1.2){let d=Math.max(8,Math.round(2*Math.PI*c/1.4));for(let p=0;p<d;p++){let u=p/d*Math.PI*2,f=Math.round(Math.cos(u)*c*100)/100,y=Math.round(Math.sin(u)*c*100)/100;if(r(f,y)){o=f,l=y,h=!0;break e}}}if(!h)return this.store.toast("\u26A0\uFE0F \u5CF6\u4E0A\u66AB\u7121\u7A7A\u4F4D\u53EF\u653E\u7F6E\u64FA\u8A2D"),null;let a=this.store.placeDecorTree(e,o,l,0);return!a||!a.uid?null:(this.syncFromState(),this.selectBuildItem(a.uid),a.uid)}resetCampLayout(){this.store.resetCampLayout(),this.applyCampLayout(),this.selectBuildItem(null),this._rebuildFestivalScenery(),this.store.toast("\u21BA \u5DF2\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}_applyBuildSnap(e,t,n){let i=this.getBuildSpecs(),r=t,o=n,l=null;if(e.pairGroup){let h=1.05;for(let a of Object.values(i)){if(a.id===e.id||!a.visible()||!a.group||a.pairGroup!==e.pairGroup)continue;let c=a.group.position.x,d=a.group.position.z,p=e.snapStepX||e.radius+a.radius,u=e.snapStepZ||e.radius+a.radius;if(Math.hypot(t-c,n-d)>Math.max(p,u)+1.6)continue;let f=a.group.rotation.y,y=Math.cos(f),m=Math.sin(f),M=[[c+p*y,d-p*m],[c-p*y,d+p*m],[c+u*m,d+u*y],[c-u*m,d-u*y]];for(let[g,E]of M){let x=Math.hypot(t-g,n-E);x<h&&(h=x,r=g,o=E,l=f)}}}if(l===null)for(let h of Object.values(i))h.id===e.id||!h.visible()||!h.group||e.pairGroup&&h.pairGroup!==e.pairGroup||!e.pairGroup&&Math.hypot(t-h.group.position.x,n-h.group.position.z)>6.5||(Math.abs(r-h.group.position.x)<.32&&(r=h.group.position.x),Math.abs(o-h.group.position.z)<.32&&(o=h.group.position.z));return{x:r,z:o,snappedRot:l}}isBuildSpotValid(e,t,n){let i=this.getBuildSpecs(),r=i[e];if(!r)return!1;let o=Math.atan2(n,t),l=this._islandScaleFn?this._islandScaleFn(o):1,h=Math.max(4,14.2*l-r.radius*.45);if(Math.hypot(t,n)>h)return!1;for(let c of Object.values(i)){if(c.id===e||!c.visible()||!c.group)continue;let d=r.pairGroup&&c.pairGroup===r.pairGroup?.78:.88,p=(r.radius+c.radius)*d;if(Math.hypot(t-c.group.position.x,n-c.group.position.z)<p)return!1}let a=this.airshipDockMeta||{x:-7.1,z:-12.1};return!(Math.hypot(t-a.x,n-a.z)<r.radius+2.4)}saveCurrentCampLayout(e=null){let t=this.getBuildSpecs(),n=this.store?.camp?.campLayout||{},i={};Object.values(t).forEach(r=>{if(!r.group)return;let o=Math.round(r.group.position.x*100)/100,l=Math.round(r.group.position.z*100)/100,h=Math.round(r.group.rotation.y*1e3)/1e3;if(r.isPlacedDecor){this.store.updateDecorTreeTransform(r.id,o,l,h);return}let a=r.isTree&&(r.id===e||!r.group.visible||!!(n[r.id]?.removed&&!r.group.visible));i[r.id]={x:o,z:l,rot:h,...a?{removed:!0}:{}}}),this.store.saveCampLayout(i)}_updateBuildHighlight(e=!0){if(!this.buildHighlightMesh){let n=new Er(.88,1,36);n.rotateX(-Math.PI/2);let i=new Ut({color:3003583,side:Gn,transparent:!0,opacity:.9});this.buildHighlightMesh=new w(n,i),this.buildHighlightMesh.visible=!1,this.islandGroup.add(this.buildHighlightMesh)}if(this.mode!=="build"||!this.buildSelectedId){this.buildHighlightMesh.visible=!1;return}let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group){this.buildHighlightMesh.visible=!1;return}this.buildHighlightMesh.visible=!0,this.buildHighlightMesh.position.set(t.group.position.x,t.group.position.y+.14,t.group.position.z),this.buildHighlightMesh.scale.setScalar(t.radius),this.buildHighlightMesh.material.color.setHex(e?3003583:15680580)}_rebuildFestivalScenery(){this.activeFestival&&(this.festivalGroup&&(ei(this.festivalGroup),this.islandGroup.remove(this.festivalGroup),this.festivalGroup=null),this.festivalPoints&&(this.scene.remove(this.festivalPoints),this.festivalPoints.geometry&&this.festivalPoints.geometry.dispose(),this.festivalPoints.material&&this.festivalPoints.material.dispose(),this.festivalPoints=null),this.festivalSkyLanterns=[],this._buildFestivalScenery())}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0,n=new L;this.canvas.addEventListener("pointerdown",i=>{if(e=i.clientX,t=i.clientY,this.mode!=="build")return;let r=this.canvas.getBoundingClientRect();this.pointer.x=(i.clientX-r.left)/r.width*2-1,this.pointer.y=-((i.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let l=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(h=>h.object.userData.buildId)?.object.userData.buildId||null;if(l){this.buildSelectedId!==l&&this.selectBuildItem(l);let h=this.getBuildSpecs()[l];h&&h.group&&(this.buildDragging=!0,this.buildDragLastValid={x:h.group.position.x,z:h.group.position.z},this.controls&&(this.controls.enabled=!1))}}),this.canvas.addEventListener("pointermove",i=>{if(this.mode!=="build"||!this.buildDragging||!this.buildSelectedId)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(i.clientX-r.left)/r.width*2-1,this.pointer.y=-((i.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.buildGroundPlane,n))return;let o=this.getBuildSpecs()[this.buildSelectedId];if(!o||!o.group)return;let l=Math.atan2(n.z,n.x),h=this._islandScaleFn?this._islandScaleFn(l):1,a=Math.max(4,14.2*h-o.radius*.45),c=Math.hypot(n.x,n.z),d=c>a?n.x/c*a:n.x,p=c>a?n.z/c*a:n.z,u=this._applyBuildSnap(o,d,p),f=u.x,y=u.z,m=this.getGrassHeight?this.getGrassHeight(f,y):0;if(o.group.position.set(f,m,y),u.snappedRot!==null&&Math.abs(o.group.rotation.y-u.snappedRot)>.001&&(o.group.rotation.y=u.snappedRot,this.callbacks.onBuildSelect)){let g=(Math.round((u.snappedRot||0)*180/Math.PI)%360+360)%360;this.callbacks.onBuildSelect({id:o.id,label:o.label,isTree:!!o.isTree,rotDeg:g})}if(o.zoneId){let g=yi.find(E=>E.id===o.zoneId);g&&g.pos.set(f,m,y)}o.id==="campfire"&&this.fireLight&&this.fireLight.position.set(f,m+1.2,y);let M=this.isBuildSpotValid(o.id,f,y);this._updateBuildHighlight(M)}),this.canvas.addEventListener("pointerup",i=>{if(this.mode==="build"){if(this.buildDragging&&this.buildSelectedId){let l=this.getBuildSpecs()[this.buildSelectedId];if(this.buildDragging=!1,this.controls&&(this.controls.enabled=!0),l&&l.group){if(!this.isBuildSpotValid(l.id,l.group.position.x,l.group.position.z)&&this.buildDragLastValid){let a=this.buildDragLastValid.x,c=this.buildDragLastValid.z,d=this.getGrassHeight?this.getGrassHeight(a,c):0;if(l.group.position.set(a,d,c),l.zoneId){let p=yi.find(u=>u.id===l.zoneId);p&&p.pos.set(a,d,c)}l.id==="campfire"&&this.fireLight&&this.fireLight.position.set(a,d+1.2,c),this.store.toast("\u26A0\uFE0F \u6B64\u8655\u8207\u5176\u4ED6\u8A2D\u65BD\u6216\u908A\u754C\u91CD\u758A")}else this.saveCurrentCampLayout();this._updateBuildHighlight(!0)}this.buildDragLastValid=null;return}if(Math.hypot(i.clientX-e,i.clientY-t)<=8){let l=this.canvas.getBoundingClientRect();this.pointer.x=(i.clientX-l.left)/l.width*2-1,this.pointer.y=-((i.clientY-l.top)/l.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let a=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(c=>c.object.userData.buildId)?.object.userData.buildId||null;this.selectBuildItem(a)}return}if(Math.hypot(i.clientX-e,i.clientY-t)>8)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(i.clientX-r.left)/r.width*2-1,this.pointer.y=-((i.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let l=this.raycaster.intersectObjects(this.tentHitMeshes,!0);l.length>0&&l[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(l[0].object.userData.tentObj);return}let o=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);o.length>0&&o[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(o[0].object.userData.zoneId)})}_updateAnimations(e){if(this.flameParts.forEach((n,i)=>{let r=.86+Math.sin(this.elapsed*(8.5+i*2.4)+i*1.3)*.18,o=.94+Math.cos(this.elapsed*(6+i*1.9)+i)*.08;n.scale.set(o,r,o),n.rotation.x=Math.sin(this.elapsed*(4.5+i)+i)*.09}),this.flameSparks&&this.flameSparks.forEach(n=>{let i=(this.elapsed*.9+n.userData.phase)%1.4;n.position.y=.45+i*.95,n.position.x=n.userData.baseX+Math.sin(this.elapsed*5+n.userData.phase)*.08,n.position.z=n.userData.baseZ+Math.cos(this.elapsed*4.5+n.userData.phase)*.08;let r=Math.max(.05,1-i/1.4);n.scale.setScalar(r)}),je.water&&(je.water.offset.y+=e*.85),this.swayingFlora&&this.swayingFlora.forEach(n=>{n.group.rotation.z=Math.sin(this.elapsed*2.1+n.phase)*n.amp,n.group.rotation.x=Math.cos(this.elapsed*1.6+n.phase*.7)*(n.amp*.65)}),this.distantIslands&&this.distantIslands.forEach(n=>{n.position.y=n.userData.baseY+Math.sin(this.elapsed*.75+n.userData.phase)*.35}),this.distantSpinners&&this.distantSpinners.forEach(n=>{n.mesh.rotation.y+=e*n.speed}),this.festivalPoints&&this.festivalPoints.geometry){let n=this.festivalPoints.geometry.getAttribute("position"),{mode:i,speeds:r,count:o}=this.festivalPoints.userData;for(let l=0;l<o;l++){let h=n.getX(l),a=n.getY(l),c=r[l]||1;i==="rise"?(a+=e*c,a>14&&(a=-1)):(a-=e*c,a<-2&&(a=16)),h+=Math.sin(this.elapsed*.9+l*.7)*e*.25,n.setXY(l,h,a)}n.needsUpdate=!0}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(n=>{n.position.y+=e*n.userData.speed,n.position.x=n.userData.baseX+Math.sin(this.elapsed*.7+n.userData.phase)*.45,n.position.y>16&&(n.position.y=.5)}),this.airshipMesh){let n=this.airshipBaseY||2.6;this.airshipMesh.position.y=n+Math.sin(this.elapsed*1.35)*.14,this.airshipMesh.rotation.z=Math.sin(this.elapsed*.85)*.025,this.airshipMesh.rotation.x=Math.cos(this.elapsed*1.05)*.018}this.airshipProps&&this.airshipProps.length?this.airshipProps.forEach(n=>{n.rotation.x+=e*12}):this.airshipProp&&(this.airshipProp.rotation.x+=e*11),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((n,i)=>{n.rotation.y+=e*(.4+i%2*.2)}),this.clouds.forEach(n=>{n.userData.angle+=n.userData.speed*e,n.position.x=Math.cos(n.userData.angle)*n.userData.dist,n.position.z=Math.sin(n.userData.angle)*n.userData.dist}),this.eggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16}),this.secondPastureEggsGroup&&this.secondPastureEggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16});let t=this.pastureBounds||{minX:-1.62,maxX:1.62,minZ:-1.36,maxZ:1.36};this.animalActors.forEach((n,i)=>{let r=n.bounds||t,o=r.maxX-r.minX,l=r.maxZ-r.minZ;if(n.wait-=e,n.wait<=0){let _=n.mesh.position.x,v=n.mesh.position.z;for(let b=0;b<14;b++){let R=r.minX+Math.random()*o,A=r.minZ+Math.random()*l;if(n.nestCenter&&Math.hypot(R-n.nestCenter[0],A-n.nestCenter[1])<.85+n.radius)continue;let C=!0;for(let N=0;N<this.animalActors.length;N++){if(N===i)continue;let T=this.animalActors[N];if(T.group!==n.group)continue;let D=n.radius+T.radius+.22;if(Math.hypot(R-T.mesh.position.x,A-T.mesh.position.z)<D||Math.hypot(R-T.target.x,A-T.target.z)<D){C=!1;break}}if(C){_=R,v=A;break}}n.target.set(_,.08,v),n.wait=2.4+Math.random()*3.2}let h=n.target.x-n.mesh.position.x,a=n.target.z-n.mesh.position.z,c=Math.hypot(h,a),{headGroup:d,tail:p,statusSprite:u,legs:f,wings:y,headBaseY:m,headBaseZ:M}=n.mesh.userData,g=n.animalId,E=g==="chicken"||g==="duck",x=Math.min(1,e*8);if(c>.12){let _=g==="cow"?.5:g==="duck"?.56:g==="sheep"?.6:g==="chicken"?.64:.7,v=g==="cow"?5.2:g==="duck"?7.2:g==="sheep"?6.6:g==="chicken"?8.8:7.8,b=Math.min(c,e*_);n.mesh.position.x+=h/c*b,n.mesh.position.z+=a/c*b;let A=Math.atan2(h,a)-n.mesh.rotation.y;for(;A>Math.PI;)A-=Math.PI*2;for(;A<-Math.PI;)A+=Math.PI*2;n.mesh.rotation.y+=A*x,n.gaitPhase=(n.gaitPhase||0)+e*v;let C=n.gaitPhase,N=Math.abs(Math.sin(C))*(g==="cow"?.012:g==="duck"?.016:.014);if(n.mesh.position.y=.08+N,E){let T=g==="duck"?.42:.48;f?.l&&(f.l.rotation.x=Math.sin(C)*T),f?.r&&(f.r.rotation.x=Math.sin(C+Math.PI)*T);let D=Math.sin(C)*(g==="duck"?.12:.045);if(n.mesh.rotation.z+=(D-n.mesh.rotation.z)*x,y?.length)for(let U of y)U.mesh.rotation.z=U.baseZ+U.side*Math.sin(C)*(g==="duck"?.08:.04);if(d){if(g==="chicken"){let U=Math.sin(C*2);d.position.z=(M||.15)+U*.032,d.position.y=(m||.42)+Math.abs(Math.cos(C))*.012,d.rotation.x+=(U*.12-d.rotation.x)*x}else d.position.z=M||.15,d.position.y=m||.42,d.rotation.x+=(Math.sin(C*2)*.06-d.rotation.x)*x;d.rotation.y+=(0-d.rotation.y)*x}}else{let T=g==="cow"?.34:g==="sheep"?.4:.44,D=C,U=g==="cow"?C+Math.PI*.5:C,B=C+Math.PI,J=g==="cow"?C+Math.PI*1.5:C+Math.PI;f?.fl&&(f.fl.rotation.x=Math.sin(D)*T),f?.br&&(f.br.rotation.x=Math.sin(U)*T),f?.fr&&(f.fr.rotation.x=Math.sin(B)*T),f?.bl&&(f.bl.rotation.x=Math.sin(J)*T);let Y=Math.sin(C)*(g==="cow"?.035:.045);if(n.mesh.rotation.z+=(Y-n.mesh.rotation.z)*x,d){d.position.z=M||.26,d.position.y=m||.44;let W=.06+Math.sin(C*2)*(g==="cow"?.055:.075);d.rotation.x+=(W-d.rotation.x)*x,d.rotation.y+=(Math.sin(C)*.04-d.rotation.y)*x}}}else{if(n.mesh.position.y+=(.08-n.mesh.position.y)*x,n.mesh.rotation.z+=(0-n.mesh.rotation.z)*x,f)for(let v of Object.values(f))v.rotation.x+=(0-v.rotation.x)*x;if(y?.length)for(let v of y)v.mesh.rotation.z+=(v.baseZ-v.mesh.rotation.z)*x;n.idleTimer=(n.idleTimer??2.2)-e,n.idleTimer<=0&&(n.idleMode=n.idleMode==="graze"?"look":"graze",n.idleTimer=n.idleMode==="graze"?2.6+Math.random()*2.8:1.6+Math.random()*2);let _=this.elapsed*2.4+i*1.7;if(d){d.position.z+=((M??d.position.z)-d.position.z)*x,d.position.y+=((m??d.position.y)-d.position.y)*x;let v=0,b=0;n.idleMode==="graze"?E?(v=Math.sin(_*2.8)>-.2?.62+Math.max(0,Math.sin(_*7.5))*.34:.18,b=Math.sin(_*.9)*.24):g==="pig"?(v=.56+Math.sin(_*3.8)*.14,b=Math.sin(_*2.7)*.22):(v=.68+Math.sin(_*3.6)*.08,b=Math.sin(_*.75)*.22):(v=.04+Math.sin(_*.9)*.06,b=Math.sin(_*.65)*.36),d.rotation.x+=(v-d.rotation.x)*Math.min(1,e*5.5),d.rotation.y+=(b-d.rotation.y)*Math.min(1,e*4.5)}}p&&(g==="cow"||g==="sheep"||g==="pig"?p.rotation.z=Math.sin(this.elapsed*(c>.12?6.5:4.2)+i*2.1)*.32:E&&(p.rotation.x=Math.sin(this.elapsed*4+i)*(c>.12?.12:.05))),u&&(u.position.y=1.15+Math.sin(this.elapsed*3.4+i)*.06)});for(let n=0;n<this.animalActors.length;n++)for(let i=n+1;i<this.animalActors.length;i++){let r=this.animalActors[n],o=this.animalActors[i];if(r.group!==o.group)continue;let l=o.mesh.position.x-r.mesh.position.x,h=o.mesh.position.z-r.mesh.position.z,a=Math.hypot(l,h),c=r.radius+o.radius+.16;if(a<c){a<.001&&(l=1,h=0,a=1);let d=(c-a)*.5,p=l/a,u=h/a;r.mesh.position.x-=p*d,r.mesh.position.z-=u*d,o.mesh.position.x+=p*d,o.mesh.position.z+=u*d,(Math.hypot(r.target.x-o.mesh.position.x,r.target.z-o.mesh.position.z)<c||Math.hypot(r.target.x-r.mesh.position.x,r.target.z-r.mesh.position.z)<.35)&&(r.target.set(r.mesh.position.x,.08,r.mesh.position.z),r.wait=Math.max(r.wait,1.2+Math.random()*1.5)),(Math.hypot(o.target.x-r.mesh.position.x,o.target.z-r.mesh.position.z)<c||Math.hypot(o.target.x-o.mesh.position.x,o.target.z-o.mesh.position.z)<.35)&&(o.target.set(o.mesh.position.x,.08,o.mesh.position.z),o.wait=Math.max(o.wait,1.2+Math.random()*1.5))}}this.animalActors.forEach(n=>{let i=n.bounds||t;if(n.mesh.position.x=dt.clamp(n.mesh.position.x,i.minX,i.maxX),n.mesh.position.z=dt.clamp(n.mesh.position.z,i.minZ,i.maxZ),n.nestCenter){let r=n.mesh.position.x-n.nestCenter[0],o=n.mesh.position.z-n.nestCenter[1],l=Math.hypot(r,o),h=.8+n.radius;l<h&&l>.001&&(n.mesh.position.x=n.nestCenter[0]+r/l*h,n.mesh.position.z=n.nestCenter[1]+o/l*h)}n.target.x=dt.clamp(n.target.x,i.minX,i.maxX),n.target.z=dt.clamp(n.target.z,i.minZ,i.maxZ)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=window.innerWidth,t=window.innerHeight;yi.forEach(n=>{let i=this.zoneLabels[n.id];if(!i)return;let r=new L(n.pos.x,n.labelY??2.2,n.pos.z).project(this.camera);if(r.z>1)i.style.opacity="0",i.style.pointerEvents="none";else{let o=(r.x*.5+.5)*e,l=(-r.y*.5+.5)*t;i.style.opacity="1",i.style.pointerEvents="auto",i.style.transform=`translate(-50%, -50%) translate(${o}px, ${l}px)`}})}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(.05,this.clock.getDelta());if(!(this._contextLost||document.visibilityState==="hidden")){if(this.elapsed+=e,this._updateAnimations(e),this.tentCtrl&&this.tentCtrl.update(e,this.elapsed),this.controls){if(this.mode!=="tent"){let t=this.controls.target.x,n=this.controls.target.z,i=dt.clamp(t,-11,11),r=dt.clamp(n,-11,11);(i!==t||r!==n)&&(this.camera.position.x+=i-t,this.camera.position.z+=r-n,this.controls.target.x=i,this.controls.target.z=r),this.controls.target.y!==0&&(this.camera.position.y-=this.controls.target.y,this.controls.target.y=0)}this.controls.update()}this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}}};var ra={egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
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
  </svg>`}function mt(s,e="\u{1F4E6}",t=""){let n=t?`rpg-svg-icon sz-${t}`:"rpg-svg-icon";if(ra[s])return`<span class="${n}">${ra[s]}</span>`;if(s.startsWith("seed_")){let i="crop_"+s.slice(5);if(ra[i])return`<span class="${n}">${p0(ra[i])}</span>`}return`<span class="rpg-emoji-fallback">${e}</span>`}var Me=s=>document.getElementById(s),he=new ta,at=null,en=null,Ei="buy";var ks="campfire",br=null;function ti(s){let e=Me("toast");e&&(e.textContent=s,e.classList.add("show"),clearTimeout(ti._t),ti._t=setTimeout(()=>e.classList.remove("show"),2600))}he.onToast(ti);function Rd(){Me("hudCoins").textContent=he.coins.toLocaleString(),Me("hudName").textContent=he.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let s=Object.values(he.camp.bag).reduce((l,h)=>l+(Number(h)||0),0);Me("hudBagCount").textContent=String(s);let e=Me("hudFriendBadge");if(e){let l=Number(he.unreadSocial||0);e.textContent=l>9?"9+":String(l),e.style.display=l>0?"inline-block":"none"}let t=Me("hudRadarCount");if(t){let l=Number(he.onlineCount||0);t.textContent=l>0?`${l}\u4EBA`:"\u5728\u7DDA"}let n=new Date,i=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,r=Me("btnDailyClaim");if(r){let l=he.lastClaimDate===i;r.textContent=l?"\u2705 \u5DF2\u7C3D\u5230":"\u{1FA82} \u7C3D\u5230 +100",r.className=`hud-mini-btn ${l?"done":"ready"}`}let o=Me("btnReliefClaim");if(o){let l=he.coins<50;o.textContent=l?"\u{1F6DF} \u9818\u6551\u6FDF +100":"\u{1F6DF} \u6551\u6FDF\u91D1",o.className=`hud-mini-btn ${l?"relief-ready":"done"}`}}function qi(){oa();let s=Me("feedPromptBackdrop"),e=Me("feedPromptBody");s&&s.classList.remove("active"),e&&(e.innerHTML="")}function xi(){qi(),en=null,Me("modalBackdrop").classList.remove("active"),Me("modalBody").innerHTML="",oa()}var Cd=0;function kn(s,e,t){Cd=Date.now(),en={type:s,title:e,renderFn:t},Me("modalTitle").textContent=typeof e=="function"?e():e,Me("modalBackdrop").classList.add("active"),t()}function _i(){en&&typeof en.renderFn=="function"&&(typeof en.title=="function"&&(Me("modalTitle").textContent=en.title()),en.renderFn())}var _r="sweet_potato";function f0(){kn("farm",()=>he.hasSecondFarm()?`${he.hasGreenhouse()&&he.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530"}\uFF08\u5171 ${he.getUnlockedPlotCount()} \u683C\uFF09`:he.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530\uFF08\u52A0\u901F 35% \xB7 \u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09":"\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let e=he.getUnlockedPlotCount(),t=he.hasGreenhouse(),n=he.hasSecondFarm(),i=Date.now(),r=Me("modalBody"),o=Object.values(Bt).map(c=>{let d=he.getTotalItemCount(`seed_${c.id}`),p=c.seedPrice===0?"\u514D\u8CBB\u7121\u9650":d>0?`\u5EAB\u5B58 ${d}`:`\u{1F4B0}${c.seedPrice.toLocaleString()}`,u=t?c.growSec*.65:c.growSec;return`
          <button type="button" class="seed-pill ${_r===c.id?"active":""}" data-crop="${c.id}">
            <div class="seed-pill-icon">${mt(`seed_${c.id}`,c.icon,"plot")}</div>
            <span class="seed-pill-name">${c.name}</span>
            <small class="seed-pill-meta">${zt(u)} \xB7 ${p}</small>
          </button>
        `}).join(""),l=(c,d)=>{if(!he.isPlotUnlocked(d))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!c.cropId)return`
          <button type="button" class="plot-card empty" data-plant="${d}">
            <div class="plot-icon">\u{1F7EB}</div>
            <div class="plot-title">\u7A7A\u5730 #${d+1}</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let p=Bt[c.cropId],u=he.getPlotProgress(c,i);return u.state==="ready"?`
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
          ${c.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${d}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},h=he.camp.plots.slice(0,12).map((c,d)=>l(c,d)).join(""),a=n?he.camp.plots.slice(12,24).map((c,d)=>l(c,d+12)).join(""):"";r.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${o}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${Bt[_r].name}\u300D</button>
      </div>
      ${n?`<div class="section-head">\u{1F33F} \u7B2C\u4E00\u8FB2\u7530\uFF08#1\uFF5E#12${he.hasGreenhouse()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div>`:""}
      <div class="plots-grid">${h}</div>
      ${n?`<div class="section-head">\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530\uFF08#13\uFF5E#24${he.hasGreenhouse2()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div><div class="plots-grid">${a}</div>`:""}
    `,r.querySelectorAll("[data-crop]").forEach(c=>{c.onclick=()=>{_r=c.dataset.crop,_i()}}),r.querySelectorAll("[data-plant]").forEach(c=>{c.onclick=()=>he.plantPlot(Number(c.dataset.plant),_r)}),r.querySelectorAll("[data-water]").forEach(c=>{c.onclick=()=>he.waterPlot(Number(c.dataset.water))}),r.querySelectorAll("[data-harvest]").forEach(c=>{c.onclick=()=>he.harvestPlot(Number(c.dataset.harvest))}),Me("btnHarvestAll").onclick=()=>he.harvestAllReady(),Me("btnPlantAll").onclick=()=>{let c=0;for(let d=0;d<24;d++)if(he.isPlotUnlocked(d)&&!he.camp.plots[d].cropId)if(he.plantPlot(d,_r))c++;else break;c===0&&ti("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}var Mr="pine";function m0(){kn("forest",()=>`\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08${he.getUnlockedForestCount()}/9 \u683C\uFF09`,()=>{let s=Me("modalBody"),e=Date.now(),t=he.camp.bag||{},n=Object.values(Tt).map(o=>{let l=Mr===o.id?"active":"",h=t[`seedling_${o.id}`]||0,a=h>0?`\u{1F392}\xD7${h}`:`\u{1F4B0}${Qt(o.seedPrice)}`;return`
          <button type="button" class="seed-pill ${l}" data-ftree="${o.id}">
            <div class="seed-pill-icon">${mt(`seedling_${o.id}`,o.icon,"lg")}</div>
            <div class="seed-pill-name">${o.name}</div>
            <div class="seed-pill-meta">${zt(o.growSec)} \xB7 ${a}</div>
          </button>
        `}).join(""),i=(o,l)=>{if(!he.isForestPlotUnlocked(l))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u6797\u5834\u64F4\u5EFA\u89E3\u9396</small></div>';if(!o||!o.treeId)return`
          <button type="button" class="plot-card empty" data-fplant="${l}">
            <div style="font-size:22px;">\u{1F331}</div>
            <div class="plot-title">\u7A7A\u6797\u5730</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let h=Tt[o.treeId]||Tt.pine,a=he.getForestProgress(o,e);return a.state==="ready"?`
          <div class="plot-card ready">
            <div style="font-size:24px;">${mt(`decor_${h.id}`,h.icon,"md")}</div>
            <div class="plot-title">${h.name}</div>
            <div class="ranch-cell-actions" style="width:100%;margin-top:4px;">
              <button type="button" class="btn-xs btn-gold" data-fchop="${l}">\u{1FA93} \u780D\u4F10</button>
              <button type="button" class="btn-xs btn-primary" data-ftrans="${l}">\u{1F332} \u79FB\u690D</button>
            </div>
          </div>
        `:`
        <div class="plot-card growing">
          <div style="font-size:22px;">${mt(`seedling_${h.id}`,h.icon,"md")}</div>
          <div class="plot-title">${h.name}</div>
          <div class="mini-bar"><span data-forest-bar="${l}" style="width:${Math.round(a.pct*100)}%"></span></div>
          <small data-forest-rem="${l}">${zt(a.remSec)}</small>
          ${o.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-fwater="${l}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},r=(he.camp.forestPlots||[]).map((o,l)=>i(o,l)).join("");s.innerHTML=`
      <div class="panel-tip">\u7A2E\u690D\u6A39\u82D7\u4E26\u7B49\u5F85\u719F\u6210\uFF0C\u53EF\u9078\u64C7 <b>\u{1FA93} \u780D\u4F10\u6210\u6728\u6750</b> \u6216 <b>\u{1F332} \u79FB\u690D\u6210\u5CF6\u5DBC\u88DD\u98FE\u6A39</b>\uFF01</div>
      <div class="seed-picker">${n}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnChopAllForest">\u{1FA93} \u4E00\u9375\u780D\u4F10</button>
        <button type="button" class="btn-secondary" id="btnPlantAllForest">\u{1F332} \u5168\u7A2E\u300C${Tt[Mr].name}\u300D</button>
        <button type="button" class="btn-primary" id="btnOpenCraftFromForest">\u{1F528} \u88FD\u4F5C\u5BB6\u5177</button>
      </div>
      <div class="plots-grid">${r}</div>
    `,s.querySelectorAll("[data-ftree]").forEach(o=>{o.onclick=()=>{Mr=o.dataset.ftree,_i()}}),s.querySelectorAll("[data-fplant]").forEach(o=>{o.onclick=()=>he.plantTree(Number(o.dataset.fplant),Mr)}),s.querySelectorAll("[data-fwater]").forEach(o=>{o.onclick=()=>he.waterForestPlot(Number(o.dataset.fwater))}),s.querySelectorAll("[data-fchop]").forEach(o=>{o.onclick=()=>he.chopForestPlot(Number(o.dataset.fchop))}),s.querySelectorAll("[data-ftrans]").forEach(o=>{o.onclick=()=>he.transplantForestPlot(Number(o.dataset.ftrans))}),Me("btnChopAllForest").onclick=()=>he.chopAllForestReady(),Me("btnPlantAllForest").onclick=()=>{let o=0;for(let l=0;l<9;l++)if(he.isForestPlotUnlocked(l)&&!he.camp.forestPlots[l]?.treeId)if(he.plantTree(l,Mr))o++;else break;o===0&&ti("\u{1F332} \u76EE\u524D\u6C92\u6709\u7A7A\u6797\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")},Me("btnOpenCraftFromForest").onclick=()=>ac()})}var St=null;function oc(){let s=Me("furnPreviewBackdrop");s&&s.classList.remove("active"),St&&(St.active=!1,St.raf&&(cancelAnimationFrame(St.raf),St.raf=0))}function Pd(s){let e=Rn.find(E=>E.id===s);if(!e)return;let t=Me("furnPreviewBackdrop"),n=Me("furnPreviewCanvas"),i=Me("furnPreviewTitle"),r=Me("furnPreviewDesc");if(!t||!n)return;if(i&&(i.textContent=`${e.icon} ${e.name}`),r&&(r.textContent=e.desc||""),t.classList.add("active"),!St){let E=new Bi({canvas:n,antialias:!0,alpha:!0});E.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let x=new Rs,_=new Ot(36,1.5,.1,40),v=new jo(16777215,.9),b=new Vi(16775149,1.25);b.position.set(4,7,5);let R=new Vi(8246268,.55);R.position.set(-4,3,-4),x.add(v,b,R);let A=new w(new ee(1.45,1.55,.12,28),new Rt({color:3359061,roughness:.75,metalness:.15}));A.position.y=-.06,x.add(A);let C=new Te;x.add(C),St={renderer:E,scene:x,camera:_,pivot:C,active:!1,raf:0,dragging:!1,lastX:0},n.addEventListener("pointerdown",B=>{St.dragging=!0,St.lastX=B.clientX;try{n.setPointerCapture(B.pointerId)}catch{}}),n.addEventListener("pointermove",B=>{if(!St.dragging)return;let J=B.clientX-St.lastX;St.lastX=B.clientX,St.pivot.rotation.y+=J*.015});let N=B=>{St.dragging=!1;try{n.releasePointerCapture(B.pointerId)}catch{}};n.addEventListener("pointerup",N),n.addEventListener("pointercancel",N);let T=Me("furnPreviewClose"),D=Me("furnPreviewOk");T&&(T.onclick=oc),D&&(D.onclick=oc);let U=!1;t.addEventListener("pointerdown",B=>{U=B.target===t}),t.addEventListener("click",B=>{U&&B.target===t&&oc(),U=!1})}let{renderer:o,scene:l,camera:h,pivot:a}=St;for(;a.children.length>0;){let E=a.children[0];a.remove(E)}let c=Wi(s);a.add(c),a.rotation.y=.55;let d=new un().setFromObject(c),p=new L,u=new L;d.getSize(p),d.getCenter(u);let f=Math.max(p.x,p.y,p.z,.8),y=f*2.15+.5;h.position.set(0,u.y+f*.65,y),h.lookAt(0,u.y,0);let m=Math.max(260,n.clientWidth||320),M=Math.max(180,n.clientHeight||220);o.setSize(m,M,!1),h.aspect=m/M,h.updateProjectionMatrix(),St.active=!0,St.raf&&cancelAnimationFrame(St.raf);let g=()=>{St.active&&(St.dragging||(a.rotation.y+=.01),o.render(l,h),St.raf=requestAnimationFrame(g))};St.raf=requestAnimationFrame(g)}function ac(){kn("craft","\u{1F528} \u6728\u5DE5\u8207\u7E54\u5E03\u574A",()=>{let s=Me("modalBody"),e=Ds.map(t=>{let n=he.canCraftFurniture(t),i=he.getTotalItemCount(t.id),r=Object.entries(t.ingredients).map(([o,l])=>{let h=$e[o]||{name:o,icon:"\u{1F4E6}"},a=he.getTotalItemCount(o);return`<span class="${a>=l?"ing-ok":"ing-miss"}">${h.icon}${h.name} ${a}/${l}</span>`}).join(" \xB7 ");return`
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
  `,t.classList.add("active");let i=performance.now(),r={pos:0,raf:0};br=r;let o=h=>{r.pos=(Math.sin((h-i)/1e3*1.45*Math.PI)+1)/2;let a=Me("fireCursor");a&&(a.style.left=`${r.pos*100}%`),r.raf=requestAnimationFrame(o)};r.raf=requestAnimationFrame(o);let l=Me("btnCancelFire");l&&(l.onclick=qi),Me("btnHitFire").onclick=()=>{let h=r.pos>=.38&&r.pos<=.62;qi(),he.cookRecipe(s,h)}}function y0(){he.hasUpgrade("kitchen")||(ks="campfire"),kn("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let s=Me("modalBody"),e=he.hasUpgrade("kitchen"),t=Is.filter(i=>i.station===ks);s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${ks==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${ks==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${ks==="kitchen"&&!e?`<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} ${gi.find(i=>i.id==="kitchen")?.price??450} \u5E63\uFF09</button></div>`:""}
      <div class="recipe-list">
        ${t.map(i=>{let r=Object.entries(i.ingredients).map(([l,h])=>`<span class="${he.getTotalItemCount(l)>=h?"ok":"lack"}">${mt(l,$e[l].icon,"xs")} ${$e[l].name} ${he.getTotalItemCount(l)}/${h}</span>`).join(" \uFF0B "),o=he.canCook(i);return`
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
    `,s.querySelectorAll("[data-st]").forEach(i=>{i.onclick=()=>{ks=i.dataset.st,oa(),_i()}});let n=Me("btnQuickUnlockKitchen");n&&(n.onclick=()=>he.buyUpgrade("kitchen")),s.querySelectorAll("[data-cook]").forEach(i=>{i.onclick=()=>he.cookRecipe(i.dataset.cook,!1)}),s.querySelectorAll("[data-fire]").forEach(i=>{i.onclick=()=>g0(i.dataset.fire)})})}var wr=1;function E0(){kn("animals",()=>he.hasSecondPen()?`\u{1F31F} \u96D9\u5340\u52D5\u7269\u7267\u5834\uFF08\u5171 ${he.getPenCapacity()} \u96BB\uFF09`:he.hasNursery()?"\u{1F31F} \u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u5B75\u5316\u30FB\u6210\u9577\u52A0\u901F 35%\uFF09":"\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let e=Me("modalBody"),t=Date.now(),n=he.hasSecondPen();n||(wr=1);let i=he.hasNursery(),r=he.hasNursery2(),o=he.getPenSlotsUsed(1),l=he.getPen1Capacity(),h=he.getPenSlotsUsed(2),a=he.getPen2Capacity(),c=Object.values(bt).map(p=>({a:p,count:he.getTotalItemCount(`egg_${p.id}`)})).filter(p=>p.count>0),d=(p,u)=>{let f=he.camp.animals.filter(g=>(g.pen||1)===p),y=he.camp.incubators.filter(g=>(g.pen||1)===p),m=[...f.map(g=>({kind:"animal",item:g})),...y.map(g=>({kind:"egg",item:g}))],M=[];for(let g=0;g<9;g++)if(g<m.length){let E=m[g];if(E.kind==="egg"){let x=E.item,_=bt[x.animalId],v=he.getEggProgress(x,t);M.push(`
              <div class="ranch-cell occupied ${v.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${_.eggName}</span>
                  <span class="ranch-cell-fav">${v.ready?"\u2728":"\u{1F95A}"}</span>
                </div>
                <div class="ranch-cell-icon">${mt(`egg_${_.id}`,_.icon,"plot")}</div>
                <div class="mini-bar"><span data-egg-bar="${x.uid}" style="width:${Math.round(v.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-egg-rem="${x.uid}">${v.ready?"\u2728\u53EF\u7834\u6BBC":zt(v.remSec)}</small>
                <div class="ranch-cell-actions">
                  <button type="button" class="btn-gold btn-xs" data-hatch="${x.uid}" ${v.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                </div>
              </div>
            `)}else{let x=E.item,_=bt[x.animalId],v=he.getAnimalProgress(x,t),b=he.getByproductProgress(x,t),R=Math.round((v.boost||0)*100),A=_.favCrop?Bt[_.favCrop]:null;M.push(`
              <div class="ranch-cell occupied ${v.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${_.name}</span>
                  ${x.fedCount>0?`<span class="ranch-cell-boost">\u26A1${R}%</span>`:A&&!v.ready?`<span class="ranch-cell-fav" title="\u6700\u611B ${A.name}">\u{1F496}${mt(`crop_${A.id}`,A.icon,"xs")}</span>`:""}
                </div>
                <div class="ranch-cell-icon">${mt(`egg_${_.id}`,_.animalIcon,"plot")}</div>
                <div class="mini-bar"><span data-ani-bar="${x.uid}" style="width:${Math.round(v.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-ani-rem="${x.uid}">${v.ready?"\u2728\u53EF\u52A0\u5DE5":zt(v.remSec)}</small>
                ${b?`<div class="mini-bar"><span data-prod-bar="${x.uid}" style="width:${Math.round(b.pct*100)}%;background:#f59e0b;"></span></div>
                       <small class="ranch-cell-rem" data-prod-rem="${x.uid}">${b.ready?`\u2728${mt(b.byproduct.id,b.byproduct.icon,"xs")}\u53EF\u6536`:`${mt(b.byproduct.id,b.byproduct.icon,"xs")} ${zt(b.remSec)}`}</small>`:""}
                <div class="ranch-cell-actions">
                  ${!v.ready&&x.fedCount===0?`<button type="button" class="btn-secondary btn-xs" data-feed="${x.uid}">\u{1F955}\u9935</button>`:""}
                  ${b?`<button type="button" class="btn-gold btn-xs" data-prod="${x.uid}" ${b.ready?"":"disabled"}>\u{1F9FA}\u6536</button>`:""}
                  ${v.ready?`<button type="button" class="btn-primary btn-xs" data-meat="${x.uid}">\u{1F4E6}\u52A0\u5DE5</button>`:""}
                </div>
              </div>
            `)}}else g<u?M.push('<div class="ranch-cell empty"><span>\u{1F43E}</span><small>\u7A7A\u6B04\u4F4D</small></div>'):M.push('<div class="ranch-cell locked"><span>\u{1F512}</span><small>\u672A\u64F4\u5EFA</small></div>');return`<div class="ranch-grid-3x3">${M.join("")}</div>`};e.innerHTML=`
      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      ${n?`<div class="subtabs" style="margin-bottom:8px;">
              <button type="button" class="subtab ${wr===1?"active":""}" data-pen="1">\u{1F3E1} \u653E\u5165\u7B2C\u4E00\u7267\u5834 (${o}/${l})</button>
              <button type="button" class="subtab ${wr===2?"active":""}" data-pen="2">\u{1F3E1}\u2728 \u653E\u5165\u7B2C\u4E8C\u7267\u5834 (${h}/${a})</button>
            </div>`:""}
      <div class="chip-row wrap">
        ${c.length>0?c.map(({a:p,count:u})=>`<button type="button" class="btn-secondary" data-incubate="${p.id}">${mt(`egg_${p.id}`,p.icon,"inline")} \u5B75\u5316 ${p.eggName}\uFF08\u6301\u6709 ${u}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>
      <div class="section-head">\u{1F3E1} \u7B2C\u4E00\u7267\u5834\uFF08${o}/${l}\uFF09${i?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
      ${d(1,l)}
      ${n?`<div class="section-head">\u{1F3E1}\u2728 \u7B2C\u4E8C\u7267\u5834\uFF08${h}/${a}\uFF09${r?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
             ${d(2,a)}`:""}
    `,e.querySelectorAll("[data-pen]").forEach(p=>{p.onclick=()=>{wr=Number(p.dataset.pen),_i()}}),e.querySelectorAll("[data-incubate]").forEach(p=>{p.onclick=()=>he.startIncubate(p.dataset.incubate,n?wr:1)}),e.querySelectorAll("[data-hatch]").forEach(p=>{p.onclick=()=>he.hatchEgg(p.dataset.hatch)}),e.querySelectorAll("[data-feed]").forEach(p=>{p.onclick=()=>v0(p.dataset.feed)}),e.querySelectorAll("[data-prod]").forEach(p=>{p.onclick=()=>he.collectByproduct(p.dataset.prod)}),e.querySelectorAll("[data-meat]").forEach(p=>{p.onclick=()=>he.processAnimalToMeat(p.dataset.meat)})})}function v0(s){let e=he.camp.animals.find(c=>c.uid===s);if(!e||e.fedCount>0)return;let t=Date.now(),n=he.getAnimalProgress(e,t);if(n.ready)return;let i=Object.values(Bt).filter(c=>he.getTotalItemCount(`crop_${c.id}`)>0);if(i.length===0){he.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01");return}let r=bt[e.animalId],o=Math.max(0,(t-e.bornAt)/1e3);Me("feedPromptTitle").textContent=`\u{1F955} \u9935\u98DF ${r.animalIcon} ${r.name}`;let l=Me("feedPromptBody"),h=r.favCrop?Bt[r.favCrop]:null;l.innerHTML=`
    <div class="panel-tip">
      \u8ACB\u9078\u64C7\u8981\u9935\u98DF\u7684\u8FB2\u4F5C\u7269\uFF01${h?`<b>${mt(`egg_${r.id}`,r.animalIcon,"xs")} ${r.name} \u6700\u611B ${mt(`crop_${h.id}`,h.icon,"xs")} ${h.name}</b>\uFF08\u52A0\u901F\u6548\u679C <b>1.5 \u500D</b>\uFF09`:"\u4F5C\u7269\u50F9\u503C\u8D8A\u9AD8\uFF0C\u52D5\u7269\u6210\u9577\u901F\u5EA6\u63D0\u5347\u8D8A\u591A"}\uFF08\u76EE\u524D\u5269\u9918 <b>${zt(n.remSec)}</b>\uFF09\u3002
    </div>
    <div class="card-list">
      ${i.map(c=>{let d=he.getTotalItemCount(`crop_${c.id}`),p=r.favCrop===c.id,u=p?Math.min(.9,(c.feedBoost||0)*1.5):c.feedBoost||0,f=Math.round(u*100),y=(e.pen===2?he.hasNursery2():he.hasNursery())?.65:1,m=r.growSec*y*Math.max(.1,1-u),M=Math.max(0,m-o),g=M<=0?"\u2728 \u7ACB\u5373\u9577\u5927\uFF01":`\u5269\u9918 ${zt(M)}`;return`
            <div class="item-row">
              <div>
                <b>${mt(`crop_${c.id}`,c.icon,"inline")} ${c.name}</b> ${p?'<span class="tag-boost">\u{1F496} \u6700\u611B x1.5</span>':""} <span class="muted">\u5EAB\u5B58 x${d} \xB7 \u50F9\u503C \u{1F4B0}${c.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">\u26A1 \u6210\u9577\u52A0\u901F ${f}%</span> \xB7 \u9935\u98DF\u5F8C ${g}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${c.id}">\u9935\u98DF ${mt(`crop_${c.id}`,c.icon,"xs")}</button>
            </div>
          `}).join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">\u53D6\u6D88</button>
    </div>
  `,l.querySelectorAll("[data-feed-crop]").forEach(c=>{c.onclick=()=>{he.feedAnimal(s,c.dataset.feedCrop),qi()}});let a=Me("feedPromptCancel");a&&(a.onclick=qi),Me("feedPromptBackdrop").classList.add("active")}var $i={},Bn=(s,e=99)=>Math.max(1,Math.min(e,$i[s]||1)),Qt=s=>Number(s||0).toLocaleString("en-US"),vi="seeds";function x0(){kn("merchant",()=>`\u2693 \u78BC\u982D\u5546\u5E97 \xB7 \u{1F4B0} ${Qt(he.coins)}`,()=>{let s=Me("modalBody"),e="",t=[...Object.values(Bt).map(a=>({id:`seed_${a.id}`,icon:a.icon,name:a.seedName,price:a.seedPrice,desc:`\u719F\u6210 ${zt(a.growSec)} \xB7 \u8CE3 \u{1F4B0}${Qt(he.getSellPriceWithBuff(a.sellPrice))}`})),...Object.values(Tt).map(a=>({id:`seedling_${a.id}`,icon:a.icon,name:a.seedlingName,price:a.seedPrice,desc:`\u719F\u6210 ${zt(a.growSec)} \xB7 \u7522 ${a.woodName}`}))],n=Object.values(bt).map(a=>({id:`egg_${a.id}`,icon:a.icon,name:a.eggName,price:a.eggPrice,desc:`\u5B75 ${zt(a.hatchSec*(he.hasNursery()?.65:1))} \xB7 \u7522 ${a.meatName}`})),i=ea.map(a=>({id:a.id,icon:a.icon,name:a.name,price:a.price,desc:a.desc})),r=vi==="animals"?n:vi==="furniture"?i:t,o=Object.entries(he.camp.bag).filter(([a,c])=>c>0&&$e[a]&&$e[a].sellPrice>0).map(([a,c])=>({id:a,icon:$e[a].icon,name:$e[a].name,price:he.getSellPriceWithBuff($e[a].sellPrice),maxQty:c}));if(Ei==="buy")e=`
        <div class="subtabs" style="margin-bottom:10px;">
          <button type="button" class="subtab ${vi==="seeds"?"active":""}" data-bcat="seeds">\u{1F331} \u7A2E\u5B50</button>
          <button type="button" class="subtab ${vi==="animals"?"active":""}" data-bcat="animals">\u{1F95A} \u52D5\u7269</button>
          <button type="button" class="subtab ${vi==="furniture"?"active":""}" data-bcat="furniture">\u{1F6CB}\uFE0F \u50A2\u4FF1</button>
        </div>
        <div class="shop-card-grid">
          ${r.map(a=>{let c=Bn(a.id,99),d=a.price*c,p=he.coins>=d;return`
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
                    <span class="qty-val" data-cqval="${a.id}">${c}</span>
                    <button type="button" class="qty-btn" data-cplus="${a.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                  </div>
                  <div class="card-actions">
                    <button type="button" class="btn-act btn-buy" data-cbuy="${a.id}" ${p?"":"disabled"}>\u8CFC\u8CB7 ${d===0?"\u514D\u8CBB":`\u{1F4B0}${Qt(d)}`}</button>
                  </div>
                </div>
              `}).join("")}
        </div>
      `;else if(Ei==="sell"){let a=o.reduce((c,d)=>c+d.price*d.maxQty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${a>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\uFF08\u5171 +${Qt(a)} \u5E63\uFF09</button>
        </div>
        ${o.length===0?'<div class="muted" style="padding:18px 8px;text-align:center;">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u552E\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':`
              <div class="shop-card-grid">
                ${o.map(c=>{let d=Bn(c.id,c.maxQty),p=c.price*d,u=c.price*c.maxQty,f=$e[c.id]?.category==="craft_furn"||$e[c.id]?.category==="shop_furn";return`
                      <div class="shop-card">
                        <div class="card-top-badges">
                          <span class="badge-own">\u6301\u6709 x${c.maxQty}</span>
                          <span class="badge-price">\u{1F4B0} ${Qt(c.price)}</span>
                        </div>
                        <div class="card-mid">
                          <div class="card-icon ${f?"is-previewable":""}" ${f?`data-preview-furn="${c.id}" title="\u9EDE\u64CA\u6AA2\u8996 3D \u5BE6\u666F\u5916\u89C0"`:""}>${mt(c.id,c.icon)}</div>
                          <div class="card-name">${c.name}</div>
                        </div>
                        <div class="card-qty-row">
                          <button type="button" class="qty-btn" data-cminus="${c.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                          <span class="qty-val" data-cqval="${c.id}">${d}</span>
                          <button type="button" class="qty-btn" data-cplus="${c.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                        </div>
                        <div class="card-actions">
                          <button type="button" class="btn-act btn-sell" data-csell="${c.id}">\u8CA9\u552E +${Qt(p)}</button>
                          <button type="button" class="btn-act btn-sell-all" data-csellall="${c.id}">\u5168\u8CE3 +${Qt(u)}</button>
                        </div>
                      </div>
                    `}).join("")}
              </div>
            `}
      `}else e=`
        <div class="card-list">
          ${Ed.map(a=>{let c=a.steps.map(v=>gi.find(b=>b.id===v)).filter(Boolean),d=c.filter(v=>he.hasUpgrade(v.id)).length,p=c.length,u=c.find(v=>!he.hasUpgrade(v.id))||null,f=d>0?c[d-1]:null,y=p>1,m=u||f,g=(u&&u.requires?Array.isArray(u.requires)?u.requires:[u.requires]:[]).filter(v=>!he.hasUpgrade(v)),E=g.length>0,x=g.map(v=>gi.find(b=>b.id===v)?.name||v).join("\u3001"),_=Math.round(d/Math.max(1,p)*100);return`
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <b>${m?m.icon:a.icon} ${y?a.name:m.name}</b>
                  ${y?`<span class="tag-boost">Lv.${d}/${p}</span>`:""}
                  ${y&&u?`<div class="recipe-desc">\u4E0B\u4E00\u968E\uFF1A<b>${u.name}</b></div>`:""}
                  ${y&&!u&&f?`<div class="recipe-desc">\u5DF2\u9054\u6210\u6700\u9AD8\u968E\uFF1A<b>${f.name}</b></div>`:""}
                  ${E?`<div class="recipe-desc" style="color:#fca5a5;">\u{1F512} \u9700\u524D\u7F6E\uFF1A${x}</div>`:""}
                  <small>${m?m.desc:""}</small>
                  ${y?`<div class="mini-bar" style="margin-top:5px;"><span style="width:${_}%"></span></div>`:""}
                </div>
                <button type="button" class="${u?"btn-gold":"btn-secondary"} btn-sm" ${u?`data-up="${u.id}"`:""} ${!u||E?"disabled":""}>
                  ${u?E?"\u{1F512} \u672A\u89E3\u9396":`\u{1F4B0} ${Qt(u.price)}`:y?"\u2705 \u5DF2\u6EFF\u7D1A":"\u2705 \u5DF2\u5B8C\u6210"}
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
    `,s.querySelectorAll("[data-mtab]").forEach(a=>{a.onclick=()=>{Ei=a.dataset.mtab,_i()}}),s.querySelectorAll("[data-bcat]").forEach(a=>{a.onclick=()=>{vi=a.dataset.bcat,_i()}}),s.querySelectorAll("[data-preview-furn]").forEach(a=>{a.onclick=()=>Pd(a.dataset.previewFurn)});let l=(a,c)=>{if(!a)return;let d=null,p=null,u=()=>{clearTimeout(d),clearInterval(p),d=null,p=null,window._activeShopHoldStop===u&&(window._activeShopHoldStop=null)};a.addEventListener("pointerdown",f=>{f.pointerType==="mouse"&&f.button!==0||(f.preventDefault(),window._activeShopHoldStop&&window._activeShopHoldStop(),window._activeShopHoldStop=u,c(),d=setTimeout(()=>{p=setInterval(()=>{if(!a.isConnected){u();return}c()},80)},420))}),["pointerup","pointercancel","pointerleave"].forEach(f=>a.addEventListener(f,u))};if(!window._shopHoldListenersBound){window._shopHoldListenersBound=!0;let a=()=>{window._activeShopHoldStop&&window._activeShopHoldStop()};window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),window.addEventListener("blur",a),document.addEventListener("visibilitychange",a)}Ei==="buy"?r.forEach(a=>{let c=s.querySelector(`[data-cminus="${a.id}"]`),d=s.querySelector(`[data-cplus="${a.id}"]`),p=s.querySelector(`[data-cbuy="${a.id}"]`),u=s.querySelector(`[data-cqval="${a.id}"]`),f=()=>{let y=Bn(a.id,99),m=a.price*y;u&&(u.textContent=String(y)),p&&(p.textContent=`\u8CFC\u8CB7 ${m===0?"\u514D\u8CBB":`\u{1F4B0}${Qt(m)}`}`,p.disabled=he.coins<m)};l(c,()=>{$i[a.id]=Math.max(1,Bn(a.id,99)-1),f()}),l(d,()=>{$i[a.id]=Math.min(99,Bn(a.id,99)+1),f()}),p&&(p.onclick=()=>he.buyItem(a.id,Bn(a.id,99)))}):Ei==="sell"&&o.forEach(a=>{let c=s.querySelector(`[data-cminus="${a.id}"]`),d=s.querySelector(`[data-cplus="${a.id}"]`),p=s.querySelector(`[data-csell="${a.id}"]`),u=s.querySelector(`[data-csellall="${a.id}"]`),f=s.querySelector(`[data-cqval="${a.id}"]`),y=()=>{let m=Bn(a.id,a.maxQty);f&&(f.textContent=String(m)),p&&(p.textContent=`\u8CA9\u552E +${Qt(a.price*m)}`)};l(c,()=>{$i[a.id]=Math.max(1,Bn(a.id,a.maxQty)-1),y()}),l(d,()=>{$i[a.id]=Math.min(a.maxQty,Bn(a.id,a.maxQty)+1),y()}),p&&(p.onclick=()=>{let m=Bn(a.id,a.maxQty);$i[a.id]=1,he.sellItem(a.id,m)}),u&&(u.onclick=()=>{$i[a.id]=1,he.sellItem(a.id,a.maxQty)})});let h=Me("btnSellAll");h&&(h.onclick=()=>he.sellAllProduce()),s.querySelectorAll("[data-up]").forEach(a=>{a.onclick=()=>he.buyUpgrade(a.dataset.up)})})}function _0(){kn("tentInfo","\u26FA \u5E33\u7BF7\u8CC7\u8A0A",()=>{let s=Me("modalBody"),e=he.getTentAccumulatedIncome(),t=e.incomePerHour>0&&e.coins>0;s.innerHTML=`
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
    `;let n=Me("btnEnterTentDecor");n&&(n.onclick=()=>{xi(),at&&at.setMode("tent")});let i=Me("btnClaimTentIncome");i&&(i.onclick=()=>he.claimTentIncome())})}function Ad(s="tent"){let e=s==="tent";kn("storage",e?"\u{1F4E6} \u5E33\u7BF7\u5132\u85CF\u5BA4":"\u{1F4E6} \u71DF\u5730\u5132\u85CF\u5BA4",()=>{let t=Me("modalBody"),n=he.camp.bag||{};if(e){let r=at?at.getTentFurnitureStatus():[],o=Object.entries(n).filter(([a,c])=>c>0&&($e[a]?.category==="craft_furn"||$e[a]?.category==="shop_furn")).map(([a,c])=>({id:a,qty:c,item:$e[a]})),l=r.map(a=>`
        <button type="button" class="storage-cell ${a.placed?"is-placed":""}" data-st-builtin="${a.id}">
          <div class="storage-cell-icon">${a.icon}</div>
          <div class="storage-cell-name">${a.name}</div>
          <span class="storage-cell-badge">${a.placed?"\u2705 \u5DF2\u64FA\u653E":"\u9EDE\u64CA\u64FA\u653E"}</span>
        </button>
      `).join(""),h=o.map(({id:a,qty:c,item:d})=>`
        <button type="button" class="storage-cell" data-st-tentcustom="${a}">
          <div class="storage-cell-icon">${mt(a,d.icon,"md")}</div>
          <div class="storage-cell-name">${d.name}</div>
          <span class="storage-cell-badge">\u6301\u6709 \xD7${c}</span>
        </button>
      `).join("");t.innerHTML=`
        <div class="panel-tip">\u9EDE\u64CA\u50A2\u4FF1\u5373\u53EF\u64FA\u653E\u9032\u5E33\u7BF7\u6216\u9078\u53D6\u8ABF\u6574\u4F4D\u7F6E\uFF08\u65BC\u300C\u6728\u5DE5\u574A\u300D\u6216\u300C\u78BC\u982D\u5546\u5E97\u300D\u53EF\u7372\u5F97\u66F4\u591A\u50A2\u4FF1\uFF09\u3002</div>
        <div class="storage-grid">${l}${h}</div>
      `,t.querySelectorAll("[data-st-builtin]").forEach(a=>{a.onclick=()=>{xi(),at&&at.placeTentFurniture(a.dataset.stBuiltin,!1)}}),t.querySelectorAll("[data-st-tentcustom]").forEach(a=>{a.onclick=()=>{xi(),at&&at.placeTentFurniture(a.dataset.stTentcustom,!0)}});return}let i=Object.entries(n).filter(([r,o])=>o>0&&($e[r]?.category==="decor_tree"||$e[r]?.category==="craft_furn"||$e[r]?.category==="shop_furn")).map(([r,o])=>({id:r,qty:o,item:$e[r]}));if(i.length===0){t.innerHTML=`
        <div class="panel-tip">\u5132\u85CF\u5BA4\u76EE\u524D\u6C92\u6709\u53EF\u64FA\u653E\u7684\u50A2\u4FF1\u6216\u88DD\u98FE\u6A39\uFF01</div>
        <div class="muted" style="text-align:center;padding:12px 6px;">\u53EF\u524D\u5F80\u300C\u{1F528} \u88FD\u4F5C\u5BB6\u5177\u300D\u3001\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u6216\u300C\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08\u79FB\u690D\u6A39\u6728\uFF09\u300D\u7372\u5F97\u64FA\u8A2D\u3002</div>
        <div class="action-bar" style="margin-top:8px;">
          <button type="button" class="btn-primary full" id="btnStorageOpenCraft">\u{1F528} \u524D\u5F80\u88FD\u4F5C\u5BB6\u5177</button>
        </div>
      `;let r=Me("btnStorageOpenCraft");r&&(r.onclick=()=>ac());return}t.innerHTML=`
      <div class="panel-tip">\u9EDE\u64CA\u4E0B\u65B9\u50A2\u4FF1\u6216\u88DD\u98FE\u6A39\uFF0C\u5373\u53EF\u76F4\u63A5\u64FA\u653E\u5230\u71DF\u5730\u5CF6\u4E0A\u4E26\u62D6\u79FB\uFF0F\u65CB\u8F49\uFF01</div>
      <div class="storage-grid">
        ${i.map(({id:r,qty:o,item:l})=>`
          <button type="button" class="storage-cell" data-st-island="${r}">
            <div class="storage-cell-icon">${mt(r,l.icon,"md")}</div>
            <div class="storage-cell-name">${l.name}</div>
            <span class="storage-cell-badge">\u6301\u6709 \xD7${o}</span>
          </button>
        `).join("")}
      </div>
    `,t.querySelectorAll("[data-st-island]").forEach(r=>{r.onclick=()=>{xi(),at&&at.placeDecorItemFromCatalog(r.dataset.stIsland)}})})}function M0(){kn("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let s=Me("modalBody"),e=Object.entries(he.camp.bag).filter(([n,i])=>i>0&&$e[n]),t=he.camp.stats;s.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([n,i])=>`<div class="item-row"><span>${mt(n,$e[n].icon,"sm")} <b>${$e[n].name}</b> x${i}</span><span class="muted">${$e[n].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${$e[n].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function w0(){kn("airship","\u{1F388} \u98DB\u8247\u78BC\u982D\u30FB\u9EDE\u64CA\u6982\u5FF5\u5716\u642D\u4E58\u98DB\u8247",()=>{let s=Me("modalBody"),e=[{floor:"1F",name:"\u6C42\u751F\u71DF\u5730",img:"assets/camp_1f.jpg",current:!0},{floor:"2F",name:"\u6D6E\u7A7A\u62C9\u5BC6\u5CF6",img:"assets/rummikub_2f.jpg",current:!1},{floor:"3F",name:"\u9F8D\u9580\u7AF6\u6280\u5CF6",img:"assets/dragongate_3f.jpg",current:!1},{floor:"4F",name:"\u8FF7\u9727\u6578\u7368\u53E4\u5CF6",img:"assets/sudoku_4f.jpg",current:!1}];s.innerHTML=`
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
    `,s.querySelectorAll("[data-fly]").forEach(t=>{t.onclick=()=>{let n=t.getAttribute("data-fly");if(xi(),n==="1F"){ti("\u4F60\u76EE\u524D\u5C31\u5728\u6C42\u751F\u71DF\u5730\u56C9\uFF01");return}he.flyToFloor(n)}})})}function b0(s){s==="tent"?_0():s==="farm"?f0():s==="forest"?m0():s==="campfire"?y0():s==="animals"?E0():s==="merchant"?x0():s==="airship"&&w0()}window.addEventListener("DOMContentLoaded",()=>{at=new sa(Me("campCanvas"),Me("worldLabels"),he,{onZoneInteract:b0,onTentObjectClick:u=>{u==="chest"&&Ad("tent")},onBuildSelect:u=>{let f=Me("campBuildSelBar"),y=Me("campBuildSelTitle"),m=Me("btnBuildRotate"),M=Me("btnBuildStore"),g=Me("btnBuildChop"),E=Me("campBuildRotSlider"),x=Me("campBuildRotDeg");f&&f.classList.toggle("show",!!u),m&&m.classList.toggle("show",!!u),M&&(M.style.display=u&&u.isPlacedDecor?"":"none"),g&&(g.style.display=u&&(u.isTree||u.isPlacedDecor&&!u.isPlacedFurn)?"":"none"),y&&(y.textContent=u?u.label:""),u&&(E&&(E.value=String(u.rotDeg||0)),x&&(x.textContent=`${u.rotDeg||0}\xB0`))}}),Rd(),setTimeout(()=>{["assets/camp_1f.jpg","assets/rummikub_2f.jpg","assets/dragongate_3f.jpg","assets/sudoku_4f.jpg"].forEach(u=>{let f=new Image;f.decoding="async",f.src=u,typeof f.decode=="function"&&f.decode().catch(()=>{})})},500);let s=u=>{let f=Me("campBuildRotSlider"),y=Me("campBuildRotDeg");f&&document.activeElement!==f&&(f.value=String(u)),y&&(y.textContent=`${u}\xB0`)};Me("btnBuildMode").onclick=()=>{xi(),document.body.classList.add("in-build"),Me("campBuildOverlay").classList.add("show"),at.setBuildMode(!0),ti("\u{1F6E0}\uFE0F \u9032\u5165\u5EFA\u9020\u6A21\u5F0F\uFF1A\u9EDE\u9078\u8A2D\u65BD\u6216\u6A39\u6728\u5373\u53EF\u79FB\u52D5\u3001\u65CB\u8F49\u6216\u780D\u9664")},Me("btnBuildDone").onclick=()=>{at.setBuildMode(!1),document.body.classList.remove("in-build"),Me("campBuildOverlay").classList.remove("show"),ti("\u2705 \u5DF2\u5B8C\u6210\u71DF\u5730\u64FA\u8A2D")};let e=Me("btnBuildCraft");e&&(e.onclick=()=>ac());let t=Me("btnBuildStorage");t&&(t.onclick=()=>Ad("island")),Me("btnBuildReset").onclick=()=>{at.resetCampLayout()},Me("btnBuildRotate").onclick=()=>s(at.rotateSelectedBuildItem()),Me("btnBuildRotateBar").onclick=()=>s(at.rotateSelectedBuildItem());let n=Me("campBuildRotSlider");n&&(n.addEventListener("pointerdown",u=>u.stopPropagation()),n.addEventListener("input",()=>s(at.setSelectedBuildRotationDeg(n.value,!1))),n.addEventListener("change",()=>s(at.setSelectedBuildRotationDeg(n.value,!0))));let i=Me("btnBuildStore");i&&(i.onclick=()=>{at.storeSelectedBuildItem()}),Me("btnBuildChop").onclick=()=>{at.removeSelectedBuildItem()},Me("btnBuildDeselect").onclick=()=>at.selectBuildItem(null);let r=Me("btnToggleCamMode"),o=Me("controlHint");r&&(r.onclick=()=>{let u=at.camGestureMode==="rotate"?"pan":"rotate";at.setCamGestureMode(u);let f=u==="rotate";r.textContent=f?"\u{1F3A5} \u65CB\u8F49\u4E2D":"\u{1F590}\uFE0F \u5E73\u79FB\u4E2D",r.classList.toggle("active",f),o&&(o.textContent=f?"\u55AE\u6307\u65CB\u8F49\u8996\u89D2 (0\xB0~90\xB0) \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u5E73\u79FB \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5":"\u55AE\u6307\u5E73\u79FB\u5730\u5716 \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u65CB\u8F49 \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5")});let l=Me("btnResetCam");l&&(l.onclick=()=>{at.resetCampCamera(),ti("\u{1F9ED} \u8996\u89D2\u5DF2\u56DE\u6B63")}),Me("btnOpenAccount").onclick=()=>he.openHubModal("player"),Me("btnDailyClaim").onclick=()=>he.claimDaily(),Me("btnReliefClaim").onclick=()=>he.claimRelief(),Me("btnOpenFriends").onclick=()=>he.openHubModal("friends"),Me("btnOpenRadar").onclick=()=>he.openHubModal("radar"),Me("btnOpenBag").onclick=()=>M0(),Me("modalClose").onclick=xi;let h=!1;Me("modalBackdrop").addEventListener("pointerdown",u=>{h=u.target===Me("modalBackdrop")}),Me("modalBackdrop").addEventListener("click",u=>{h&&u.target===Me("modalBackdrop")&&Date.now()-Cd>250&&xi(),h=!1}),Me("feedPromptClose").onclick=qi;let a=!1;Me("feedPromptBackdrop").addEventListener("pointerdown",u=>{a=u.target===Me("feedPromptBackdrop")}),Me("feedPromptBackdrop").addEventListener("click",u=>{a&&u.target===Me("feedPromptBackdrop")&&qi(),a=!1});let c=u=>{if(!u)return;let f=null;u._suppressNativeClickUntil=0,u.addEventListener("pointerdown",y=>{if(y.pointerType==="mouse"&&y.button!==0)return;let m=y.target&&y.target.closest?y.target.closest("button:not(:disabled)"):null;if(!m||m.dataset.hold||!u.contains(m)){f=null;return}f={id:y.pointerId,x:y.clientX,y:y.clientY,at:Date.now()}}),u.addEventListener("pointercancel",()=>{f=null}),u.addEventListener("pointerup",y=>{if(!f||f.id!==y.pointerId)return;let m=y.clientX-f.x,M=y.clientY-f.y,g=Date.now()-f.at;if(f=null,Math.hypot(m,M)>14||g>600)return;let E=document.elementFromPoint(y.clientX,y.clientY)||y.target,x=E&&E.closest?E.closest("button:not(:disabled)"):null;!x||!u.contains(x)||(u._suppressNativeClickUntil=Date.now()+350,x.click())}),u.addEventListener("click",y=>{y.isTrusted&&Date.now()<(u._suppressNativeClickUntil||0)&&(y.preventDefault(),y.stopImmediatePropagation(),u._suppressNativeClickUntil=0)},!0)};c(Me("modalBody")),c(Me("feedPromptBody"));let d=0;he.onChange(()=>{Rd(),at&&(at.applySkyMode(he.skyMode),d||(d=requestAnimationFrame(()=>{d=0,at&&at.syncFromState()}))),_i()});let p="";setInterval(()=>{let u=Date.now(),f=he.camp.plots.filter(x=>he.isPlotUnlocked(x.index)&&x.cropId&&he.getPlotProgress(x,u).state==="ready").map(x=>x.index),y=(he.camp.forestPlots||[]).filter(x=>he.isForestPlotUnlocked(x.index)&&x.treeId&&he.getForestProgress(x,u).state==="ready").map(x=>x.index),m=he.camp.incubators.filter(x=>he.getEggProgress(x,u).ready).map(x=>x.uid),M=he.camp.animals.filter(x=>he.getAnimalProgress(x,u).ready).map(x=>x.uid),g=he.camp.animals.filter(x=>he.getByproductProgress(x,u)?.ready).map(x=>x.uid),E=`${f.join(",")}|${y.join(",")}|${m.join(",")}|${M.join(",")}|${g.join(",")}`;if(E!==p&&(p=E,at&&at.syncFromState(),en&&["farm","forest","animals"].includes(en.type))){_i();return}if(en&&en.type==="farm")for(let x=0;x<24;x++){if(!he.isPlotUnlocked(x))continue;let _=he.camp.plots[x];if(!_||!_.cropId)continue;let v=he.getPlotProgress(_,u),b=document.querySelector(`[data-plot-bar="${x}"]`),R=document.querySelector(`[data-plot-rem="${x}"]`);b&&(b.style.width=`${Math.round(v.pct*100)}%`),R&&(R.textContent=zt(v.remSec))}else if(en&&en.type==="forest")for(let x=0;x<9;x++){if(!he.isForestPlotUnlocked(x))continue;let _=(he.camp.forestPlots||[])[x];if(!_||!_.treeId)continue;let v=he.getForestProgress(_,u),b=document.querySelector(`[data-forest-bar="${x}"]`),R=document.querySelector(`[data-forest-rem="${x}"]`);b&&(b.style.width=`${Math.round(v.pct*100)}%`),R&&(R.textContent=zt(v.remSec))}else en&&en.type==="animals"&&(he.camp.incubators.forEach(x=>{let _=he.getEggProgress(x,u),v=document.querySelector(`[data-egg-bar="${x.uid}"]`),b=document.querySelector(`[data-egg-rem="${x.uid}"]`);v&&(v.style.width=`${Math.round(_.pct*100)}%`),b&&!_.ready&&(b.textContent=zt(_.remSec))}),he.camp.animals.forEach(x=>{let _=he.getAnimalProgress(x,u),v=document.querySelector(`[data-ani-bar="${x.uid}"]`),b=document.querySelector(`[data-ani-rem="${x.uid}"]`);v&&(v.style.width=`${Math.round(_.pct*100)}%`),b&&!_.ready&&(b.textContent=zt(_.remSec));let R=he.getByproductProgress(x,u);if(R){let A=document.querySelector(`[data-prod-bar="${x.uid}"]`),C=document.querySelector(`[data-prod-rem="${x.uid}"]`);A&&(A.style.width=`${Math.round(R.pct*100)}%`),C&&!R.ready&&(C.innerHTML=`${mt(R.byproduct.id,R.byproduct.icon,"xs")} ${zt(R.remSec)}`)}}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
