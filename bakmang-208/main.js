var ue=(r,t,e)=>()=>{if(e)throw e[0];try{return r&&(t=r(r=0)),t}catch(i){throw e=[i],i}};var jd=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function tf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function nf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Rr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function DA(){let r=Rr("canvas");return r.style.display="block",r}function Ic(...r){let t="THREE."+r.shift();zs?zs("log",t,...r):console.log(t,...r)}function QA(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Lt(...r){r=QA(r);let t="THREE."+r.shift();if(zs)zs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Nt(...r){r=QA(r);let t="THREE."+r.shift();if(zs)zs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Xi(...r){let t=r.join(" ");t in Th||(Th[t]=!0,Lt(...r))}function FA(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Wr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[r&255]+Xe[r>>8&255]+Xe[r>>16&255]+Xe[r>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function jt(r,t,e){return Math.max(t,Math.min(e,r))}function sf(r,t){return(r%t+t)%t}function _l(r,t,e){return(1-e)*r+e*t}function Qo(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Ec(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function af(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}function of(){let r={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===oe&&(n.r=gn(n.r),n.g=gn(n.g),n.b=gn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(n.r=Gs(n.r),n.g=Gs(n.g),n.b=Gs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===si?Hs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[mn]:{primaries:t,whitePoint:i,transfer:Hs,toXYZ:Dh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:Dh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),r}function gn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function vl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Wa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}function bl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}function Ul(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){es.fromArray(r,s);let o=n.x*Math.abs(es.x)+n.y*Math.abs(es.y)+n.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=i.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function vf(r,t,e,i,n,s,a,o){let l;if(t.side===ni?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Pn,o),l===null)return null;ba.copy(o),ba.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:r}}function Ta(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,ya),r.getVertexAttribute("position",l,xa),r.getVertexAttribute("position",c,va);let h=vf(r,t,e,i,ya,xa,va,qh);if(h){let A=new U;Fr.getBarycoord(qh,ya,xa,va,A),n&&(r.getVertexAttribute("uv",o,Ba),r.getVertexAttribute("uv",l,Ma),r.getVertexAttribute("uv",c,Sa),h.uv=new kt().addScaledVector(Ba,A.x).addScaledVector(Ma,A.y).addScaledVector(Sa,A.z)),s&&(r.getVertexAttribute("uv1",o,Ba),r.getVertexAttribute("uv1",l,Ma),r.getVertexAttribute("uv1",c,Sa),h.uv1=new kt().addScaledVector(Ba,A.x).addScaledVector(Ma,A.y).addScaledVector(Sa,A.z)),a&&(r.getVertexAttribute("normal",o,Vh),r.getVertexAttribute("normal",l,Kh),r.getVertexAttribute("normal",c,Yh),h.normal=new U().addScaledVector(Vh,A.x).addScaledVector(Kh,A.y).addScaledVector(Yh,A.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Fr.getNormal(ya,xa,va,u.normal),h.face=u,h.barycoord=A}return h}function Cs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Jh(n))n.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Jh(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function $e(r){let t={};for(let e=0;e<r.length;e++){let i=Cs(r[e]);for(let n in i)t[n]=i[n]}return t}function Jh(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Mf(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Cc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}function Us(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Da(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function PA(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function bf(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function Tf(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=PA(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=bf(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}function Xh(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function Zh(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}function $h(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function xc(r,t,e,i){let n=Of(i);switch(e){case fc:return r*t;case Vi:return r*t/n.components*n.byteLength;case go:return r*t/n.components*n.byteLength;case ui:return r*t*2/n.components*n.byteLength;case mo:return r*t*2/n.components*n.byteLength;case fs:return r*t*3/n.components*n.byteLength;case ge:return r*t*4/n.components*n.byteLength;case Io:return r*t*4/n.components*n.byteLength;case kn:case Cn:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Yr:case _n:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Eo:case ps:return Math.max(r,16)*Math.max(t,8)/4;case ir:case Hn:return Math.max(r,8)*Math.max(t,8)/2;case nr:case gs:case sr:case rr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ms:case Is:case ar:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yn:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case _o:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case yo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case zn:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case vo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case bo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Vn:case Do:case or:return Math.ceil(r/4)*Math.ceil(t/4)*16;case lr:case cr:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Es:case hr:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Of(r){switch(r){case Tt:case uc:return{byteLength:1,components:1};case En:case dc:case Se:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Ai:case uo:case _e:return{byteLength:4,components:1};case tr:case er:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var eA,Zl,iA,zr,nA,Zs,Pn,ni,ce,hs,$s,$l,jl,tc,On,As,sA,rA,aA,oA,lA,In,cA,hA,ec,us,AA,uA,dA,fA,pA,gA,mA,IA,EA,Pa,Oa,Ga,ks,ka,Ha,za,Va,ic,CA,_A,Fi,nc,sc,rc,ac,oc,lc,cc,hc,nn,Gn,Vr,Kr,Dn,Ci,Ka,ie,js,Ac,de,yA,hi,Tt,uc,dc,En,uo,Ai,_e,Se,fo,po,ds,tr,er,fc,fs,ge,Zi,sn,Vi,go,ui,mo,Io,kn,Cn,Yr,_n,ir,Eo,Hn,ps,nr,gs,ms,sr,rr,Is,ar,yn,Co,_o,yo,zn,xo,vo,Bo,Mo,So,wo,bo,To,Ro,Vn,Do,or,lr,cr,Es,hr,br,Ya,La,zl,Vl,Kl,Yl,xA,pc,vA,si,Ne,mn,Hs,oe,Ua,BA,MA,SA,wA,qr,bA,TA,gc,mc,RA,di,Ar,Ri,Tr,ef,Th,zs,NA,$i,Xe,Cl,qa,kt,ei,U,yl,Rh,Pt,xl,Dh,Qh,Wt,Ss,Wa,lf,Vs,cf,Bl,Ye,Kt,Ja,ze,Dr,Ks,te,ws,Pi,hf,Af,wn,Aa,Ii,Fh,Nh,ji,Qr,uf,Lh,bs,hn,ua,Br,df,ff,Uh,Ph,Oh,Gh,pf,Ts,Ml,Sl,wl,tn,ss,gf,Ys,LA,Oi,jn,ne,Ze,rs,Gi,An,Tl,un,Rs,Ds,kh,Rl,Dl,Ql,Fl,Nl,Ll,Fr,Qn,dn,ki,da,Qs,Fs,Ns,bn,Tn,ts,Mr,fa,pa,es,mf,Fe,ga,If,zt,Nr,Lr,Di,Ef,Sr,Pl,en,Cf,Ti,Ol,Ls,Ei,wr,Wi,ma,Ia,Pe,Gl,_f,yf,Hi,xf,as,fn,kl,Ea,Ca,Xa,Za,Hh,is,_a,zh,ya,xa,va,Vh,Kh,Yh,Ba,Ma,Sa,Hl,wa,qh,ba,se,ii,Oe,ns,Bf,Ra,zi,Wh,$a,Fn,Ur,qs,Pr,Qi,Or,Gr,Ws,kr,UA,Sf,wf,_i,ja,to,eo,Nn,io,no,so,ro,yi,Ln,ao,oo,lo,Hr,Un,co,ql,ho,OA,os,pn,Wl,ls,Qa,Fa,Ji,cs,Rn,jh,tA,ti,Js,qe,Ps,Os,Xs,Ao,_c,Rf,yc,Df,Qf,Ff,Nf,Lf,Uf,Pf,Na,Jl,Ce,uE,Xl,vc=ue(()=>{eA=0,Zl=1,iA=2,zr=1,nA=2,Zs=3,Pn=0,ni=1,ce=2,hs=0,$s=1,$l=2,jl=3,tc=4,On=5,As=100,sA=101,rA=102,aA=103,oA=104,lA=200,In=201,cA=202,hA=203,ec=204,us=205,AA=206,uA=207,dA=208,fA=209,pA=210,gA=211,mA=212,IA=213,EA=214,Pa=0,Oa=1,Ga=2,ks=3,ka=4,Ha=5,za=6,Va=7,ic=0,CA=1,_A=2,Fi=0,nc=1,sc=2,rc=3,ac=4,oc=5,lc=6,cc=7,hc=300,nn=301,Gn=302,Vr=303,Kr=304,Dn=1e3,Ci=1001,Ka=1002,ie=1003,js=1004,Ac=1005,de=1006,yA=1007,hi=1008,Tt=1009,uc=1010,dc=1011,En=1012,uo=1013,Ai=1014,_e=1015,Se=1016,fo=1017,po=1018,ds=1020,tr=35902,er=35899,fc=1021,fs=1022,ge=1023,Zi=1026,sn=1027,Vi=1028,go=1029,ui=1030,mo=1031,Io=1033,kn=33776,Cn=33777,Yr=33778,_n=33779,ir=35840,Eo=35841,Hn=35842,ps=35843,nr=36196,gs=37492,ms=37496,sr=37488,rr=37489,Is=37490,ar=37491,yn=37808,Co=37809,_o=37810,yo=37811,zn=37812,xo=37813,vo=37814,Bo=37815,Mo=37816,So=37817,wo=37818,bo=37819,To=37820,Ro=37821,Vn=36492,Do=36494,or=36495,lr=36283,cr=36284,Es=36285,hr=36286,br=2300,Ya=2301,La=2302,zl=2303,Vl=2400,Kl=2401,Yl=2402,xA=3200,pc=0,vA=1,si="",Ne="srgb",mn="srgb-linear",Hs="linear",oe="srgb",Ua=7680,BA=519,MA=512,SA=513,wA=514,qr=515,bA=516,TA=517,gc=518,mc=519,RA=35044,di=35048,Ar="300 es",Ri=2e3,Tr=2001;ef={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ef.Float16Array=Float16Array);Th={},zs=null;NA={[Pa]:Pa,[Ga]:za,[ka]:ka,[ks]:Ha,[Oa]:Oa,[za]:Ga,[Va]:Va,[Ha]:ks},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cl=Math.PI/180,qa=180/Math.PI;kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],A=i[n+3],u=s[a+0],f=s[a+1],d=s[a+2],p=s[a+3];if(A!==p||l!==u||c!==f||h!==d){let g=l*u+c*f+h*d+A*p;g<0&&(u=-u,f=-f,d=-d,p=-p,g=-g);let m=1-o;if(g<.9995){let E=Math.acos(g),B=Math.sin(E);m=Math.sin(m*E)/B,o=Math.sin(o*E)/B,l=l*m+u*o,c=c*m+f*o,h=h*m+d*o,A=A*m+p*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+d*o,A=A*m+p*o;let E=1/Math.sqrt(l*l+c*c+h*h+A*A);l*=E,c*=E,h*=E,A*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=A}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],A=s[a],u=s[a+1],f=s[a+2],d=s[a+3];return t[e]=o*d+h*A+l*f-c*u,t[e+1]=l*d+h*u+c*A-o*f,t[e+2]=c*d+h*f+o*u-l*A,t[e+3]=h*d-o*A-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),A=o(s/2),u=l(i/2),f=l(n/2),d=l(s/2);switch(a){case"XYZ":this._x=u*h*A+c*f*d,this._y=c*f*A-u*h*d,this._z=c*h*d+u*f*A,this._w=c*h*A-u*f*d;break;case"YXZ":this._x=u*h*A+c*f*d,this._y=c*f*A-u*h*d,this._z=c*h*d-u*f*A,this._w=c*h*A+u*f*d;break;case"ZXY":this._x=u*h*A-c*f*d,this._y=c*f*A+u*h*d,this._z=c*h*d+u*f*A,this._w=c*h*A-u*f*d;break;case"ZYX":this._x=u*h*A-c*f*d,this._y=c*f*A+u*h*d,this._z=c*h*d-u*f*A,this._w=c*h*A+u*f*d;break;case"YZX":this._x=u*h*A+c*f*d,this._y=c*f*A+u*h*d,this._z=c*h*d-u*f*A,this._w=c*h*A-u*f*d;break;case"XZY":this._x=u*h*A-c*f*d,this._y=c*f*A-u*h*d,this._z=c*h*d+u*f*A,this._w=c*h*A+u*f*d;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],A=e[10],u=i+o+A;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>A){let f=2*Math.sqrt(1+i-o-A);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>A){let f=2*Math.sqrt(1+o-i-A);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+A-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),A=2*(s*i-a*e);return this.x=e+l*c+a*A-o*h,this.y=i+l*h+o*c-s*A,this.z=n+l*A+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new U,Rh=new ei,Pt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],A=i[7],u=i[2],f=i[5],d=i[8],p=n[0],g=n[3],m=n[6],E=n[1],B=n[4],C=n[7],M=n[2],x=n[5],I=n[8];return s[0]=a*p+o*E+l*M,s[3]=a*g+o*B+l*x,s[6]=a*m+o*C+l*I,s[1]=c*p+h*E+A*M,s[4]=c*g+h*B+A*x,s[7]=c*m+h*C+A*I,s[2]=u*p+f*E+d*M,s[5]=u*g+f*B+d*x,s[8]=u*m+f*C+d*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],A=h*a-o*c,u=o*l-h*s,f=c*s-a*l,d=e*A+i*u+n*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/d;return t[0]=A*p,t[1]=(n*c-h*i)*p,t[2]=(o*i-n*a)*p,t[3]=u*p,t[4]=(h*e-n*l)*p,t[5]=(n*s-o*e)*p,t[6]=f*p,t[7]=(i*l-c*e)*p,t[8]=(a*e-i*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(t,e)),this}rotate(t){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-t)),this}translate(t,e){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xl=new Pt,Dh=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt=of();Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=Rr("canvas")),Ss.width=t.width,Ss.height=t.height;let n=Ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=gn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gn(e[i]/255)*255):e[i]=gn(e[i]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lf=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(vl(n[a].image)):s.push(vl(n[a]))}else s=vl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};cf=0,Bl=new U,Ye=class r extends $i{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Ci,n=Ci,s=de,a=hi,o=ge,l=Tt,c=r.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Wr(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=hc;Ye.DEFAULT_ANISOTROPY=1;Kt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],A=l[8],u=l[1],f=l[5],d=l[9],p=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(A-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(A+p)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let B=(c+1)/2,C=(f+1)/2,M=(m+1)/2,x=(h+u)/4,I=(A+p)/4,_=(d+g)/4;return B>C&&B>M?B<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(B),n=x/i,s=I/i):C>M?C<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(C),i=x/n,s=_/n):M<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(M),i=I/s,n=_/s),this.set(i,n,s,e),this}let E=Math.sqrt((g-d)*(g-d)+(A-p)*(A-p)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-d)/E,this.y=(A-p)/E,this.z=(u-h)/E,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends $i{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:de,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new Ye({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:de,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Dr=class extends Ye{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ie,this.minFilter=ie,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ks=class extends Ye{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ie,this.minFilter=ie,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},te=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,s,a,o,l,c,h,A,u,f,d,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,A,u,f,d,p,g)}set(t,e,i,n,s,a,o,l,c,h,A,u,f,d,p,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=A,m[14]=u,m[3]=f,m[7]=d,m[11]=p,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),A=Math.sin(s);if(t.order==="XYZ"){let u=a*h,f=a*A,d=o*h,p=o*A;e[0]=l*h,e[4]=-l*A,e[8]=c,e[1]=f+d*c,e[5]=u-p*c,e[9]=-o*l,e[2]=p-u*c,e[6]=d+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*A,d=c*h,p=c*A;e[0]=u+p*o,e[4]=d*o-f,e[8]=a*c,e[1]=a*A,e[5]=a*h,e[9]=-o,e[2]=f*o-d,e[6]=p+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*A,d=c*h,p=c*A;e[0]=u-p*o,e[4]=-a*A,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*h,e[9]=p-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*A,d=o*h,p=o*A;e[0]=l*h,e[4]=d*c-f,e[8]=u*c+p,e[1]=l*A,e[5]=p*c+u,e[9]=f*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,d=o*l,p=o*c;e[0]=l*h,e[4]=p-u*A,e[8]=d*A+f,e[1]=A,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*A+d,e[10]=u-p*A}else if(t.order==="XZY"){let u=a*l,f=a*c,d=o*l,p=o*c;e[0]=l*h,e[4]=-A,e[8]=c*h,e[1]=u*A+p,e[5]=a*h,e[9]=f*A-d,e[2]=d*A-f,e[6]=o*h,e[10]=p*A+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hf,t,Af)}lookAt(t,e,i){let n=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),wn.crossVectors(i,Ii),wn.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),wn.crossVectors(i,Ii)),wn.normalize(),Aa.crossVectors(Ii,wn),n[0]=wn.x,n[4]=Aa.x,n[8]=Ii.x,n[1]=wn.y,n[5]=Aa.y,n[9]=Ii.y,n[2]=wn.z,n[6]=Aa.z,n[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],A=i[5],u=i[9],f=i[13],d=i[2],p=i[6],g=i[10],m=i[14],E=i[3],B=i[7],C=i[11],M=i[15],x=n[0],I=n[4],_=n[8],T=n[12],S=n[1],Q=n[5],N=n[9],b=n[13],F=n[2],P=n[6],z=n[10],k=n[14],$=n[3],K=n[7],j=n[11],nt=n[15];return s[0]=a*x+o*S+l*F+c*$,s[4]=a*I+o*Q+l*P+c*K,s[8]=a*_+o*N+l*z+c*j,s[12]=a*T+o*b+l*k+c*nt,s[1]=h*x+A*S+u*F+f*$,s[5]=h*I+A*Q+u*P+f*K,s[9]=h*_+A*N+u*z+f*j,s[13]=h*T+A*b+u*k+f*nt,s[2]=d*x+p*S+g*F+m*$,s[6]=d*I+p*Q+g*P+m*K,s[10]=d*_+p*N+g*z+m*j,s[14]=d*T+p*b+g*k+m*nt,s[3]=E*x+B*S+C*F+M*$,s[7]=E*I+B*Q+C*P+M*K,s[11]=E*_+B*N+C*z+M*j,s[15]=E*T+B*b+C*k+M*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],A=t[6],u=t[10],f=t[14],d=t[3],p=t[7],g=t[11],m=t[15],E=l*f-c*u,B=o*f-c*A,C=o*u-l*A,M=a*f-c*h,x=a*u-l*h,I=a*A-o*h;return e*(p*E-g*B+m*C)-i*(d*E-g*M+m*x)+n*(d*B-p*M+m*I)-s*(d*C-p*x+g*I)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],A=t[9],u=t[10],f=t[11],d=t[12],p=t[13],g=t[14],m=t[15],E=e*o-i*a,B=e*l-n*a,C=e*c-s*a,M=i*l-n*o,x=i*c-s*o,I=n*c-s*l,_=h*p-A*d,T=h*g-u*d,S=h*m-f*d,Q=A*g-u*p,N=A*m-f*p,b=u*m-f*g,F=E*b-B*N+C*Q+M*S-x*T+I*_;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/F;return t[0]=(o*b-l*N+c*Q)*P,t[1]=(n*N-i*b-s*Q)*P,t[2]=(p*I-g*x+m*M)*P,t[3]=(u*x-A*I-f*M)*P,t[4]=(l*S-a*b-c*T)*P,t[5]=(e*b-n*S+s*T)*P,t[6]=(g*C-d*I-m*B)*P,t[7]=(h*I-u*C+f*B)*P,t[8]=(a*N-o*S+c*_)*P,t[9]=(i*S-e*N-s*_)*P,t[10]=(d*x-p*C+m*E)*P,t[11]=(A*C-h*x-f*E)*P,t[12]=(o*T-a*Q-l*_)*P,t[13]=(e*Q-i*T+n*_)*P,t[14]=(p*B-d*M-g*E)*P,t[15]=(h*M-A*B+u*E)*P,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,A=o+o,u=s*c,f=s*h,d=s*A,p=a*h,g=a*A,m=o*A,E=l*c,B=l*h,C=l*A,M=i.x,x=i.y,I=i.z;return n[0]=(1-(p+m))*M,n[1]=(f+C)*M,n[2]=(d-B)*M,n[3]=0,n[4]=(f-C)*x,n[5]=(1-(u+m))*x,n[6]=(g+E)*x,n[7]=0,n[8]=(d+B)*I,n[9]=(g-E)*I,n[10]=(1-(u+p))*I,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=ws.set(n[0],n[1],n[2]).length(),o=ws.set(n[4],n[5],n[6]).length(),l=ws.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Pi.copy(this);let c=1/a,h=1/o,A=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=A,Pi.elements[9]*=A,Pi.elements[10]*=A,e.setFromRotationMatrix(Pi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=Ri,l=!1){let c=this.elements,h=2*s/(e-t),A=2*s/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),d,p;if(l)d=s/(a-s),p=a*s/(a-s);else if(o===Ri)d=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===Tr)d=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=A,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Ri,l=!1){let c=this.elements,h=2/(e-t),A=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),d,p;if(l)d=1/(a-s),p=a/(a-s);else if(o===Ri)d=-2/(a-s),p=-(a+s)/(a-s);else if(o===Tr)d=-1/(a-s),p=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=A,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ws=new U,Pi=new te,hf=new U(0,0,0),Af=new U(1,1,1),wn=new U,Aa=new U,Ii=new U,Fh=new te,Nh=new ei,ji=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],A=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-A,s),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-A,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-jt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-A,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},uf=0,Lh=new U,bs=new ei,hn=new te,ua=new U,Br=new U,df=new U,ff=new ei,Uh=new U(1,0,0),Ph=new U(0,1,0),Oh=new U(0,0,1),Gh={type:"added"},pf={type:"removed"},Ts={type:"childadded",child:null},Ml={type:"childremoved",child:null},Sl=!0,wl=!0,tn=class r extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new U,e=new ji,i=new ei,n=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new te},normalMatrix:{value:new Pt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Sl,this.matrixWorldAutoUpdate=wl,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Uh,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Oh,t)}translateOnAxis(t,e){return Lh.copy(t).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uh,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ua.copy(t):ua.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Br,ua,this.up):hn.lookAt(ua,Br,this.up),this.quaternion.setFromRotationMatrix(hn),n&&(hn.extractRotation(n.matrixWorld),bs.setFromRotationMatrix(hn),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pf),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let A=l[c];s(t.shapes,A)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),A=a(t.shapes),u=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),A.length>0&&(i.shapes=A),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),d.length>0&&(i.nodes=d)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl=t}};tn.DEFAULT_UP=new U(0,1,0);ss=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gf={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let g=e.getJointPose(p,i),m=this._getHandJoint(c,p);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],A=c.joints["thumb-tip"],u=h.position.distanceTo(A.position),f=.02,d=.005;c.inputState.pinching&&u>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ss;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},LA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},jn={h:0,s:0,l:0};ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Wt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Wt.workingColorSpace){if(t=sf(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=bl(a,s,t+1/3),this.g=bl(a,s,t),this.b=bl(a,s,t-1/3)}return Wt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ne){function i(s){s!==void 0&&parseFloat(s)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=LA[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Wt.workingToColorSpace(Ze.copy(this),t),Math.round(jt(Ze.r*255,0,255))*65536+Math.round(jt(Ze.g*255,0,255))*256+Math.round(jt(Ze.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Ze.copy(this),e);let i=Ze.r,n=Ze.g,s=Ze.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let A=a-o;switch(c=h<=.5?A/(a+o):A/(2-a-o),a){case i:l=(n-s)/A+(n<s?6:0);break;case n:l=(s-i)/A+2;break;case s:l=(i-n)/A+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Ne){Wt.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,i=Ze.g,n=Ze.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(jn),Oi.s===0&&(Oi.h=jn.h),jn.s===0&&(jn.h=Oi.h);let i=_l(Oi.h,jn.h,e),n=_l(Oi.s,jn.s,e),s=_l(Oi.l,jn.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new ne;ne.NAMES=LA;rs=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new U,An=new U,Tl=new U,un=new U,Rs=new U,Ds=new U,kh=new U,Rl=new U,Dl=new U,Ql=new U,Fl=new Kt,Nl=new Kt,Ll=new Kt,Fr=class r{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Gi.subVectors(t,e),n.cross(Gi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Gi.subVectors(n,e),An.subVectors(i,e),Tl.subVectors(t,e);let a=Gi.dot(Gi),o=Gi.dot(An),l=Gi.dot(Tl),c=An.dot(An),h=An.dot(Tl),A=a*c-o*o;if(A===0)return s.set(0,0,0),null;let u=1/A,f=(c*l-o*h)*u,d=(a*h-o*l)*u;return s.set(1-f-d,d,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,un.x),l.addScaledVector(a,un.y),l.addScaledVector(o,un.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return Fl.setScalar(0),Nl.setScalar(0),Ll.setScalar(0),Fl.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,i),Ll.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Fl,s.x),a.addScaledVector(Nl,s.y),a.addScaledVector(Ll,s.z),a}static isFrontFacing(t,e,i,n){return Gi.subVectors(i,e),An.subVectors(t,e),Gi.cross(An).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),An.subVectors(this.a,this.b),Gi.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Rs.subVectors(n,i),Ds.subVectors(s,i),Rl.subVectors(t,i);let l=Rs.dot(Rl),c=Ds.dot(Rl);if(l<=0&&c<=0)return e.copy(i);Dl.subVectors(t,n);let h=Rs.dot(Dl),A=Ds.dot(Dl);if(h>=0&&A<=h)return e.copy(n);let u=l*A-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Rs,a);Ql.subVectors(t,s);let f=Rs.dot(Ql),d=Ds.dot(Ql);if(d>=0&&f<=d)return e.copy(s);let p=f*c-l*d;if(p<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(Ds,o);let g=h*d-f*A;if(g<=0&&A-h>=0&&f-d>=0)return kh.subVectors(s,n),o=(A-h)/(A-h+(f-d)),e.copy(n).addScaledVector(kh,o);let m=1/(g+p+u);return a=p*m,o=u*m,e.copy(i).addScaledVector(Rs,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ki):ki.fromBufferAttribute(s,a),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),da.copy(i.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Mr),fa.subVectors(this.max,Mr),Qs.subVectors(t.a,Mr),Fs.subVectors(t.b,Mr),Ns.subVectors(t.c,Mr),!Ul(mf,Qs,Fs,Ns,fa)))return!1;bn.subVectors(Fs,Qs),Tn.subVectors(Ns,Fs),ts.subVectors(Qs,Ns);let e=[0,-bn.z,bn.y,0,-Tn.z,Tn.y,0,-ts.z,ts.y,bn.z,0,-bn.x,Tn.z,0,-Tn.x,ts.z,0,-ts.x,-bn.y,bn.x,0,-Tn.y,Tn.x,0,-ts.y,ts.x,0];return Ul(e,Qs,Fs,Ns,fa)?(pa.crossVectors(bn,Tn),e=[pa.x,pa.y,pa.z],Ul(e,Qs,Fs,Ns,fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},dn=[new U,new U,new U,new U,new U,new U,new U,new U],ki=new U,da=new Qn,Qs=new U,Fs=new U,Ns=new U,bn=new U,Tn=new U,ts=new U,Mr=new U,fa=new U,pa=new U,es=new U,mf=[1,0,0,0,1,0,0,0,1];Fe=new U,ga=new kt,If=0,zt=class extends $i{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:If++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=RA,this.updateRanges=[],this.gpuType=_e,this.version=0,this._normalizationScale=t!==void 0?Ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):af(t,this.array)}},Nr=class extends zt{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Lr=class extends zt{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Di=class extends zt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ef=new Qn,Sr=new U,Pl=new U,en=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ef.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Sr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Pl)),this.expandByPoint(Sr.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cf=0,Ti=new te,Ol=new tn,Ls=new U,Ei=new Qn,wr=new Qn,Wi=new U,ma=new U,Ia=new U,Pe=class r extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tf(t)?Lr:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Pt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Di(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ei.setFromBufferAttribute(s),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,Ei.min),Ia.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(Ia)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(ma.addVectors(Ei.min,wr.min),Ia.addVectors(Ei.max,wr.max),Ei.expandByPoint(ma),Ei.expandByPoint(Ia)):(Ei.expandByPoint(wr.min),Ei.expandByPoint(wr.max))}Ei.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Wi.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Wi));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wi.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(t,c),Wi.add(Ls)),n=Math.max(n,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new U,l[T]=new U;let h=new U,A=new U,u=new U,f=new kt,d=new kt,p=new kt,g=new U,m=new U;function E(T,S,Q){c[T]=c[S]=c[Q]=1,h.fromBufferAttribute(i,T),A.fromBufferAttribute(i,S),u.fromBufferAttribute(i,Q),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,S),p.fromBufferAttribute(s,Q),A.sub(h),u.sub(h),d.sub(f),p.sub(f);let N=1/(d.x*p.y-p.x*d.y);isFinite(N)&&(g.copy(A).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(N),m.copy(u).multiplyScalar(d.x).addScaledVector(A,-p.x).multiplyScalar(N),o[T].add(g),o[S].add(g),o[Q].add(g),l[T].add(m),l[S].add(m),l[Q].add(m))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let T=0,S=B.length;T<S;++T){let Q=B[T],N=Q.start,b=Q.count;for(let F=N,P=Math.min(t.count,N+b);F<P;F+=3)E(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let C=new U,M=new U,x=new U,I=new U;function _(T){x.fromBufferAttribute(n,T),I.copy(x);let S=o[T];C.copy(S),C.sub(x.multiplyScalar(x.dot(S))).normalize(),C.lengthSq()===0&&(Math.abs(I.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(I,C).normalize()),M.crossVectors(I,S);let N=M.dot(l[T])<0?-1:1;a.setXYZW(T,C.x,C.y,C.z,N)}for(let T=0,S=i.count;T<S;++T)c[T]&&_(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new zt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,A=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let d=t.getX(u+0),p=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,d),s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,g),h.subVectors(a,s),A.subVectors(n,s),h.cross(A),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),A.subVectors(n,s),h.cross(A),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,A=o.normalized,u=new c.constructor(l.length*h),f=0,d=0;for(let p=0,g=l.length;p<g;p++){o.isInterleavedBufferAttribute?f=l[p]*o.data.stride+o.offset:f=l[p]*h;for(let m=0;m<h;m++)u[d++]=c[f++]}return new zt(u,h,A)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,A=c.length;h<A;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let A=0,u=c.length;A<u;A++){let f=c[A];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],A=s[c];for(let u=0,f=A.length;u<f;u++)h.push(A[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let A=a[c];this.addGroup(A.start,A.count,A.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gl=new U,_f=new U,yf=new Pt,Hi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Gl.subVectors(i,e).cross(_f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||yf.getNormalMatrix(t),n=this.coplanarPoint(Gl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xf=0,as=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=$s,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=us,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=BA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fn=new U,kl=new U,Ea=new U,Ca=new U,Xa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fn.copy(this.origin).addScaledVector(this.direction,e),fn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){kl.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(kl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Ea),o=Ca.dot(this.direction),l=-Ca.dot(Ea),c=Ca.lengthSq(),h=Math.abs(1-a*a),A,u,f,d;if(h>0)if(A=a*l-o,u=a*o-l,d=s*h,A>=0)if(u>=-d)if(u<=d){let p=1/h;A*=p,u*=p,f=A*(A+a*u+2*o)+u*(a*A+u+2*l)+c}else u=s,A=Math.max(0,-(a*u+o)),f=-A*A+u*(u+2*l)+c;else u=-s,A=Math.max(0,-(a*u+o)),f=-A*A+u*(u+2*l)+c;else u<=-d?(A=Math.max(0,-(-a*s+o)),u=A>0?-s:Math.min(Math.max(-s,-l),s),f=-A*A+u*(u+2*l)+c):u<=d?(A=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(A=Math.max(0,-(a*s+o)),u=A>0?s:Math.min(Math.max(-s,-l),s),f=-A*A+u*(u+2*l)+c);else u=a>0?-s:s,A=Math.max(0,-(a*u+o)),f=-A*A+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,A),n&&n.copy(kl).addScaledVector(Ea,u),f}intersectSphere(t,e){if(t.radius<0)return null;fn.subVectors(t.center,this.origin);let i=fn.dot(this.direction),n=fn.dot(fn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,A=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),A>=0?(o=(t.min.z-u.z)*A,l=(t.max.z-u.z)*A):(o=(t.max.z-u.z)*A,l=(t.min.z-u.z)*A),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,fn)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,A=t.x-a.x,u=t.y-a.y,f=t.z-a.z,d=e.x-a.x,p=e.y-a.y,g=e.z-a.z,m=i.x-a.x,E=i.y-a.y,B=i.z-a.z,C=Math.abs(l),M=Math.abs(c),x=Math.abs(h),I,_,T,S,Q,N,b,F,P,z,k,$;if(C>=M&&C>=x?(T=l,N=A,P=d,$=m,l>=0?(I=c,_=h,S=u,Q=f,b=p,F=g,z=E,k=B):(I=h,_=c,S=f,Q=u,b=g,F=p,z=B,k=E)):M>=x?(T=c,N=u,P=p,$=E,c>=0?(I=h,_=l,S=f,Q=A,b=g,F=d,z=B,k=m):(I=l,_=h,S=A,Q=f,b=d,F=g,z=m,k=B)):(T=h,N=f,P=g,$=B,h>=0?(I=l,_=c,S=A,Q=u,b=d,F=p,z=m,k=E):(I=c,_=l,S=u,Q=A,b=p,F=d,z=E,k=m)),T===0)return null;let K=I/T,j=_/T,nt=1/T,rt=S-K*N,Rt=Q-j*N,W=b-K*P,mt=F-j*P,yt=z-K*$,bt=k-j*$,It=yt*mt-bt*W,Gt=rt*bt-Rt*yt,De=W*Rt-mt*rt;if(n){if(It<0||Gt<0||De<0)return null}else if((It<0||Gt<0||De<0)&&(It>0||Gt>0||De>0))return null;let Dt=It+Gt+De;if(Dt===0)return null;let le=nt*(It*N+Gt*P+De*$);return(Dt>0?le<0:le>0)?null:this.at(le/Dt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Za=class extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hh=new te,is=new Xa,_a=new en,zh=new U,ya=new U,xa=new U,va=new U,Vh=new U,Kh=new U,Yh=new U,Ba=new kt,Ma=new kt,Sa=new kt,Hl=new Kt,wa=new Kt,qh=new U,ba=new U,se=class extends tn{constructor(t=new Pe,e=new Za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){wa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let A=l[c];A!==0&&(Hl.fromBufferAttribute(a[c],e),o?wa.addScaledVector(Hl,A):wa.addScaledVector(Hl.sub(i),A))}i.add(wa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),is.copy(t.ray).recast(t.near),!(_a.containsPoint(is.origin)===!1&&(is.intersectSphere(_a,zh)===null||is.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(Hh.copy(s).invert(),is.copy(t.ray).applyMatrix4(Hh),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,A=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,p=u.length;d<p;d++){let g=u[d],m=a[g.materialIndex],E=Math.max(g.start,f.start),B=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let C=E,M=B;C<M;C+=3){let x=o.getX(C),I=o.getX(C+1),_=o.getX(C+2);n=Ta(this,m,t,i,c,h,A,x,I,_),n&&(n.faceIndex=Math.floor(C/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);for(let g=d,m=p;g<m;g+=3){let E=o.getX(g),B=o.getX(g+1),C=o.getX(g+2);n=Ta(this,a,t,i,c,h,A,E,B,C),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,p=u.length;d<p;d++){let g=u[d],m=a[g.materialIndex],E=Math.max(g.start,f.start),B=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let C=E,M=B;C<M;C+=3){let x=C,I=C+1,_=C+2;n=Ta(this,m,t,i,c,h,A,x,I,_),n&&(n.faceIndex=Math.floor(C/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let g=d,m=p;g<m;g+=3){let E=g,B=g+1,C=g+2;n=Ta(this,a,t,i,c,h,A,E,B,C),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};ii=class extends Ye{constructor(t=null,e=1,i=1,n,s,a,o,l,c=ie,h=ie,A,u){super(null,a,o,l,c,h,n,s,A,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oe=class extends zt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ns=new en,Bf=new kt(.5,.5),Ra=new U,zi=class{constructor(t=new Hi,e=new Hi,i=new Hi,n=new Hi,s=new Hi,a=new Hi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],A=s[5],u=s[6],f=s[7],d=s[8],p=s[9],g=s[10],m=s[11],E=s[12],B=s[13],C=s[14],M=s[15];if(n[0].setComponents(c-a,f-h,m-d,M-E).normalize(),n[1].setComponents(c+a,f+h,m+d,M+E).normalize(),n[2].setComponents(c+o,f+A,m+p,M+B).normalize(),n[3].setComponents(c-o,f-A,m-p,M-B).normalize(),i)n[4].setComponents(l,u,g,C).normalize(),n[5].setComponents(c-l,f-u,m-g,M-C).normalize();else if(n[4].setComponents(c-l,f-u,m-g,M-C).normalize(),e===Ri)n[5].setComponents(c+l,f+u,m+g,M+C).normalize();else if(e===Tr)n[5].setComponents(l,u,g,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Bf.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ra.x=n.normal.x>0?t.max.x:t.min.x,Ra.y=n.normal.y>0?t.max.y:t.min.y,Ra.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wh=new te,$a=class r{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Wh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new zi),i[n].setFromProjectionMatrix(Wh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new zi),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}},Fn=class extends Ye{constructor(t=[],e,i,n,s,a,o,l,c,h,A,u){super(null,a,o,l,c,h,n,s,A,u),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Ur=class extends Fn{constructor(t,e,i,n,s,a){super(t,e,i,s,a),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=Ci,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},qs=class extends Fn{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,nn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Pr=class extends Ye{constructor(t=[],e=nn,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qi=class extends Ye{constructor(t,e,i=Ai,n,s,a,o=ie,l=ie,c,h=Zi,A=1){if(h!==Zi&&h!==sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:A};super(u,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Or=class extends Qi{constructor(t,e=Ai,i=nn,n,s,a=ie,o=ie,l,c=Zi){let h={width:t,height:t,depth:1},A=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=A,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ws=class r extends Pe{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],A=[],u=0,f=0;d("z","y","x",-1,-1,i,e,t,a,s,0),d("z","y","x",1,-1,i,e,-t,a,s,1),d("x","z","y",1,1,t,i,e,n,a,2),d("x","z","y",1,-1,t,i,-e,n,a,3),d("x","y","z",1,-1,t,e,i,n,s,4),d("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Di(c,3)),this.setAttribute("normal",new Di(h,3)),this.setAttribute("uv",new Di(A,2));function d(p,g,m,E,B,C,M,x,I,_,T){let S=C/I,Q=M/_,N=C/2,b=M/2,F=x/2,P=I+1,z=_+1,k=0,$=0,K=new U;for(let j=0;j<z;j++){let nt=j*Q-b;for(let rt=0;rt<P;rt++){let Rt=rt*S-N;K[p]=Rt*E,K[g]=nt*B,K[m]=F,c.push(K.x,K.y,K.z),K[p]=0,K[g]=0,K[m]=x>0?1:-1,h.push(K.x,K.y,K.z),A.push(rt/I),A.push(1-j/_),k+=1}}for(let j=0;j<_;j++)for(let nt=0;nt<I;nt++){let rt=u+nt+P*j,Rt=u+nt+P*(j+1),W=u+(nt+1)+P*(j+1),mt=u+(nt+1)+P*j;l.push(rt,Rt,mt),l.push(Rt,W,mt),$+=6}o.addGroup(f,$,T),f+=$,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},kr=class r extends Pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,A=t/o,u=e/l,f=[],d=[],p=[],g=[];for(let m=0;m<h;m++){let E=m*u-a;for(let B=0;B<c;B++){let C=B*A-s;d.push(C,-E,0),p.push(0,0,1),g.push(B/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<o;E++){let B=E+c*m,C=E+c*(m+1),M=E+1+c*(m+1),x=E+1+c*m;f.push(B,C,x),f.push(C,M,x)}this.setIndex(f),this.setAttribute("position",new Di(d,3)),this.setAttribute("normal",new Di(p,3)),this.setAttribute("uv",new Di(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};UA={clone:Cs,merge:$e},Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Mf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new ne().setHex(n.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Pt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new te().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ja=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},to=class extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eo=class extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Nn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},io=class extends Nn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:s=t,o=2*e-i;break;case Yl:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*i-e;break;case Yl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,A=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(i-e)/(n-e),p=d*d,g=p*d,m=-u*g+2*u*p-u*d,E=(1+u)*g+(-1.5-2*u)*p+(-.5+u)*d+1,B=(-1-f)*g+(1.5+f)*p+.5*d,C=f*g-f*p;for(let M=0;M!==o;++M)s[M]=m*a[h+M]+E*a[c+M]+B*a[l+M]+C*a[A+M];return s}},no=class extends Nn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),A=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*A+a[l+u]*h;return s}},so=class extends Nn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ro=class extends Nn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,A=this.outTangents;if(!h||!A){let d=(i-e)/(n-e),p=1-d;for(let g=0;g!==o;++g)s[g]=a[c+g]*p+a[l+g]*d;return s}let u=o*2,f=t-1;for(let d=0;d!==o;++d){let p=a[c+d],g=a[l+d],m=f*u+d*2,E=A[m],B=A[m+1],C=t*u+d*2,M=h[C],x=h[C+1],I=Tf(i,e,E,M,n);s[d]=PA(I,p,B,x,g)}return s}};yi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Da(t.settings)&&(i.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new so(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ro(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Lt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Da(this.settings)&&(Xh(this.settings.inTangents,t),Xh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Da(this.settings)&&(Zh(this.settings.inTangents,t),Zh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&nf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===La,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let A=o*i,u=A-i,f=A+i;for(let d=0;d!==i;++d){let p=e[A+d];if(p!==e[u+d]||p!==e[f+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let A=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[A+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Da(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Ya;Ln=class extends yi{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=br;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;ao=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};ao.prototype.ValueTypeName="color";oo=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};oo.prototype.ValueTypeName="number";lo=class extends Nn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ei.slerpFlat(s,0,a,c-o,a,c,l);return s}},Hr=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;Un=class extends yi{constructor(t,e,i){super(t,e,i)}};Un.prototype.ValueTypeName="string";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=br;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;co=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};co.prototype.ValueTypeName="vector";ql={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&($h(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!$h(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};ho=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,A){return c.push(h,A),this},this.removeHandler=function(h){let A=c.indexOf(h);return A!==-1&&c.splice(A,2),this},this.getHandler=function(h){for(let A=0,u=c.length;A<u;A+=2){let f=c[A],d=c[A+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},OA=new ho,os=class{constructor(t){this.manager=t!==void 0?t:OA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};os.DEFAULT_MATERIAL_NAME="__DEFAULT";pn={},Wl=class extends Error{constructor(t,e){super(t),this.response=e}},ls=class extends os{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=ql.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(pn[t]!==void 0){pn[t].push({onLoad:e,onProgress:i,onError:n});return}pn[t]=[],pn[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Lt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=pn[t],A=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,d=f!==0,p=0,g=new ReadableStream({start(m){E();function E(){A.read().then(({done:B,value:C})=>{if(B)m.close();else{p+=C.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:p,total:f});for(let x=0,I=h.length;x<I;x++){let _=h[x];_.onProgress&&_.onProgress(M)}m.enqueue(C),E()}},B=>{m.error(B)})}}});return new Response(g)}else throw new Wl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let A=/charset="?([^;"\s]*)"?/i.exec(o),u=A&&A[1]?A[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(d=>f.decode(d))}}}).then(c=>{ql.add(`file:${t}`,c);let h=pn[t];delete pn[t];for(let A=0,u=h.length;A<u;A++){let f=h[A];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=pn[t];if(h===void 0)throw this.manager.itemError(t),c;delete pn[t];for(let A=0,u=h.length;A<u;A++){let f=h[A];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Qa=new U,Fa=new ei,Ji=new U,cs=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qa,Fa,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,Fa,Ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Qa,Fa,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,Fa,Ji.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Rn=new U,jh=new kt,tA=new kt,ti=class extends cs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z)}getViewSize(t,e){return this.getViewBounds(t,jh,tA),e.subVectors(tA,jh)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=class extends cs{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qe=class extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ps=-90,Os=1,Xs=class extends tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ti(Ps,Os,t,e);n.layers=this.layers,this.add(n);let s=new ti(Ps,Os,t,e);s.layers=this.layers,this.add(s);let a=new ti(Ps,Os,t,e);a.layers=this.layers,this.add(a);let o=new ti(Ps,Os,t,e);o.layers=this.layers,this.add(o);let l=new ti(Ps,Os,t,e);l.layers=this.layers,this.add(l);let c=new ti(Ps,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,A=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let p=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=p,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(A,u,f),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Ao=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},_c="\\[\\]\\.:\\/",Rf=new RegExp("["+_c+"]","g"),yc="[^"+_c+"]",Df="[^"+_c.replace("\\.","")+"]",Qf=/((?:WC+[\/:])*)/.source.replace("WC",yc),Ff=/(WCOD+)?/.source.replace("WCOD",Df),Nf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),Lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),Uf=new RegExp("^"+Qf+Ff+Nf+Lf+"$"),Pf=["material","materials","bones","map"],Na=["__proto__","constructor","prototype"],Jl=class{constructor(t,e,i){let n=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rf,"")}static parseTrackName(t){let e=Uf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Pf.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Na.includes(i)||Na.includes(e.objectIndex)||Na.includes(n)||Na.includes(s)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Jl;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];uE=new Float32Array(1),Xl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function ou(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function kf(r){let t=new WeakMap;function e(l,c){let h=l.array,A=l.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,A),l.onUploadCallback();let d;if(h instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=r.HALF_FLOAT;else if(h instanceof Uint16Array)d=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=r.SHORT;else if(h instanceof Uint32Array)d=r.UNSIGNED_INT;else if(h instanceof Int32Array)d=r.INT;else if(h instanceof Int8Array)d=r.BYTE;else if(h instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let A=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,A);else{u.sort(n);let f=0;for(let d=1;d<u.length;d++){let p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];r.bufferSubData(h,g.start*A.BYTES_PER_ELEMENT,A,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let A=t.get(l);(!A||A.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}function Uo(r,t,e){return new Zr(r,{minFilter:hi,generateMipmaps:t,type:Se,colorSpace:mn,depthBuffer:e})}function dr(r,t,e){return new _i({name:r,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:ni,blending:hs,depthTest:!1,depthWrite:!1})}function GA(r){return dr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kA(r){return dr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function xm(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function Bm(r,t,e,i,n,s){let a=new ne(0),o=n===!0?0:1,l,c,h=null,A=0,u=null,f=new WeakMap,d=null;function p(M){let x=M.isScene===!0?M.background:null;if(x&&x.isTexture){let I=x.mapping;(I===nn||I===Gn||I===Vr||I===Kr)&&M.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=g(M):x=t.get(x)}return x}function g(M){let x=M.background,I=f.get(M);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},f.set(M,I));let _=M.backgroundBlurriness;if(I.texture!==x||I.version!==x.pmremVersion||I.blurriness!==_){let T=x.image;if(!(T&&(x.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;d===null&&(d=new Sc(r)),I.renderTarget=d.fromTexture(x,_,I.renderTarget),I.texture!==x&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),x.addEventListener("dispose",I.onTextureDispose),I.texture=x),I.version=x.pmremVersion,I.blurriness=_}return I.renderTarget.texture}function m(M){let x=!1,I=p(M);I===null?B(a,o):I&&I.isColor&&(B(I,1),x=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function E(M,x){let I=p(x);I&&I.isCubeTexture?(c===void 0&&(c=new se(new Ws(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Cs(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=I,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(x.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lu),c.material.toneMapped=Wt.getTransfer(I.colorSpace)!==oe,(h!==I||A!==I.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=I,A=I.version,u=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new se(new kr(2,2),new _i({name:"BackgroundMaterial",uniforms:Cs(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(I.colorSpace)!==oe,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||A!==I.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=I,A=I.version,u=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function B(M,x){M.getRGB(Fo,Cc(r)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,x,s)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),o=x,B(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,B(a,o)},render:m,addToRenderList:E,dispose:C}}function Mm(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,a=!1;function o(Q,N,b,F,P){let z=!1,k=A(Q,F,b,N);s!==k&&(s=k,c(s.object)),z=f(Q,F,b,P),z&&d(Q,F,b,P),P!==null&&t.update(P,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,C(Q,N,b,F),P!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return r.createVertexArray()}function c(Q){return r.bindVertexArray(Q)}function h(Q){return r.deleteVertexArray(Q)}function A(Q,N,b,F){let P=F.wireframe===!0,z=i[N.id];z===void 0&&(z={},i[N.id]=z);let k=Q.isInstancedMesh===!0?Q.id:0,$=z[k];$===void 0&&($={},z[k]=$);let K=$[b.id];K===void 0&&(K={},$[b.id]=K);let j=K[P];return j===void 0&&(j=u(l()),K[P]=j),j}function u(Q){let N=[],b=[],F=[];for(let P=0;P<e;P++)N[P]=0,b[P]=0,F[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:b,attributeDivisors:F,object:Q,attributes:{},index:null}}function f(Q,N,b,F){let P=s.attributes,z=N.attributes,k=0,$=b.getAttributes();for(let K in $)if($[K].location>=0){let nt=P[K],rt=z[K];if(rt===void 0&&(K==="instanceMatrix"&&Q.instanceMatrix&&(rt=Q.instanceMatrix),K==="instanceColor"&&Q.instanceColor&&(rt=Q.instanceColor)),nt===void 0||nt.attribute!==rt||rt&&nt.data!==rt.data)return!0;k++}return s.attributesNum!==k||s.index!==F}function d(Q,N,b,F){let P={},z=N.attributes,k=0,$=b.getAttributes();for(let K in $)if($[K].location>=0){let nt=z[K];nt===void 0&&(K==="instanceMatrix"&&Q.instanceMatrix&&(nt=Q.instanceMatrix),K==="instanceColor"&&Q.instanceColor&&(nt=Q.instanceColor));let rt={};rt.attribute=nt,nt&&nt.data&&(rt.data=nt.data),P[K]=rt,k++}s.attributes=P,s.attributesNum=k,s.index=F}function p(){let Q=s.newAttributes;for(let N=0,b=Q.length;N<b;N++)Q[N]=0}function g(Q){m(Q,0)}function m(Q,N){let b=s.newAttributes,F=s.enabledAttributes,P=s.attributeDivisors;b[Q]=1,F[Q]===0&&(r.enableVertexAttribArray(Q),F[Q]=1),P[Q]!==N&&(r.vertexAttribDivisor(Q,N),P[Q]=N)}function E(){let Q=s.newAttributes,N=s.enabledAttributes;for(let b=0,F=N.length;b<F;b++)N[b]!==Q[b]&&(r.disableVertexAttribArray(b),N[b]=0)}function B(Q,N,b,F,P,z,k){k===!0?r.vertexAttribIPointer(Q,N,b,P,z):r.vertexAttribPointer(Q,N,b,F,P,z)}function C(Q,N,b,F){p();let P=F.attributes,z=b.getAttributes(),k=N.defaultAttributeValues;for(let $ in z){let K=z[$];if(K.location>=0){let j=P[$];if(j===void 0&&($==="instanceMatrix"&&Q.instanceMatrix&&(j=Q.instanceMatrix),$==="instanceColor"&&Q.instanceColor&&(j=Q.instanceColor)),j!==void 0){let nt=j.normalized,rt=j.itemSize,Rt=t.get(j);if(Rt===void 0)continue;let W=Rt.buffer,mt=Rt.type,yt=Rt.bytesPerElement,bt=mt===r.INT||mt===r.UNSIGNED_INT||j.gpuType===uo;if(j.isInterleavedBufferAttribute){let It=j.data,Gt=It.isInterleavedBuffer===!0?It.stride:It.itemSize,De=j.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let Dt=0;Dt<K.locationSize;Dt++)m(K.location+Dt,It.meshPerAttribute);Q.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Dt=0;Dt<K.locationSize;Dt++)g(K.location+Dt);r.bindBuffer(r.ARRAY_BUFFER,W);for(let Dt=0;Dt<K.locationSize;Dt++)B(K.location+Dt,rt/K.locationSize,mt,nt,Gt*yt,(De+rt/K.locationSize*Dt)*yt,bt)}else{if(j.isInstancedBufferAttribute){for(let It=0;It<K.locationSize;It++)m(K.location+It,j.meshPerAttribute);Q.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let It=0;It<K.locationSize;It++)g(K.location+It);r.bindBuffer(r.ARRAY_BUFFER,W);for(let It=0;It<K.locationSize;It++)B(K.location+It,rt/K.locationSize,mt,nt,rt*yt,rt/K.locationSize*It*yt,bt)}}else if(k!==void 0){let nt=k[$];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(K.location,nt);break;case 3:r.vertexAttrib3fv(K.location,nt);break;case 4:r.vertexAttrib4fv(K.location,nt);break;default:r.vertexAttrib1fv(K.location,nt)}}}}E()}function M(){T();for(let Q in i){let N=i[Q];for(let b in N){let F=N[b];for(let P in F){let z=F[P];for(let k in z)h(z[k].object),delete z[k];delete F[P]}}delete i[Q]}}function x(Q){if(i[Q.id]===void 0)return;let N=i[Q.id];for(let b in N){let F=N[b];for(let P in F){let z=F[P];for(let k in z)h(z[k].object),delete z[k];delete F[P]}}delete i[Q.id]}function I(Q){for(let N in i){let b=i[N];for(let F in b){let P=b[F];if(P[Q.id]===void 0)continue;let z=P[Q.id];for(let k in z)h(z[k].object),delete z[k];delete P[Q.id]}}}function _(Q){for(let N in i){let b=i[N],F=Q.isInstancedMesh===!0?Q.id:0,P=b[F];if(P!==void 0){for(let z in P){let k=P[z];for(let $ in k)h(k[$].object),delete k[$];delete P[z]}delete b[F],Object.keys(b).length===0&&delete i[N]}}}function T(){S(),a=!0,s!==n&&(s=n,c(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:T,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:x,releaseStatesOfObject:_,releaseStatesOfProgram:I,initAttributes:p,enableAttribute:g,disableUnusedAttributes:E}}function Sm(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function wm(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(I){return!(I!==ge&&i.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let _=I===Se&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Tt&&I!==_e&&!_&&i.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let A=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&A===!1;e.reversedDepthBuffer===!0&&A===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&A===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),E=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),B=r.getParameter(r.MAX_VARYING_VECTORS),C=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),x=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:A,maxTextures:f,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:B,maxFragmentUniforms:C,maxSamples:M,samples:x}}function bm(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Hi,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(A,u){let f=A.length!==0||u||i!==0||n;return n=u,i=A.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(A,u){e=h(A,u,0)},this.setState=function(A,u,f){let d=A.clippingPlanes,p=A.clipIntersection,g=A.clipShadows,m=r.get(A);if(!n||d===null||d.length===0||s&&!g)s?h(null):c();else{let E=s?0:i,B=E*4,C=m.clippingState||null;l.value=C,C=h(d,u,B,f);for(let M=0;M!==B;++M)C[M]=e[M];m.clippingState=C,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(A,u,f,d){let p=A!==null?A.length:0,g=null;if(p!==0){if(g=l.value,d!==!0||g===null){let m=f+p*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let B=0,C=f;B!==p;++B,C+=4)a.copy(A[B]).applyMatrix4(E,o),a.normal.toArray(g,C),g[C+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}function Nm(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lm(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Um(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pm(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Vr||f===Kr)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let p=new Zr(d.height);return p.fromEquirectangularTexture(r,u),t.set(u,p),u.addEventListener("dispose",c),o(p.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===Vr||f===Kr,p=f===nn||f===Gn;if(d||p){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Po(r)),g=d?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return d&&E&&E.height>0||p&&E&&l(E)?(i===null&&(i=new Po(r)),g=d?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Vr?u.mapping=nn:f===Kr&&(u.mapping=Gn),u}function l(u){let f=0,d=6;for(let p=0;p<d;p++)u[p]!==void 0&&f++;return f===d}function c(u){let f=u.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function A(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:A}}function Om(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Xi("WebGLRenderer: "+i+" extension not supported."),n}}}function Gm(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(d=>delete n[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete n[d.id],a.unregister(d);let p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,p){return n[p.id]!==void 0||(p.addEventListener("dispose",o),n[p.id]=new WeakRef(p),a.register(p,p.id,p),e.memory.geometries++),p}function h(d){let p=d.attributes;for(let g in p)t.update(p[g],r.ARRAY_BUFFER)}function A(d){let p=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let E=p!==null?p.count:g.count-1,B=g.count>=65535?Lr:Nr,C=new B(Math.ceil(E/3)*6,1),M=C.array;if(p!==null){let I=p.array;m=p.version;for(let _=0,T=0;_<E;_+=3){let S=I[_+0],Q=I[_+1],N=I[_+2];M[T++]=S,M[T++]=Q,M[T++]=Q,M[T++]=N,M[T++]=N,M[T++]=S}}else{m=g.version;for(let I=0,_=0;I<E;I+=3){let T=I+0,S=I+1,Q=I+2;M[_++]=T,M[_++]=S,M[_++]=S,M[_++]=Q,M[_++]=Q,M[_++]=T}}C.version=m;let x=s.get(d);x&&t.remove(x),s.set(d,C)}function u(d){let p=s.get(d);if(p){let g=d.index;g!==null&&p.version<g.version&&A(d)}else A(d);return s.get(d)}function f(){for(let d in n){let p=n[d].deref();p!==void 0&&l(p)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function km(r,t,e){let i;function n(A){i=A}let s,a;function o(A){s=A.type,a=A.bytesPerElement}function l(A,u){r.drawElements(i,u,s,A*a),e.update(u,i,1)}function c(A,u,f){f!==0&&(r.drawElementsInstanced(i,u,s,A*a,f),e.update(u,i,f))}function h(A,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,A,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];e.update(p,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hm(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function zm(r,t,e){let i=new WeakMap,n=new Kt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,A=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==A){let T=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],B=0;f===!0&&(B=1),d===!0&&(B=2),p===!0&&(B=3);let C=o.attributes.position.count*B,M=1;C>t.maxTextureSize&&(M=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let x=new Float32Array(C*M*4*A),I=new Dr(x,C,M,A);I.type=_e,I.needsUpdate=!0;let _=B*4;for(let S=0;S<A;S++){let Q=g[S],N=m[S],b=E[S],F=C*M*4*S;for(let P=0;P<Q.count;P++){let z=P*_;f===!0&&(n.fromBufferAttribute(Q,P),x[F+z+0]=n.x,x[F+z+1]=n.y,x[F+z+2]=n.z,x[F+z+3]=0),d===!0&&(n.fromBufferAttribute(N,P),x[F+z+4]=n.x,x[F+z+5]=n.y,x[F+z+6]=n.z,x[F+z+7]=0),p===!0&&(n.fromBufferAttribute(b,P),x[F+z+8]=n.x,x[F+z+9]=n.y,x[F+z+10]=n.z,x[F+z+11]=b.itemSize===4?n.w:1)}}u={count:A,texture:I,size:new kt(C,M)},i.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];let d=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",d),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Vm(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,A=c.geometry,u=t.get(c,A);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Ym(r,t,e,i,n,s){let a=new ze(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Pe;h.setAttribute("position",new Di([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Di([0,2,0,0,2,0],2));let A=new ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,A),f=new Js(-1,1,1,-1,0,1),d=null,p=null,g=!1,m,E=null,B=[],C=!1,M=performance.now();this.setSize=function(x,I){a.setSize(x,I),o!==null&&o.setSize(x,I),l!==null&&l.setSize(x,I);for(let _=0;_<B.length;_++){let T=B[_];T.setSize&&T.setSize(x,I)}},this.setEffects=function(x){B=x,C=B.length>0&&B[0].isRenderPass===!0;let I=a.width,_=a.height;B.length>0&&o===null&&(o=new ze(I,_,{type:Se,depthBuffer:!1,stencilBuffer:!1}),l=new ze(I,_,{type:Se,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&B.some(S=>S.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Qi(I,_),s===!0&&(c.format=sn,c.type=ds)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let S=0;S<B.length;S++){let Q=B[S];Q.setSize&&Q.setSize(I,_),T&&Q.needsDepthTexture===!0&&Q.setDepthTexture&&Q.setDepthTexture(c)}},this.begin=function(x,I){if(g||x.toneMapping===Fi&&B.length===0)return!1;if(E=I,I!==null){let _=I.width,T=I.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return C===!1&&x.setRenderTarget(a),m=x.toneMapping,x.toneMapping=Fi,!0},this.hasRenderPass=function(){return C},this.end=function(x){x.toneMapping=m,g=!0;let I=performance.now(),_=(I-M)/1e3;M=I;let T=a,S=o;for(let Q=0;Q<B.length;Q++){let N=B[Q];N.enabled!==!1&&(N.render(x,S,T,_),N.needsSwap!==!1&&(T=S,S=S===o?l:o))}if(d!==x.outputColorSpace||p!==x.toneMapping){d=x.outputColorSpace,p=x.toneMapping,A.defines={},Wt.getTransfer(d)===oe&&(A.defines.SRGB_TRANSFER="");let Q=Km[p];Q&&(A.defines[Q]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=T.texture,x.setRenderTarget(E),x.render(u,f),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),A.dispose()}}function fr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=VA[n];if(s===void 0&&(s=new Float32Array(n),VA[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ge(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ke(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Go(r,t){let e=KA[t];e===void 0&&(e=new Int32Array(t),KA[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function qm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Wm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2fv(this.addr,t),ke(e,t)}}function Jm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;r.uniform3fv(this.addr,t),ke(e,t)}}function Xm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4fv(this.addr,t),ke(e,t)}}function Zm(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Ge(e,i))return;WA.set(i),r.uniformMatrix2fv(this.addr,!1,WA),ke(e,i)}}function $m(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Ge(e,i))return;qA.set(i),r.uniformMatrix3fv(this.addr,!1,qA),ke(e,i)}}function jm(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Ge(e,i))return;YA.set(i),r.uniformMatrix4fv(this.addr,!1,YA),ke(e,i)}}function t0(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function e0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2iv(this.addr,t),ke(e,t)}}function i0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3iv(this.addr,t),ke(e,t)}}function n0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4iv(this.addr,t),ke(e,t)}}function s0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function r0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2uiv(this.addr,t),ke(e,t)}}function a0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3uiv(this.addr,t),ke(e,t)}}function o0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4uiv(this.addr,t),ke(e,t)}}function ko(r){return r.version===0&&(r.compareFunction=mc,r.needsUpdate=!0),r}function l0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=ko(uu):s=Au,e.setTexture2D(t||s,n)}function c0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||pu,n)}function h0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=ko(du):s=gu,e.setTextureCube(t||s,n)}function A0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||fu,n)}function u0(r){switch(r){case 5126:return qm;case 35664:return Wm;case 35665:return Jm;case 35666:return Xm;case 35674:return Zm;case 35675:return $m;case 35676:return jm;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return i0;case 35669:case 35673:return n0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return A0}}function d0(r,t){r.uniform1fv(this.addr,t)}function f0(r,t){let e=fr(t,this.size,2);r.uniform2fv(this.addr,e)}function p0(r,t){let e=fr(t,this.size,3);r.uniform3fv(this.addr,e)}function g0(r,t){let e=fr(t,this.size,4);r.uniform4fv(this.addr,e)}function m0(r,t){let e=fr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function I0(r,t){let e=fr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function E0(r,t){let e=fr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function C0(r,t){r.uniform1iv(this.addr,t)}function _0(r,t){r.uniform2iv(this.addr,t)}function y0(r,t){r.uniform3iv(this.addr,t)}function x0(r,t){r.uniform4iv(this.addr,t)}function v0(r,t){r.uniform1uiv(this.addr,t)}function B0(r,t){r.uniform2uiv(this.addr,t)}function M0(r,t){r.uniform3uiv(this.addr,t)}function S0(r,t){r.uniform4uiv(this.addr,t)}function w0(r,t,e){let i=this.cache,n=t.length,s=Go(e,n);Ge(i,s)||(r.uniform1iv(this.addr,s),ke(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=ko(uu):a=Au;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function b0(r,t,e){let i=this.cache,n=t.length,s=Go(e,n);Ge(i,s)||(r.uniform1iv(this.addr,s),ke(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||pu,s[a])}function T0(r,t,e){let i=this.cache,n=t.length,s=Go(e,n);Ge(i,s)||(r.uniform1iv(this.addr,s),ke(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=ko(du):a=gu;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function R0(r,t,e){let i=this.cache,n=t.length,s=Go(e,n);Ge(i,s)||(r.uniform1iv(this.addr,s),ke(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||fu,s[a])}function D0(r){switch(r){case 5126:return d0;case 35664:return f0;case 35665:return p0;case 35666:return g0;case 35674:return m0;case 35675:return I0;case 35676:return E0;case 5124:case 35670:return C0;case 35667:case 35671:return _0;case 35668:case 35672:return y0;case 35669:case 35673:return x0;case 5125:return v0;case 36294:return B0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return R0}}function JA(r,t){r.seq.push(t),r.map[t.id]=t}function Q0(r,t,e){let i=r.name,n=i.length;for(Bc.lastIndex=0;;){let s=Bc.exec(i),a=Bc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){JA(e,c===void 0?new wc(o,r,t):new bc(o,r,t));break}else{let A=e.map[o];A===void 0&&(A=new Tc(o),JA(e,A)),e=A}}}function XA(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}function L0(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function U0(r){Wt._getMatrix(ZA,Wt.workingColorSpace,r);let t=`mat3( ${ZA.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(r)){case Hs:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function $A(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+L0(r.getShaderSource(t),o)}else return s}function P0(r,t){let e=U0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function G0(r,t){let e=O0[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function k0(){Wt.getLuminanceCoefficients(No);let r=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function z0(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function V0(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Xr(r){return r!==""}function jA(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Rc(r){return r.replace(K0,Y0)}function Y0(r,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rc(e)}function eu(r){return r.replace(q0,W0)}function W0(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function iu(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function X0(r){return J0[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function $0(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Z0[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}function tI(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":j0[r.combine]||"ENVMAP_BLENDING_NONE"}function eI(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=X0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$0(e),A=tI(e),u=H0(e),f=z0(s),d=n.createProgram(),p,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xr).join(`
`),g.length>0&&(g+=`
`)):(p=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),g=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+A:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?G0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,P0("linearToOutputTexel",e.outputColorSpace),k0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=Rc(a),a=jA(a,e),a=tu(a,e),o=Rc(o),o=jA(o,e),o=tu(o,e),a=eu(a),o=eu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Ar?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ar?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=m+p+a,B=m+g+o,C=XA(n,n.VERTEX_SHADER,E),M=XA(n,n.FRAGMENT_SHADER,B);n.attachShader(d,C),n.attachShader(d,M),e.index0AttributeName!==void 0?n.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(d,0,"position"),n.linkProgram(d);function x(S){if(r.debug.checkShaderErrors){let Q=n.getProgramInfoLog(d)||"",N=n.getShaderInfoLog(C)||"",b=n.getShaderInfoLog(M)||"",F=Q.trim(),P=N.trim(),z=b.trim(),k=!0,$=!0;if(n.getProgramParameter(d,n.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,d,C,M);else{let K=$A(n,C,"vertex"),j=$A(n,M,"fragment");Nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(d,n.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+F+`
`+K+`
`+j)}else F!==""?Lt("WebGLProgram: Program Info Log:",F):(P===""||z==="")&&($=!1);$&&(S.diagnostics={runnable:k,programLog:F,vertexShader:{log:P,prefix:p},fragmentShader:{log:z,prefix:g}})}n.deleteShader(C),n.deleteShader(M),I=new ur(n,d),_=V0(n,d)}let I;this.getUniforms=function(){return I===void 0&&x(this),I};let _;this.getAttributes=function(){return _===void 0&&x(this),_};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(d,F0)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N0++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=C,this.fragmentShader=M,this}function nI(r){return r===ui||r===Is||r===Es}function sI(r,t,e,i,n,s){let a=new Qr,o=new Dc,l=new Set,c=[],h=new Map,A=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(I){return l.add(I),I===0?"uv":`uv${I}`}function d(I,_,T,S,Q,N){let b=S.fog,F=Q.geometry,P=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?S.environment:null,z=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,k=t.get(I.envMap||P,z),$=u[I.type],K=i.precision;I.precision!==null&&(K=i.getMaxPrecision(I.precision),K!==I.precision&&Lt("WebGLProgram.getParameters:",I.precision,"not supported, using",K,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,nt=j!==void 0?j.length:0,rt=0;F.morphAttributes.position!==void 0&&(rt=1),F.morphAttributes.normal!==void 0&&(rt=2),F.morphAttributes.color!==void 0&&(rt=3);let Rt,W,mt,yt;if($){let pt=an[$];Rt=pt.vertexShader,W=pt.fragmentShader}else{Rt=I.vertexShader,W=I.fragmentShader;let pt=o.getVertexShaderStage(I),Vt=o.getFragmentShaderStage(I);o.update(I,pt,Vt),mt=pt.id,yt=Vt.id}let bt=r.getRenderTarget(),It=r.state.buffers.depth.getReversed(),Gt=Q.isInstancedMesh===!0,De=Q.isBatchedMesh===!0,Dt=!!I.map,le=!!I.matcap,xe=!!k,Zt=xe&&k.isPMREMTexture===!0,Ve=!!I.aoMap,be=!!I.lightMap,Mi=!!I.bumpMap&&I.wireframe===!1,ve=!!I.normalMap,Ni=!!I.displacementMap,Ke=!!I.emissiveMap,mi=!!I.metalnessMap,Si=!!I.roughnessMap,wi=I.anisotropy>0,L=I.clearcoat>0,bi=I.diffuseRoughness>0,Be=I.dispersion>0,Me=I.retroreflectivity>0,ct=I.iridescence>0,Le=I.sheen>0,Qt=I.transmission>0,Ot=wi&&!!I.anisotropyMap,w=L&&!!I.clearcoatMap,y=L&&!!I.clearcoatNormalMap,O=L&&!!I.clearcoatRoughnessMap,tt=bi&&!!I.diffuseRoughnessMap,Z=ct&&!!I.iridescenceMap,ot=ct&&!!I.iridescenceThicknessMap,ht=Le&&!!I.sheenColorMap,J=Le&&!!I.sheenRoughnessMap,X=!!I.specularMap,lt=!!I.specularColorMap,_t=!!I.specularIntensityMap,R=Qt&&!!I.transmissionMap,q=Qt&&!!I.thicknessMap,et=!!I.gradientMap,st=!!I.alphaMap,dt=I.alphaTest>0,ft=!!I.alphaHash,Ft=!!I.extensions,it=Fi;I.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(it=r.toneMapping);let Ht=Zt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,St={shaderID:$,shaderType:I.type,shaderName:I.name,vertexShader:Rt,fragmentShader:W,defines:I.defines,customVertexShaderID:mt,customFragmentShaderID:yt,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:K,batching:De,batchingColor:De&&Q._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&Q.instanceColor!==null,instancingMorph:Gt&&Q.morphTexture!==null,outputColorSpace:bt===null?r.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:Dt,matcap:le,envMap:xe,envMapMode:xe&&k.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Ht.length-1:null,envMapSize:Zt?Ht[0].width:null,aoMap:Ve,lightMap:be,bumpMap:Mi,normalMap:ve,displacementMap:Ni,emissiveMap:Ke,normalMapObjectSpace:ve&&I.normalMapType===vA,normalMapTangentSpace:ve&&I.normalMapType===pc,packedNormalMap:ve&&I.normalMapType===pc&&nI(I.normalMap.format),metalnessMap:mi,roughnessMap:Si,anisotropy:wi,anisotropyMap:Ot,clearcoat:L,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:bi,diffuseRoughnessMap:tt,dispersion:Be,retroreflection:Me,iridescence:ct,iridescenceMap:Z,iridescenceThicknessMap:ot,sheen:Le,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:X,specularColorMap:lt,specularIntensityMap:_t,transmission:Qt,transmissionMap:R,thicknessMap:q,gradientMap:et,opaque:I.transparent===!1&&I.blending===$s&&I.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:ft,combine:I.combine,mapUv:Dt&&f(I.map.channel),aoMapUv:Ve&&f(I.aoMap.channel),lightMapUv:be&&f(I.lightMap.channel),bumpMapUv:Mi&&f(I.bumpMap.channel),normalMapUv:ve&&f(I.normalMap.channel),displacementMapUv:Ni&&f(I.displacementMap.channel),emissiveMapUv:Ke&&f(I.emissiveMap.channel),metalnessMapUv:mi&&f(I.metalnessMap.channel),roughnessMapUv:Si&&f(I.roughnessMap.channel),anisotropyMapUv:Ot&&f(I.anisotropyMap.channel),clearcoatMapUv:w&&f(I.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(I.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(I.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(I.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(I.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(I.sheenRoughnessMap.channel),specularMapUv:X&&f(I.specularMap.channel),specularColorMapUv:lt&&f(I.specularColorMap.channel),specularIntensityMapUv:_t&&f(I.specularIntensityMap.channel),transmissionMapUv:R&&f(I.transmissionMap.channel),thicknessMapUv:q&&f(I.thicknessMap.channel),alphaMapUv:st&&f(I.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||wi),vertexNormals:!!F.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!F.attributes.uv&&(Dt||st),fog:!!b,useFog:I.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||F.attributes.normal===void 0&&ve===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:It,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:rt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(pt=>pt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:I.dithering,shadowMapEnabled:r.shadowMap.enabled&&T.length>0,shadowMapType:r.shadowMap.type,toneMapping:it,decodeVideoTexture:Dt&&I.map.isVideoTexture===!0&&Wt.getTransfer(I.map.colorSpace)===oe,decodeVideoTextureEmissive:Ke&&I.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(I.emissiveMap.colorSpace)===oe,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===ce,flipSided:I.side===ni,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Ft&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&I.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function p(I){let _=[];if(I.shaderID?_.push(I.shaderID):(_.push(I.customVertexShaderID),_.push(I.customFragmentShaderID)),I.defines!==void 0)for(let T in I.defines)_.push(T),_.push(I.defines[T]);return I.isRawShaderMaterial===!1&&(g(_,I),m(_,I)),_.push(I.customProgramCacheKey),_.join()}function g(I,_){I.push(_.precision),I.push(_.outputColorSpace),I.push(_.envMapMode),I.push(_.envMapPMREM),I.push(_.envMapMaxLod),I.push(_.envMapSize),I.push(_.mapUv),I.push(_.alphaMapUv),I.push(_.lightMapUv),I.push(_.aoMapUv),I.push(_.bumpMapUv),I.push(_.normalMapUv),I.push(_.displacementMapUv),I.push(_.emissiveMapUv),I.push(_.metalnessMapUv),I.push(_.roughnessMapUv),I.push(_.anisotropyMapUv),I.push(_.clearcoatMapUv),I.push(_.clearcoatNormalMapUv),I.push(_.clearcoatRoughnessMapUv),I.push(_.diffuseRoughnessMapUv),I.push(_.iridescenceMapUv),I.push(_.iridescenceThicknessMapUv),I.push(_.sheenColorMapUv),I.push(_.sheenRoughnessMapUv),I.push(_.specularMapUv),I.push(_.specularColorMapUv),I.push(_.specularIntensityMapUv),I.push(_.transmissionMapUv),I.push(_.thicknessMapUv),I.push(_.combine),I.push(_.fogExp2),I.push(_.sizeAttenuation),I.push(_.morphTargetsCount),I.push(_.numSunLights),I.push(_.numDirLights),I.push(_.numPointLights),I.push(_.numSpotLights),I.push(_.numSpotLightMaps),I.push(_.numHemiLights),I.push(_.numRectAreaLights),I.push(_.numSunLightShadows),I.push(_.numDirLightShadows),I.push(_.numPointLightShadows),I.push(_.numSpotLightShadows),I.push(_.numSpotLightShadowsWithMaps),I.push(_.numLightProbeGrids),I.push(_.shadowMapType),I.push(_.toneMapping),I.push(_.numClippingPlanes),I.push(_.numClipIntersection),I.push(_.depthPacking)}function m(I,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),I.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),I.push(a.mask)}function E(I){let _=u[I.type],T;if(_){let S=an[_];T=UA.clone(S.uniforms)}else T=I.uniforms;return T}function B(I,_){let T=h.get(_);return T!==void 0?++T.usedTimes:(T=new eI(r,_,I,n),c.push(T),h.set(_,T)),T}function C(I){if(--I.usedTimes===0){let _=c.indexOf(I);c[_]=c[c.length-1],c.pop(),h.delete(I.cacheKey),I.destroy()}}function M(I){o.remove(I)}function x(){o.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:E,acquireProgram:B,releaseProgram:C,releaseShaderCache:M,programs:c,dispose:x}}function rI(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function aI(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function nu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function su(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,d,p,g,m){let E=r[t];return E===void 0?(E={id:u.id,object:u,geometry:f,material:d,materialVariant:a(u),groupOrder:p,renderOrder:u.renderOrder,z:g,group:m},r[t]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=d,E.materialVariant=a(u),E.groupOrder=p,E.renderOrder=u.renderOrder,E.z=g,E.group=m),t++,E}function l(u,f,d,p,g,m,E){E.reversedDepth===!0&&(g=-g);let B=o(u,f,d,p,g,m);d.transmission>0?i.push(B):d.transparent===!0?n.push(B):e.push(B)}function c(u,f,d,p,g,m){let E=o(u,f,d,p,g,m);d.transmission>0?i.unshift(E):d.transparent===!0?n.unshift(E):e.unshift(E)}function h(u,f){e.length>1&&e.sort(u||aI),i.length>1&&i.sort(f||nu),n.length>1&&n.sort(f||nu)}function A(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:A,sort:h}}function oI(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new su,r.set(i,[a])):n>=s.length?(a=new su,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function lI(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new ne};break;case"SpotLight":e={position:new U,direction:new U,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function cI(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}function AI(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function uI(r){let t=new lI,e=cI(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new U,s=new te,a=new te;function o(c){let h=0,A=0,u=0,f=0,d=0,p=0,g=0,m=0,E=0,B=0,C=0,M=0,x=0,I=0,_=0,T=0;c.sort(AI);for(let Q=0,N=c.length;Q<N;Q++){let b=c[Q],F=b.color,P=b.intensity,z=b.distance,k=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===ui?k=b.shadow.map.texture:k=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=F.r*P,A+=F.g*P,u+=F.b*P;else if(b.isSunLight){let $=t.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let K=b.shadow,j=e.get(b);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[d]=j,i.sunShadowMap[d]=k;let nt=K.getViewportCount();for(let rt=0;rt<nt;rt++)i.sunShadowMatrix[p+rt]=K.getMatrix(rt),i.sunShadowCascade[p+rt]=K._cascadeData[rt];p+=nt,d++}i.sun[f]=$,f++}else if(b.isDirectionalLight){let $=t.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let K=b.shadow,j=e.get(b);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=k,i.directionalShadowMatrix[g]=b.shadow.matrix,M++}i.directional[g]=$,g++}else if(b.isSpotLight){let $=t.get(b);$.position.setFromMatrixPosition(b.matrixWorld),$.color.copy(F).multiplyScalar(P),$.distance=z,$.coneCos=Math.cos(b.angle),$.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),$.decay=b.decay,i.spot[E]=$;let K=b.shadow;if(b.map&&(i.spotLightMap[_]=b.map,_++,K.updateMatrices(b),b.castShadow&&T++),i.spotLightMatrix[E]=K.matrix,b.castShadow){let j=e.get(b);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,i.spotShadow[E]=j,i.spotShadowMap[E]=k,I++}E++}else if(b.isRectAreaLight){let $=t.get(b);$.color.copy(F).multiplyScalar(P),$.halfWidth.set(b.width*.5,0,0),$.halfHeight.set(0,b.height*.5,0),i.rectArea[B]=$,B++}else if(b.isPointLight){let $=t.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),$.distance=b.distance,$.decay=b.decay,b.castShadow){let K=b.shadow,j=e.get(b);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=b.shadow.matrix,x++}i.point[m]=$,m++}else if(b.isHemisphereLight){let $=t.get(b);$.skyColor.copy(b.color).multiplyScalar(P),$.groundColor.copy(b.groundColor).multiplyScalar(P),i.hemi[C]=$,C++}}B>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=A,i.ambient[2]=u;let S=i.hash;(S.sunLength!==f||S.directionalLength!==g||S.pointLength!==m||S.spotLength!==E||S.rectAreaLength!==B||S.hemiLength!==C||S.numSunShadows!==d||S.numDirectionalShadows!==M||S.numPointShadows!==x||S.numSpotShadows!==I||S.numSpotMaps!==_)&&(i.sun.length=f,i.directional.length=g,i.spot.length=E,i.rectArea.length=B,i.point.length=m,i.hemi.length=C,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,S.sunLength=f,S.directionalLength=g,S.pointLength=m,S.spotLength=E,S.rectAreaLength=B,S.hemiLength=C,S.numSunShadows=d,S.numDirectionalShadows=M,S.numPointShadows=x,S.numSpotShadows=I,S.numSpotMaps=_,i.version=hI++)}function l(c,h){let A=0,u=0,f=0,d=0,p=0,g=0,m=h.matrixWorldInverse;for(let E=0,B=c.length;E<B;E++){let C=c[E];if(C.isSunLight){let M=i.sun[A];M.direction.setFromMatrixPosition(C.matrixWorld),M.direction.transformDirection(m),A++}else if(C.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(C.matrixWorld),n.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),u++}else if(C.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(C.matrixWorld),n.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),d++}else if(C.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(C.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(C.width*.5,0,0),M.halfHeight.set(0,C.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),p++}else if(C.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(m),f++}else if(C.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(C.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function ru(r){let t=new uI(r),e=[],i=[],n=[];function s(A){h.camera=A,e.length=0,i.length=0,n.length=0}function a(A){A.isLightProbeGrid?n.push(A):e.push(A)}function o(A){i.push(A)}function l(){t.setup(e),n.sort((A,u)=>A.priority-u.priority||A.id-u.id)}function c(A){t.setupView(e,A)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dI(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new ru(r),t.set(n,[o])):s>=a.length?(o=new ru(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function II(r,t,e){let i=new zi,n=new kt,s=new kt,a=new Kt,o=new to,l=new eo,c={},h=e.maxTextureSize,A={[Pn]:ni,[ni]:Pn,[ce]:ce},u=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:fI,fragmentShader:pI}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new Pe;d.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new se(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let m=this.type;this.render=function(x,I,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;this.type===nA&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let T=r.getRenderTarget(),S=r.getActiveCubeFace(),Q=r.getActiveMipmapLevel(),N=r.state;N.setBlending(hs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let b=m!==this.type;b&&I.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(P=>P.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,P=x.length;F<P;F++){let z=x[F],k=z.shadow;if(k===void 0){Lt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let $=k.getFrameExtents();n.multiply($),s.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/$.x),n.x=s.x*$.x,k.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/$.y),n.y=s.y*$.y,k.mapSize.y=s.y));let K=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||b===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Zs){if(z.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ze(n.x,n.y,{format:ui,type:Se,minFilter:de,magFilter:de,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Qi(n.x,n.y,_e),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ie,k.map.depthTexture.magFilter=ie}else z.isPointLight?(k.map=new Zr(n.x),k.map.depthTexture=new Or(n.x,Ai)):(k.map=new ze(n.x,n.y),k.map.depthTexture=new Qi(n.x,n.y,Ai)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Zi,this.type===zr?(k.map.depthTexture.compareFunction=K?gc:qr,k.map.depthTexture.minFilter=de,k.map.depthTexture.magFilter=de):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ie,k.map.depthTexture.magFilter=ie);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,_);let nt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:_.layers;for(let rt=0;rt<j;rt++){let Rt=k.getCamera(rt);if(z.isPointLight){let W=k.camera,mt=k.matrix,yt=z.distance||W.far;yt!==W.far&&(W.far=yt,W.updateProjectionMatrix()),Jr.setFromMatrixPosition(z.matrixWorld),W.position.copy(Jr),Mc.copy(W.position),Mc.add(gI[rt]),W.up.copy(mI[rt]),W.lookAt(Mc),W.updateMatrixWorld(),mt.makeTranslation(-Jr.x,-Jr.y,-Jr.z),au.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(au,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,rt),r.clear();else{rt===0&&(r.setRenderTarget(k.map),r.clear());let W=k.getViewport(rt);a.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),N.viewport(a)}i=k.getFrustum(rt),C(I,_,Rt,z,nt,this.type)}k.isPointLightShadow!==!0&&this.type===Zs&&E(k,_),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(T,S,Q)};function E(x,I){let _=t.update(p);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new ze(n.x,n.y,{format:ui,type:Se}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,r.setRenderTarget(x.mapPass),r.clear(),r.renderBufferDirect(I,null,_,u,p,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,r.setRenderTarget(x.map),r.clear(),r.renderBufferDirect(I,null,_,f,p,null)}function B(x,I,_,T){let S=null,Q=_.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(Q!==void 0)S=Q;else if(S=_.isPointLight===!0?l:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=S.uuid,b=I.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let P=F[b];P===void 0&&(P=S.clone(),F[b]=P,I.addEventListener("dispose",M)),S=P}if(S.visible=I.visible,S.wireframe=I.wireframe,T===Zs?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:A[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=r.properties.get(S);N.light=_}return S}function C(x,I,_,T,S,Q){if(x.visible===!1)return;if(x.layers.test(S)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&Q===Zs)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,x.matrixWorld);let F=t.update(x),P=x.material;if(Array.isArray(P)){let z=F.groups;for(let k=0,$=z.length;k<$;k++){let K=z[k],j=P[K.materialIndex];if(j&&j.visible){let nt=B(x,j,T,Q);x.onBeforeShadow(r,x,I,_,F,nt,K),r.renderBufferDirect(_,null,F,nt,x,K),x.onAfterShadow(r,x,I,_,F,nt,K)}}}else if(P.visible){let z=B(x,P,T,Q);x.onBeforeShadow(r,x,I,_,F,z,null),r.renderBufferDirect(_,null,F,z,x,null),x.onAfterShadow(r,x,I,_,F,z,null)}}let b=x.children;for(let F=0,P=b.length;F<P;F++)C(b[F],I,_,T,S,Q)}function M(x){x.target.removeEventListener("dispose",M);for(let _ in c){let T=c[_],S=x.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function EI(r,t){function e(){let R=!1,q=new Kt,et=null,st=new Kt(0,0,0,0);return{setMask:function(dt){et!==dt&&!R&&(r.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){R=dt},setClear:function(dt,ft,Ft,it,Ht){Ht===!0&&(dt*=it,ft*=it,Ft*=it),q.set(dt,ft,Ft,it),st.equals(q)===!1&&(r.clearColor(dt,ft,Ft,it),st.copy(q))},reset:function(){R=!1,et=null,st.set(-1,0,0,0)}}}function i(){let R=!1,q=!1,et=null,st=null,dt=null;return{setReversed:function(ft){if(q!==ft){let Ft=t.get("EXT_clip_control");ft?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),q=ft;let it=dt;dt=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(ft){ft?It(r.DEPTH_TEST):Gt(r.DEPTH_TEST)},setMask:function(ft){et!==ft&&!R&&(r.depthMask(ft),et=ft)},setFunc:function(ft){if(q&&(ft=NA[ft]),st!==ft){switch(ft){case Pa:r.depthFunc(r.NEVER);break;case Oa:r.depthFunc(r.ALWAYS);break;case Ga:r.depthFunc(r.LESS);break;case ks:r.depthFunc(r.LEQUAL);break;case ka:r.depthFunc(r.EQUAL);break;case Ha:r.depthFunc(r.GEQUAL);break;case za:r.depthFunc(r.GREATER);break;case Va:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}st=ft}},setLocked:function(ft){R=ft},setClear:function(ft){dt!==ft&&(dt=ft,q&&(ft=1-ft),r.clearDepth(ft))},reset:function(){R=!1,et=null,st=null,dt=null,q=!1}}}function n(){let R=!1,q=null,et=null,st=null,dt=null,ft=null,Ft=null,it=null,Ht=null;return{setTest:function(St){R||(St?It(r.STENCIL_TEST):Gt(r.STENCIL_TEST))},setMask:function(St){q!==St&&!R&&(r.stencilMask(St),q=St)},setFunc:function(St,pt,Vt){(et!==St||st!==pt||dt!==Vt)&&(r.stencilFunc(St,pt,Vt),et=St,st=pt,dt=Vt)},setOp:function(St,pt,Vt){(ft!==St||Ft!==pt||it!==Vt)&&(r.stencilOp(St,pt,Vt),ft=St,Ft=pt,it=Vt)},setLocked:function(St){R=St},setClear:function(St){Ht!==St&&(r.clearStencil(St),Ht=St)},reset:function(){R=!1,q=null,et=null,st=null,dt=null,ft=null,Ft=null,it=null,Ht=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},A={},u={},f=new WeakMap,d=[],p=null,g=!1,m=null,E=null,B=null,C=null,M=null,x=null,I=null,_=new ne(0,0,0),T=0,S=!1,Q=null,N=null,b=null,F=null,P=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=$>=1):K.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=$>=2);let j=null,nt={},rt=r.getParameter(r.SCISSOR_BOX),Rt=r.getParameter(r.VIEWPORT),W=new Kt().fromArray(rt),mt=new Kt().fromArray(Rt);function yt(R,q,et,st){let dt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(R,ft),r.texParameteri(R,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(R,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ft=0;Ft<et;Ft++)R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY?r.texImage3D(q,0,r.RGBA,1,1,st,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(q+Ft,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return ft}let bt={};bt[r.TEXTURE_2D]=yt(r.TEXTURE_2D,r.TEXTURE_2D,1),bt[r.TEXTURE_CUBE_MAP]=yt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[r.TEXTURE_2D_ARRAY]=yt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),bt[r.TEXTURE_3D]=yt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),It(r.DEPTH_TEST),a.setFunc(ks),ve(!1),Ni(Zl),It(r.CULL_FACE),be(hs);function It(R){h[R]!==!0&&(r.enable(R),h[R]=!0)}function Gt(R){h[R]!==!1&&(r.disable(R),h[R]=!1)}function De(R,q){return R===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===q&&u[r.READ_FRAMEBUFFER]===q?!1:(r.bindFramebuffer(r.FRAMEBUFFER,q),u[r.DRAW_FRAMEBUFFER]=q,u[r.READ_FRAMEBUFFER]=q,!0):u[R]===q?!1:(r.bindFramebuffer(R,q),u[R]=q,!0)}function Dt(R){return R===r.FRAMEBUFFER&&(R=r.DRAW_FRAMEBUFFER),u[R]||null}function le(R,q){let et=d,st=!1;if(R){et=f.get(q),et===void 0&&(et=[],f.set(q,et));let dt=R.textures;if(et.length!==dt.length||et[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Ft=dt.length;ft<Ft;ft++)et[ft]=r.COLOR_ATTACHMENT0+ft;et.length=dt.length,st=!0}}else et[0]!==r.BACK&&(et[0]=r.BACK,st=!0);st&&r.drawBuffers(et)}function xe(R){return p!==R?(r.useProgram(R),p=R,!0):!1}let Zt={[As]:r.FUNC_ADD,[sA]:r.FUNC_SUBTRACT,[rA]:r.FUNC_REVERSE_SUBTRACT};Zt[aA]=r.MIN,Zt[oA]=r.MAX;let Ve={[lA]:r.ZERO,[In]:r.ONE,[cA]:r.SRC_COLOR,[ec]:r.SRC_ALPHA,[pA]:r.SRC_ALPHA_SATURATE,[dA]:r.DST_COLOR,[AA]:r.DST_ALPHA,[hA]:r.ONE_MINUS_SRC_COLOR,[us]:r.ONE_MINUS_SRC_ALPHA,[fA]:r.ONE_MINUS_DST_COLOR,[uA]:r.ONE_MINUS_DST_ALPHA,[gA]:r.CONSTANT_COLOR,[mA]:r.ONE_MINUS_CONSTANT_COLOR,[IA]:r.CONSTANT_ALPHA,[EA]:r.ONE_MINUS_CONSTANT_ALPHA};function be(R,q,et,st,dt,ft,Ft,it,Ht,St){if(R===hs){g===!0&&(Gt(r.BLEND),g=!1);return}if(g===!1&&(It(r.BLEND),g=!0),R!==On){if(R!==m||St!==S){if((E!==As||M!==As)&&(r.blendEquation(r.FUNC_ADD),E=As,M=As),St)switch(R){case $s:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $l:r.blendFunc(r.ONE,r.ONE);break;case jl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case tc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Nt("WebGLState: Invalid blending: ",R);break}else switch(R){case $s:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $l:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case jl:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",R);break}B=null,C=null,x=null,I=null,_.set(0,0,0),T=0,m=R,S=St}return}dt=dt||q,ft=ft||et,Ft=Ft||st,(q!==E||dt!==M)&&(r.blendEquationSeparate(Zt[q],Zt[dt]),E=q,M=dt),(et!==B||st!==C||ft!==x||Ft!==I)&&(r.blendFuncSeparate(Ve[et],Ve[st],Ve[ft],Ve[Ft]),B=et,C=st,x=ft,I=Ft),(it.equals(_)===!1||Ht!==T)&&(r.blendColor(it.r,it.g,it.b,Ht),_.copy(it),T=Ht),m=R,S=!1}function Mi(R,q){R.side===ce?Gt(r.CULL_FACE):It(r.CULL_FACE);let et=R.side===ni;q&&(et=!et),ve(et),R.blending===$s&&R.transparent===!1?be(hs):be(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),s.setMask(R.colorWrite);let st=R.stencilWrite;o.setTest(st),st&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),mi(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?It(r.SAMPLE_ALPHA_TO_COVERAGE):Gt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ve(R){Q!==R&&(R?r.frontFace(r.CW):r.frontFace(r.CCW),Q=R)}function Ni(R){R!==eA?(It(r.CULL_FACE),R!==N&&(R===Zl?r.cullFace(r.BACK):R===iA?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Gt(r.CULL_FACE),N=R}function Ke(R){R!==b&&(k&&r.lineWidth(R),b=R)}function mi(R,q,et){R?(It(r.POLYGON_OFFSET_FILL),(F!==q||P!==et)&&(F=q,P=et,a.getReversed()&&(q=-q,et=-et),r.polygonOffset(q,et))):Gt(r.POLYGON_OFFSET_FILL)}function Si(R){R?It(r.SCISSOR_TEST):Gt(r.SCISSOR_TEST)}function wi(R){R===void 0&&(R=r.TEXTURE0+z-1),j!==R&&(r.activeTexture(R),j=R)}function L(R,q,et){et===void 0&&(j===null?et=r.TEXTURE0+z-1:et=j);let st=nt[et];st===void 0&&(st={type:void 0,texture:void 0},nt[et]=st),(st.type!==R||st.texture!==q)&&(j!==et&&(r.activeTexture(et),j=et),r.bindTexture(R,q||bt[R]),st.type=R,st.texture=q)}function bi(){let R=nt[j];R!==void 0&&R.type!==void 0&&(r.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Be(){try{r.compressedTexImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function Me(){try{r.compressedTexImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function ct(){try{r.texSubImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function Le(){try{r.texSubImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function Qt(){try{r.compressedTexSubImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function Ot(){try{r.compressedTexSubImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function w(){try{r.texStorage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function y(){try{r.texStorage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function O(){try{r.texImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}function tt(){try{r.texImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}function Z(R){return A[R]!==void 0?A[R]:r.getParameter(R)}function ot(R,q){A[R]!==q&&(r.pixelStorei(R,q),A[R]=q)}function ht(R){W.equals(R)===!1&&(r.scissor(R.x,R.y,R.z,R.w),W.copy(R))}function J(R){mt.equals(R)===!1&&(r.viewport(R.x,R.y,R.z,R.w),mt.copy(R))}function X(R,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let st=et.get(R);st===void 0&&(st=r.getUniformBlockIndex(q,R.name),r.uniformBlockBinding(q,st,st),et.set(R,st))}function lt(R,q,et){let dt=c.get(q).get(R);l[dt]!==et&&(r.bindBufferBase(r.UNIFORM_BUFFER,dt,et),l[dt]=et)}function _t(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},A={},j=null,nt={},u={},l={},f=new WeakMap,d=[],p=null,g=!1,m=null,E=null,B=null,C=null,M=null,x=null,I=null,_=new ne(0,0,0),T=0,S=!1,Q=null,N=null,b=null,F=null,P=null,W.set(0,0,r.canvas.width,r.canvas.height),mt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:It,disable:Gt,bindFramebuffer:De,getBoundFramebuffer:Dt,drawBuffers:le,useProgram:xe,setBlending:be,setMaterial:Mi,setFlipSided:ve,setCullFace:Ni,setLineWidth:Ke,setPolygonOffset:mi,setScissorTest:Si,activeTexture:wi,bindTexture:L,unbindTexture:bi,compressedTexImage2D:Be,compressedTexImage3D:Me,texImage2D:O,texImage3D:tt,pixelStorei:ot,getParameter:Z,updateUBOMapping:X,uniformBlockBinding:lt,texStorage2D:w,texStorage3D:y,texSubImage2D:ct,texSubImage3D:Le,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Ot,scissor:ht,viewport:J,reset:_t}}function CI(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,A=new Set,u,f=new WeakMap,d=new Set,p=new FinalizationRegistry(w=>d.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return g?new OffscreenCanvas(w,y):Rr("canvas")}function E(w,y,O){let tt=1,Z=Ot(w);if((Z.width>O||Z.height>O)&&(tt=O/Math.max(Z.width,Z.height)),tt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ot=Math.floor(tt*Z.width),ht=Math.floor(tt*Z.height);u===void 0&&(u=m(ot,ht));let J=y?m(ot,ht):u;return J.width=ot,J.height=ht,J.getContext("2d").drawImage(w,0,0,ot,ht),Lt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ot+"x"+ht+")."),J}else return"data"in w&&Lt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function B(w){return w.type===_e&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function C(w){r.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(w,y,O,tt,Z,ot=!1){if(w!==null){if(r[w]!==void 0)return r[w];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ht;tt&&(ht=t.get("EXT_texture_norm16"),ht||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===r.RED&&(O===r.FLOAT&&(J=r.R32F),O===r.HALF_FLOAT&&(J=r.R16F),O===r.UNSIGNED_BYTE&&(J=r.R8),O===r.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),O===r.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),y===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(J=r.R8UI),O===r.UNSIGNED_SHORT&&(J=r.R16UI),O===r.UNSIGNED_INT&&(J=r.R32UI),O===r.BYTE&&(J=r.R8I),O===r.SHORT&&(J=r.R16I),O===r.INT&&(J=r.R32I)),y===r.RG&&(O===r.FLOAT&&(J=r.RG32F),O===r.HALF_FLOAT&&(J=r.RG16F),O===r.UNSIGNED_BYTE&&(J=r.RG8),O===r.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),O===r.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(J=r.RG8UI),O===r.UNSIGNED_SHORT&&(J=r.RG16UI),O===r.UNSIGNED_INT&&(J=r.RG32UI),O===r.BYTE&&(J=r.RG8I),O===r.SHORT&&(J=r.RG16I),O===r.INT&&(J=r.RG32I)),y===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(J=r.RGB8UI),O===r.UNSIGNED_SHORT&&(J=r.RGB16UI),O===r.UNSIGNED_INT&&(J=r.RGB32UI),O===r.BYTE&&(J=r.RGB8I),O===r.SHORT&&(J=r.RGB16I),O===r.INT&&(J=r.RGB32I)),y===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),O===r.UNSIGNED_INT&&(J=r.RGBA32UI),O===r.BYTE&&(J=r.RGBA8I),O===r.SHORT&&(J=r.RGBA16I),O===r.INT&&(J=r.RGBA32I)),y===r.RGB&&(O===r.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),O===r.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),O===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),y===r.RGBA){let X=ot?Hs:Wt.getTransfer(Z);O===r.FLOAT&&(J=r.RGBA32F),O===r.HALF_FLOAT&&(J=r.RGBA16F),O===r.UNSIGNED_BYTE&&(J=X===oe?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),O===r.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),O===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function I(w,y){let O;return w?y===null||y===Ai||y===ds?O=r.DEPTH24_STENCIL8:y===_e?O=r.DEPTH32F_STENCIL8:y===En&&(O=r.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ai||y===ds?O=r.DEPTH_COMPONENT24:y===_e?O=r.DEPTH_COMPONENT32F:y===En&&(O=r.DEPTH_COMPONENT16),O}function _(w,y){return B(w)===!0||w.isFramebufferTexture&&w.minFilter!==ie&&w.minFilter!==de?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function T(w){let y=new WeakRef(w);i.get(w).__ref=y,d.add(y),p.register(w,y,y)}function S(w){let y=i.get(w).__ref;y!==void 0&&(d.delete(y),p.unregister(y))}function Q(w){b(w.target)}function N(w){F(w.target)}function b(w){w.removeEventListener("dispose",Q),S(w),z(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&A.delete(w)}function F(w){w.removeEventListener("dispose",N),S(w),$(w)}function P(){for(let w of d){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):b(y))}d.clear(),A.clear()}function z(w){let y=i.get(w);if(y.__webglInit===void 0)return;let O=w.source,tt=f.get(O);if(tt){let Z=tt[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&k(w),Object.keys(tt).length===0&&f.delete(O)}i.remove(w)}function k(w){let y=i.get(w);r.deleteTexture(y.__webglTexture);let O=w.source,tt=f.get(O);delete tt[y.__cacheKey],a.memory.textures--}function $(w){let y=i.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w&&b(O),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let ot=0;ot<y.__webglFramebuffer[Z].length;ot++)r.deleteFramebuffer(y.__webglFramebuffer[Z][ot]);else r.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)r.deleteFramebuffer(y.__webglFramebuffer[Z]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let tt=w.textures;for(let Z=0,ot=tt.length;Z<ot;Z++){let ht=i.get(tt[Z]);ht.__webglTexture&&(r.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(tt[Z])}i.remove(w)}let K=0;function j(){K=0}function nt(){return K}function rt(w){K=w}function Rt(){let w=K;return w>=n.maxTextures&&Lt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+n.maxTextures),K+=1,w}function W(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function mt(w,y){let O=i.get(w);if(w.isVideoTexture&&Le(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let tt=w.image;if(tt===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(O,w,y);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+y)}function yt(w,y){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){be(O,w,y);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+y)}function bt(w,y){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){be(O,w,y);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+y)}function It(w,y){let O=i.get(w);if(w.version>0&&O.__version!==w.version){Mi(O,w,y);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+y)}let Gt={[Dn]:r.REPEAT,[Ci]:r.CLAMP_TO_EDGE,[Ka]:r.MIRRORED_REPEAT},De={[ie]:r.NEAREST,[js]:r.NEAREST_MIPMAP_NEAREST,[Ac]:r.NEAREST_MIPMAP_LINEAR,[de]:r.LINEAR,[yA]:r.LINEAR_MIPMAP_NEAREST,[hi]:r.LINEAR_MIPMAP_LINEAR},Dt={[MA]:r.NEVER,[mc]:r.ALWAYS,[SA]:r.LESS,[qr]:r.LEQUAL,[wA]:r.EQUAL,[gc]:r.GEQUAL,[bA]:r.GREATER,[TA]:r.NOTEQUAL};function le(w,y){let O=y.magFilter,tt=y.minFilter;if(y.type===_e&&y.format!==Zi&&y.format!==sn&&t.has("OES_texture_float_linear")===!1&&((O!==ie||tt!==ie&&tt!==js)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=ie,tt=tt!==ie&&tt!==de&&y.mipmaps.length>0?js:ie),r.texParameteri(w,r.TEXTURE_WRAP_S,Gt[y.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,Gt[y.wrapT]),(w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY)&&r.texParameteri(w,r.TEXTURE_WRAP_R,Gt[y.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,De[O]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,De[tt]),y.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,Dt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ie||y.minFilter!==Ac&&y.minFilter!==hi||y.type===_e&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(w,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function xe(w,y){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",Q),T(y));let tt=y.source,Z=f.get(tt);Z===void 0&&(Z={},f.set(tt,Z));let ot=W(y);if(ot!==w.__cacheKey){Z[ot]===void 0&&(Z[ot]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[ot].usedTimes++;let ht=Z[w.__cacheKey];ht!==void 0&&(Z[w.__cacheKey].usedTimes--,ht.usedTimes===0&&k(y)),w.__cacheKey=ot,w.__webglTexture=Z[ot].texture}return O}function Zt(w,y,O){return Math.floor(Math.floor(w/O)/y)}function Ve(w,y,O,tt){let ot=w.updateRanges;if(ot.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,O,tt,y.data);else{ot.sort((_t,R)=>_t.start-R.start);let ht=0;for(let _t=1;_t<ot.length;_t++){let R=ot[ht],q=ot[_t],et=R.start+R.count,st=Zt(q.start,y.width,4),dt=Zt(R.start,y.width,4);q.start<=et+1&&st===dt&&Zt(q.start+q.count-1,y.width,4)===st?R.count=Math.max(R.count,q.start+q.count-R.start):(++ht,ot[ht]=q)}ot.length=ht+1;let J=e.getParameter(r.UNPACK_ROW_LENGTH),X=e.getParameter(r.UNPACK_SKIP_PIXELS),lt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let _t=0,R=ot.length;_t<R;_t++){let q=ot[_t],et=Math.floor(q.start/4),st=Math.ceil(q.count/4),dt=et%y.width,ft=Math.floor(et/y.width),Ft=st,it=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(r.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(r.TEXTURE_2D,0,dt,ft,Ft,it,O,tt,y.data)}w.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,J),e.pixelStorei(r.UNPACK_SKIP_PIXELS,X),e.pixelStorei(r.UNPACK_SKIP_ROWS,lt)}}function be(w,y,O){let tt=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=r.TEXTURE_3D);let Z=xe(w,y),ot=y.source;e.bindTexture(tt,w.__webglTexture,r.TEXTURE0+O);let ht=i.get(ot);if(ot.version!==ht.__version||Z===!0){if(e.activeTexture(r.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let it=Wt.getPrimaries(Wt.workingColorSpace),Ht=y.colorSpace===si?null:Wt.getPrimaries(y.colorSpace),St=y.colorSpace===si||it===Ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let X=E(y.image,!1,n.maxTextureSize);X=Qt(y,X);let lt=s.convert(y.format,y.colorSpace),_t=s.convert(y.type),R=x(y.internalFormat,lt,_t,y.normalized,y.colorSpace,y.isVideoTexture);le(tt,y);let q,et=y.mipmaps,st=y.isVideoTexture!==!0,dt=ht.__version===void 0||Z===!0,ft=ot.dataReady,Ft=_(y,X);if(y.isDepthTexture)R=I(y.format===sn,y.type),dt&&(st?e.texStorage2D(r.TEXTURE_2D,1,R,X.width,X.height):e.texImage2D(r.TEXTURE_2D,0,R,X.width,X.height,0,lt,_t,null));else if(y.isDataTexture)if(et.length>0){st&&dt&&e.texStorage2D(r.TEXTURE_2D,Ft,R,et[0].width,et[0].height);for(let it=0,Ht=et.length;it<Ht;it++)q=et[it],st?ft&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,q.width,q.height,lt,_t,q.data):e.texImage2D(r.TEXTURE_2D,it,R,q.width,q.height,0,lt,_t,q.data);y.generateMipmaps=!1}else st?(dt&&e.texStorage2D(r.TEXTURE_2D,Ft,R,X.width,X.height),ft&&Ve(y,X,lt,_t)):e.texImage2D(r.TEXTURE_2D,0,R,X.width,X.height,0,lt,_t,X.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){st&&dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ft,R,et[0].width,et[0].height,X.depth);for(let it=0,Ht=et.length;it<Ht;it++)if(q=et[it],y.format!==ge)if(lt!==null)if(st){if(ft)if(y.layerUpdates.size>0){let St=xc(q.width,q.height,y.format,y.type);for(let pt of y.layerUpdates){let Vt=q.data.subarray(pt*St/q.data.BYTES_PER_ELEMENT,(pt+1)*St/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,pt,q.width,q.height,1,lt,Vt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,X.depth,lt,q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,it,R,q.width,q.height,X.depth,0,q.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ft&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,X.depth,lt,_t,q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,it,R,q.width,q.height,X.depth,0,lt,_t,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(r.TEXTURE_2D,Ft,R,et[0].width,et[0].height);for(let it=0,Ht=et.length;it<Ht;it++)q=et[it],y.format!==ge?lt!==null?st?ft&&e.compressedTexSubImage2D(r.TEXTURE_2D,it,0,0,q.width,q.height,lt,q.data):e.compressedTexImage2D(r.TEXTURE_2D,it,R,q.width,q.height,0,q.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ft&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,q.width,q.height,lt,_t,q.data):e.texImage2D(r.TEXTURE_2D,it,R,q.width,q.height,0,lt,_t,q.data)}else if(y.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ft,R,X.width,X.height,X.depth),ft)if(y.layerUpdates.size>0){let it=xc(X.width,X.height,y.format,y.type);for(let Ht of y.layerUpdates){let St=X.data.subarray(Ht*it/X.data.BYTES_PER_ELEMENT,(Ht+1)*it/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ht,X.width,X.height,1,lt,_t,St)}y.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,lt,_t,X.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,R,X.width,X.height,X.depth,0,lt,_t,X.data);else if(y.isData3DTexture)st?(dt&&e.texStorage3D(r.TEXTURE_3D,Ft,R,X.width,X.height,X.depth),ft&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,lt,_t,X.data)):e.texImage3D(r.TEXTURE_3D,0,R,X.width,X.height,X.depth,0,lt,_t,X.data);else if(y.isFramebufferTexture){if(dt)if(st)e.texStorage2D(r.TEXTURE_2D,Ft,R,X.width,X.height);else{let it=X.width,Ht=X.height;for(let St=0;St<Ft;St++)e.texImage2D(r.TEXTURE_2D,St,R,it,Ht,0,lt,_t,null),it>>=1,Ht>>=1}}else if(y.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let it=r.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==it){it.appendChild(X),A.add(y),it.onpaint=Vt=>{let Qe=Vt.changedElements;for(let Li of A)Qe.includes(Li.image)&&(Li.needsUpdate=!0)},it.requestPaint();return}let Ht;try{Ht=it.getElementImageDefaultSize(X)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;it.requestPaint();return}let St=Math.ceil(Ht.width),pt=Math.ceil(Ht.height);if(St===0||pt===0)return;(dt||w.__width!==St||w.__height!==pt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,St,pt,0,r.RGBA,r.UNSIGNED_BYTE,null),w.__width=St,w.__height=pt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,X,{width:St,height:pt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&dt){let it=Ot(et[0]);e.texStorage2D(r.TEXTURE_2D,Ft,R,it.width,it.height)}for(let it=0,Ht=et.length;it<Ht;it++)q=et[it],st?ft&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,lt,_t,q):e.texImage2D(r.TEXTURE_2D,it,R,lt,_t,q);y.generateMipmaps=!1}else if(st){if(dt){let it=Ot(X);e.texStorage2D(r.TEXTURE_2D,Ft,R,it.width,it.height)}ft&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt,_t,X)}else e.texImage2D(r.TEXTURE_2D,0,R,lt,_t,X);B(y)&&y.mipmapsAutoUpdate===!0&&C(tt),ht.__version=ot.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Mi(w,y,O){if(y.image.length!==6)return;let tt=xe(w,y),Z=y.source;e.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture,r.TEXTURE0+O);let ot=i.get(Z);if(Z.version!==ot.__version||tt===!0){e.activeTexture(r.TEXTURE0+O);let ht=Wt.getPrimaries(Wt.workingColorSpace),J=y.colorSpace===si?null:Wt.getPrimaries(y.colorSpace),X=y.colorSpace===si||ht===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,_t=y.image[0]&&y.image[0].isDataTexture,R=[];for(let pt=0;pt<6;pt++)!lt&&!_t?R[pt]=E(y.image[pt],!0,n.maxCubemapSize):R[pt]=_t?y.image[pt].image:y.image[pt],R[pt]=Qt(y,R[pt]);let q=R[0],et=s.convert(y.format,y.colorSpace),st=s.convert(y.type),dt=x(y.internalFormat,et,st,y.normalized,y.colorSpace),ft=y.isVideoTexture!==!0,Ft=ot.__version===void 0||tt===!0,it=Z.dataReady,Ht=_(y,q);le(r.TEXTURE_CUBE_MAP,y);let St;if(y.isDepthTexture){if(dt=I(y.format===sn,y.type),Ft)if(ft)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,dt,q.width,q.height);else for(let pt=0;pt<6;pt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,q.width,q.height,0,et,st,null)}else if(lt){ft&&Ft&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Ht,dt,q.width,q.height);for(let pt=0;pt<6;pt++){St=R[pt].mipmaps;for(let Vt=0;Vt<St.length;Vt++){let Qe=St[Vt];y.format!==ge?et!==null?ft?it&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,0,0,Qe.width,Qe.height,et,Qe.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,dt,Qe.width,Qe.height,0,Qe.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,0,0,Qe.width,Qe.height,et,st,Qe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,dt,Qe.width,Qe.height,0,et,st,Qe.data)}}}else{if(St=y.mipmaps,ft&&Ft){St.length>0&&Ht++;let pt=Ot(R[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Ht,dt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(_t){ft?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,R[pt].width,R[pt].height,et,st,R[pt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,R[pt].width,R[pt].height,0,et,st,R[pt].data);for(let Vt=0;Vt<St.length;Vt++){let Li=St[Vt].image[pt].image;ft?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,0,0,Li.width,Li.height,et,st,Li.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,dt,Li.width,Li.height,0,et,st,Li.data)}}else{ft?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,st,R[pt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,et,st,R[pt]);for(let Vt=0;Vt<St.length;Vt++){let Qe=St[Vt];ft?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,0,0,et,st,Qe.image[pt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,dt,et,st,Qe.image[pt])}}}B(y)&&y.mipmapsAutoUpdate===!0&&C(r.TEXTURE_CUBE_MAP),ot.__version=Z.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function ve(w,y,O,tt,Z,ot){let ht=s.convert(O.format,O.colorSpace),J=s.convert(O.type),X=x(O.internalFormat,ht,J,O.normalized,O.colorSpace),lt=i.get(y),_t=i.get(O);if(_t.__renderTarget=y,!lt.__hasExternalTextures){let R=Math.max(1,y.width>>ot),q=Math.max(1,y.height>>ot);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?e.texImage3D(Z,ot,X,R,q,y.depth,0,ht,J,null):e.texImage2D(Z,ot,X,R,q,0,ht,J,null)}e.bindFramebuffer(r.FRAMEBUFFER,w),ct(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,Z,_t.__webglTexture,0,Me(y)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,Z,_t.__webglTexture,ot),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ni(w,y,O){if(r.bindRenderbuffer(r.RENDERBUFFER,w),y.depthBuffer){let tt=y.depthTexture,Z=tt&&tt.isDepthTexture?tt.type:null,ot=I(y.stencilBuffer,Z),ht=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ct(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Me(y),ot,y.width,y.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,Me(y),ot,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,ot,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,w)}else{let tt=y.textures;for(let Z=0;Z<tt.length;Z++){let ot=tt[Z],ht=s.convert(ot.format,ot.colorSpace),J=s.convert(ot.type),X=x(ot.internalFormat,ht,J,ot.normalized,ot.colorSpace);ct(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Me(y),X,y.width,y.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,Me(y),X,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,X,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ke(w,y,O){let tt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(y.depthTexture);Z.__renderTarget=y;let ot=tt?y.depthTexture.image[0]:y.depthTexture.image;(!Z.__webglTexture||ot.width!==y.width||ot.height!==y.height)&&(ot.width=y.width,ot.height=y.height,y.depthTexture.needsUpdate=!0),tt?It(y.depthTexture,0):mt(y.depthTexture,0);let ht=Z.__webglTexture,J=Me(y),X=tt?r.TEXTURE_CUBE_MAP_POSITIVE_X+O:r.TEXTURE_2D,lt=y.depthTexture.format===sn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===Zi)ct(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,lt,X,ht,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,lt,X,ht,0);else if(y.depthTexture.format===sn)ct(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,lt,X,ht,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,lt,X,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mi(w){let y=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let tt=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",Z)};tt.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=tt}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let tt=0;tt<6;tt++)Ke(y.__webglFramebuffer[tt],w,tt);else w.texture.mipmaps.length>0?Ke(y.__webglFramebuffer[0],w,0):Ke(y.__webglFramebuffer,w,0);else if(O){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=r.createRenderbuffer(),Ni(y.__webglDepthbuffer[tt],w,!1);else{let Z=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer[tt];r.bindRenderbuffer(r.RENDERBUFFER,ot),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,ot)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Ni(y.__webglDepthbuffer,w,!1);else{let Z=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ot),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,ot)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Si(w,y,O){let tt=i.get(w);y!==void 0&&ve(tt.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&mi(w)}function wi(w){let y=w.texture,O=i.get(w),tt=i.get(y);w.addEventListener("dispose",N),T(w);let Z=w.textures,ot=w.isWebGLCubeRenderTarget===!0,ht=Z.length>1;if(ht||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=y.version,a.memory.textures++),ot){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let X=0;X<y.mipmaps.length;X++)O.__webglFramebuffer[J][X]=r.createFramebuffer()}else O.__webglFramebuffer[J]=r.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)O.__webglFramebuffer[J]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(ht)for(let J=0,X=Z.length;J<X;J++){let lt=i.get(Z[J]);lt.__webglTexture===void 0&&(lt.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&ct(w)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<Z.length;J++){let X=Z[J];O.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let lt=s.convert(X.format,X.colorSpace),_t=s.convert(X.type),R=x(X.internalFormat,lt,_t,X.normalized,X.colorSpace,w.isXRRenderTarget===!0),q=Me(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,q,R,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,O.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),Ni(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ot){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),le(r.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let X=0;X<y.mipmaps.length;X++)ve(O.__webglFramebuffer[J][X],w,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,X);else ve(O.__webglFramebuffer[J],w,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);B(y)?C(r.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,X=Z.length;J<X;J++){let lt=Z[J],_t=i.get(lt),R=r.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(R,_t.__webglTexture),le(R,lt),ve(O.__webglFramebuffer,w,lt,r.COLOR_ATTACHMENT0+J,R,0),B(lt)&&C(R)}e.unbindTexture()}else{let J=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),le(J,y),y.mipmaps.length>0)for(let X=0;X<y.mipmaps.length;X++)ve(O.__webglFramebuffer[X],w,y,r.COLOR_ATTACHMENT0,J,X);else ve(O.__webglFramebuffer,w,y,r.COLOR_ATTACHMENT0,J,0);B(y)?C(J):y.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&mi(w)}function L(w){let y=w.textures;for(let O=0,tt=y.length;O<tt;O++){let Z=y[O];if(B(Z)&&Z.mipmapsAutoUpdate===!0){let ot=M(w),ht=i.get(Z).__webglTexture;e.bindTexture(ot,ht),C(ot),e.unbindTexture()}}}let bi=[];function Be(w){if(w.samples>0){if(ct(w)===!1){let y=w.textures,O=w.width,tt=w.height,Z=r.COLOR_BUFFER_BIT,ot=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=i.get(w),J=y.length>1;if(J)for(let lt=0;lt<y.length;lt++)e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let _t=i.get(y[lt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,_t,0)}r.blitFramebuffer(0,0,O,tt,0,0,O,tt,Z,r.NEAREST),l===!0&&(bi.length=0,bi.push(r.COLOR_ATTACHMENT0+lt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&bi.push(ot),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,bi))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let lt=0;lt<y.length;lt++){e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let _t=i.get(y[lt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.TEXTURE_2D,_t,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function Me(w){return Math.min(n.maxSamples,w.samples)}function ct(w){let y=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(w){let y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function Qt(w,y){let O=w.colorSpace,tt=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==mn&&O!==si&&(Wt.getTransfer(O)===oe?(tt!==ge||Z!==Tt)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",O)),y}function Ot(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=j,this.getTextureUnits=nt,this.setTextureUnits=rt,this.setTexture2D=mt,this.setTexture2DArray=yt,this.setTexture3D=bt,this.setTextureCube=It,this.rebindTextures=Si,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=mi,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ct,this.dispose=P}function _I(r,t){function e(i,n=si){let s,a=Wt.getTransfer(n);if(i===Tt)return r.UNSIGNED_BYTE;if(i===fo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===po)return r.UNSIGNED_SHORT_5_5_5_1;if(i===tr)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===er)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===uc)return r.BYTE;if(i===dc)return r.SHORT;if(i===En)return r.UNSIGNED_SHORT;if(i===uo)return r.INT;if(i===Ai)return r.UNSIGNED_INT;if(i===_e)return r.FLOAT;if(i===Se)return r.HALF_FLOAT;if(i===fc)return r.ALPHA;if(i===fs)return r.RGB;if(i===ge)return r.RGBA;if(i===Zi)return r.DEPTH_COMPONENT;if(i===sn)return r.DEPTH_STENCIL;if(i===Vi)return r.RED;if(i===go)return r.RED_INTEGER;if(i===ui)return r.RG;if(i===mo)return r.RG_INTEGER;if(i===Io)return r.RGBA_INTEGER;if(i===kn||i===Cn||i===Yr||i===_n)if(a===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===kn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_n)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===kn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_n)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ir||i===Eo||i===Hn||i===ps)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ir)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hn)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ps)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nr||i===gs||i===ms||i===sr||i===rr||i===Is||i===ar)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nr||i===gs)return a===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ms)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===sr)return s.COMPRESSED_R11_EAC;if(i===rr)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Is)return s.COMPRESSED_RG11_EAC;if(i===ar)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yn||i===Co||i===_o||i===yo||i===zn||i===xo||i===vo||i===Bo||i===Mo||i===So||i===wo||i===bo||i===To||i===Ro)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===yn)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Co)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_o)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zn)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===So)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===To)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ro)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vn||i===Do||i===or)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Vn)return a===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Do)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===or)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lr||i===cr||i===Es||i===hr)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===lr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Es)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}function BI(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Cc(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,E,B,C){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),A(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,C)):m.isMeshMatcapMaterial?(s(g,m),d(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),p(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,E,B):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ni&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ni&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let E=t.get(m),B=E.envMap,C=E.envMapRotation;B&&(g.envMap.value=B,g.envMapRotation.value.setFromMatrix4(vI.makeRotationFromEuler(C)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,B){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=B*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function A(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,E){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ni&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function p(g,m){let E=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function MI(r,t,e,i){let n={},s={};function a(E,B){let C=B.program;i.uniformBlockBinding(E,C,n[E.id])}function o(E,B){let C=n[E.id];C===void 0&&(d(E),C=l(E),n[E.id]=C,E.addEventListener("dispose",g));let M=B.program;i.updateUBOMapping(E,M);let x=t.render.frame;s[E.id]!==x&&(c(E),s[E.id]=x)}function l(E){let B=r.createBuffer(),C=E.__size,M=E.usage;return r.bindBuffer(r.UNIFORM_BUFFER,B),r.bufferData(r.UNIFORM_BUFFER,C,M),r.bindBuffer(r.UNIFORM_BUFFER,null),B}function c(E){let B=n[E.id],C=E.uniforms,M=E.__cache;r.bindBuffer(r.UNIFORM_BUFFER,B);for(let x=0,I=C.length;x<I;x++){let _=C[x];if(Array.isArray(_))for(let T=0,S=_.length;T<S;T++)h(_[T],x,T,M);else h(_,x,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(E,B,C,M){if(u(E,B,C,M)===!0){let x=E.__offset,I=E.value;if(Array.isArray(I)){let _=0;for(let T=0;T<I.length;T++){let S=I[T],Q=p(S,!0);A(S,E.__data,_),_+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else A(I,E.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,x,E.__data)}}function A(E,B,C){typeof E=="number"||typeof E=="boolean"?B[C]=E:E.isMatrix3?(B[C]=E.elements[0],B[C+1]=E.elements[1],B[C+2]=E.elements[2],B[C+3]=0,B[C+4]=E.elements[3],B[C+5]=E.elements[4],B[C+6]=E.elements[5],B[C+7]=0,B[C+8]=E.elements[6],B[C+9]=E.elements[7],B[C+10]=E.elements[8],B[C+11]=0):ArrayBuffer.isView(E)?B.set(E.subarray(0,B.length-C),C):E.toArray(B,C)}function u(E,B,C,M){let x=E.value,I=B+"_"+C;if(Array.isArray(x)){M[I]===void 0&&(M[I]=[]);let _=M[I],T=!1;for(let S=0;S<x.length;S++)f(x[S],_,S)===!0&&(T=!0);return T}return f(x,M,I)}function f(E,B,C){if(B[C]===void 0)return typeof E=="number"||typeof E=="boolean"?B[C]=E:ArrayBuffer.isView(E)?B[C]=E.slice():B[C]=E.clone(),!0;{let M=B[C];if(typeof E=="number"||typeof E=="boolean"){if(M!==E)return B[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(M.equals(E)===!1)return M.copy(E),!0}}return!1}function d(E){let B=E.uniforms,C=0,M=16;for(let I=0,_=B.length;I<_;I++){let T=Array.isArray(B[I])?B[I]:[B[I]];for(let S=0,Q=T.length;S<Q;S++){let N=T[S],b=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(B[I])||Array.isArray(N.value),P=C;for(let k=0,$=b.length;k<$;k++){let K=b[k],j=p(K,F),nt=C%M,rt=nt%j.boundary,Rt=nt+rt;C+=rt,Rt!==0&&M-Rt<j.storage&&(C+=M-Rt),k===0&&(P=C),C+=j.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((C-P)/Float32Array.BYTES_PER_ELEMENT),N.__offset=P}}let x=C%M;return x>0&&(C+=M-x),E.__size=C,E.__cache={},this}function p(E,B){let C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=16,C.storage=48):E.isMatrix4?(C.boundary=16,C.storage=64):E.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(C.boundary=16,C.storage=E.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",E),B===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function g(E){let B=E.target;B.removeEventListener("dispose",g),r.deleteBuffer(n[B.id]),delete n[B.id],delete s[B.id]}function m(){for(let E in n)r.deleteBuffer(n[E]);n={},s={}}return{bind:a,update:o,dispose:m}}function wI(){return rn===null&&(rn=new ii(SI,16,16,ui,Se),rn.name="DFG_LUT",rn.minFilter=de,rn.magFilter=de,rn.wrapS=Ci,rn.wrapT=Ci,rn.generateMipmaps=!1,rn.needsUpdate=!0),rn}var Hf,zf,Vf,Kf,Yf,qf,Wf,Jf,Xf,Zf,$f,jf,tp,ep,ip,np,sp,rp,ap,op,lp,cp,hp,Ap,up,dp,fp,pp,gp,mp,Ip,Ep,Cp,_p,yp,xp,vp,Bp,Mp,Sp,wp,bp,Tp,Rp,Dp,Qp,Fp,Np,Lp,Up,Pp,Op,Gp,kp,Hp,zp,Vp,Kp,Yp,qp,Wp,Jp,Xp,Zp,$p,jp,tg,eg,ig,ng,sg,rg,ag,og,lg,cg,hg,Ag,ug,dg,fg,pg,gg,mg,Ig,Eg,Cg,_g,yg,xg,vg,Bg,Mg,Sg,wg,bg,Tg,Rg,Dg,Qg,Fg,Ng,Lg,Ug,Pg,Og,Gg,kg,Hg,zg,Vg,Kg,Yg,qg,Wg,Jg,Xg,Zg,$g,jg,tm,em,im,nm,sm,rm,am,om,lm,cm,hm,Am,um,dm,fm,pm,gm,mm,Im,Em,Cm,Yt,Zr,Lo,_m,HA,ym,Sc,gt,an,Fo,vm,lu,zA,Tm,Rm,cu,hu,Dm,Qm,Fm,Po,Km,Au,uu,du,fu,pu,gu,VA,KA,YA,qA,WA,wc,bc,Tc,Bc,ur,F0,N0,ZA,O0,No,K0,q0,J0,Z0,j0,iI,Dc,Qc,hI,fI,pI,gI,mI,au,Jr,Mc,yI,xI,Fc,Nc,vI,mu,SI,rn,Oo,Ki=ue(()=>{vc();vc();Hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Qp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Op=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Gp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Mg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jg=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,Xg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tm=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,em=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,im=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,nm=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,sm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,rm=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,am=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,om=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,lm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cm=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,hm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Am=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,um=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,dm=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,fm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,pm=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,gm=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,Im=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Em=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,Cm=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Yt={alphahash_fragment:Hf,alphahash_pars_fragment:zf,alphamap_fragment:Vf,alphamap_pars_fragment:Kf,alphatest_fragment:Yf,alphatest_pars_fragment:qf,aomap_fragment:Wf,aomap_pars_fragment:Jf,batching_pars_vertex:Xf,batching_vertex:Zf,begin_vertex:$f,beginnormal_vertex:jf,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:ip,clipping_planes_fragment:np,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:op,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:Ap,defaultnormal_vertex:up,displacementmap_pars_vertex:dp,displacementmap_vertex:fp,emissivemap_fragment:pp,emissivemap_pars_fragment:gp,colorspace_fragment:mp,colorspace_pars_fragment:Ip,envmap_fragment:Ep,envmap_common_pars_fragment:Cp,envmap_pars_fragment:_p,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Qp,envmap_vertex:xp,fog_vertex:vp,fog_pars_vertex:Bp,fog_fragment:Mp,fog_pars_fragment:Sp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:bp,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Rp,lights_pars_begin:Dp,lights_toon_fragment:Fp,lights_toon_pars_fragment:Np,lights_phong_fragment:Lp,lights_phong_pars_fragment:Up,lights_physical_fragment:Pp,lights_physical_pars_fragment:Op,lights_fragment_begin:Gp,lights_fragment_maps:kp,lights_fragment_end:Hp,lightprobes_pars_fragment:zp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:qp,map_fragment:Wp,map_pars_fragment:Jp,map_particle_fragment:Xp,map_particle_pars_fragment:Zp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:jp,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ig,morphtarget_pars_vertex:ng,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:ag,normal_pars_fragment:og,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:gg,premultiplied_alpha_fragment:mg,project_vertex:Ig,dithering_fragment:Eg,dithering_pars_fragment:Cg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:vg,shadowmap_vertex:Bg,shadowmask_pars_fragment:Mg,skinbase_vertex:Sg,skinning_pars_vertex:wg,skinning_vertex:bg,skinnormal_vertex:Tg,specularmap_fragment:Rg,specularmap_pars_fragment:Dg,tonemapping_fragment:Qg,tonemapping_pars_fragment:Fg,transmission_fragment:Ng,transmission_pars_fragment:Lg,uv_pars_fragment:Ug,uv_pars_vertex:Pg,uv_vertex:Og,worldpos_vertex:Gg,background_vert:kg,background_frag:Hg,backgroundCube_vert:zg,backgroundCube_frag:Vg,cube_vert:Kg,cube_frag:Yg,depth_vert:qg,depth_frag:Wg,distance_vert:Jg,distance_frag:Xg,equirect_vert:Zg,equirect_frag:$g,linedashed_vert:jg,linedashed_frag:tm,meshbasic_vert:em,meshbasic_frag:im,meshlambert_vert:nm,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:lm,meshphong_vert:cm,meshphong_frag:hm,meshphysical_vert:Am,meshphysical_frag:um,meshtoon_vert:dm,meshtoon_frag:fm,points_vert:pm,points_frag:gm,shadow_vert:mm,shadow_frag:Im,sprite_vert:Em,sprite_frag:Cm},Zr=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Pr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ws(5,5,5),s=new _i({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:hs});s.uniforms.tEquirect.value=e;let a=new se(n,s),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=de),new Xs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Lo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new se(new Ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===nn||t.mapping===Gn?(this._cubemapMaterial===null&&(this._cubemapMaterial=kA(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=GA(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kA(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=GA(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};_m=256,HA=256,ym=512,Sc=class{constructor(t){this._cubeMapGenerator=new Lo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Qo(6/s),16),_m),o=Math.min(2*a,HA),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Uo(a,!1,!1),i.texture.minFilter=de);let A=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=xm());let u=this._blurMaterial.uniforms;return u.envMap.value=A.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(A.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===nn||t.mapping===Gn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Qo(n),HA),ym);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uo(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};gt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},an={basic:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:$e([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:$e([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:$e([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:$e([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:$e([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:$e([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:$e([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:$e([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:$e([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:$e([gt.lights,gt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};an.physical={uniforms:$e([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};Fo={r:0,b:0,g:0},vm=new te,lu=new Pt;lu.set(-1,0,0,0,1,0,0,0,1);zA=256,Tm=3,Rm=20,cu=256,hu=16,Dm=3,Qm=new U,Fm=new ne,Po=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=Qm}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let A=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(Fm));let g=new Xs(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=A,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=d,t.background=p,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zA,Qo(t))}_fromTexture(t,e){t.mapping===nn||t.mapping===Gn?this._setSize(t.image.length===0?zA:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Uo(t,!1,!1),i=Math.log2(t)-Tm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Nm(),this._integrationMaterial=Lm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/hu);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-Dm)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(cu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Um());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};Km={[nc]:"LINEAR_TONE_MAPPING",[sc]:"REINHARD_TONE_MAPPING",[rc]:"CINEON_TONE_MAPPING",[ac]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[cc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};Au=new Ye,uu=new Qi(1,1),du=new Or(1),fu=new Dr,pu=new Ks,gu=new Pr,VA=[],KA=[],YA=new Float32Array(16),qA=new Float32Array(9),WA=new Float32Array(4);wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=u0(e.type)}},bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D0(e.type)}},Tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},Bc=/(\w+)(\])?(\[|\.)?/g;ur=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Q0(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};F0=37297,N0=0;ZA=new Pt;O0={[nc]:"Linear",[sc]:"Reinhard",[rc]:"Cineon",[ac]:"ACESFilmic",[lc]:"AgX",[cc]:"Neutral",[oc]:"Custom"};No=new U;K0=/^[ \t]*#include +<([\w\d./]+)>/gm;q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;J0={[zr]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};Z0={[Gn]:"ENVMAP_MODE_REFRACTION"};j0={[ic]:"ENVMAP_BLENDING_MULTIPLY",[CA]:"ENVMAP_BLENDING_MIX",[_A]:"ENVMAP_BLENDING_ADD"};iI=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qc(t),e.set(t,i)),i}},Qc=class{constructor(t){this.id=iI++,this.code=t,this.usedTimes=0}};hI=0;fI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pI=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gI=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],mI=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],au=new te,Jr=new U,Mc=new U;yI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xI=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _i({vertexShader:yI,fragmentShader:xI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new kr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends $i{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,A=null,u=null,f=null,d=null,p=typeof XRWebGLBinding<"u",g=new Fc,m={},E=e.getContextAttributes(),B=null,C=null,M=[],x=[],I=new kt,_=null,T=null,S=new ti;S.viewport=new Kt;let Q=new ti;Q.viewport=new Kt;let N=[S,Q],b=new Ao,F=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let mt=M[W];return mt===void 0&&(mt=new Ys,M[W]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(W){let mt=M[W];return mt===void 0&&(mt=new Ys,M[W]=mt),mt.getGripSpace()},this.getHand=function(W){let mt=M[W];return mt===void 0&&(mt=new Ys,M[W]=mt),mt.getHandSpace()};function z(W){let mt=x.indexOf(W.inputSource);if(mt===-1)return;let yt=M[mt];yt!==void 0&&(yt.update(W.inputSource,W.frame,c||a),yt.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",$);for(let W=0;W<M.length;W++){let mt=x[W];mt!==null&&(x[W]=null,M[W].disconnect(mt))}F=null,P=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(B),f=null,u=null,A=null,n=null,C=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(I.width,I.height,!1),T!==null){let W=T.camera;W.fov=T.fov,W.zoom=T.zoom,W.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return A===null&&p&&(A=new XRWebGLBinding(n,e)),A},this.getFrame=function(){return d},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(B=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",k),n.addEventListener("inputsourceschange",$),E.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(I),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,bt=null,It=null;E.depth&&(It=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=E.stencil?sn:Zi,bt=E.stencil?ds:Ai);let Gt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:s};A=this.getBinding(),u=A.createProjectionLayer(Gt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new ze(u.textureWidth,u.textureHeight,{format:ge,type:Tt,depthTexture:new Qi(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new ze(f.framebufferWidth,f.framebufferHeight,{format:ge,type:Tt,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Rt.setContext(n),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(W){for(let mt=0;mt<W.removed.length;mt++){let yt=W.removed[mt],bt=x.indexOf(yt);bt>=0&&(x[bt]=null,M[bt].disconnect(yt))}for(let mt=0;mt<W.added.length;mt++){let yt=W.added[mt],bt=x.indexOf(yt);if(bt===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=x.length){x.push(yt),bt=Gt;break}else if(x[Gt]===null){x[Gt]=yt,bt=Gt;break}if(bt===-1)break}let It=M[bt];It&&It.connect(yt)}}function K(W,mt){mt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(mt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let mt=W.near,yt=W.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),b.near=Q.near=S.near=mt,b.far=Q.far=S.far=yt,(F!==b.near||P!==b.far)&&(n.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,P=b.far),b.layers.mask=W.layers.mask|6,S.layers.mask=b.layers.mask&-5,Q.layers.mask=b.layers.mask&-3;let bt=W.parent,It=b.cameras;K(b,bt);for(let Gt=0;Gt<It.length;Gt++)K(It[Gt],bt);b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrixInverse.copy(S.projectionMatrixInverse),T===null&&W.isPerspectiveCamera&&(T={camera:W,fov:W.fov,zoom:W.zoom}),j(W,b,bt)};function j(W,mt,yt){yt===null?W.matrix.copy(mt.matrixWorld):(W.matrix.copy(yt.matrixWorld),W.matrix.invert(),W.matrix.multiply(mt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(mt.projectionMatrix),W.projectionMatrixInverse.copy(mt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=qa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)},this.getCameraTexture=function(W){return m[W]};let nt=null;function rt(W,mt){if(h=mt.getViewerPose(c||a),d=mt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let bt=!1;yt.length!==b.cameras.length&&(b.cameras.length=0,bt=!0);for(let Dt=0;Dt<yt.length;Dt++){let le=yt[Dt],xe=null;if(f!==null)xe=f.getViewport(le);else{let Ve=A.getViewSubImage(u,le);xe=Ve.viewport,Dt===0&&(t.setRenderTargetTextures(C,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(C))}let Zt=N[Dt];Zt===void 0&&(Zt=new ti,Zt.layers.enable(Dt),Zt.viewport=new Kt,N[Dt]=Zt),Zt.matrix.fromArray(le.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(le.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(xe.x,xe.y,xe.width,xe.height),Dt===0&&(b.matrix.copy(Zt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),bt===!0&&b.cameras.push(Zt)}let It=n.enabledFeatures;if(It&&It.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&p){A=i.getBinding();let Dt=A.getDepthInformation(yt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,n.renderState)}if(It&&It.includes("camera-access")&&p){t.state.unbindTexture(),A=i.getBinding();for(let Dt=0;Dt<yt.length;Dt++){let le=yt[Dt].camera;if(le){let xe=m[le];xe||(xe=new Gr,m[le]=xe);let Zt=A.getCameraImage(le);xe.sourceTexture=Zt}}}}for(let yt=0;yt<M.length;yt++){let bt=x[yt],It=M[yt];bt!==null&&It!==void 0&&It.update(bt,mt,c||a)}nt&&nt(W,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),d=null}let Rt=new ou;Rt.setAnimationLoop(rt),this.setAnimationLoop=function(W){nt=W},this.dispose=function(){}}},vI=new te,mu=new Pt;mu.set(-1,0,0,0,1,0,0,0,1);SI=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rn=null;Oo=class{constructor(t={}){let{canvas:e=DA(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Tt}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let p=f,g=new Set([Io,mo,go]),m=new Set([Tt,Ai,En,ds,fo,po]),E=new Uint32Array(4),B=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,x=null,I=[],_=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,Q=!1,N=null,b=null,F=null,P=null;this._outputColorSpace=Ne;let z=0,k=0,$=null,K=-1,j=null,nt=new Kt,rt=new Kt,Rt=null,W=new ne(0),mt=0,yt=e.width,bt=e.height,It=1,Gt=null,De=null,Dt=new Kt(0,0,yt,bt),le=new Kt(0,0,yt,bt),xe=!1,Zt=new zi,Ve=new $a,be=!1,Mi=!1,ve=new te,Ni=new U,Ke=new Kt,mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Si=!1;function wi(){return $===null?It:1}let L=i;function bi(v,D){return e.getContext(v,D)}let Be,Me,ct,Le,Qt,Ot,w,y,O,tt,Z,ot,ht,J,X,lt,_t,R,q,et,st,dt,ft;try{let v={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:A};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",pt,!1),L===null){let D="webgl2";if(L=bi(D,v),L===null)throw bi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(v){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Nt("WebGLRenderer: "+v.message),v}function Ft(){Be=new Om(L),Be.init(),st=new _I(L,Be),Me=new wm(L,Be,t,st),ct=new EI(L,Be),Me.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),b=L.createFramebuffer(),F=L.createFramebuffer(),P=L.createFramebuffer(),Le=new Hm(L),Qt=new rI,Ot=new CI(L,Be,ct,Qt,Me,st,Le),w=new Pm(S),y=new kf(L),dt=new Mm(L,y),O=new Gm(L,y,Le,dt),tt=new Vm(L,O,y,dt,Le),R=new zm(L,Me,Ot),X=new bm(Qt),Z=new sI(S,w,Be,Me,dt,X),ot=new BI(S,Qt),ht=new oI,J=new dI(Be),_t=new Bm(S,w,ct,tt,d,l),lt=new II(S,tt,Me),ft=new MI(L,Le,Me,ct),q=new Sm(L,Be,Le),et=new km(L,Be,Le),Le.programs=Z.programs,S.capabilities=Me,S.extensions=Be,S.properties=Qt,S.renderLists=ht,S.shadowMap=lt,S.state=ct,S.info=Le}p!==Tt&&(T=new Ym(p,e.width,e.height,o,n,s));let it=new Nc(S,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=Be.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Be.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(v){v===void 0||v===It||(It=v,this.setSize(yt,bt,!1))},this.getSize=function(v){return v.set(yt,bt)},this.setSize=function(v,D,V=!0){if(it.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=v,bt=D,e.width=Math.floor(v*It),e.height=Math.floor(D*It),V===!0&&(e.style.width=v+"px",e.style.height=D+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(yt*It,bt*It).floor()},this.setDrawingBufferSize=function(v,D,V){yt=v,bt=D,It=V,e.width=Math.floor(v*V),e.height=Math.floor(D*V),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,v,D)},this.setEffects=function(v){if(p===Tt){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(nt)},this.getViewport=function(v){return v.copy(Dt)},this.setViewport=function(v,D,V,G){v.isVector4?Dt.set(v.x,v.y,v.z,v.w):Dt.set(v,D,V,G),ct.viewport(nt.copy(Dt).multiplyScalar(wi()).round())},this.getScissor=function(v){return v.copy(le)},this.setScissor=function(v,D,V,G){v.isVector4?le.set(v.x,v.y,v.z,v.w):le.set(v,D,V,G),ct.scissor(rt.copy(le).multiplyScalar(wi()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(v){ct.setScissorTest(xe=v)},this.setOpaqueSort=function(v){Gt=v},this.setTransparentSort=function(v){De=v},this.getClearColor=function(v){return v.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,V=!0){let G=0;if(v){let H=!1;if($!==null){let At=$.texture.format;H=g.has(At)}if(H){let At=$.texture.type,xt=m.has(At),ut=_t.getClearColor(),Et=_t.getClearAlpha(),wt=ut.r,Ut=ut.g,$t=ut.b;xt?(E[0]=wt,E[1]=Ut,E[2]=$t,E[3]=Et,L.clearBufferuiv(L.COLOR,0,E)):(B[0]=wt,B[1]=Ut,B[2]=$t,B[3]=Et,L.clearBufferiv(L.COLOR,0,B))}else G|=L.COLOR_BUFFER_BIT}D&&(G|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),N=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),T!==null&&T.dispose(),_t.dispose(),ht.dispose(),J.dispose(),Ot.dispose(),Qt.dispose(),w.dispose(),tt.dispose(),O.dispose(),dt.dispose(),ft.dispose(),Z.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ch),it.removeEventListener("sessionend",_h),Xn.stop()};function Ht(v){v.preventDefault(),Ic("WebGLRenderer: Context Lost."),Q=!0}function St(){Ic("WebGLRenderer: Context Restored."),Q=!1;let v=Le.autoReset,D=lt.enabled,V=lt.autoUpdate,G=lt.needsUpdate,H=lt.type;Ft(),Le.autoReset=v,lt.enabled=D,lt.autoUpdate=V,lt.needsUpdate=G,lt.type=H}function pt(v){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Vt(v){let D=v.target;D.removeEventListener("dispose",Vt),Qe(D)}function Qe(v){Li(v),Qt.remove(v)}function Li(v){let D=Qt.get(v).programs;D!==void 0&&(D.forEach(function(V){Z.releaseProgram(V)}),(v.isShaderMaterial||v.isNodeMaterial)&&Z.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,V,G,H,At){D===null&&(D=mi);let xt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ut=Xd(v,D,V,G,H);ct.setMaterial(G,xt);let Et=V.index,wt=1;if(G.wireframe===!0){if(Et=O.getWireframeAttribute(V),Et===void 0)return;wt=2}let Ut=V.drawRange,$t=V.attributes.position,Mt=Ut.start*wt,qt=(Ut.start+Ut.count)*wt;At!==null&&(Mt=Math.max(Mt,At.start*wt),qt=Math.min(qt,(At.start+At.count)*wt)),Et!==null?(Mt=Math.max(Mt,0),qt=Math.min(qt,Et.count)):$t!=null&&(Mt=Math.max(Mt,0),qt=Math.min(qt,$t.count));let Te=qt-Mt;if(Te<0||Te===1/0)return;dt.setup(H,G,ut,V,Et);let pe,Ae=q;if(Et!==null&&(pe=y.get(Et),Ae=et,Ae.setIndex(pe)),H.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*wi()),Ae.setMode(L.LINES)):Ae.setMode(L.TRIANGLES);else if(H.isLine){let We=G.linewidth;We===void 0&&(We=1),ct.setLineWidth(We*wi()),H.isLineSegments?Ae.setMode(L.LINES):H.isLineLoop?Ae.setMode(L.LINE_LOOP):Ae.setMode(L.LINE_STRIP)}else H.isPoints?Ae.setMode(L.POINTS):H.isSprite&&Ae.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Ae.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let We=H._multiDrawStarts,vt=H._multiDrawCounts,je=H._multiDrawCount,ae=Et?y.get(Et).bytesPerElement:1,Zn=Qt.get(G).currentProgram.getUniforms();for(let Je=0;Je<je;Je++)Zn.setValue(L,"_gl_DrawID",Je),Ae.render(We[Je]/ae,vt[Je])}else if(H.isInstancedMesh)Ae.renderInstances(Mt,Te,H.count);else if(V.isInstancedBufferGeometry){let We=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,vt=Math.min(V.instanceCount,We);Ae.renderInstances(Mt,Te,vt)}else Ae.render(Mt,Te)};function Eh(v,D,V,G){N!==null&&v.isNodeMaterial&&N.setObject(G,v),be===!0&&X.setState(v,V,!1),v.transparent===!0&&v.side===ce&&v.forceSinglePass===!1?(v.side=ni,v.needsUpdate=!0,vr(v,D,G),v.side=Pn,v.needsUpdate=!0,vr(v,D,G),v.side=ce):vr(v,D,G)}this.compile=function(v,D,V=null){V===null&&(V=v),N!==null&&N.renderStart(v,D,V),x=J.get(V),x.init(D),_.push(x),V.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(x.pushLight(H),H.castShadow&&x.pushShadow(H))}),v!==V&&v.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(x.pushLight(H),H.castShadow&&x.pushShadow(H))}),x.setupLights(),N!==null&&N.updateLights(x.state.lightsArray),Mi=this.localClippingEnabled,be=X.init(this.clippingPlanes,Mi),be===!0&&X.setGlobalState(this.clippingPlanes,D),N!==null&&lt.render(x.state.shadowsArray,V,D);let G=new Set;return v.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let At=H.material;if(At)if(Array.isArray(At))for(let xt=0;xt<At.length;xt++){let ut=At[xt];Eh(ut,V,D,H),G.add(ut)}else Eh(At,V,D,H),G.add(At)}),x=_.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(v,D,V=null){let G=this.compile(v,D,V);return new Promise(H=>{function At(){if(G.forEach(function(xt){let Et=Qt.get(xt).currentProgram;(Et===void 0||Et.isReady())&&G.delete(xt)}),G.size===0){H(v);return}setTimeout(At,10)}Be.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Il=null;function Wd(v){Il&&Il(v)}function Ch(){Xn.stop()}function _h(){Xn.start()}let Xn=new ou;Xn.setAnimationLoop(Wd),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(v){Il=v,it.setAnimationLoop(v),v===null?Xn.stop():Xn.start()},it.addEventListener("sessionstart",Ch),it.addEventListener("sessionend",_h),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;N!==null&&N.renderStart(v,D);let V=it.enabled===!0&&it.isPresenting===!0,G=T!==null&&($===null||V)&&T.begin(S,$);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,D,$),x=J.get(v,_.length),x.init(D),x.state.textureUnits=Ot.getTextureUnits(),_.push(x),ve.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ve.setFromArrayCamera(D):Zt.setFromProjectionMatrix(ve,Ri,D.reversedDepth),Mi=this.localClippingEnabled,be=X.init(this.clippingPlanes,Mi),M=ht.get(v,I.length),M.init(),I.push(M),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let xt=S.xr.getDepthSensingMesh();xt!==null&&El(xt,D,-1/0,S.sortObjects)}El(v,D,0,S.sortObjects),M.finish(),N!==null&&N.updateLights(x.state.lightsArray),S.sortObjects===!0&&M.sort(Gt,De),Si=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Si&&_t.addToRenderList(M,v),this.info.autoReset===!0&&this.info.reset(),be===!0&&X.beginShadows();let H=x.state.shadowsArray;if(lt.render(H,v,D),be===!0&&X.endShadows(),(G&&T.hasRenderPass())===!1){let xt=M.opaque,ut=M.transmissive;if(x.setupLights(),D.isArrayCamera){let Et=D.cameras;if(ut.length>0)for(let wt=0,Ut=Et.length;wt<Ut;wt++){let $t=Et[wt];xh(xt,ut,v,$t)}Si&&_t.render(v);for(let wt=0,Ut=Et.length;wt<Ut;wt++){let $t=Et[wt];yh(M,v,$t,$t.viewport)}}else ut.length>0&&xh(xt,ut,v,D),Si&&_t.render(v),yh(M,v,D)}$!==null&&k===0&&(Ot.updateMultisampleRenderTarget($),Ot.updateRenderTargetMipmap($)),G&&T.end(S),v.isScene===!0&&v.onAfterRender(S,v,D),dt.resetDefaultState(),K=-1,j=null,_.pop(),_.length>0?(x=_[_.length-1],Ot.setTextureUnits(x.state.textureUnits),be===!0&&X.setGlobalState(S.clippingPlanes,x.state.camera)):x=null,I.pop(),I.length>0?M=I[I.length-1]:M=null,N!==null&&N.renderEnd()};function El(v,D,V,G){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)x.pushLight(v),v.castShadow&&x.pushShadow(v);else if(v.isSprite){let xt=D.isArrayCamera?Ve:Zt;if(!v.frustumCulled||v.intersectsFrustum(xt)){G&&Ke.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ve);let ut=tt.update(v),Et=v.material;Et.visible&&M.push(v,ut,Et,V,Ke.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){let xt=D.isArrayCamera?Ve:Zt;if(!v.frustumCulled||v.intersectsFrustum(xt)){let ut=tt.update(v),Et=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ke.copy(v.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ke.copy(ut.boundingSphere.center)),Ke.applyMatrix4(v.matrixWorld).applyMatrix4(ve)),Array.isArray(Et)){let wt=ut.groups;for(let Ut=0,$t=wt.length;Ut<$t;Ut++){let Mt=wt[Ut],qt=Et[Mt.materialIndex];qt&&qt.visible&&M.push(v,ut,qt,V,Ke.z,Mt,D)}}else Et.visible&&M.push(v,ut,Et,V,Ke.z,null,D)}}}let At=v.children;for(let xt=0,ut=At.length;xt<ut;xt++)El(At[xt],D,V,G)}function yh(v,D,V,G){let{opaque:H,transmissive:At,transparent:xt}=v;x.setupLightsView(V),be===!0&&X.setGlobalState(S.clippingPlanes,V),G&&ct.viewport(nt.copy(G)),H.length>0&&ca(H,D,V),At.length>0&&ca(At,D,V),xt.length>0&&ca(xt,D,V),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function xh(v,D,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[G.id]===void 0){let Mt=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[G.id]=new ze(1,1,{generateMipmaps:!0,type:Mt?Se:Tt,minFilter:hi,samples:Math.max(4,Me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let At=x.state.transmissionRenderTarget[G.id],xt=G.viewport||nt;At.setSize(xt.z*S.transmissionResolutionScale,xt.w*S.transmissionResolutionScale);let ut=S.getRenderTarget(),Et=S.getActiveCubeFace(),wt=S.getActiveMipmapLevel();S.setRenderTarget(At),S.getClearColor(W),mt=S.getClearAlpha(),mt<1&&S.setClearColor(16777215,.5),S.clear(),Si&&_t.render(V);let Ut=S.toneMapping;S.toneMapping=Fi;let $t=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),x.setupLightsView(G),be===!0&&X.setGlobalState(S.clippingPlanes,G),ca(v,V,G),Ot.updateMultisampleRenderTarget(At),Ot.updateRenderTargetMipmap(At),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let qt=0,Te=D.length;qt<Te;qt++){let pe=D[qt],{object:Ae,geometry:We,material:vt,group:je}=pe;if(vt.side===ce&&Ae.layers.test(G.layers)){let ae=vt.side;vt.side=ni,vt.needsUpdate=!0,vh(Ae,V,G,We,vt,je),vt.side=ae,vt.needsUpdate=!0,Mt=!0}}Mt===!0&&(Ot.updateMultisampleRenderTarget(At),Ot.updateRenderTargetMipmap(At))}S.setRenderTarget(ut,Et,wt),S.setClearColor(W,mt),$t!==void 0&&(G.viewport=$t),S.toneMapping=Ut}function ca(v,D,V){let G=D.isScene===!0?D.overrideMaterial:null;for(let H=0,At=v.length;H<At;H++){let xt=v[H],{object:ut,geometry:Et,group:wt}=xt,Ut=xt.material;Ut.allowOverride===!0&&G!==null&&(Ut=G),ut.layers.test(V.layers)&&vh(ut,D,V,Et,Ut,wt)}}function vh(v,D,V,G,H,At){N!==null&&H.isNodeMaterial&&N.setObject(v,H),v.onBeforeRender(S,D,V,G,H,At),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),H.onBeforeRender(S,D,V,G,v,At),H.transparent===!0&&H.side===ce&&H.forceSinglePass===!1?(H.side=ni,H.needsUpdate=!0,S.renderBufferDirect(V,D,G,H,v,At),H.side=Pn,H.needsUpdate=!0,S.renderBufferDirect(V,D,G,H,v,At),H.side=ce):S.renderBufferDirect(V,D,G,H,v,At),v.onAfterRender(S,D,V,G,H,At)}function Bh(v){let D=0;for(let V of v)V.texture!==null&&D++;return D}function vr(v,D,V){D.isScene!==!0&&(D=mi);let G=Qt.get(v),H=x.state.lights,At=x.state.shadowsArray,xt=H.state.version,ut=Z.getParameters(v,H.state,At,D,V,x.state.lightProbeGridArray),Et=Z.getProgramCacheKey(ut),wt=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let Ut=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;G.envMap=w.get(v.envMap||G.environment,Ut),G.envMapRotation=G.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,wt===void 0&&(v.addEventListener("dispose",Vt),wt=new Map,G.programs=wt,G.programVariants=new Map);let $t=wt.get(Et);if($t!==void 0){if(G.currentProgram===$t&&G.lightsStateVersion===xt)return Sh(v,ut),$t}else ut.uniforms=Z.getUniforms(v),N!==null&&v.isNodeMaterial&&N.build(v,V,ut),v.onBeforeCompile(ut,S),$t=Z.acquireProgram(ut,Et),wt.set(Et,$t),G.uniforms=ut.uniforms;let Mt=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Mt.clippingPlanes=X.uniform),Sh(v,ut),G.needsLights=$d(v),G.lightsStateVersion=xt,G.needsLights&&(Mt.ambientLightColor.value=H.state.ambient,Mt.sunLights.value=H.state.sun,Mt.sunLightShadows.value=H.state.sunShadow,Mt.directionalLights.value=H.state.directional,Mt.directionalLightShadows.value=H.state.directionalShadow,Mt.spotLights.value=H.state.spot,Mt.spotLightShadows.value=H.state.spotShadow,Mt.rectAreaLights.value=H.state.rectArea,Mt.ltc_1.value=H.state.rectAreaLTC1,Mt.ltc_2.value=H.state.rectAreaLTC2,Mt.pointLights.value=H.state.point,Mt.pointLightShadows.value=H.state.pointShadow,Mt.hemisphereLights.value=H.state.hemi,Mt.sunShadowMatrix.value=H.state.sunShadowMatrix,Mt.sunShadowCascade.value=H.state.sunShadowCascade,Mt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Mt.spotLightMatrix.value=H.state.spotLightMatrix,Mt.spotLightMap.value=H.state.spotLightMap,Mt.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=Bh(x.state.lightProbeGridArray),G.currentProgram=$t,G.uniformsList=null,$t}function Jd(v,D,V,G,H){let At=Qt.get(v),xt=At.currentProgram.id+","+G+","+H,ut=At.programVariants.get(xt);return ut===void 0?(ut=vr(v,D,V),At.programVariants.set(xt,ut)):(At.currentProgram=ut,At.uniformsList=null,At.outputColorSpace=G,At.toneMapping=H),ut}function Mh(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=ur.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function Sh(v,D){let V=Qt.get(v);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function Xd(v,D,V,G,H){D.isScene!==!0&&(D=mi),Ot.resetTextureUnits();let At=D.fog,xt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,ut=$===null?S.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Wt.workingColorSpace,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,wt=w.get(G.envMap||xt,Et),Ut=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,$t=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Mt=!!V.morphAttributes.position,qt=!!V.morphAttributes.normal,Te=!!V.morphAttributes.color,pe=Fi;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(pe=S.toneMapping);let Ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,We=Ae!==void 0?Ae.length:0,vt=Qt.get(G),je=x.state.lights;if(be===!0&&(Mi===!0||v!==j)){let Ee=v===j&&G.id===K;X.setState(G,v,Ee)}let ae=!1,Zn=!1;G.version===vt.__version?vt.needsLights&&vt.lightsStateVersion!==je.state.version||H.isBatchedMesh&&vt.batching===!1||!H.isBatchedMesh&&vt.batching===!0||H.isBatchedMesh&&vt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&vt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&vt.instancing===!1||!H.isInstancedMesh&&vt.instancing===!0||H.isSkinnedMesh&&vt.skinning===!1||!H.isSkinnedMesh&&vt.skinning===!0||H.isInstancedMesh&&vt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&vt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&vt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&vt.instancingMorph===!1&&H.morphTexture!==null||vt.envMap!==wt||G.fog===!0&&vt.fog!==At||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==X.numPlanes||vt.numIntersection!==X.numIntersection)||vt.vertexAlphas!==Ut||vt.vertexTangents!==$t||vt.morphTargets!==Mt||vt.morphNormals!==qt||vt.morphColors!==Te||vt.morphTargetsCount!==We||vt.numLightProbeGrids!==Bh(x.state.lightProbeGridArray)?ae=!0:(vt.outputColorSpace!==ut||vt.toneMapping!==pe)&&(Zn=!0):(ae=!0,vt.__version=G.version);let Je=vt.currentProgram;(ae===!0||Zn===!0)&&(Je=Zn===!0?Jd(G,D,H,ut,pe):vr(G,D,H),N&&G.isNodeMaterial&&N.onUpdateProgram(G,Je,vt));let ha=!1,Sn=!1,$n=!1,ee=Je.getUniforms(),He=vt.uniforms;if(ct.useProgram(Je.program)&&(ha=!0,Sn=!0,$n=!0),G.id!==K&&(K=G.id,Sn=!0),ha||j!==v){ct.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ee.setValue(L,"projectionMatrix",v.projectionMatrix),ee.setValue(L,"viewMatrix",v.matrixWorldInverse);let Ue=ee.map.cameraPosition;Ue!==void 0&&Ue.setValue(L,Ni.setFromMatrixPosition(v.matrixWorld)),Me.logarithmicDepthBuffer&&ee.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ee.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,Sn=!0,$n=!0)}if(vt.needsLights&&(je.state.sunShadowMap.length>0&&ee.setValue(L,"sunShadowMap",je.state.sunShadowMap,Ot),je.state.directionalShadowMap.length>0&&ee.setValue(L,"directionalShadowMap",je.state.directionalShadowMap,Ot),je.state.spotShadowMap.length>0&&ee.setValue(L,"spotShadowMap",je.state.spotShadowMap,Ot),je.state.pointShadowMap.length>0&&ee.setValue(L,"pointShadowMap",je.state.pointShadowMap,Ot)),H.isSkinnedMesh){ee.setOptional(L,H,"bindMatrix"),ee.setOptional(L,H,"bindMatrixInverse");let Ee=H.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ee.setValue(L,"boneTexture",Ee.boneTexture,Ot))}H.isBatchedMesh&&(ee.setOptional(L,H,"batchingTexture"),ee.setValue(L,"batchingTexture",H._matricesTexture,Ot),ee.setOptional(L,H,"batchingIdTexture"),ee.setValue(L,"batchingIdTexture",H._indirectTexture,Ot),ee.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&ee.setValue(L,"batchingColorTexture",H._colorsTexture,Ot));let Ui=V.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&R.update(H,V,Je),(Sn||vt.receiveShadow!==H.receiveShadow)&&(vt.receiveShadow=H.receiveShadow,ee.setValue(L,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(He.envMapIntensity.value=D.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=wI()),Sn){if(ee.setValue(L,"toneMappingExposure",S.toneMappingExposure),vt.needsLights&&Zd(He,$n),At&&G.fog===!0&&ot.refreshFogUniforms(He,At),ot.refreshMaterialUniforms(He,G,It,bt,x.state.transmissionRenderTarget[v.id]),vt.needsLights&&vt.numLightProbeGrids>0){let Ee=C,Ue=0;for(let qi of x.state.lightProbeGridArray)qi.texture!==null&&(Ee.textures[Ue]=qi.texture,Ee.min[Ue]=qi.boundingBox.min,Ee.max[Ue]=qi.boundingBox.max,Ee.resolution[Ue]=qi.resolution,Ee.intensity[Ue]=qi.intensity,Ue++);for(let qi in Ee)Ee[qi].length=Ue;He.probesSH.value=Ee.textures,He.probesMin.value=Ee.min,He.probesMax.value=Ee.max,He.probesResolution.value=Ee.resolution,He.probesIntensity.value=Ee.intensity}ur.upload(L,Mh(vt),He,Ot)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ur.upload(L,Mh(vt),He,Ot),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ee.setValue(L,"center",H.center),ee.setValue(L,"modelViewMatrix",H.modelViewMatrix),ee.setValue(L,"normalMatrix",H.normalMatrix),ee.setValue(L,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Ee=G.uniformsGroups;for(let Ue=0,qi=Ee.length;Ue<qi;Ue++){let bh=Ee[Ue];ft.update(bh,Je),ft.bind(bh,Je)}}return Je}function Zd(v,D){v.ambientLightColor.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function $d(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(v,D,V){let G=Qt.get(v);G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Qt.get(v.texture).__webglTexture=D,Qt.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let V=Qt.get(v);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,V=0){$=v,z=D,k=V;let G=null,H=!1,At=!1;if(v){let ut=Qt.get(v);if(ut.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(L.FRAMEBUFFER,ut.__webglFramebuffer),nt.copy(v.viewport),rt.copy(v.scissor),Rt=v.scissorTest,ct.viewport(nt),ct.scissor(rt),ct.setScissorTest(Rt),K=-1;return}else if(ut.__webglFramebuffer===void 0)Ot.setupRenderTarget(v);else if(ut.__hasExternalTextures)Ot.rebindTextures(v,Qt.get(v.texture).__webglTexture,Qt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ut=v.depthTexture;if(ut.__boundDepthTexture!==Ut){if(Ut!==null&&Qt.has(Ut)&&(v.width!==Ut.image.width||v.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(v)}}let Et=v.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(At=!0);let wt=Qt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(wt[D])?G=wt[D][V]:G=wt[D],H=!0):v.samples>0&&Ot.useMultisampledRTT(v)===!1?G=Qt.get(v).__webglMultisampledFramebuffer:Array.isArray(wt)?G=wt[V]:G=wt,nt.copy(v.viewport),rt.copy(v.scissor),Rt=v.scissorTest}else nt.copy(Dt).multiplyScalar(It).round(),rt.copy(le).multiplyScalar(It).round(),Rt=xe;if(V!==0&&(G=b),ct.bindFramebuffer(L.FRAMEBUFFER,G)&&ct.drawBuffers(v,G),ct.viewport(nt),ct.scissor(rt),ct.setScissorTest(Rt),H){let ut=Qt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,ut.__webglTexture,V)}else if(At){let ut=D;for(let Et=0;Et<v.textures.length;Et++){let wt=Qt.get(v.textures[Et]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Et,wt.__webglTexture,V,ut)}}else if(v!==null&&V!==0){let ut=Qt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,V)}K=-1};function wh(v){let D=Qt.get(v);return(D.__readFormat!==v.format||D.__readType!==v.type)&&(D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=Me.textureFormatReadable(v.format),D.__typeReadable=Me.textureTypeReadable(v.type)),D}this.readRenderTargetPixels=function(v,D,V,G,H,At,xt,ut=0){if(!(v&&v.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Qt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Array.isArray(Et)&&(Et=Et[0]),Et){let wt=ct.getBoundFramebuffer(L.READ_FRAMEBUFFER);ct.bindFramebuffer(L.READ_FRAMEBUFFER,Et);try{let Ut=v.textures[ut],$t=Ut.format,Mt=Ut.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ut);let qt=wh(Ut);if(qt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-G&&V>=0&&V<=v.height-H&&L.readPixels(D,V,G,H,st.convert($t),st.convert(Mt),At)}finally{ct.bindFramebuffer(L.READ_FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(v,D,V,G,H,At,xt,ut=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Qt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(D>=0&&D<=v.width-G&&V>=0&&V<=v.height-H){let wt=ct.getBoundFramebuffer(L.READ_FRAMEBUFFER);ct.bindFramebuffer(L.READ_FRAMEBUFFER,Et);let Ut=v.textures[ut],$t=Ut.format,Mt=Ut.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ut);let qt=wh(Ut);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.bufferData(L.PIXEL_PACK_BUFFER,At.byteLength,L.STREAM_READ),L.readPixels(D,V,G,H,st.convert($t),st.convert(Mt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(L.READ_FRAMEBUFFER,wt);let pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await FA(L,pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Te),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,At),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Te),L.deleteSync(pe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,V=0){let G=Math.pow(2,-V),H=Math.floor(v.image.width*G),At=Math.floor(v.image.height*G),xt=D!==null?D.x:0,ut=D!==null?D.y:0;Ot.setTexture2D(v,0),ct.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,xt,ut,H,At),ct.unbindTexture()},this.copyTextureToTexture=function(v,D,V=null,G=null,H=0,At=0){let xt,ut,Et,wt,Ut,$t,Mt,qt,Te,pe=v.isCompressedTexture?v.mipmaps[At]:v.image;if(V!==null)xt=V.max.x-V.min.x,ut=V.max.y-V.min.y,Et=V.isBox3?V.max.z-V.min.z:1,wt=V.min.x,Ut=V.min.y,$t=V.isBox3?V.min.z:0;else{let ee=Math.pow(2,-H);xt=Math.floor(v.width*ee),ut=Math.floor(v.height*ee),v.isDataArrayTexture?Et=pe.depth:v.isData3DTexture?Et=Math.floor(pe.depth*ee):Et=1,wt=0,Ut=0,$t=0}G!==null?(Mt=G.x,qt=G.y,Te=G.z):(Mt=0,qt=0,Te=0);let Ae=st.convert(D.format),We=st.convert(D.type),vt;D.isData3DTexture?(Ot.setTexture3D(D,0),vt=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ot.setTexture2DArray(D,0),vt=L.TEXTURE_2D_ARRAY):(Ot.setTexture2D(D,0),vt=L.TEXTURE_2D),ct.activeTexture(L.TEXTURE0),ct.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),ct.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ct.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let je=ct.getParameter(L.UNPACK_ROW_LENGTH),ae=ct.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=ct.getParameter(L.UNPACK_SKIP_PIXELS),Je=ct.getParameter(L.UNPACK_SKIP_ROWS),ha=ct.getParameter(L.UNPACK_SKIP_IMAGES);ct.pixelStorei(L.UNPACK_ROW_LENGTH,pe.width),ct.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pe.height),ct.pixelStorei(L.UNPACK_SKIP_PIXELS,wt),ct.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),ct.pixelStorei(L.UNPACK_SKIP_IMAGES,$t);let Sn=v.isDataArrayTexture||v.isData3DTexture,$n=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let ee=Qt.get(v),He=Qt.get(D),Ui=Qt.get(ee.__renderTarget),Ee=Qt.get(He.__renderTarget);ct.bindFramebuffer(L.READ_FRAMEBUFFER,Ui.__webglFramebuffer),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ue=0;Ue<Et;Ue++)Sn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.get(v).__webglTexture,H,$t+Ue),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.get(D).__webglTexture,At,Te+Ue)),L.blitFramebuffer(wt,Ut,wt+xt,Ut+ut,Mt,qt,Mt+xt,qt+ut,L.DEPTH_BUFFER_BIT,L.NEAREST);ct.bindFramebuffer(L.READ_FRAMEBUFFER,null),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||v.isRenderTargetTexture||Qt.has(v)){let ee=Qt.get(v),He=Qt.get(D);ct.bindFramebuffer(L.READ_FRAMEBUFFER,F),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,P);for(let Ui=0;Ui<Et;Ui++)Sn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ee.__webglTexture,H,$t+Ui):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ee.__webglTexture,H),$n?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,He.__webglTexture,At,Te+Ui):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,He.__webglTexture,At),H!==0?L.blitFramebuffer(wt,Ut,wt+xt,Ut+ut,Mt,qt,Mt+xt,qt+ut,L.COLOR_BUFFER_BIT,L.NEAREST):$n?L.copyTexSubImage3D(vt,At,Mt,qt,Te+Ui,wt,Ut,xt,ut):L.copyTexSubImage2D(vt,At,Mt,qt,wt,Ut,xt,ut);ct.bindFramebuffer(L.READ_FRAMEBUFFER,null),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else $n?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(vt,At,Mt,qt,Te,xt,ut,Et,Ae,We,pe.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(vt,At,Mt,qt,Te,pe.width,pe.height,Et,Ae,pe.data):L.texSubImage3D(vt,At,Mt,qt,Te,xt,ut,Et,Ae,We,pe):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,At,Mt,qt,xt,ut,Ae,We,pe.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,At,Mt,qt,pe.width,pe.height,Ae,pe.data):L.texSubImage2D(L.TEXTURE_2D,At,Mt,qt,xt,ut,Ae,We,pe);ct.pixelStorei(L.UNPACK_ROW_LENGTH,je),ct.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ae),ct.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),ct.pixelStorei(L.UNPACK_SKIP_ROWS,Je),ct.pixelStorei(L.UNPACK_SKIP_IMAGES,ha),At===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&L.generateMipmap(vt),ct.unbindTexture()},this.initRenderTarget=function(v){Qt.get(v).__webglFramebuffer===void 0&&Ot.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ot.setTextureCube(v,0):v.isData3DTexture?Ot.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ot.setTexture2DArray(v,0):Ot.setTexture2D(v,0),ct.unbindTexture()},this.resetState=function(){z=0,k=0,$=null,ct.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}}});var Ho,Iu=ue(()=>{Ho=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let i=this.workersResolve[t];if(i&&i(e),this.queue.length){let{resolve:n,msg:s,transfer:a}=this.queue.shift();this.workersResolve[t]=n,this.workers[t].postMessage(s,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{let n=this._getIdleWorker();n!==-1?(this._initWorker(n),this.workerStatus|=1<<n,this.workersResolve[n]=i,this.workers[n].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}});function Eu(r){return new TextDecoder().decode(r)}function Cu(r){let t=new Uint8Array(r.buffer,r.byteOffset,ri.length);if(t[0]!==ri[0]||t[1]!==ri[1]||t[2]!==ri[2]||t[3]!==ri[3]||t[4]!==ri[4]||t[5]!==ri[5]||t[6]!==ri[6]||t[7]!==ri[7]||t[8]!==ri[8]||t[9]!==ri[9]||t[10]!==ri[10]||t[11]!==ri[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,n=new _s(r,ri.length,i,!0);e.vkFormat=n._nextUint32(),e.typeSize=n._nextUint32(),e.pixelWidth=n._nextUint32(),e.pixelHeight=n._nextUint32(),e.pixelDepth=n._nextUint32(),e.layerCount=n._nextUint32(),e.faceCount=n._nextUint32(),e.levelCount=n._nextUint32(),e.supercompressionScheme=n._nextUint32();let s=n._nextUint32(),a=n._nextUint32(),o=n._nextUint32(),l=n._nextUint32(),c=n._nextUint64(),h=n._nextUint64(),A=3*Math.max(e.levelCount,1)*8,u=new _s(r,ri.length+i,A,!0);for(let nt=0,rt=Math.max(e.levelCount,1);nt<rt;nt++)e.levels.push({levelData:new Uint8Array(r.buffer,r.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let f=new _s(r,s,a,!0);f._skip(4);let d=f._nextUint16(),p=f._nextUint16(),g=f._nextUint16(),m=f._nextUint16(),E={vendorId:d,descriptorType:p,versionNumber:g,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},B=(m/4-6)/4;for(let nt=0;nt<B;nt++){let rt={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&rt.channelType?(rt.sampleLower=f._nextInt32(),rt.sampleUpper=f._nextInt32()):(rt.sampleLower=f._nextUint32(),rt.sampleUpper=f._nextUint32()),E.samples[nt]=rt}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(E);let C=new _s(r,o,l,!0);for(;C._offset<l;){let nt=C._nextUint32(),rt=C._scan(nt),Rt=Eu(rt);if(e.keyValue[Rt]=C._nextUint8Array(nt-rt.byteLength-1),Rt.match(/^ktx/i)){let W=Eu(e.keyValue[Rt]);e.keyValue[Rt]=W.substring(0,W.lastIndexOf("\0"))}C._skip(nt%4?4-nt%4:0)}if(h<=0)return e;let M=new _s(r,c,h,!0),x=M._nextUint16(),I=M._nextUint16(),_=M._nextUint32(),T=M._nextUint32(),S=M._nextUint32(),Q=M._nextUint32(),N=[];for(let nt=0,rt=Math.max(e.levelCount,1);nt<rt;nt++)N.push({imageFlags:M._nextUint32(),rgbSliceByteOffset:M._nextUint32(),rgbSliceByteLength:M._nextUint32(),alphaSliceByteOffset:M._nextUint32(),alphaSliceByteLength:M._nextUint32()});let b=c+M._offset,F=b+_,P=F+T,z=P+S,k=new Uint8Array(r.buffer,r.byteOffset+b,_),$=new Uint8Array(r.buffer,r.byteOffset+F,T),K=new Uint8Array(r.buffer,r.byteOffset+P,S),j=new Uint8Array(r.buffer,r.byteOffset+z,Q);return e.globalData={endpointCount:x,selectorCount:I,imageDescs:N,endpointsData:k,selectorsData:$,tablesData:K,extendedData:j},e}var _s,Jy,ri,_u=ue(()=>{_s=class{constructor(t,e,i,n){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=n,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let i=this._offset,n=0;for(;this._dataView.getUint8(this._offset)!==e&&n<t;)n++,this._offset++;return n<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,n)}},Jy=new Uint8Array([0]),ri=[171,75,84,88,32,50,48,187,13,10,26,10]});var $r,me,pr,on,Lc,xu,yu,vu=ue(()=>{Lc={env:{emscripten_notify_memory_growth:r=>{pr=new Uint8Array(me.exports.memory.buffer),on=new DataView(pr.buffer)}}},xu=class{init(){return $r||(typeof fetch<"u"?$r=fetch(`data:application/wasm;base64,${yu}`).then(r=>r.arrayBuffer()).then(r=>WebAssembly.instantiate(r,Lc)).then(this._init):$r=WebAssembly.instantiate(Buffer.from(yu,"base64"),Lc).then(this._init),$r)}_init(r){me=r.instance,Lc.env.emscripten_notify_memory_growth(0)}decode(r,t=0){if(!me)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=r.byteLength,i=me.exports.malloc(e);if(pr.set(r,i),t===0&&(t=Number(me.exports.ZSTD_findDecompressedSize(i,e))),t===-1){me.exports.free(i);let o=[];for(let A of this.decodeStreaming([r]))o.push(A);if(o.length===1)return o[0];let l=o.reduce((A,u)=>A+u.byteLength,0),c=new Uint8Array(l),h=0;for(let A of o)c.set(A,h),h+=A.byteLength;return c}let n=me.exports.malloc(t),s=me.exports.ZSTD_decompress(n,t,i,e),a=pr.slice(n,n+s);return me.exports.free(i),me.exports.free(n),a}*decodeStreaming(r){if(!me)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=me.exports.ZSTD_DStreamInSize(),e=me.exports.malloc(t),i=me.exports.ZSTD_DStreamOutSize(),n=me.exports.malloc(i),s=me.exports.ZSTD_createDCtx(),a=4,o=4,l=me.exports.malloc(12),c=me.exports.malloc(12),h=0;for(let A of r){let u=me.exports.malloc(A.byteLength);for(pr.set(A,u),on.setInt32(l,u,!0),on.setInt32(l+a,A.byteLength,!0),on.setInt32(l+a+o,0,!0);on.getUint32(l+a+o,!0)<on.getUint32(l+a,!0);){on.setInt32(c,n,!0),on.setInt32(c+a,i,!0),on.setInt32(c+a+o,0,!0),h=me.exports.ZSTD_decompressStream(s,c,l);let f=on.getUint32(c+a+o,!0);yield pr.slice(n,n+f)}me.exports.free(u)}if(me.exports.ZSTD_freeDCtx(s),me.exports.free(e),me.exports.free(n),me.exports.free(l),me.exports.free(c),h!==0)throw new Error("Incomplete stream, more data expected.")}},yu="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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"});var Bu,Mu,tx,Su=ue(()=>{Ki();Bu="display-p3",Mu="display-p3-linear",tx={...Wt.spaces[Ne],outputColorSpaceConfig:{drawingBufferColorSpace:Ne,toneMappingMode:"extended"}}});async function OI(r){let{vkFormat:t}=r;if(Gc[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);ys[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;r.supercompressionScheme===2&&(Oc||(Oc=new Promise((a,o)=>{let l=new xu;l.init().then(()=>a(l),o)})),e=await Oc);let i=[];for(let a=0;a<r.levels.length;a++){let o=Math.max(1,r.pixelWidth>>a),l=Math.max(1,r.pixelHeight>>a),c=r.pixelDepth?Math.max(1,r.pixelDepth>>a):0,h=r.levels[a],A;if(r.supercompressionScheme===0)A=h.levelData;else if(r.supercompressionScheme===2)A=e.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;ys[t]===_e?u=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):ys[t]===Se||ys[t]===En?u=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):ys[t]===tr||ys[t]===er?u=new Uint32Array(A.buffer,A.byteOffset,A.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=A,i.push({data:u,width:o,height:l,depth:c})}let n=r.levelCount===0||i.length>1,s;if(UI.has(Gc[t]))s=r.pixelDepth===0?new ii(i[0].data,r.pixelWidth,r.pixelHeight):new Ks(i[0].data,r.pixelWidth,r.pixelHeight,r.pixelDepth),s.mipmaps=i,s.minFilter=n?js:ie,s.magFilter=ie,s.generateMipmaps=r.levelCount===0,s.normalized=PI.has(t);else{if(r.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(r.faceCount===6){let a=[];for(let o=0;o<6;o++){let l=[];for(let c of i){let h=c.data.length/6;l.push({data:c.data.subarray(o*h,(o+1)*h),width:c.width,height:c.height})}a.push({mipmaps:l,width:r.pixelWidth,height:r.pixelHeight})}s=new qs(a)}else s=new Fn(i,r.pixelWidth,r.pixelHeight);s.minFilter=n?hi:de,s.magFilter=de}return s.type=ys[t],s.format=Gc[t],s.colorSpace=md(r),s.needsUpdate=!0,s}function md(r){let t=r.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?Ne:mn:t.colorPrimaries===10?t.transferFunction===2?Bu:Mu:t.colorPrimaries===0?si:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),si)}var NI,LI,Uc,Pc,Oc,xn,UI,PI,Gc,ys,Id=ue(()=>{Ki();Iu();_u();vu();Su();NI=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),LI=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),Uc=new WeakMap,Pc=0,xn=class r extends os{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Ho,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new ls(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new ls(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let i,n;this.transcoderPath===""?(i=t.loadAsync(LI),n=e.loadAsync(NI)):(t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([i,n]).then(([s,a])=>{let o=r.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(r.EngineFormat),"let _EngineType = "+JSON.stringify(r.EngineType),"let _TranscoderFormat = "+JSON.stringify(r.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(r.BasisFormat),"/* basis_transcoder.js */",s,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let c=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),c})}),Pc>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Pc++}return this.transcoderPending}load(t,e,i,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let s=new ls(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setCrossOrigin(this.crossOrigin),s.setWithCredentials(this.withCredentials),s.setRequestHeader(this.requestHeader),s.setResponseType("arraybuffer"),s.load(t,a=>{this.parse(a,e,n)},i,n)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Uc.has(t))return Uc.get(t).promise.then(e).catch(i);this._createTexture(t).then(n=>e?e(n):null).catch(i)}_createTextureFrom(t,e){let{type:i,error:n,data:{faces:s,width:a,height:o,format:l,type:c,dfdFlags:h}}=t;if(i==="error")return Promise.reject(n);let A;if(e.faceCount===6)A=new qs(s,l,c);else{let u=s[0].mipmaps;A=e.layerCount>1?new Ur(u,a,o,e.layerCount,l,c):new Fn(u,a,o,l,c)}return A.minFilter=s[0].mipmaps.length===1?de:hi,A.magFilter=de,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=md(e),A.premultiplyAlpha=!!(h&1),A}async _createTexture(t,e={}){let i=Cu(new Uint8Array(t)),n=i.vkFormat===1000066e3&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===0||n&&!this.workerConfig.astcHDRSupported))return OI(i);let a=e,o=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(l=>this._createTextureFrom(l.data,i));return Uc.set(t,{promise:o}),o}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Pc--}};xn.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};xn.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};xn.EngineFormat={RGBAFormat:ge,RGBA_ASTC_4x4_Format:yn,RGB_BPTC_UNSIGNED_Format:or,RGBA_BPTC_Format:Vn,RGBA_ETC2_EAC_Format:ms,RGBA_PVRTC_4BPPV1_Format:Hn,RGBA_S3TC_DXT5_Format:_n,RGB_ETC1_Format:nr,RGB_ETC2_Format:gs,RGB_PVRTC_4BPPV1_Format:ir,RGBA_S3TC_DXT1_Format:Cn};xn.EngineType={UnsignedByteType:Tt,HalfFloatType:Se,FloatType:_e};xn.BasisWorker=function(){let r,t,e,i=_EngineFormat,n=_EngineType,s=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(d){let p=d.data;switch(p.type){case"init":r=p.config,o(p.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:g,buffers:m,width:E,height:B,hasAlpha:C,format:M,type:x,dfdFlags:I}=l(p.buffer);self.postMessage({type:"transcode",id:p.id,data:{faces:g,width:E,height:B,hasAlpha:C,format:M,type:x,dfdFlags:I}},m)}catch(g){console.error(g),self.postMessage({type:"error",id:p.id,error:g.message})}});break}});function o(d){t=new Promise(p=>{e={wasmBinary:d,onRuntimeInitialized:p},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let p=new e.KTX2File(new Uint8Array(d));function g(){p.close(),p.delete()}if(!p.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(p.isUASTC())m=a.UASTC;else if(p.isETC1S())m=a.ETC1S;else if(p.isHDR())m=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let E=p.getWidth(),B=p.getHeight(),C=p.getLayers()||1,M=p.getLevels(),x=p.getFaces(),I=p.getHasAlpha(),_=p.getDFDFlags(),{transcoderFormat:T,engineFormat:S,engineType:Q}=A(m,E,B,I);if(!E||!B||!M)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!p.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let N=[],b=[];for(let F=0;F<x;F++){let P=[];for(let z=0;z<M;z++){let k=[],$,K;for(let nt=0;nt<C;nt++){let rt=p.getImageLevelInfo(z,nt,F);F===0&&z===0&&nt===0&&(rt.origWidth%4!==0||rt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),M>1?($=rt.origWidth,K=rt.origHeight):($=rt.width,K=rt.height);let Rt=new Uint8Array(p.getImageTranscodedSizeInBytes(z,nt,0,T)),W=p.transcodeImage(Rt,z,nt,F,T,0,-1,-1);if(Q===n.HalfFloatType&&(Rt=new Uint16Array(Rt.buffer,Rt.byteOffset,Rt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!W)throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");k.push(Rt)}let j=f(k);P.push({data:j,width:$,height:K}),b.push(j.buffer)}N.push({mipmaps:P,width:E,height:B,format:S,type:Q})}return g(),{faces:N,buffers:b,width:E,height:B,hasAlpha:I,dfdFlags:_,format:S,type:Q}}let c=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[s.ASTC_4x4,s.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[n.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[s.BC7_M5,s.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[n.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[s.BC1,s.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[n.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[s.ETC1,s.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[n.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[s.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[n.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[s.PVRTC1_4_RGB,s.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[n.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[s.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[n.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[s.RGBA32,s.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[n.UnsignedByteType,n.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[s.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[n.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[a.ETC1S]:c.filter(d=>d.basisFormat.includes(a.ETC1S)).sort((d,p)=>d.priorityETC1S-p.priorityETC1S),[a.UASTC]:c.filter(d=>d.basisFormat.includes(a.UASTC)).sort((d,p)=>d.priorityUASTC-p.priorityUASTC),[a.UASTC_HDR]:c.filter(d=>d.basisFormat.includes(a.UASTC_HDR)).sort((d,p)=>d.priorityHDR-p.priorityHDR)};function A(d,p,g,m){let E=h[d];for(let B=0;B<E.length;B++){let C=E[B];if(C.if&&!r[C.if]||!C.basisFormat.includes(d)||m&&C.transcoderFormat.length<2||C.needsPowerOfTwo&&!(u(p)&&u(g)))continue;let M=C.transcoderFormat[m?1:0],x=C.engineFormat[m?1:0],I=C.engineType[0];return{transcoderFormat:M,engineFormat:x,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(d){return d<=2?!0:(d&d-1)===0&&d!==0}function f(d){if(d.length===1)return d[0];let p=0;for(let E=0;E<d.length;E++){let B=d[E];p+=B.byteLength}let g=new Uint8Array(p),m=0;for(let E=0;E<d.length;E++){let B=d[E];g.set(B,m),m+=B.byteLength}return g}};UI=new Set([ge,fs,ui,Vi]),PI=new Set([91]),Gc={109:ge,103:ui,100:Vi,97:ge,83:ui,76:Vi,91:ge,43:ge,37:ge,22:ui,16:ui,15:Vi,9:Vi,123:fs,122:fs,152:ms,148:gs,153:sr,154:rr,155:Is,156:ar,1000066e3:yn,158:yn,157:yn,1000066004:zn,166:zn,165:zn,134:Cn,133:Cn,132:kn,131:kn,138:_n,137:_n,140:cr,139:lr,142:hr,141:Es,146:Vn,145:Vn,1000054005:Hn,1000054001:Hn,1000054004:ps,1000054e3:ps},ys={109:_e,103:_e,100:_e,97:Se,83:Se,76:Se,91:En,43:Tt,37:Tt,22:Tt,16:Tt,15:Tt,9:Tt,123:tr,122:er,152:Tt,148:Tt,153:Tt,154:Tt,155:Tt,156:Tt,1000066e3:Se,158:Tt,157:Tt,1000066004:Se,166:Tt,165:Tt,134:Tt,133:Tt,132:Tt,131:Tt,138:Tt,137:Tt,140:Tt,139:Tt,142:Tt,141:Tt,146:Tt,145:Tt,1000054005:Tt,1000054001:Tt,1000054004:Tt,1000054e3:Tt}});var zc,Vc,Ed,Kc=ue(()=>{zc=`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray; precision highp sampler2DShadow;
#define PI 3.14159265
#define sat(x) clamp(x, 0., 1.)
uniform float uTime; uniform vec3 uCam, uSun, uSunC; uniform vec3 uSH[9]; uniform sampler2D uSky, uNoise; uniform mat4 uSM[2]; uniform sampler2DShadow uS0, uS1; uniform vec4 uFog; uniform vec2 uSTx; uniform vec4 uFire[4]; uniform vec4 uWind;
float hash2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 skyL(vec3 d, float lod){ vec2 uv = vec2(atan(d.x, d.z) / (2. * PI), asin(clamp(d.y, 0., .9999)) / (PI * .5)); uv.y = max(uv.y, exp2(lod) / 1024. * .5 + .0012); vec3 c = textureLod(uSky, uv, lod).rgb; return pow(c, vec3(2.4)) * 12.; }
vec3 irr(vec3 n){ return max(vec3(0.), uSH[0] * .282095 + uSH[1] * .488603 * n.y + uSH[2] * .488603 * n.z + uSH[3] * .488603 * n.x + uSH[4] * 1.092548 * n.x * n.y + uSH[5] * 1.092548 * n.y * n.z + uSH[6] * .315392 * (3. * n.z * n.z - 1.) + uSH[7] * 1.092548 * n.x * n.z + uSH[8] * .546274 * (n.x * n.x - n.y * n.y)); }
vec3 fogCol(vec3 d){ vec3 h = normalize(vec3(d.x, 0., d.z) + vec3(1e-4)); vec3 c = skyL(normalize(h + vec3(0., .07, 0.)), 6.); c = mix(vec3(dot(c, vec3(.3, .55, .15))), c, .80); c = c / (1. + .30 * c); float s = max(dot(d, uSun), 0.); return c * uFog.w + uSunC * (.012 * pow(s, 4.) + .035 * pow(s, 24.)) * uFog.z; }
float fogT(vec3 P){ vec3 D = P - uCam; float L = length(D), k = D.y / L * uFog.y; float t = uFog.x * exp(-uFog.y * max(uCam.y, 0.)) * (abs(k * L) > 1e-3 ? (1. - exp(-k * L)) / k : L); return exp(-max(t, 0.)); }
vec3 fog(vec3 c, vec3 P){ return mix(fogCol(normalize(P - uCam)), c, fogT(P)); }
float shd(sampler2DShadow s, vec3 p, vec2 tx){
  #ifdef LOWSH
    return texture(s, p);
  #else
    float a = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) a += texture(s, vec3(p.xy + vec2(x, y) * tx, p.z)); return a / 9.;
  #endif
}
float shadow(vec3 P, vec3 N){ vec3 a = (uSM[0] * vec4(P + N * .035, 1.)).xyz; vec3 e = abs(a - .5); if (max(e.x, e.y) < .485 && e.z < .5) return shd(uS0, a, vec2(uSTx.x)); vec3 b = (uSM[1] * vec4(P + N * .16, 1.)).xyz; e = abs(b - .5); float m = max(e.x, e.y); if (m > .5 || e.z > .5) return 1.; return mix(shd(uS1, b, vec2(uSTx.y)), 1., smoothstep(.42, .5, m)); }
float ggx(float nh, float a){ float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d + 1e-7); }
vec2 envBRDF(float r, float nv){ vec4 c0 = vec4(-1., -.0275, -.572, .022), c1 = vec4(1., .0425, 1.04, -.04), q = r * c0 + c1; float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
vec3 fires(vec3 P, vec3 N){ vec3 s = vec3(0.); for (int i = 0; i < 4; i++) { if (uFire[i].w <= 0.) continue; vec3 l = uFire[i].xyz - P; float d2 = dot(l, l); s += vec3(1., .36, .10) * uFire[i].w * sat(dot(N, l) / sqrt(d2) * .7 + .3) / (d2 + 1.2) * sat(1. - d2 / 400.); } return s; }
vec3 lit(vec3 P, vec3 N, vec3 V, vec3 alb, float rough, float metal, float ao, float sh, float back, vec3 bcol){
  vec3 F0 = mix(vec3(.04), alb, metal), dif = alb * (1. - metal); float nl = sat(dot(N, uSun)), nv = sat(dot(N, V)) + 1e-3; vec3 H = normalize(uSun + V); float a = max(rough * rough, .02), nh = sat(dot(N, H)), k = a * .5; float vis = .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)); vec3 F = F0 + (1. - F0) * pow(1. - sat(dot(V, H)), 5.);
  vec3 r = dif * (uSunC / PI * nl * sh * mix(ao, 1., .6) + irr(N) * ao + fires(P, N) * mix(ao, 1., .4)); r += min(vec3(9.), uSunC * nl * sh * ggx(nh, a) * vis * F); r += bcol * uSunC / PI * back * sh * sat(-dot(N, uSun) * .7 + .3) * (.35 + 1.6 * pow(sat(dot(-V, uSun)), 5.)); vec2 ab = envBRDF(rough, nv); vec3 R = reflect(-V, N); float so = sat(pow(nv + ao, 1.5) - 1. + ao); vec3 ev = skyL(vec3(R.x, max(R.y, .02), R.z), 2. + rough * 5.) * mix(.22, 1., sat(R.y * 2.2 + .55)); ev = ev / (1. + ev * .25); r += ev * (F0 * ab.x + ab.y) * so; return r; }
`,Vc=`uniform sampler2D uHM; uniform vec4 uHB;
vec4 hm(vec2 p){ vec2 q = (p - uHB.xy) / uHB.z; ivec2 i = ivec2(floor(q)); vec2 f = q - floor(q); ivec2 m = textureSize(uHM, 0) - 1; vec4 a = texelFetch(uHM, clamp(i, ivec2(0), m), 0), b = texelFetch(uHM, clamp(i + ivec2(1, 0), ivec2(0), m), 0), c = texelFetch(uHM, clamp(i + ivec2(0, 1), ivec2(0), m), 0), d = texelFetch(uHM, clamp(i + ivec2(1), ivec2(0), m), 0); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }`,Ed="vec3 bump(vec3 N, vec3 P, vec2 uv, vec2 nn){ vec3 dx = dFdx(P), dy = dFdy(P); vec2 ux = dFdx(uv), uy = dFdy(uv); float det = ux.x * uy.y - ux.y * uy.x; if (abs(det) < 1e-14) return N; vec3 T = (dx * uy.y - dy * ux.y) * sign(det); T /= length(T) + 1e-12; T -= N * dot(N, T); T /= length(T) + 1e-9; vec3 B = (dy * ux.x - dx * uy.x) * sign(det); B /= length(B) + 1e-12; return normalize(T * nn.x + B * nn.y + N * sqrt(max(.1, 1. - dot(nn, nn)))); }"});function Yn(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function qc(r,t){let e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,a=n*n*(3-2*n),o=s*s*(3-2*s),l=(c,h)=>Yc[Yc[c&255]+h&255]/255;return(l(e,i)*(1-a)+l(e+1,i)*a)*(1-o)+(l(e,i+1)*(1-a)+l(e+1,i+1)*a)*o}function mr(r,t,e=4){let i=0,n=.5,s=0;for(let a=0;a<e;a++)i+=n*qc(r,t),s+=n,n*=.5,r=r*2.03+17.1,t=t*2.03+9.7;return i/s}var at,Y,Bt,gr,ye,Ie,we,Yc,fi=ue(()=>{Ki();at={mul(r,t,e){let[i,n,s,a]=t,[o,l,c,h]=e;return r[0]=a*o+i*h+n*c-s*l,r[1]=a*l-i*c+n*h+s*o,r[2]=a*c+i*l-n*o+s*h,r[3]=a*h-i*o-n*l-s*c,r},inv(r){return[-r[0],-r[1],-r[2],r[3]]},axis(r,t,e,i){let n=Math.sin(i/2),s=Math.hypot(r,t,e)||1;return[r/s*n,t/s*n,e/s*n,Math.cos(i/2)]},rot(r,t){let[e,i,n,s]=r,[a,o,l]=t,c=2*(i*l-n*o),h=2*(n*a-e*l),A=2*(e*o-i*a);return[a+s*c+i*A-n*h,o+s*h+n*c-e*A,l+s*A+e*h-i*c]},slerp(r,t,e){let n=r[0]*t[0]+r[1]*t[1]+r[2]*t[2]+r[3]*t[3]<0?-1:1,s=[0,1,2,3].map(o=>r[o]*(1-e)+t[o]*n*e),a=Math.hypot(...s)||1;return s.map(o=>o/a)},from(r,t){let e=Math.hypot(...r)||1,i=Math.hypot(...t)||1,n=(r[0]*t[0]+r[1]*t[1]+r[2]*t[2])/e/i;if(n<-.99999)return Math.abs(r[0])<.9*e?at.axis(0,-r[2],r[1],Math.PI):at.axis(r[2],0,-r[0],Math.PI);let s=[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]],a=1+n,o=Math.hypot(s[0]/e/i,s[1]/e/i,s[2]/e/i,a);return[s[0]/e/i/o,s[1]/e/i/o,s[2]/e/i/o,a/o]},basis(r,t,e){let i=new te().makeBasis(new U(...r),new U(...t),new U(...e)),n=new ei().setFromRotationMatrix(i);return[n.x,n.y,n.z,n.w]}},Y={sub:(r,t)=>[r[0]-t[0],r[1]-t[1],r[2]-t[2]],add:(r,t)=>[r[0]+t[0],r[1]+t[1],r[2]+t[2]],mul:(r,t)=>[r[0]*t,r[1]*t,r[2]*t],dot:(r,t)=>r[0]*t[0]+r[1]*t[1]+r[2]*t[2],cross:(r,t)=>[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]],len:r=>Math.hypot(...r),norm:r=>{let t=Math.hypot(...r)||1;return[r[0]/t,r[1]/t,r[2]/t]},lerp:(r,t,e)=>[r[0]+(t[0]-r[0])*e,r[1]+(t[1]-r[1])*e,r[2]+(t[2]-r[2])*e]},Bt=(r,t=0,e=1)=>r<t?t:r>e?e:r,gr=(r,t,e)=>r+(t-r)*e,ye=(r,t,e)=>(e=Bt((e-r)/(t-r)),e*e*(3-2*e)),Ie=r=>(r=(r+Math.PI)%(Math.PI*2),r<0?r+Math.PI:r-Math.PI),we=(r,t,e,i)=>r+(t-r)*(1-Math.exp(-e*i));Yc=new Uint8Array(512);{let r=Yn(11),t=[...Array(256).keys()];for(let e=255;e>0;e--){let i=Math.floor(r()*(e+1));[t[e],t[i]]=[t[i],t[e]]}for(let e=0;e<512;e++)Yc[e]=t[e&255]}});var Wc,Cd=ue(()=>{Wc={sh:[[1.55432,.53319,.87531],[-.0349,.04666,.2546],[-.56391,-.13456,-.10199],[-.20504,-.04707,.01607],[-.00856,97e-5,.0145],[-.06874,-.01809,-.02189],[.18361,.03682,.02109],[.10906,.01087,-.01865],[.13675,.04404,.03287]],sunu:.5972,smax:12,hz:[[.504,.161,.453],[.589,.128,.341],[.73,.119,.296],[.618,.123,.339],[.536,.117,.335],[.493,.127,.378],[.987,.13,.307],[.667,.169,.466],[1.018,.184,.457],[.89,.222,.543],[1.557,.316,.69],[2.053,.367,.739],[.87,.33,.724],[1.114,.354,.575],[1.998,.495,.475],[2.933,.638,.355],[6.461,1.149,.162],[9.822,1.08,.024],[16.315,.647,.003],[16.656,.527,.015],[6.088,.46,.025],[5.048,.85,.138],[3.844,1.218,.381],[4.173,1.443,.54],[2.318,.856,.711],[1.24,.372,.495],[.613,.18,.341],[.557,.169,.405],[.558,.207,.551],[.42,.156,.452],[.434,.172,.51],[.43,.165,.496]]}});var kI,Jc,re,Zc,zo,Xc,_d=ue(()=>{Ki();Id();Kc();fi();Cd();kI="out vec2 vT; void main(){ vT = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Jc=class{constructor(){this.g=new Pe,this.g.setAttribute("position",new zt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new se(this.g),this.m.frustumCulled=!1,this.s=new rs,this.s.add(this.m),this.s.matrixWorldAutoUpdate=!1,this.c=new cs}mat(t,e,i={}){return new _i({glslVersion:Ar,vertexShader:kI,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; in vec2 vT; layout(location=0) out vec4 o;
`+t,uniforms:e,depthTest:!1,depthWrite:!1,...i})}draw(t,e,i,n=0,s=0){this.m.material=e,t.setRenderTarget(i,n,s),t.render(this.s,this.c)}},re=r=>({value:r}),Zc={high:{px:1,msaa:4,sm:[2048,2048],men:2600,grass:1,low:0,far:150},mid:{px:1,msaa:2,sm:[2048,1536],men:1800,grass:.6,low:0,far:120},low:{px:.8,msaa:0,sm:[1024,1024],men:1100,grass:.28,low:1,far:80}},zo=class{constructor(t,e,i="high"){this.base=e,this.cv=t;let n=this.gl=new Oo({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(n.autoClear=!1,n.outputColorSpace=mn,n.toneMapping=Fi,n.info.autoReset=!1,!n.getContext().getExtension("EXT_color_buffer_float")&&!n.getContext().getExtension("EXT_color_buffer_half_float"))throw new Error("\uC774 \uBE0C\uB77C\uC6B0\uC800\uB294 \uD544\uC694\uD55C \uADF8\uB798\uD53D \uAE30\uB2A5\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4");this.scene=new rs,this.ss=new rs,this.scene.matrixWorldAutoUpdate=this.ss.matrixWorldAutoUpdate=!1,this.cam=new ti(58,1.78,.12,2600),this.quad=new Jc,this.kt=new xn().setTranscoderPath(e+"lib/basis/").detectSupport(n),this.pre=[],this.t=0,this.frame=0,this.Q={...Zc[i]},this.qn=i;let s=Wc.sunu*Math.PI*2,a=12.5*Math.PI/180;this.sun=new U(Math.sin(s)*Math.cos(a),Math.sin(a),Math.cos(s)*Math.cos(a));let o=256,l=new Uint8Array(o*o*4),c=(A,u,f,d)=>{let p=0,g=.5,m=0;for(let E=0;E<d;E++){let B=f<<E,C=A/o*B,M=u/o*B,x=Math.floor(C),I=Math.floor(M),_=C-x,T=M-I,S=_*_*(3-2*_),Q=T*T*(3-2*T),N=(b,F)=>qc(b%B+E*37,F%B+E*91);p+=g*((N(x,I)*(1-S)+N(x+1,I)*S)*(1-Q)+(N(x,I+1)*(1-S)+N(x+1,I+1)*S)*Q),m+=g,g*=.5}return p/m};for(let A=0;A<o;A++)for(let u=0;u<o;u++){let f=(A*o+u)*4;l[f]=c(u,A,8,4)*255,l[f+1]=c(u,A,32,3)*255,l[f+2]=c(u,A,4,5)*255,l[f+3]=(Math.sin(u*12.9898+A*78.233)*43758.5453%1+1)%1*255}let h=new ii(l,o,o);h.wrapS=h.wrapT=Dn,h.minFilter=hi,h.magFilter=de,h.generateMipmaps=!0,h.needsUpdate=!0,this.U={uTime:re(0),uCam:re(new U),uSun:re(this.sun),uSunC:re(new U(8.6,3.9,1.75)),uSH:re(Wc.sh.map(A=>new U(A[0]*.72,A[1]*.86,A[2]*1.12))),uSky:re(null),uNoise:re(h),uSM:re([new te,new te]),uS0:re(null),uS1:re(null),uFog:re(new Kt(.00125,.04,1,.46)),uSTx:re(new kt),uFire:re([0,1,2,3].map(()=>new Kt)),uWind:re(new Kt(.8,-.35,1,0))},this.sc=[0,1].map(()=>{let A=new Js(-1,1,1,-1,0,1);return A.matrixAutoUpdate=!1,A}),this.sc[0].layers.set(1),this.sc[1].layers.set(2),this.mkShadow(),this.post=new Xc(n,this.quad,this.U)}mkShadow(){this.srt?.forEach(t=>{t.depthTexture.dispose(),t.dispose()}),this.srt=this.Q.sm.map(t=>{let e=new Qi(t,t,Ai);return e.compareFunction=qr,e.minFilter=e.magFilter=de,new ze(t,t,{format:Vi,type:Tt,depthTexture:e,minFilter:ie,magFilter:ie})}),this.U.uS0.value=this.srt[0].depthTexture,this.U.uS1.value=this.srt[1].depthTexture,this.U.uSTx.value.set(1/this.Q.sm[0],1/this.Q.sm[1])}mat(t,e,i={},n={}){return new _i({glslVersion:Ar,vertexShader:zc+t,fragmentShader:zc+Ed+e,uniforms:{...this.U,...i},defines:{...this.Q.low?{LOWSH:1}:{},...n.defines||{}},...Object.fromEntries(Object.entries(n).filter(s=>s[0]!=="defines"))})}smat(t,e,i={},n={}){return this.mat(t,e||"void main(){}",i,{side:ce,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3,...n})}add(t,e={}){return t.frustumCulled=!!e.cull,t.matrixAutoUpdate=!1,e.order&&(t.renderOrder=e.order),this.scene.add(t),t}shade(t,e,i=3){let n=new se(t,e);return n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.mask=i<<1,this.ss.add(n),n}async tex(t,e,i=4){let n=await(await fetch(this.base+"assets/tex/"+t)).arrayBuffer();if(t.endsWith(".ktx2")){let o=await new Promise((l,c)=>this.kt.parse(n,l,c));return o.wrapS=o.wrapT=Dn,o.minFilter=hi,o.magFilter=de,o.anisotropy=i,o.colorSpace=e?Ne:si,o.needsUpdate=!0,o}let s=await createImageBitmap(new Blob([n]),{imageOrientation:"flipY",colorSpaceConversion:"none"}),a=new Ye(s);return a.flipY=!1,a.wrapS=Dn,a.minFilter=hi,a.magFilter=de,a.generateMipmaps=!0,a.colorSpace=si,a.needsUpdate=!0,a}size(t,e,i=1){let n=this.Q.px*i;this.w=t,this.h=e,this.rw=Math.max(2,Math.round(t*n)),this.rh=Math.max(2,Math.round(e*n)),this.gl.setPixelRatio(1),this.gl.setSize(this.rw,this.rh,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.post.size(this.rw,this.rh,this.Q.msaa)}casc(t,e,i){let n=this.sc[t],s=this.sun,a=new U(0,1,0),o=n.matrixWorld;o.lookAt(s,new U,a);let l=new te().extractRotation(o),c=l.clone().transpose(),h=i.clone().applyMatrix4(c),A=2*e/this.Q.sm[t];h.x=Math.floor(h.x/A)*A,h.y=Math.floor(h.y/A)*A,h.applyMatrix4(l).addScaledVector(s,260),o.setPosition(h),n.matrix.copy(o),n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.near=1,n.far=260+e*2.4+60,n.updateProjectionMatrix(),n.matrixWorldInverse.copy(o).invert(),n.matrixWorldAutoUpdate=!1,this.U.uSM.value[t].makeTranslation(.5,.5,.5).multiply(new te().makeScale(.5,.5,.5)).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse)}render(t){let{gl:e,cam:i,U:n}=this;this.t+=t,this.frame++,n.uTime.value=this.t,i.updateMatrixWorld(),n.uCam.value.setFromMatrixPosition(i.matrixWorld),e.info.reset();let s=new U(0,0,-1).transformDirection(i.matrixWorld);s.y=0,s.normalize();let a=n.uCam.value.clone();a.y=Math.max(this.gy??0,a.y-6),this.casc(0,17,a.clone().addScaledVector(s,12)),this.casc(1,this.Q.far*.62,a.clone().addScaledVector(s,this.Q.far*.5));for(let o of this.pre)o(this);for(let o=0;o<2;o++)e.setRenderTarget(this.srt[o]),e.clear(!1,!0,!1),e.render(this.ss,this.sc[o]);e.setRenderTarget(this.post.rt.main),e.setClearColor(0,1),e.clear(!0,!0,!1),e.render(this.scene,i),this.post.run(i,this.sun)}},Xc=class{constructor(t,e,i){this.gl=t,this.q=e,this.tx=re(new kt),this.src=re(null),this.dep=re(null),this.blm=re(null),this.ray=re(null),this.amt=re(.8),this.sp=re(new U),this.fx={exp:re(.6),hurt:re(0),fade:re(0),glitch:re(0),sat:re(1),vig:re(1),rad:re(0),slit:re(new Kt),slitK:re(0),flash:re(0),ca:re(0),ink:re(0)},this.pre=e.mat("uniform sampler2D uSrc; uniform vec2 uTx; vec3 g(vec2 t){ vec3 c = min(texture(uSrc, t).rgb, vec3(40.)); return c / (1. + max(c.r, max(c.g, c.b)) * .25); } void main(){ vec3 c = (g(vT + uTx * vec2(-1., -1.)) + g(vT + uTx * vec2(1., -1.)) + g(vT + uTx * vec2(-1., 1.)) + g(vT + uTx * vec2(1., 1.))) * .25; c = c / max(1e-4, 1. - max(c.r, max(c.g, c.b)) * .25); o = vec4(c, 1.); }",{uSrc:this.src,uTx:this.tx}),this.down=e.mat("uniform sampler2D uSrc; uniform vec2 uTx; void main(){ vec3 a = texture(uSrc, vT).rgb * .25; a += (texture(uSrc, vT + uTx * vec2(-1., -1.)).rgb + texture(uSrc, vT + uTx * vec2(1., -1.)).rgb + texture(uSrc, vT + uTx * vec2(-1., 1.)).rgb + texture(uSrc, vT + uTx).rgb) * .125; a += (texture(uSrc, vT + uTx * vec2(-2., 0.)).rgb + texture(uSrc, vT + uTx * vec2(2., 0.)).rgb + texture(uSrc, vT + uTx * vec2(0., 2.)).rgb + texture(uSrc, vT + uTx * vec2(0., -2.)).rgb) * .0625; o = vec4(a, 1.); }",{uSrc:this.src,uTx:this.tx}),this.up=e.mat("uniform sampler2D uSrc; uniform vec2 uTx; uniform float uAmt; void main(){ vec3 a = texture(uSrc, vT).rgb * .25; vec4 k = vec4(uTx, -uTx.x, 0.); a += (texture(uSrc, vT + k.xw).rgb + texture(uSrc, vT - k.xw).rgb + texture(uSrc, vT + k.wy).rgb + texture(uSrc, vT - k.wy).rgb) * .125 + (texture(uSrc, vT + k.xy).rgb + texture(uSrc, vT - k.xy).rgb + texture(uSrc, vT + k.zy).rgb + texture(uSrc, vT - k.zy).rgb) * .0625; o = vec4(a * uAmt, 1.); }",{uSrc:this.src,uTx:this.tx,uAmt:this.amt},{transparent:!0,blending:On,blendSrc:In,blendDst:In}),this.msk=e.mat("uniform sampler2D uSrc, uDep; void main(){ float d = texture(uDep, vT).r; vec3 c = texture(uSrc, vT).rgb; o = vec4(min(c, vec3(6.)) * step(.99999, d), 1.); }",{uSrc:this.src,uDep:this.dep}),this.shaft=e.mat("uniform sampler2D uSrc; uniform vec3 uSp; void main(){ vec2 d = (uSp.xy - vT) / 28.; vec2 t = vT + d * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))); vec3 s = vec3(0.); float w = 1.; for (int i = 0; i < 28; i++) { s += texture(uSrc, t).rgb * w; w *= .955; t += d; } o = vec4(s / 14. * uSp.z, 1.); }",{uSrc:this.src,uSp:this.sp});let n=this.fx;this.fin=e.mat(`uniform sampler2D uSrc, uBlm, uRay; uniform float uExp, uHurt, uFade, uGlitch, uTime, uSat, uVig, uRad, uSlitK, uFlash, uCa, uInk; uniform vec2 uTx; uniform vec4 uSlit;
      vec3 agx(vec3 c){ const mat3 I = mat3(vec3(.856627153315983, .137318972929847, .11189821299995), vec3(.0951212405381588, .761241990602591, .0767994186031903), vec3(.0482516061458583, .101439036467562, .811302368396859)); const mat3 O = mat3(vec3(1.1271005818144368, -.1413297634984383, -.14132976349843826), vec3(-.11060664309660323, 1.157823702216272, -.11060664309660294), vec3(-.016493938717834573, -.016493938717834257, 1.2519364065950405));
        const mat3 R = mat3(vec3(.6274, .0691, .0164), vec3(.3293, .9195, .0880), vec3(.0433, .0113, .8956)); const mat3 S = mat3(vec3(1.6605, -.1246, -.0182), vec3(-.5876, 1.1329, -.1006), vec3(-.0728, -.0083, 1.1187)); c = I * (R * c); c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0., 1.); vec3 x2 = c * c, x4 = x2 * x2; c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + .4298 * x2 + .1191 * c - .00232;
        c = pow(max(c, 0.), vec3(1.26)) * 1.08; float l = dot(c, vec3(.2126, .7152, .0722)); c = l + 1.36 * (c - l); c = O * c; c = pow(max(c, 0.), vec3(2.2)); return clamp(S * c, 0., 1.); }
      float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){ vec2 t = vT, c = t - .5; float r2 = dot(c, c); float edge = 0.; vec3 lc = vec3(0.);
        if (uSlitK > .001) { vec2 a = uSlit.xy, b = uSlit.zw, d = b - a; float L = length(d); d /= L; vec2 n = vec2(-d.y, d.x), q = t - a; float s = dot(q, n), u = dot(q, d) / L; float in_ = smoothstep(-.02, .06, u) * smoothstep(1.02, .94, u); t += d * sign(s) * .018 * uSlitK * in_; edge = in_ * uSlitK; float w = abs(s); lc = (vec3(.10, .95, 1.) * exp(-pow((s - .0035) / .0018, 2.)) + vec3(1., .10, .62) * exp(-pow((s + .0035) / .0018, 2.)) + vec3(.9, .8, 1.) * exp(-pow(s / .0014, 2.)) * 1.3) * edge; }
        if (uGlitch > .001) { float b = floor(t.y * 34.) + floor(uTime * 24.) * 7.; float h = h2(vec2(b, 3.)); t.x += (h - .5) * step(1. - uGlitch * .45, h2(vec2(b, 7.))) * .08 * uGlitch; }
        if (uRad > .001) { t = mix(t, vec2(.5), 0.); }
        float ca = (.0007 + uHurt * .005 + uGlitch * .014 + uCa * .010) * r2 * 4. + edge * .0016; vec3 s; s.r = texture(uSrc, t + c * ca).r; s.g = texture(uSrc, t).g; s.b = texture(uSrc, t - c * ca).b;
        if (uRad > .001) { vec3 m = s; float k = uRad * smoothstep(.05, .5, r2) * .055; for (int i = 1; i < 7; i++) m += min(texture(uSrc, t - c * k * float(i)).rgb, vec3(8.)); s = m / 7.; }
        vec3 b = texture(uBlm, t).rgb; s = mix(s, b, .05) + b * .012 + texture(uRay, t).rgb; s *= uExp * mix(1., 1. - r2 * .85, uVig); s += lc * 3.; s += uFlash * vec3(1., .85, .75);
        s = agx(s); float l = dot(s, vec3(.2126, .7152, .0722)); s = mix(vec3(l), s, uSat * (1. - uHurt * .5)); s += vec3(.40, .012, .02) * uHurt * smoothstep(.10, .55, r2); if (uInk > 0.) { vec3 pp = vec3(.80, .72, .58) * (.25 + .95 * smoothstep(.02, .5, l)); s = mix(s, pp, uInk); } s = mix(s, vec3(0.), uFade);
        s = mix(s * 12.92, 1.055 * pow(max(s, 0.), vec3(1. / 2.4)) - .055, step(.0031308, s)); float g = h2(gl_FragCoord.xy + fract(uTime) * 311.) - .5; s += g * .018 * (1. - l * .6); o = vec4(s, dot(s, vec3(.299, .587, .114))); }`,{uSrc:this.src,uBlm:this.blm,uRay:this.ray,uTx:this.tx,uExp:n.exp,uHurt:n.hurt,uFade:n.fade,uGlitch:n.glitch,uSat:n.sat,uVig:n.vig,uRad:n.rad,uSlit:n.slit,uSlitK:n.slitK,uFlash:n.flash,uCa:n.ca,uInk:n.ink,uTime:i.uTime}),this.fxaa=e.mat(`uniform sampler2D uSrc; uniform vec2 uTx; void main(){ vec4 m = texture(uSrc, vT); float nw = textureOffset(uSrc, vT, ivec2(-1, 1)).a, ne = textureOffset(uSrc, vT, ivec2(1, 1)).a, sw = textureOffset(uSrc, vT, ivec2(-1, -1)).a, se = textureOffset(uSrc, vT, ivec2(1, -1)).a; float lo = min(m.a, min(min(nw, ne), min(sw, se))), hi = max(m.a, max(max(nw, ne), max(sw, se))); if (hi - lo < max(.035, hi * .125)) { vec3 b = (textureOffset(uSrc, vT, ivec2(1, 0)).rgb + textureOffset(uSrc, vT, ivec2(-1, 0)).rgb + textureOffset(uSrc, vT, ivec2(0, 1)).rgb + textureOffset(uSrc, vT, ivec2(0, -1)).rgb) * .25; o = vec4(clamp(m.rgb + (m.rgb - b) * .22, 0., 1.), 1.); return; }
      vec2 d = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se)); float rd = max((nw + ne + sw + se) * .03125, .0078125), rc = 1. / (min(abs(d.x), abs(d.y)) + rd); d = clamp(d * rc, -8., 8.) * uTx; vec4 a = .5 * (texture(uSrc, vT + d * (1. / 3. - .5)) + texture(uSrc, vT + d * (2. / 3. - .5))), b = a * .5 + .25 * (texture(uSrc, vT + d * -.5) + texture(uSrc, vT + d * .5)); o = vec4((b.a < lo || b.a > hi) ? a.rgb : b.rgb, 1.); }`,{uSrc:this.src,uTx:this.tx}),this.rt={}}size(t,e,i){let n=(c,h,A={})=>new ze(Math.max(1,c|0),Math.max(1,h|0),{type:Se,minFilter:de,magFilter:de,depthBuffer:!1,...A});for(let c in this.rt){let h=this.rt[c];Array.isArray(h)?h.forEach(A=>A.dispose()):h.dispose()}let s=new Qi(t,e,Ai);s.minFilter=s.magFilter=ie,this.w=t,this.h=e;let a=this.rt={main:n(t,e,{depthBuffer:!0,depthTexture:s,samples:i}),ma:n(t/4,e/4),mb:n(t/4,e/4),ldr:n(t,e,{type:Tt}),b:[]},o=t>>1,l=e>>1;for(let c=0;c<6&&l>6;c++)a.b.push(n(o,l)),o>>=1,l>>=1}run(t,e){let{gl:i,q:n,rt:s}=this,a=this.w,o=this.h;this.dep.value=s.main.depthTexture,this.src.value=s.main.texture,this.tx.value.set(1/a,1/o),n.draw(i,this.pre,s.b[0]);let l=new Kt(e.x,e.y,e.z,0).applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix),c=l.w>0?Math.max(0,1-Math.max(0,Math.hypot(l.x/l.w,l.y/l.w)-.9)/1.3):0;this.sp.value.set(l.x/l.w*.5+.5,l.y/l.w*.5+.5,c*.045),n.draw(i,this.msk,s.ma),this.src.value=s.ma.texture,n.draw(i,this.shaft,s.mb),this.ray.value=s.mb.texture;for(let h=1;h<s.b.length;h++)this.src.value=s.b[h-1].texture,this.tx.value.set(1/s.b[h-1].width,1/s.b[h-1].height),n.draw(i,this.down,s.b[h]);for(let h=s.b.length-1;h>0;h--)this.src.value=s.b[h].texture,this.tx.value.set(1/s.b[h].width,1/s.b[h].height),n.draw(i,this.up,s.b[h-1]);this.blm.value=s.b[0].texture,this.src.value=s.main.texture,this.tx.value.set(1/a,1/o),n.draw(i,this.fin,s.ldr),this.src.value=s.ldr.texture,n.draw(i,this.fxaa,null)}}});var Ir,Er,Yi,ai,xs,xi,Vo,Ko=ue(()=>{Ki();Kc();fi();Ir=-384,Er=-1152,Yi=1.5,ai=513,xs=897,xi=r=>7*Math.sin(r/95)*ye(-30,-120,r)*ye(-560,-470,r),Vo=class{constructor(){let t=this.D=new Float32Array(ai*xs*4),e=(n,s)=>{let a=Math.abs(n),o=ye(60,170,a),l=Math.max(ye(150,105,a)*ye(-585,-605,s)*ye(-715,-695,s),ye(230,150,a)*ye(-820,-850,s)),c=(mr(n*.0075+3,s*.0075,4)-.5)*(3+16*o)+(mr(n*.035,s*.035+9,3)-.5)*(.9+2.2*o)+o*ye(120,384,a)*30*(.5+mr(n*.004+40,s*.004,3));return c+=8.5*ye(-95,25,s)*ye(200,40,a),c=c*(1-l)+0*l,c-.1*ye(4.5,1.5,Math.abs(n-xi(s)))};for(let n=0;n<xs;n++)for(let s=0;s<ai;s++)t[(n*ai+s)*4]=e(Ir+s*Yi,Er+n*Yi);for(let n=0;n<xs;n++)for(let s=0;s<ai;s++){let a=(n*ai+s)*4,o=t[(n*ai+Math.max(0,s-1))*4],l=t[(n*ai+Math.min(ai-1,s+1))*4],c=t[(Math.max(0,n-1)*ai+s)*4],h=t[(Math.min(xs-1,n+1)*ai+s)*4],A=(o-l)/(2*Yi),u=(c-h)/(2*Yi),f=Math.hypot(A,1,u);t[a+1]=A/f,t[a+2]=u/f;let d=Ir+s*Yi,p=Er+n*Yi,g=Math.abs(d-xi(p)),m=mr(d*.06,p*.06,3),E=ye(5.5+5*m,1.2,g)*.95;E=Math.max(E,ye(.4,.68,mr(d*.022+60,p*.022,3))*ye(70,25,Math.abs(d))*.55);let B=ye(62,36,Math.abs(d))*ye(-590,-606,p)*ye(-706,-690,p),C=ye(110,60,Math.abs(d))*ye(-856,-880,p);E=Math.max(E,B*(.62+.5*m),C*(.55+.5*m)),t[a+3]=Bt(E)}let i=this.tex=new ii(t,ai,xs,ge,_e);i.needsUpdate=!0,this.U={uHM:{value:i},uHB:{value:new Kt(Ir,Er,Yi,0)}}}at(t,e,i=0){let n=(t-Ir)/Yi,s=(e-Er)/Yi;n=Bt(n,0,ai-1.001),s=Bt(s,0,xs-1.001);let a=n|0,o=s|0,l=n-a,c=s-o,h=this.D,A=(o*ai+a)*4+i,u=A+ai*4;return(h[A]*(1-l)+h[A+4]*l)*(1-c)+(h[u]*(1-l)+h[u+4]*l)*c}build(t,e){this.E=t;let i={...this.U,uEA:e.a,uEN:e.n,uTL:{value:e.tl}},n=t.mat("out vec3 vD; void main(){ vec4 p = vec4(position.xy, 1., 1.); mat4 q = inverse(projectionMatrix); vec4 e = q * p; vD = (inverse(viewMatrix) * vec4(e.xyz / e.w, 0.)).xyz; gl_Position = vec4(position.xy, .999999, 1.); }",`in vec3 vD; layout(location=0) out vec4 o;
      float rd(float a, float f, float s){ float n = 0., w = .5; vec2 c = vec2(cos(a), sin(a)); for (int i = 0; i < 6; i++) { n += w * abs(textureLod(uNoise, c * f + s, 0.).r * 2. - 1.); f *= 2.07; s += .213; w *= .50; } return n; }
      void main(){ vec3 d = normalize(vD); vec3 c = skyL(vec3(d.x, max(d.y, .004), d.z), 0.); float s = dot(d, uSun); float az = atan(d.x, d.z), el = d.y / length(d.xz);
        c += vec3(1., .52, .20) * (smoothstep(.99965, .99985, s) * 26. + pow(max(s, 0.), 900.) * 3.5 + pow(max(s, 0.), 90.) * .55); vec3 f = fogCol(d);
        for (int i = 0; i < 4; i++) { float k = float(i); float h = (.145 - k * .026) * (.18 + 1.45 * pow(1. - rd(az, .16 + .10 * k, .13 + .29 * k), 1.7)) * (.75 + .35 * sin(az * 3. + k * 2.)) - .010 * k + .012; float w = max(fwidth(el), 1e-4); float m = smoothstep(w, -w, el - h); float up = sat(el / max(h, .01)); vec3 mc = mix(f * .92, vec3(.040, .022, .085), (.30 + .19 * k) * (.30 + .70 * up)); c = mix(c, mc, m); }
        if (el < 0.) c = f; o = vec4(c, 1.); }`,{},{depthWrite:!1}),s=new Pe;s.setAttribute("position",new zt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),t.add(new se(s,n),{order:5});let a=Vc+"in vec2 iO; out vec3 vP, vN; out float vM; void main(){ vec2 p = position.xz + iO; vec4 h = hm(p); vP = vec3(p.x, h.x + position.y, p.y); vN = normalize(vec3(h.y, sqrt(max(0., 1. - h.y * h.y - h.z * h.z)), h.z)); vM = h.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",l=t.mat(a,`uniform sampler2DArray uEA, uEN; uniform float uTL; in vec3 vP, vN; in float vM; layout(location=0) out vec4 o;
      void main(){ vec3 N = normalize(vN), V = uCam - vP; float L = length(V); V /= L; vec2 u = vP.xz; vec4 n0 = texture(uNoise, u * .013), n1 = texture(uNoise, u * .11); float far = sat(L / 70.), fg = smoothstep(55., 125., L);
        vec3 ga = texture(uEA, vec3(u / 2.6, uTL)).rgb, ma = texture(uEA, vec3(u / 3.4, uTL + 1.)).rgb, da = texture(uEA, vec3(u / 3.1, uTL + 2.)).rgb, ta = texture(uEA, vec3(u / 2.9, uTL + 3.)).rgb; vec3 g2 = texture(uEA, vec3(u.yx / 11.7, uTL)).rgb, m2 = texture(uEA, vec3(u.yx / 13.1, uTL + 1.)).rgb; ga = mix(ga, g2, .30 + .45 * far); ma = mix(ma, m2, .25 + .45 * far);
        float m = sat((vM + (n1.r - .5) * .55 + (dot(ga, vec3(.33)) - .2) * -.8 - .38) * 3.2), w = sat((vM - .72 + (n0.r - .5) * .6) * 4.); m *= mix(1., smoothstep(.55, .95, vM) * .75, fg); w *= 1. - fg; vec3 soil = mix(da, ma, sat(n0.g * 2.2 - .5)); soil = mix(soil, ta, w * .85); ga *= mix(vec3(1.05, .82, .50), vec3(1.15, .98, .62), n0.b) * 1.15; ga = mix(ga, mix(vec3(.40, .268, .100), vec3(.31, .245, .118), sat(n0.b * 1.3 - .15 + n1.r * .3)) * (.62 + .5 * n1.r), fg * .92); { float l = dot(soil, vec3(.3, .59, .11)); soil = mix(soil, vec3(.30, .19, .105) * (.45 + 1.2 * l), fg); m *= 1. - .55 * fg; } vec3 a = mix(ga, soil, m);
        vec4 gn = texture(uEN, vec3(u / 2.6, uTL)), sn = mix(texture(uEN, vec3(u / 3.4, uTL + 1.)), texture(uEN, vec3(u / 2.9, uTL + 3.)), w); vec3 nn = mix(gn.xyz, sn.xyz, m); vec2 t = (nn.xy * 2. - 1.) * (1.25 - .9 * far) * (1. - .7 * fg); N = normalize(vec3(N.x + t.x, N.y, N.z - t.y)); float rough = mix(.96, mix(clamp(nn.z * 1.05 - w * .16, .46, 1.), .96, far), m);
        rough = max(rough, mix(.40, .92, smoothstep(14., 42., L))); float sh = shadow(vP, normalize(vN)); float wrapd = (1. - m) * .5; vec3 c = lit(vP, N, V, a, rough, 0., .92, sh, wrapd, a * vec3(1.2, .8, .35)); { float b = pow(sat(dot(-V, uSun)), 3.); c += (1. - m) * fg * a * vec3(1.25, .85, .42) * uSunC / PI * sh * (.12 + 1.1 * b); } o = vec4(fog(c, vP), 1.); }`,i);this.lod=[[32,1],[8,4],[2,16]].map(([c])=>{let h=new qe,A=[],u=[],f=32,d=c+3;for(let g=0;g<d;g++)for(let m=0;m<d;m++){let E=m===0||g===0||m===d-1||g===d-1;A.push(Bt(m-1,0,c)*f/c,E?-1.8:0,Bt(g-1,0,c)*f/c)}for(let g=0;g<d-1;g++)for(let m=0;m<d-1;m++){let E=g*d+m;u.push(E,E+d,E+1,E+1,E+d,E+d+1)}h.setAttribute("position",new zt(new Float32Array(A),3)),h.setIndex(u);let p=new Oe(new Float32Array(2048),2);return p.setUsage(di),h.setAttribute("iO",p),h.instanceCount=0,t.add(new se(h,l)),{g:h,at:p}}),this.ch=[];for(let c=Er;c<Er+(xs-1)*Yi-1;c+=32)for(let h=Ir;h<Ir+(ai-1)*Yi-1;h+=32)this.ch.push([h,c,this.at(h+16,c+16)]);this.fr=new zi,this.sp=new en(new U,30),this.pm=new te,t.pre.push(()=>this.cull()),this.grass(t,i)}cull(){let t=this.E,e=t.U.uCam.value;this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(t.cam.projectionMatrix,t.cam.matrixWorldInverse));let i=[0,0,0];for(let[n,s,a]of this.ch){if(this.sp.center.set(n+16,a,s+16),!this.fr.intersectsSphere(this.sp))continue;let o=Math.hypot(n+16-e.x,s+16-e.z),l=o<62?0:o<210?1:2,c=this.lod[l].at.array;c[i[l]*2]=n,c[i[l]*2+1]=s,i[l]++}this.lod.forEach((n,s)=>{n.g.instanceCount=i[s],n.at.clearUpdateRanges(),n.at.addUpdateRange(0,i[s]*2),n.at.needsUpdate=!0})}grass(t,e){let i=(o,l,c,h,A,u,f)=>{let d=Yn(u),p=[],g=[],m=[];for(let B=0;B<o;B++){let C=d()*6.283,M=Math.sqrt(d())*h,x=Math.cos(C)*M,I=Math.sin(C)*M,_=d()*6.283,T=A*(.55+.6*d()),S=.15+.55*d(),Q=p.length/3;for(let N=0;N<=l;N++){let b=N/l,F=c*(1-b*.93);for(let P of N<l?[-1,1]:[0])p.push(x,T*b,I),g.push(P*F,b,_,S)}for(let N=0;N<l;N++){let b=Q+N*2;N<l-1?m.push(b,b+1,b+2,b+1,b+3,b+2):m.push(b,b+1,b+2)}if(f){let N=p.length/3;for(let b=0;b<=4;b++){let F=b/4,P=.055*Math.sin((F*.86+.1)*Math.PI)+.004;for(let z of[-1,1])p.push(x,T*(1+F*.3),I),g.push(z*P,1+F*.3,_,S+10)}for(let b=0;b<4;b++){let F=N+b*2;m.push(F,F+1,F+2,F+1,F+3,F+2)}}}let E=new qe;return E.setAttribute("position",new zt(new Float32Array(p),3)),E.setAttribute("q",new zt(new Float32Array(g),4)),E.setIndex(m),E},n=Vc+`in vec4 q; in vec4 iG; uniform vec4 uR; uniform vec2 uHS; uniform vec4 uPush[3]; uniform vec4 uCutG; out vec3 vP, vN; out vec4 vC;
      void main(){ vec2 g = iG.xy * uR.x; vec2 b = g + floor((uCam.xz - g) / uR.x + .5) * uR.x; vec4 h = hm(b); float D = distance(b, uCam.xz); vec4 n0 = textureLod(uNoise, b * .013, 0.), n1 = textureLod(uNoise, b * .045, 0.); float cl = n1.r * .75 + n0.b * .55; float lane = smoothstep(75., 30., abs(b.x));
        float s = smoothstep(.62, .22, h.w) * smoothstep(uR.y * .9, uR.y, D) * smoothstep(uR.x * .5, uR.x * .40, D); float hs = mix(uHS.x, uHS.y, sat(cl * 1.7 - .55)) * mix(1., .52, lane); 
        if (uCutG.w > 0.) { hs = mix(hs, min(hs, .16), smoothstep(uCutG.z, uCutG.z - 1.2, distance(b, uCutG.xy))); }
        s *= step(iG.w, uR.z * mix(.55, 1., sat(cl * 1.6 - .3))); if (uR.w > 0.) s *= step(.56, n1.b * .6 + n0.g * .5) * mix(1., 0., lane); if (s <= .01) { gl_Position = vec4(2., 2., 2., 0.); return; }
        float c = cos(iG.z), k = sin(iG.z); vec3 p = position; p.xz = mat2(c, k, -k, c) * p.xz; float f = q.z + iG.z, t = min(q.y, 1.3); float isP = step(5., q.w); vec2 dir = vec2(cos(f), sin(f)); float bend = (q.w - 10. * isP) * t * t * .42; float gu = textureLod(uNoise, b * .011 - uWind.xy * uTime * .10, 0.).r; float wd = (gu * 1.5 - .25) * uWind.z + .10 * sin(uTime * 3.1 + b.x * 1.7 + b.y * 1.1 + f); vec2 off = dir * bend + uWind.xy * wd * t * t * .62; float H = hs * s; vec3 P = vec3(b.x, h.x, b.y) + vec3(p.x + off.x * H, 0., p.z + off.y * H); P.y += p.y * H * (1. - .28 * min(1., length(off)));
        for (int i = 0; i < 3; i++) { vec2 e = P.xz - uPush[i].xz; float d = length(e); float w = sat(1. - d / uPush[i].w) * t; P.xz += e / (d + .05) * w * .55; P.y -= w * p.y * H * .7; }
        vec3 V = uCam - P; vec2 sd = normalize(vec2(V.z, -V.x) + dir * .35 * length(V.xz)); float wdth = q.x * (uR.w > 0. ? 1. + D * .020 : 1. + D * uHS.x * .045); P.xz += sd * wdth; vP = P; vN = normalize(vec3(dir.x * .5, .75, dir.y * .5) + vec3(sd.y, 0., -sd.x) * .5); vC = vec4(t, n0.b, iG.w, isP); gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.); }`,s="in vec3 vP, vN; in vec4 vC; layout(location=0) out vec4 o; void main(){ vec3 V = normalize(uCam - vP); float t = vC.x; vec3 a = mix(vec3(.115, .075, .030), mix(vec3(.50, .335, .125), vec3(.42, .33, .17), vC.z), smoothstep(0., .75, t)); a = mix(a, a * vec3(.82, 1.02, .62), vC.y * .5); if (vC.w > .5) a = mix(vec3(.60, .49, .37), vec3(.40, .28, .16), sat(length(uCam - vP) / 60.)); float sh = shadow(vP, vec3(0., 1., 0.)); float ao = mix(.35, 1., sat(t)); float b = pow(sat(dot(-V, uSun)), 3.); vec3 c = a * (irr(normalize(vN)) * ao + uSunC / PI * sh * (.28 + .22 * sat(dot(vN, uSun))) * ao + fires(vP, vec3(0., 1., 0.))); c += a * vec3(1.25, .85, .42) * uSunC / PI * sh * (.18 + 2.1 * b) * smoothstep(.0, .8, t) * (vC.w > .5 ? 1.7 : .8); o = vec4(fog(c, vP), 1.); }";this.push={value:[0,1,2].map(()=>new Kt(0,-99,0,.8))},this.cutG={value:new Kt};let a=(o,l)=>{let c=Yn(l),h=new Float32Array(o*4),A=Math.ceil(Math.sqrt(o));for(let u=0;u<o;u++)h[u*4]=(u%A+c())/A,h[u*4+1]=(Math.floor(u/A)+c())/A,h[u*4+2]=c()*6.283,h[u*4+3]=c();return new Oe(h,4)};this.gr=[[i(7,3,.0062,.17,1,1),30,0,.34,.82,26e3,0],[i(6,2,.011,.3,1,2),84,12.5,.34,.82,3e4,0],[i(5,1,.026,.62,1,3),240,36,.36,.8,3e4,0],[i(6,4,.008,.34,1,4,1),150,0,1.25,1.95,5200,1]].map(([o,l,c,h,A,u,f],d)=>{o.setAttribute("iG",a(u,40+d)),o.instanceCount=u;let p={...e,uR:{value:new Kt(l,c,t.Q.grass,f)},uHS:{value:new kt(h,A)},uPush:this.push,uCutG:this.cutG};return t.add(new se(o,t.mat(n,s,p,{side:ce}))),{u:p,g:o,n:u}})}quality(t){for(let e of this.gr)e.u.uR.value.z=t}}});async function xd(r,t){let e=async c=>{let h=await(await fetch(r.base+"assets/"+c)).arrayBuffer();return t?.(),h},[i,n,s,a,o,l]=await Promise.all([e("env.json").then(c=>JSON.parse(new TextDecoder().decode(c))),e("env.bin").then(HI),r.tex("env_a.ktx2",1,8).then(c=>(t?.(),c)),r.tex("env_n.ktx2",0,4).then(c=>(t?.(),c)),r.tex("sky.jpg"),r.tex("flags.png")]);return r.U.uSky.value=o,o.wrapT=Ci,{J:i,raw:n,a:{value:s},n:{value:a},fl:{value:l},tl:i.mats.length}}var HI,yd,zI,Yo,jr,qo,Wo,$c=ue(()=>{Ki();fi();HI=async r=>new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();yd=r=>`in vec4 nrm; in vec2 tuv; in vec4 ti; in mat4 iM; in vec3 iT; ${r?"":"out vec3 vP, vN; out vec2 vUv; out float vAo; out vec3 vT; flat out float vL;"} void main(){ vec4 p = iM * vec4(position, 1.); ${r?"":"vP = p.xyz; vN = mat3(iM) * (nrm.xyz / 127.); vUv = tuv; vAo = nrm.w / 127.; vec3 t = ti.rgb / 255.; vT = t * t * 2. * iT; vL = ti.a;"} gl_Position = projectionMatrix * viewMatrix * p; }`,zI=`uniform sampler2DArray uEA, uEN; in vec3 vP, vN; in vec2 vUv; in float vAo; in vec3 vT; flat in float vL; layout(location=0) out vec4 o;
void main(){ float em = step(127.5, vL), L = vL - em * 128.; vec3 N = normalize(vN), V = uCam - vP; float D = length(V); V /= D; bool cloth = abs(L - 7.) < .5; if (dot(N, V) < 0.) N = -N; vec3 c = texture(uEA, vec3(vUv, L)).rgb; vec4 n = texture(uEN, vec3(vUv, L)); vec3 a = c * vT * (L < .5 ? .95 : 1.35); float st = texture(uNoise, vec2(dot(vP.xz, vec2(.11)), vP.y * .02)).r; a *= .72 + .56 * st; if (D < 60.) N = bump(N, vP, vUv, (n.xy * 2. - 1.) * 1.1); float me = abs(L - 11.) < .5 ? .75 : 0.; float sh = shadow(vP, normalize(vN) * sign(dot(normalize(vN), V))); vec3 r = lit(vP, N, V, a, clamp(n.b, .3, 1.), me, vAo, sh, cloth ? .6 : 0., a * 1.1); if (em > .5) { float f = .85 + .15 * sin(uTime * 7. + vP.x * 3.) ; r += vec3(2.6, 1.05, .30) * f * (.6 + .8 * c.r) * min(vT.r * vT.r, 1.); } o = vec4(fog(r, vP), 1.); }`,Yo=class{constructor(t,e,i){this.E=t,this.env=e,this.land=i;let n={uEA:e.a,uEN:e.n};this.m=t.mat(yd(0),zI,n,{side:ce}),this.dm=t.smat(yd(1)),this.G={},this.I={},this.col=[];for(let s in e.J.mesh){let a=e.J.mesh[s],o=e.raw,l=this.G[s]={position:new zt(new Float32Array(o,a.pos,a.nv*3),3),nrm:new zt(new Int8Array(o,a.nrm,a.nv*4),4),tuv:new zt(new Float32Array(o,a.uv,a.nv*2),2),ti:new zt(new Uint8Array(o,a.ti,a.nv*4),4),ix:new zt(new Uint32Array(o,a.idx,a.ni),1)};l.j=a}}put(t,e,i,n=0,s=1,a={}){let o=a.y??this.land.at(e,i),l=this.I[t]||=[],c={m:new te().compose(new U(e,o+(a.dy||0),i),new ei().setFromEuler(new ji(a.rx||0,n,a.rz||0,"YXZ")),new U(...Array.isArray(s)?s:[s,s,s])),t:a.t||[1,1,1]};return l.push(c),a.r&&this.col.push([e,i,a.r]),a.box&&this.col.push([e,i,a.box[0],a.box[1],n]),c}turn(t,e){let i=this.I[t][0],n=this.I[t].mesh.geometry.attributes.iM,s=new U().setFromMatrixPosition(i.m);i.m.makeRotationY(e).setPosition(s),n.array.set(i.m.elements,0),n.needsUpdate=!0}build(){for(let t in this.I){let e=this.I[t],i=this.G[t],n=new qe;for(let c of["position","nrm","tuv","ti"])n.setAttribute(c,i[c]);n.setIndex(i.ix);let s=new Float32Array(e.length*16),a=new Float32Array(e.length*3);e.forEach((c,h)=>{s.set(c.m.elements,h*16),a.set(c.t,h*3)}),n.setAttribute("iM",new Oe(s,16)),n.setAttribute("iT",new Oe(a,3)),n.instanceCount=e.length;let o=this.E.add(new se(n,this.m)),l=this.E.shade(n,this.dm,t==="castle"?2:3);this.I[t].mesh=o,o.userData.s=l}}},jr=`in vec4 iP, iD, iF, iC; uniform sampler2D uBones; uniform vec4 uGr[3]; uniform vec2 uMv; vec3 plc(vec3 p){ float c = cos(iP.w), s = sin(iP.w); return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); }
vec3 pole(float y, vec2 q){ vec3 p = vec3(q.x, y, q.y); if (iD.x < 0.) return iP.xyz + plc(p); vec4 g = vec4(p, 1.); vec3 r = vec3(dot(uGr[0], g), dot(uGr[1], g), dot(uGr[2], g)); int b = int(iD.y) * 3, w = int(iD.x); vec4 h = vec4(r, 1.); r = vec3(dot(texelFetch(uBones, ivec2(b, w), 0), h), dot(texelFetch(uBones, ivec2(b + 1, w), 0), h), dot(texelFetch(uBones, ivec2(b + 2, w), 0), h)); return iP.xyz + plc(r); }
void clo(vec2 uv, out vec3 P, out vec3 N){ float top = iF.w, u = uv.x, v = uv.y; float ph = iD.z * 6.28; vec3 a = pole(top - v * iF.y, vec2(0.)); vec2 wd = normalize(uWind.xy + vec2(1e-3)); vec2 d = normalize(wd * (.55 + uWind.z * .5) + iC.zw); vec3 D = vec3(d.x, 0., d.y), S = vec3(-d.y, 0., d.x); float tail = max(0., u - 1.); float am = .16 * iF.x * (.35 + min(u, 1.) + max(0., u - 1.) * .35); float w1 = u * 5.2 - uTime * (6.2 + iD.z) + ph + v * 1.3, w2 = u * 11. - uTime * 9.7 + ph * 1.7 - v * 2.; float o = sin(w1) * am + sin(w2) * am * .28; P = a + D * u * iF.x * .96 + S * o + vec3(0., -.16 * u * u * iF.x - .05 * sin(w1 * .7) * u, 0.); float dd = (cos(w1) * 5.2 + cos(w2) * 3.) * am / iF.x; N = normalize(S - D * dd + vec3(0., .12, 0.)); }`,qo=class{constructor(t,e,i,n,s=260){this.E=t,this.men=n,this.L=[],this.max=s;let a=e.T.fl,o=a.grip.R,l=new te().compose(new U(...o.rp),new ei(...o.rq),new U(1,1,1)).elements,c={uBones:{value:n.rt.texture},uGr:{value:[0,1,2].map(m=>new Kt(l[m],l[4+m],l[8+m],l[12+m]))},uMv:{value:new kt},uFl:i.fl};this.at=["iP","iD","iF","iC"].map(()=>{let m=new Oe(new Float32Array(s*4),4);return m.setUsage(di),m});let h=m=>(["iP","iD","iF","iC"].forEach((E,B)=>m.setAttribute(E,this.at[B])),m.instanceCount=0,m),A=(m,E,B,C=0)=>{let M=new qe,x=[],I=[];for(let _=0;_<=E;_++)for(let T=0;T<=m;T++)x.push(C+T/m*B,_/E,0);for(let _=0;_<E;_++)for(let T=0;T<m;T++){let S=_*(m+1)+T;I.push(S,S+m+1,S+1,S+1,S+m+1,S+m+2)}return M.setAttribute("position",new zt(new Float32Array(x),3)),M.setIndex(I),h(M)},u=this.cg=A(14,10,1),f=jr+"out vec3 vP, vN; out vec2 vUv; flat out vec4 vF, vC2; void main(){ clo(position.xy, vP, vN); vUv = position.xy; vF = iF; vC2 = vec4(iC.xy, iD.zw); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }";this.cl=t.add(new se(u,t.mat(f,"uniform sampler2D uFl; in vec3 vP, vN; in vec2 vUv; flat in vec4 vF, vC2; layout(location=0) out vec4 o; void main(){ vec3 N = normalize(vN), V = normalize(uCam - vP); float bk = 1.; if (dot(N, V) < 0.) { N = -N; bk = -1.; } int s = int(vC2.y); float gold = vC2.w; vec3 base = s == 0 ? vec3(.055, .30, .13) : s == 1 ? vec3(.055, .115, .46) : vec3(.42, .035, .025); vec3 trim = s == 0 ? vec3(.72, .62, .40) : s == 1 ? vec3(.62, .62, .66) : vec3(.70, .52, .24); float e = min(min(vUv.y, 1. - vUv.y) * vF.y, (1. - vUv.x) * vF.x); float tr = smoothstep(.085, .075, e); float fr = texture(uNoise, vUv * vec2(.7, 3.) + vC2.z).g; if (vUv.x > 1. - .10 * fr * fr) discard; vec2 q = (vUv - vec2(.5, vF.y > vF.x * 1.4 ? .36 : .5)) * vec2(vF.x, vF.y) / (min(vF.x, vF.y) * .80) + .5; if (bk < 0.) q.x = 1. - q.x; float ink = 0.; if (q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { float c = vC2.x; vec2 cu = (vec2(mod(c, 4.), floor(c / 4.)) + q) / vec2(4., 2.); ink = texture(uFl, vec2(cu.x, 1. - cu.y)).r; } vec3 a = mix(base, trim, tr * .85); a = mix(a, vec3(.86, .82, .72), ink * .95); a *= .7 + .6 * texture(uNoise, vUv * .6 + vC2.z * 3.).r; float sh = shadow(vP, N); vec3 r = lit(vP, N, V, a, .85, 0., .95, sh, 1.1, a * vec3(1.35, 1.1, 1.)); o = vec4(fog(r, vP), 1.); }",c,{side:ce}))),t.shade(u,t.smat(jr+"void main(){ vec3 P, N; clo(position.xy, P, N); gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.); }",null,c),3);let d=this.pg=(()=>{let m=new qe,E=[],B=[];for(let M=0;M<2;M++)for(let x=0;x<6;x++)E.push(Math.cos(x*1.0472),M,Math.sin(x*1.0472));for(let M=0;M<6;M++){let x=M,I=(M+1)%6;B.push(x,x+6,I,I,x+6,I+6)}let C=E.length/3;E.push(0,1.1,0);for(let[M,x]of[[-2.2,1.02],[2.2,1.02]])E.push(M,x,0);return E.push(0,1,0),B.push(C,C+1,C+3,C,C+3,C+2),m.setAttribute("position",new zt(new Float32Array(E),3)),m.setIndex(B),h(m)})(),p="vec3 pp(){ float y = position.y > 1.001 ? iF.w + .06 + (position.y - 1.) * 2.6 : mix(iF.z, iF.w + .06, position.y); return pole(y, position.xz * .017); }";t.add(new se(d,t.mat(jr+p+"out vec3 vP; out vec3 vN; out float vY; void main(){ vP = pp(); vN = normalize(vec3(position.x, .1, position.z)); vY = position.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }","in vec3 vP, vN; in float vY; layout(location=0) out vec4 o; void main(){ vec3 V = normalize(uCam - vP), N = normalize(vN); float m = step(1.001, vY); o = vec4(fog(lit(vP, N, V, mix(vec3(.13, .055, .035), vec3(.55), m), mix(.6, .25, m), m, 1., shadow(vP, N), 0., vec3(0.)), vP), 1.); }",c,{side:ce}))),t.shade(d,t.smat(jr+p+"void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(pp(), 1.); }",null,c),3),t.pre.push(()=>this.sync());let g=this.tg=A(44,1,3,.98);this.tgA=["iP","iD","iF","iC"].map(m=>{let E=new Oe(new Float32Array(64),4);return g.setAttribute(m,E),E}),t.add(new se(g,t.mat(jr+"out vec3 vP, vN; out vec2 vU; void main(){ vec3 a, b, n; float k = mod(float(gl_InstanceID), 2.); float v = k < .5 ? .12 : .80; clo(vec2(position.x, v), a, n); float w = .10 * (1. - (position.x - 1.) / 3.4 * .8); vP = a + vec3(0., (position.y - .5) * w * 2., 0.); vN = n; vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }","in vec3 vP, vN; in vec2 vU; layout(location=0) out vec4 o; void main(){ vec3 V = normalize(uCam - vP), N = normalize(vN); if (dot(N, V) < 0.) N = -N; vec3 a = vec3(.38, .03, .02); o = vec4(fog(lit(vP, N, V, a, .8, 0., 1., shadow(vP, N), 1.2, a * 1.5), vP), 1.); }",c,{side:ce})))}add(t){let e={row:-1,x:0,y:0,z:0,yaw:0,w:.95,h:2,cell:0,side:0,top:3.3,bot:-.95,tail:0,seed:Math.random(),...t};return this.L.push(e),e}del(t){let e=this.L.indexOf(t);e>=0&&this.L.splice(e,1)}sync(){let t=this.men,e=this.E.U.uCam.value,[i,n,s,a]=this.at.map(h=>h.array),o=this.tgA.map(h=>h.array),l=0,c=0;for(let h of this.L){if(l>=this.max)break;let A=h.x,u=h.y,f=h.z,d=h.yaw,p=0,g=0;if(h.row>=0){if(!t.on[h.row])continue;A=t.x[h.row],u=t.y[h.row],f=t.z[h.row],d=t.yaw[h.row];let E=h.v||0;p=-Math.sin(d)*E*.16,g=-Math.cos(d)*E*.16}let m=l*4;if(i[m]=A,i[m+1]=u,i[m+2]=f,i[m+3]=d,n[m]=h.row,n[m+1]=16,n[m+2]=h.seed,n[m+3]=0,s[m]=h.w,s[m+1]=h.h,s[m+2]=h.bot,s[m+3]=h.top,a[m]=h.cell,a[m+1]=h.side,a[m+2]=p,a[m+3]=g,h.tail&&c<8){for(let E=0;E<2;E++)for(let B=0;B<4;B++)o[B].set([i,n,s,a][B].subarray(m,m+4),(c*2+E)*4);c++}l++}this.cg.instanceCount=this.pg.instanceCount=l,this.at.forEach(h=>{h.clearUpdateRanges(),h.addUpdateRange(0,l*4),h.needsUpdate=!0}),this.tg.instanceCount=c*2,this.tgA.forEach(h=>h.needsUpdate=!0)}},Wo=class{constructor(t,e=48){this.E=t,this.L=[],this.max=e;let i=this.g=new qe;i.setAttribute("position",new zt(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),this.a=new Oe(new Float32Array(e*4),4),i.setAttribute("iA",this.a),this.b=new Oe(new Float32Array(e*4),4),i.setAttribute("iB",this.b),i.instanceCount=0;let n=t.mat("in vec4 iA, iB; out vec2 vU; out vec3 vP; flat out vec4 vB; void main(){ vec3 c = iA.xyz; vec2 r = normalize(vec2(uCam.z - c.z, c.x - uCam.x) + 1e-4); float k = iB.x; float w = k > .5 ? iA.w * (.35 + .65 * position.y) : iA.w; float h = iB.y; vec3 p = c + vec3(r.x, 0., r.y) * position.x * w + vec3(0., position.y * h, 0.); if (k > .5) p.xz += uWind.xy * uWind.z * position.y * position.y * h * .42; vU = vec2(position.x, position.y); vP = p; vB = iB; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",`in vec2 vU; in vec3 vP; flat in vec4 vB; layout(location=0) out vec4 o; void main(){ float s = vB.z; if (vB.x < .5) { vec2 u = vU; float t = uTime * 1.5 + s * 9.; float n = texture(uNoise, vec2(u.x * .22 + s, u.y * .34 - t * .42)).r * .6 + texture(uNoise, vec2(u.x * .30 - s, u.y * .5 - t * .75)).g * .4; float w = (1. - u.y) * .82 + .06; float d = 1. - smoothstep(w * .2, w, abs(u.x + (n - .5) * 1.1 * u.y)); float f = d * smoothstep(0., .08, u.y) - (1. - n) * (.35 + u.y * 1.15) + .32; f = sat(f * 2.6); vec3 c = mix(vec3(1.4, .16, .02), vec3(4.6, 1.9, .42), f * f); o = vec4(c * f * 1.7, f * .30); return; }
      vec2 u = vec2(vU.x, vU.y); float y = u.y * vB.y; float n = texture(uNoise, vec2(u.x * .16 + s, y * .010 - uTime * .013)).b, n2 = texture(uNoise, vec2(u.x * .33 - s * 3., y * .023 - uTime * .025)).r; float d = smoothstep(1., .15, abs(u.x) + (n - .5) * 1.1); float a = d * smoothstep(.16, .64, n * .62 + n2 * .5) * smoothstep(0., .05, u.y) * smoothstep(1., .45, u.y) * vB.w; vec3 V = normalize(uCam - vP); float b = pow(max(dot(-V, uSun), 0.), 6.); vec3 c = vec3(.05, .035, .05) + irr(vec3(0., 1., 0.)) * .10 + uSunC * (.018 + .10 * b * (1. - a)) * (.5 + n2); c += vec3(1.2, .32, .06) * smoothstep(.10, 0., u.y) * .9; o = vec4(fog(c, vP) * a, a); }`,{},{transparent:!0,depthWrite:!1,side:ce,blending:On,blendSrc:In,blendDst:us});t.add(new se(i,n),{order:12}),t.pre.push(()=>this.sync())}add(t,e,i,n,s,a=0,o=1,l=0){let c={x:t,y:e,z:i,w:n,h:s,smoke:a,s:Math.random(),a:o,light:l};return this.L.push(c),c}sync(){let t=this.E.U.uCam.value;this.L.forEach(s=>s.d=Math.hypot(s.x-t.x,s.z-t.z)),this.L.sort((s,a)=>a.d-s.d);let e=0;for(let s of this.L){if(e>=this.max)break;s.off||(this.a.array.set([s.x,s.y,s.z,s.w],e*4),this.b.array.set([s.smoke,s.h,s.s,s.a],e*4),e++)}this.g.instanceCount=e,this.a.needsUpdate=this.b.needsUpdate=!0;let i=this.L.filter(s=>s.light&&!s.off).sort((s,a)=>s.d-a.d);this.E.U.uFire.value.forEach((s,a)=>{let o=i[a],l=this.E.t;o&&o.d<90?s.set(o.x,o.y+.6,o.z,o.light*(.85+.15*Math.sin(l*9+o.s*40)+.1*Math.sin(l*23+o.s*9))):s.set(0,0,0,0)});let n=this.E.fill;n&&this.E.U.uFire.value[3].set(...n)}}});async function bd(r,t){let e=async A=>{let u=await(await fetch(r.base+"assets/"+A)).arrayBuffer();return t?.(),u},i=async A=>JSON.parse(new TextDecoder().decode(await e(A))),n=async A=>VI(await e(A)),[s,a,o,l,c,h]=await Promise.all([i("chars.json"),n("chars.bin"),i("anim.json"),n("anim.bin"),r.tex("char_a.ktx2",1,4).then(A=>(t?.(),A)),r.tex("char_n.ktx2",0,2).then(A=>(t?.(),A))]);return new th(r,s,a,o,new Int16Array(l),c,h)}var vi,jc,Jo,VI,Zo,Bd,Md,Sd,KI,vd,YI,qI,wd,th,Xo,eh=ue(()=>{Ki();fi();vi=54,jc=vi*3,Jo=32,VI=async r=>new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),Zo=`in vec4 pos4; in vec4 nrm; in vec2 tuv; in vec4 bi, bw, mt, ti; uniform sampler2D uBones;
mat3x4 skin(int r){ mat3x4 m = mat3x4(0.); 
  #ifdef W1
    int b = int(bi.x) * 3; return mat3x4(texelFetch(uBones, ivec2(b, r), 0), texelFetch(uBones, ivec2(b + 1, r), 0), texelFetch(uBones, ivec2(b + 2, r), 0));
  #else
    for (int j = 0; j < 4; j++) { float w = bw[j] / 255.; if (w <= 0.) continue; int b = int(bi[j]) * 3; m[0] += texelFetch(uBones, ivec2(b, r), 0) * w; m[1] += texelFetch(uBones, ivec2(b + 1, r), 0) * w; m[2] += texelFetch(uBones, ivec2(b + 2, r), 0) * w; } return m;
  #endif
}`,Bd="in vec4 iP, iD, iE; vec3 place(vec3 p){ float a = iE.y; p = vec3(p.x, p.y * cos(a) - p.z * sin(a), p.y * sin(a) + p.z * cos(a)) * iE.x; float c = cos(iP.w), s = sin(iP.w); return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); }",Md="out vec3 vP, vN; out vec2 vUv; out float vAo, vHv; out vec3 vT; flat out vec4 vM; flat out vec4 vI;",Sd="vUv = tuv / 1000.; vAo = nrm.w / 127.; vM = mt; vec3 tt = ti.rgb / 255.; vT = tt * tt * 2.; vHv = ti.a / 255.; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);",KI=Zo+Bd+Md+`void main(){ vec4 q = vec4(pos4.xyz / 8000., 1.); vec3 n = nrm.xyz / 127.; mat3x4 m = skin(int(iD.x)); vP = iP.xyz + place(vec3(dot(m[0], q), dot(m[1], q), dot(m[2], q))); vN = place(vec3(dot(m[0].xyz, n), dot(m[1].xyz, n), dot(m[2].xyz, n))); vI = vec4(iD.yzw, iE.z); ${Sd} }`,vd=Zo+Bd+"void main(){ vec4 q = vec4(pos4.xyz / 8000., 1.); mat3x4 m = skin(int(iD.x)); gl_Position = projectionMatrix * viewMatrix * vec4(iP.xyz + place(vec3(dot(m[0], q), dot(m[1], q), dot(m[2], q))), 1.); }",YI=Zo+`uniform float uRow; uniform vec4 uHI; uniform float uFp; uniform float uArm[${vi}];`+Md+`void main(){ vec4 q = vec4(pos4.xyz / 8000., 1.); vec3 n = nrm.xyz / 127.; mat3x4 m = skin(int(uRow)); vP = vec3(dot(m[0], q), dot(m[1], q), dot(m[2], q)); vN = vec3(dot(m[0].xyz, n), dot(m[1].xyz, n), dot(m[2].xyz, n)); vI = uHI; ${Sd} if (uFp > .5) { float a = 0.; for (int j = 0; j < 4; j++) a += uArm[int(bi[j])] * bw[j] / 255.; vAo = a > .5 ? vAo : -9.; } }`,qI=Zo+"uniform float uRow; void main(){ vec4 q = vec4(pos4.xyz / 8000., 1.); mat3x4 m = skin(int(uRow)); gl_Position = projectionMatrix * viewMatrix * vec4(dot(m[0], q), dot(m[1], q), dot(m[2], q), 1.); }",wd=`uniform sampler2DArray uCA, uCN; uniform float uTy[24]; uniform float uGen, uHorse, uNeo; uniform vec3 uFac[3]; in vec3 vP, vN; in vec2 vUv; in float vAo, vHv; in vec3 vT; flat in vec4 vM; flat in vec4 vI; layout(location=0) out vec4 o;
void main(){ if (vAo < -.02) discard; int L = int(vM.x + .5); float ty = uTy[L], gen = step(vM.x, uGen - .5), metal = vM.y / 255., em = vM.z / 255.; vec3 N = vN / (length(vN) + 1e-9), V = uCam - vP; float dist = length(V); V /= dist; if (dot(N, V) < 0.) N = -N;
  float glow = 0.; vec3 gc = vec3(0.); if (vI.w > 0. && L == 8) { float ln = vUv.y - (.46 + (vUv.x - .5) * .22); if (ln < 0.) discard; float k = exp(-(uTime - vI.w) * 1.1); glow = smoothstep(.05, .0, ln) * k; gc = mix(vec3(.1, .95, 1.), vec3(1., .1, .6), smoothstep(.012, .034, ln)) * 7.; }
  vec3 c = texture(uCA, vec3(vUv, vM.x)).rgb; vec4 nr = texture(uCN, vec3(vUv, vM.x)); float rough = nr.b;
  if (ty > 1.5 && ty < 2.5 && vHv <= 0.) { float a = (nr.b - .5) / max(fwidth(nr.b), .02) + .5; if (a < .35) discard; rough = .55; }
  if (vHv > .84) { float s = texture(uNoise, vec2(vUv.x * 7., vUv.y * .3)).r; c = vec3(.55 + .9 * s); rough = .45; }
  else if (vHv > 0.) { float h = (vHv * 255. - 1.) / 200.; float s = texture(uNoise, vUv * vec2(1.3, .10)).r * .5 + texture(uNoise, vUv * vec2(3.1, .22)).g * .5; if (s < .40 + h * .30) discard; c = vec3(1.2) * (.25 + 1.5 * h * s); rough = .55; }
  vec3 alb = c * vT; if (gen > .5) alb *= vHv > 0. ? 1. : 1.75; float skin = ty > .5 && ty < 1.5 ? 1. : 0.;
  if (uHorse > .5) { if (vM.w > .5 && vM.w < 1.5) { vec3 coat = vI.x < .30 ? vec3(.155, .072, .034) : vI.x < .52 ? vec3(.052, .032, .024) : vI.x < .72 ? vec3(.23, .125, .062) : vI.x < .90 ? vec3(.10, .052, .030) : vec3(.26, .235, .22); if (vI.x > 1.5) coat = vec3(.62, .59, .56); if (L == 10) coat = vI.x > 1.5 ? vec3(.62, .58, .54) : coat * .35; alb = c * coat * 2.6; rough = mix(.62, .50, step(L == 10 ? 1. : 0., .5)); } else if (vM.w > 1.5) alb *= uFac[int(vI.y)] * 2.; }
  else if (vM.w > .5) alb *= uFac[int(vI.y)] * (vM.w > 1.5 ? 1.2 : 1.75); alb *= .86 + .28 * fract(vI.x * 7.31);
  vec3 Nw = N; if (vHv <= 0. && dist < 26.) { vec2 nn = nr.xy * 2. - 1.; Nw = bump(N, vP, vUv, nn * (ty > 1.5 && ty < 2.5 ? .4 : 1.)); } rough = clamp(rough + (metal > .3 ? .02 : .06), .16, 1.); 
  float dirt = sat(1. - (vP.y - uCam.y + 1.9) * .9) * .0; float sh = shadow(vP, N); float back = skin > .5 ? .18 : ty > 1.5 ? .5 : vM.w > .5 ? .22 : .0; vec3 r = lit(vP, Nw, V, alb, rough, metal, vAo, sh, back, alb * (skin > .5 ? vec3(1.3, .5, .35) : vec3(1.1)));
  float rim = pow(1. - sat(dot(N, V)), 3.) * sat(dot(-V, uSun) * .6 + .5); r += uSunC * rim * sh * .045 * (.3 + alb) * vAo; r += vT * em * uNeo; r *= 1. + vI.z * 1.1; r += vI.z * vec3(.05, .03, .015); r = mix(r, gc, glow); o = vec4(fog(clamp(r, 0., 60.), vP), 1.); }`;th=class{constructor(t,e,i,n,s,a,o){this.E=t,this.J=e,this.par=n.par,this.bones=n.bones,this.bi=Object.fromEntries(n.bones.map((f,d)=>[f,d])),this.clips={};for(let f of n.clips)this.clips[f.n]={...f,d:s,len:(f.f-1)/f.r,st:4+vi*4};this.T={};let l=new Float32Array(24);e.types.forEach((f,d)=>l[d]=f),this.CU={uCA:{value:a},uCN:{value:o},uTy:{value:l},uGen:{value:e.gen},uFac:{value:[new U(.05,.27,.125),new U(.05,.115,.43),new U(.8,.1,.06)]},uHorse:{value:0},uNeo:{value:0}};for(let f in e.ch){let d=e.ch[f],p={},g=(B,C,M)=>new zt(new B(i,C,d.nv*M),M);p.pos4=g(Int16Array,d.pos,4),p.nrm=g(Int8Array,d.nrm,4),p.tuv=g(Int16Array,d.uv,2),p.bi=g(Uint8Array,d.bi,4),p.bw=g(Uint8Array,d.bw,4),p.mt=g(Uint8Array,d.m,4),p.ti=g(Uint8Array,d.t,4);let m=new zt(new Uint16Array(i,d.idx,d.ni),1),E=this.T[f]={n:f,at:p,ix:m,c:d};d.p&&(E.p=d.p,E.r=d.r)}for(let f in this.T){let d=this.T[f];if(!(!d.p||f==="horse"||d.p.length!==vi)){d.off=d.p.map((p,g)=>this.par[g]<0?p:at.rot(at.inv(d.r[this.par[g]]),Y.sub(p,d.p[this.par[g]]))),d.grip={};for(let p of"LR"){let g=T=>d.p[this.bi[p+" "+T]],m=g("Hand"),E=Y.norm(Y.sub(g("Finger2"),m)),B=Y.sub(g("Finger1"),g("Finger4")),C=Y.norm(Y.sub(B,Y.mul(E,Y.dot(B,E)))),M=Y.norm(Y.cross(E,C));Y.dot(M,[p==="L"?-1:1,0,0])<0&&(M=Y.mul(M,-1));let x=Y.cross(C,E),I=d.r[this.bi[p+" Hand"]],_=Y.add(Y.add(m,Y.mul(E,.088)),Y.mul(M,.032));d.grip[p]={q:at.mul([],at.inv(I),at.basis(x,C,E)),p:at.rot(at.inv(I),Y.sub(_,m)),rq:at.basis(x,C,E),rp:_}}}}this.data=new Float32Array(jc*Jo*4),this.tex=new ii(this.data,jc,Jo,ge,_e),this.free=Array.from({length:Jo},(f,d)=>Jo-1-d),this.rigs=new Set,t.pre.push(()=>{this.rigs.size&&(this.tex.needsUpdate=!0)});let c=new Float32Array(i,e.horse.at,e.horse.clips.reduce((f,d)=>Math.max(f,d.o+d.f*e.horse.bones.length*7),0));this.hraw=c;let h=["sh","sp","el","fl"],A="p_run p_sprint s_ready s_thr s_walk s_run s_up s_march s_cheer s_flee f_idle f_walk h_walk h_run h_wall h_brace h_cut r_gal r_up r_lance r_idle r_swR r_swL d_back d_side d_front d_kneel hit_a hit_b knock getup atk_a atk_b atk_s shield_bash shield_break idle look walk run jog block talk_a".split(" ");this.men=new Xo(t,this,h,t.Q.men+64,20,A.map(f=>this.clips[f]).filter(Boolean),(f,d,p,g)=>{let m=[],E=[],B=this.T[h[p]],C=f.o+d*f.st,M=f.d,x=B.p[0][1]/f.h/4096;for(let I=0;I<vi;I++){let _=C+4+I*4,T=[M[_]/32767,M[_+1]/32767,M[_+2]/32767,M[_+3]/32767],S=this.par[I];S<0?(m[I]=T,E[I]=[M[C]*x,M[C+1]*x,M[C+2]*x]):(m[I]=at.mul([],m[S],T),E[I]=Y.add(E[S],at.rot(m[S],B.off[I])))}e.cb.forEach((I,_)=>g(_,at.mul([],m[I],at.inv(B.r[I])),E[I]))},h.map(f=>e.cb.map(d=>this.T[f].p[d])),0);let u=e.horse.bones.length;this.horses=new Xo(t,this,["horse"],220,u,e.horse.clips.map(f=>({...f,len:(f.f-1)/f.r})),(f,d,p,g)=>{for(let m=0;m<u;m++){let E=f.o+(d*u+m)*7,B=c;g(m,[B[E],B[E+1],B[E+2],B[E+3]],[B[E+4],B[E+5],B[E+6]])}},[e.horse.p],1)}heroMat(){let t={...this.CU,uBones:{value:this.tex},uRow:{value:0},uHI:{value:new Kt(.5,0,0,0)},uNeo:{value:0},uFp:{value:0},uArm:{value:this.arm||=this.bones.map(e=>/UpperArm|Forearm|Hand|Finger/.test(e)?1:0)}};return{u:t,m:this.E.mat(YI,wd,t,{side:ce}),d:this.E.smat(qI,null,t)}}mesh(t,e=0){let i=this.T[t],n=new Pe;for(let A in i.at)n.setAttribute(A,i.at[A]);n.setAttribute("position",i.at.pos4),n.setIndex(i.ix);let{u:s,m:a,d:o}=this.heroMat(),l=this.E.add(new se(n,a)),c=this.E.shade(n,o,3),h=this.free.pop();if(h===void 0)throw new Error("\uC7A5\uC218 \uC790\uB9AC \uBD80\uC871");return s.uRow.value=h,s.uHI.value.y=e,{m:l,s:c,u:s,row:h,t:i,g:n}}drop(t){this.E.scene.remove(t.m),this.E.ss.remove(t.s),t.m.material.dispose(),t.s.material.dispose(),this.free.push(t.row)}setMat(t,e,i,n,s){let[a,o,l,c]=i,h=this.data,A=(t*jc+e*3)*4;h[A]=(1-2*(o*o+l*l))*s,h[A+1]=2*(a*o-c*l)*s,h[A+2]=2*(a*l+c*o)*s,h[A+3]=n[0],h[A+4]=2*(a*o+c*l)*s,h[A+5]=(1-2*(a*a+l*l))*s,h[A+6]=2*(o*l-c*a)*s,h[A+7]=n[1],h[A+8]=2*(a*l-c*o)*s,h[A+9]=2*(o*l+c*a)*s,h[A+10]=(1-2*(a*a+o*o))*s,h[A+11]=n[2]}saddle(t,e){let i=this.horses.C[t],n=i.l?e*i.r%(i.f-1):Math.min(e*i.r,i.f-1.001),s=Math.floor(n),a=n-s,o=this.J.horse.bones.length,l=this.hraw,c=i.o+(s*o+1)*7,h=c+o*7,A=g=>l[c+g]*(1-a)+l[h+g]*a,u=this.J.horse.p[1],f=[A(0),A(1),A(2),A(3)],d=Math.hypot(...f);f.forEach((g,m)=>f[m]=g/d);let p=at.rot(f,[0,1.505-u[1],-.05-u[2]]);return{p:[A(4)+p[0],A(5)+p[1],A(6)+p[2]],q:f,pit:2*Math.asin(Math.max(-1,Math.min(1,f[0])))}}},Xo=class{constructor(t,e,i,n,s,a,o,l,c){this.E=t,this.max=n,this.nb=s,this.types=i,this.n=0,this.C={},this.CL=[];let h=0;for(let B of a){let C={...B,off:h,id:this.CL.length};this.C[B.n]=C,this.CL.push(C),h+=B.f}let A=i.length,u=s*2*A,f=new Float32Array(u*h*4);for(let B of this.CL)for(let C=0;C<A;C++){let M=[];for(let x=0;x<B.f;x++)o(B,x,C,(I,_,T)=>{let S=M[I],Q=S&&S[0]*_[0]+S[1]*_[1]+S[2]*_[2]+S[3]*_[3]<0?-1:1,N=((B.off+x)*u+(C*s+I)*2)*4;for(let b=0;b<4;b++)f[N+b]=_[b]*Q;M[I]=[f[N],f[N+1],f[N+2],f[N+3]];for(let b=0;b<3;b++)f[N+4+b]=T[b]})}let d=new ii(f,u,h,ge,_e);d.needsUpdate=!0;let p=new Float32Array(s*A*4);l.forEach((B,C)=>B.forEach((M,x)=>M.forEach((I,_)=>p[(C*s+x)*4+_]=I)));let g=new ii(p,s,A,ge,_e);g.needsUpdate=!0,this.info=new Float32Array(2*n*4),this.it=new ii(this.info,2,n,ge,_e),this.rt=new ze(s*3,n,{type:Se,minFilter:ie,magFilter:ie,depthBuffer:!1}),this.pm=t.quad.mat(`uniform sampler2D uA, uI, uR; void S(float f, int c, out vec4 q, out vec3 p){ int i = int(f); float a = f - float(i); vec4 q0 = texelFetch(uA, ivec2(c, i), 0), q1 = texelFetch(uA, ivec2(c, i + 1), 0); q = mix(q0, q1, a); p = mix(texelFetch(uA, ivec2(c + 1, i), 0).xyz, texelFetch(uA, ivec2(c + 1, i + 1), 0).xyz, a); }
      void main(){ ivec2 g = ivec2(gl_FragCoord.xy); int b = g.x / 3, k = g.x - b * 3; vec4 A = texelFetch(uI, ivec2(0, g.y), 0), B = texelFetch(uI, ivec2(1, g.y), 0); int t = int(A.w), c = (t * ${s} + b) * 2; vec4 q, r; vec3 p, s; S(A.x, c, q, p); q = normalize(q); if (A.z > 0.) { S(A.y, c, r, s); r = normalize(r); q = mix(q, dot(q, r) < 0. ? -r : r, A.z); p = mix(p, s, A.z); }
      ${c?"":`if (B.y > 0. && ((b > 0 && b < 10) || (b > 12 && b < 17))) { int c0 = t * ${s} * 2; vec4 u, x; vec3 pu, pa, pb; S(B.x, c, r, s); r = normalize(r); S(B.x, c0, u, pu); S(A.x, c0, u, pa); if (A.z > 0.) { S(A.y, c0, u, pb); pa = mix(pa, pb, A.z); } float w = B.y * (b == 1 ? .6 : 1.); q = mix(q, dot(q, r) < 0. ? -r : r, w); p = mix(p, s - pu + pa, w); }`}
      q = normalize(q); vec3 R = k == 0 ? vec3(1. - 2. * (q.y * q.y + q.z * q.z), 2. * (q.x * q.y - q.w * q.z), 2. * (q.x * q.z + q.w * q.y)) : k == 1 ? vec3(2. * (q.x * q.y + q.w * q.z), 1. - 2. * (q.x * q.x + q.z * q.z), 2. * (q.y * q.z - q.w * q.x)) : vec3(2. * (q.x * q.z - q.w * q.y), 2. * (q.y * q.z + q.w * q.x), 1. - 2. * (q.x * q.x + q.y * q.y)); vec3 e = texelFetch(uR, ivec2(b, t), 0).xyz; o = vec4(R, p[k] - dot(R, e)); }`,{uA:{value:d},uI:{value:this.it},uR:{value:g}});let m=B=>this[B]=new Float32Array(n);"x y z yaw s seed side fx tilt cut ta tb mx fd spa spb tu wu wt spu".split(" ").forEach(m),this.type=new Uint8Array(n),this.on=new Uint8Array(n),this.ca=new Int16Array(n),this.cb=new Int16Array(n),this.cu=new Int16Array(n).fill(-1),this.hold=new Uint8Array(n);let E={...e.CU,uBones:{value:this.rt.texture},uHorse:{value:c}};this.D=i.map(B=>[0,1,2,3].map(C=>{let M=e.T[B+(C||"")],x=T=>{let S=new qe;for(let N in M.at)S.setAttribute(N,M.at[N]);S.setAttribute("position",M.at.pos4),S.setIndex(M.ix);let Q=["iP","iD","iE"].map(N=>{let b=new Oe(new Float32Array(T*4),4);return b.setUsage(di),S.setAttribute(N,b),b});return S.instanceCount=0,{g:S,a:Q,n:0,cap:T}},I=C===3?{W1:1}:{},_={main:x(n)};return _.mesh=t.add(new se(_.main.g,t.mat(KI,wd,E,{side:ce,defines:I}))),(C===1||C===2)&&(_.s0=x(n),t.shade(_.s0.g,t.smat(vd,null,E,{defines:I}),1)),C===3&&(_.s1=x(n),t.shade(_.s1.g,t.smat(vd,null,E,{defines:I}),2)),_})),this.fr=new zi,this.sp=new en(new U,c?1.9:1.7),this.m4=new te,this.LD=c?[9,30,75]:[5.5,19,52],this.lk=1,t.pre.push(()=>this.draw())}add(t,e={}){let i=-1;for(let s=0;s<this.n;s++)if(!this.on[s]){i=s;break}if(i<0){if(this.n>=this.max)return-1;i=this.n++}this.on[i]=1,this.type[i]=t,this.s[i]=e.s??.96+Math.random()*.08,this.seed[i]=e.seed??Math.random(),this.side[i]=e.side||0,this.fx[i]=this.tilt[i]=this.cut[i]=this.mx[i]=this.wu[i]=this.wt[i]=0,this.cu[i]=-1,this.hold[i]=0,this.x[i]=e.x||0,this.y[i]=e.y||0,this.z[i]=e.z||0,this.yaw[i]=e.yaw||0;let n=this.C[e.clip||(this.nb===20?"s_ready":"idle")];return this.ca[i]=this.cb[i]=n.id,this.ta[i]=Math.random()*n.len,this.spa[i]=1,i}del(t){this.on[t]=0}clear(){this.on.fill(0),this.n=0}play(t,e,i=.2,n=1,s=-1){let a=this.C[e];if(!a)throw new Error("\uBB34\uB9AC \uB3D9\uC791 \uC5C6\uC74C "+e);if(this.ca[t]===a.id&&a.l&&s<0){this.spa[t]=n;return}this.cb[t]=this.ca[t],this.tb[t]=this.ta[t],this.spb[t]=this.spa[t],this.ca[t]=a.id,this.ta[t]=s>=0?s:a.l?Math.random()*a.len:0,this.spa[t]=n,this.mx[t]=i>0?1:0,this.fd[t]=i>0?1/i:99}upper(t,e,i=1){let n=this.C[e];this.cu[t]=n.id,this.tu[t]=0,this.spu[t]=i,this.wt[t]=1}is(t,e){return this.CL[this.ca[t]].n===e}done(t){let e=this.CL[this.ca[t]];return!e.l&&this.ta[t]>=e.len-.02}tick(t){for(let e=0;e<this.n;e++)if(this.on[e]&&(this.ta[e]+=t*this.spa[e],this.mx[e]>0&&(this.mx[e]-=t*this.fd[e],this.tb[e]+=t*this.spb[e]),this.fx[e]>0&&(this.fx[e]=Math.max(0,this.fx[e]-t*6)),this.cu[e]>=0)){this.tu[e]+=t*this.spu[e];let i=this.CL[this.cu[e]];!i.l&&this.tu[e]>i.len-.14&&(this.wt[e]=0),this.wu[e]+=Math.max(-t*8,Math.min(t*10,this.wt[e]-this.wu[e])),this.wt[e]===0&&this.wu[e]<=0&&(this.cu[e]=-1)}}fr_(t,e){let i=this.CL[t];return i.l?(e%=i.len,e<0&&(e+=i.len)):e>i.len&&(e=i.len),i.off+Math.min(i.f-1.002,Math.max(0,e*i.r))}draw(){let t=this.E,e=t.U.uCam.value,i=this.info,n=t.Q.far;this.fr.setFromProjectionMatrix(this.m4.multiplyMatrices(t.cam.projectionMatrix,t.cam.matrixWorldInverse));for(let o of this.D)for(let l of o)l.main.n=0,l.s0&&(l.s0.n=0),l.s1&&(l.s1.n=0);let s=0,a=(o,l)=>{let c=o.n++*4,[h,A,u]=o.a;h.array[c]=this.x[l],h.array[c+1]=this.y[l],h.array[c+2]=this.z[l],h.array[c+3]=this.yaw[l],A.array[c]=l,A.array[c+1]=this.seed[l],A.array[c+2]=this.side[l],A.array[c+3]=this.fx[l],u.array[c]=this.s[l],u.array[c+1]=this.tilt[l],u.array[c+2]=this.cut[l]};for(let o=0;o<this.n;o++){if(!this.on[o])continue;let l=this.x[o]-e.x,c=this.z[o]-e.z,h=Math.hypot(l,this.y[o]-e.y,c);this.sp.center.set(this.x[o],this.y[o]+.9,this.z[o]);let A=!this.hid?.[o]&&this.fr.intersectsSphere(this.sp),u=this.D[this.type[o]],f=!1;if(A){let d=h*this.lk,p=d<this.LD[0]?0:d<this.LD[1]?1:d<this.LD[2]?2:3;a(u[p].main,o),f=!0}if(h<40&&!this.hid?.[o]&&(a(u[h<9?1:2].s0,o),f=!0),h<n&&h>12&&!this.hid?.[o]&&(a(u[3].s1,o),f=!0),f||this.need?.has(o)){let d=o*8;if(i[d]=this.fr_(this.ca[o],this.ta[o]),this.mx[o]>0){i[d+1]=this.fr_(this.cb[o],this.tb[o]);let p=this.mx[o];i[d+2]=p*p*(3-2*p)}else i[d+2]=0;i[d+3]=this.type[o],i[d+4]=this.cu[o]>=0?this.fr_(this.cu[o],this.tu[o]):0,i[d+5]=this.cu[o]>=0?this.wu[o]:0,s=o+1}}for(let o of this.D)for(let l of o)for(let c of[l.main,l.s0,l.s1])if(c&&(c.g.instanceCount=c.n,c.n))for(let h of c.a)h.clearUpdateRanges(),h.addUpdateRange(0,c.n*4),h.needsUpdate=!0;s&&(this.it.needsUpdate=!0,this.rt.viewport.set(0,0,this.nb*3,s),t.quad.draw(t.gl,this.pm,this.rt))}}});var $o,qn,he,Bi,ih,jo=ue(()=>{Ki();fi();eh();$o=new Float32Array(vi),qn=class{constructor(t,e,i={}){this.K=t,this.o=t.mesh(e,i.side||0),this.t=this.o.t,this.u=this.o.u,this.s=i.scale||1,this.p=[0,0,0],this.yaw=0,this.q=new Float32Array(vi*4),this.root=[0,.9,0],this.R=Array.from({length:vi},()=>[0,0,0,1]),this.P=Array.from({length:vi},()=>[0,0,0]),this.base=[],this.act=null,this.hitT=null,this.att=[],this.look=null,this.lk=[0,0],this.pitch=0,this.tw=0,this.vis=!0,t.rigs.add(this),$o[2]||t.bones.forEach((n,s)=>{$o[s]=n==="Pelvis"||/Thigh|Calf|Foot|Toe/.test(n)?0:n==="Spine"?.5:1}),this.play(i.anim||"p_stand",{fade:0}),i.cape&&(this.cape=new ih(t,this,i.cape))}play(t,{fade:e=.2,speed:i=1,t:n=null,sync:s=!1}={}){let a=this.K.clips[t];if(!a)throw new Error("\uB3D9\uC791 \uC5C6\uC74C "+t);let o=this.base[this.base.length-1];if(o&&o.c===a)return o.sp=i,o;let l={c:a,t:n??(s&&o?o.t/o.c.len%1*a.len:a.l?Math.random()*a.len:0),sp:i,w:e?0:1,f:e};return this.base.push(l),e||(this.base=[l]),this.base.length>4&&this.base.shift(),l}action(t,{fade:e=.08,out:i=.18,speed:n=1,mask:s=null,from:a=0,to:o=null,hold:l=!1,loop:c=!1}={}){let h=this.K.clips[t];if(!h)throw new Error("\uB3D9\uC791 \uC5C6\uC74C "+t);return this.prev=this.act&&this.act.w>.05?{...this.act,f0:this.act.w}:null,this.act={c:h,n:t,t:a,sp:n,w:this.prev?1:0,x:this.prev?0:1,f:e,out:i,mask:s,to:o??h.len,hold:l,loop:c,done:!1},this.act}stop(t=.15){this.act&&(this.act.out=t,this.act.done=!0,this.act.hold=!1)}flinch(t=1){this.hitT={t:0,k:t,a:Math.random()<.5?"hit_a":"hit_b"}}sample(t,e,i,n,s,a){t.l?(e%=t.len,e<0&&(e+=t.len)):e=Math.min(Math.max(e,0),t.len);let o=e*t.r,l=Math.min(t.f-1,Math.floor(o)),c=Math.min(t.f-1,l+1),h=o-l,A=t.d,u=t.o+l*t.st,f=t.o+c*t.st,d=this.t.p[0][1]/t.h/4096,p=s?0:n;for(let g=0;g<3;g++){let m=(A[u+g]*(1-h)+A[f+g]*h)*d;this.root[g]=a?m:this.root[g]*(1-p)+m*p}for(let g=0;g<vi;g++){let m=s?s[g]*n:n;if(m<=0&&!a)continue;let E=u+4+g*4,B=f+4+g*4,C=A[E]*(1-h),M=A[E+1]*(1-h),x=A[E+2]*(1-h),I=A[E+3]*(1-h),_=A[E]*A[B]+A[E+1]*A[B+1]+A[E+2]*A[B+2]+A[E+3]*A[B+3]<0?-h:h;C+=A[B]*_,M+=A[B+1]*_,x+=A[B+2]*_,I+=A[B+3]*_;let T=1/(Math.hypot(C,M,x,I)||1);C*=T,M*=T,x*=T,I*=T;let S=g*4;if(a)i[S]=C,i[S+1]=M,i[S+2]=x,i[S+3]=I;else{let Q=i[S]*C+i[S+1]*M+i[S+2]*x+i[S+3]*I<0?-m:m,N=1-m,b=i[S]*N+C*Q,F=i[S+1]*N+M*Q,P=i[S+2]*N+x*Q,z=i[S+3]*N+I*Q,k=1/(Math.hypot(b,F,P,z)||1);i[S]=b*k,i[S+1]=F*k,i[S+2]=P*k,i[S+3]=z*k}}}update(t){let e=this.K,i=this.base;for(let o of i)o.t+=t*o.sp,o.w=o.f?Math.min(1,o.w+t/o.f):1;let n=i[i.length-1];n.w>=1&&i.length>1&&(this.base=[n]),this.base.forEach((o,l)=>this.sample(o.c,o.t,this.q,l?o.w*o.w*(3-2*o.w):1,null,l===0)),this.prev&&(this.prev.t+=t*this.prev.sp);let s=o=>o.mask==="upper"?$o:null,a=this.act;if(a&&(a.t+=t*a.sp,a.loop&&a.t>a.to&&(a.t-=a.to),!a.loop&&a.t>=a.to&&!a.hold&&(a.done=!0),a.done?a.w-=t/a.out:a.x?a.w=Math.min(1,a.w+t/a.f):a.m=Math.min(1,(a.m||0)+t/a.f),this.prev&&!a.x?(this.sample(this.prev.c,this.prev.t,this.q,this.prev.f0,s(this.prev)),this.sample(a.c,Math.min(a.t,a.to),this.q,(a.m||0)*Math.max(0,a.w),s(a)),a.m>=1&&(this.prev=null)):a.w>0&&this.sample(a.c,Math.min(a.t,a.to),this.q,a.w*a.w*(3-2*a.w),s(a)),a.w<=0&&a.done&&(this.act=null)),this.hitT){let o=this.hitT,l=e.clips[o.a];o.t+=t;let c=Math.max(0,1-o.t/.42)*o.k*.8;c<=0?this.hitT=null:this.sample(l,o.t*1.1,this.q,c,$o)}this.solve(t)}solve(t){let e=this.K,i=this.t,n=this.s,s=at.axis(0,1,0,this.yaw),a=this.R,o=this.P,l=e.bi,c=this.q,h=[0,0,0,0];if(this.tilt&&at.mul(s,s.slice(),this.tilt),o[0]=Y.add(this.p,at.rot(s,Y.mul(Y.add(this.root,this.off||[0,0,0]),n))),this.look){let p=Y.sub(this.look,o[l.Head]),g=at.rot(at.inv(s),p),m=Math.atan2(g[0],g[2]),E=Math.atan2(g[1],Math.hypot(g[0],g[2])),B=Math.min(1,t*5),C=Math.abs(m)<1.9;this.lk[0]+=((C?Math.max(-1.05,Math.min(1.05,m)):0)-this.lk[0])*B,this.lk[1]+=((C?Math.max(-.45,Math.min(.4,E)):0)-this.lk[1])*B}else{let p=Math.max(0,1-t*4);this.lk[0]*=p,this.lk[1]*=p}let A=at.rot(s,[0,1,0]),u=at.rot(s,[1,0,0]),f=p=>at.axis(...A,p),d=p=>at.axis(...u,-p);for(let p=0;p<vi;p++){let g=e.par[p],m=p*4;if(h[0]=c[m],h[1]=c[m+1],h[2]=c[m+2],h[3]=c[m+3],g<0)at.mul(a[p],s,h);else{at.mul(a[p],a[g],h);let E=i.off[p],B=at.rot(a[g],[E[0]*n,E[1]*n,E[2]*n]);o[p][0]=o[g][0]+B[0],o[p][1]=o[g][1]+B[1],o[p][2]=o[g][2]+B[2]}p>=1&&p<=3&&(this.pitch||this.tw)&&(a[p]=at.mul([],at.mul([],f(this.tw/3),d(this.pitch/3)),a[p])),(p===4||p===5)&&Math.abs(this.lk[0])+Math.abs(this.lk[1])>.004&&(a[p]=at.mul([],at.mul([],f(this.lk[0]*.5),d(this.lk[1]*.5)),a[p]))}this.two&&this.lhand(),this.fix&&this.fix(this);for(let p=0;p<vi;p++)this.pal(p);for(let p of this.att){let g,m;if(p.b)g=at.mul([],a[l[p.b]],at.inv(i.r[l[p.b]])),p.q=at.mul([],g,p.r),m=Y.add(o[l[p.b]],at.rot(g,Y.mul(p.o,n))),p.p=m;else{let E=i.grip[p.h],B=a[l[p.h+" Hand"]];p.q=at.mul([],B,E.q),p.p=Y.add(o[l[p.h+" Hand"]],at.rot(B,Y.mul(E.p,n))),p.r&&(p.q=at.mul([],p.q,p.r)),p.o&&(p.p=Y.add(p.p,at.rot(p.q,p.o)))}e.setMat(p.m.row,0,p.q,p.p,p.s||1),p.m.u.uHI.value.z=this.u.uHI.value.z}this.u.uHI.value.z>0&&(this.u.uHI.value.z=Math.max(0,this.u.uHI.value.z-t*6)),this.cape&&this.vis&&this.cape.update(t)}lhand(){let t=this.K.bi,e=this.t,i=this.s,n=e.grip.R,s=e.grip.L,a=t["R Hand"],o=t["L Hand"],l=at.mul([],this.R[a],n.q),c=Y.add(this.P[a],at.rot(this.R[a],Y.mul(n.p,i))),h=at.rot(l,[0,1,0]),A=Y.add(this.P[o],at.rot(this.R[o],Y.mul(s.p,i))),u=Y.dot(Y.sub(A,c),h),f=Y.add(c,Y.mul(h,Math.max(-.85,Math.min(1.15,u)))),d=Y.len(Y.sub(A,f)),p=d<.24?1:d>.4?0:(.4-d)/.16;if(p<=0||Math.abs(u)<.12)return;let g=at.rot(at.mul([],this.R[o],s.q),[0,1,0]),m=Y.dot(g,h)<0?Y.mul(h,-1):h,E=at.mul([],at.from(g,m),this.R[o]),B=Y.sub(f,at.rot(E,Y.mul(s.p,i))),C=Y.sub(this.P[o-1],Y.lerp(this.P[o-2],this.P[o],.5));this.ik("L",B,Y.len(C)>.02?C:[0,-1,0],E,p)}chain(t,e){let i=this.K,n=this.t,s=this.s,a=this.q;for(let o=t;o<t+e;o++){let l=i.par[o],c=o*4,h=n.off[o];this.P[o]=Y.add(this.P[l],at.rot(this.R[l],[h[0]*s,h[1]*s,h[2]*s])),at.mul(this.R[o],this.R[l],[a[c],a[c+1],a[c+2],a[c+3]])}}ik(t,e,i,n=null,s=1){let a=this.K.bi,o=a[t+" UpperArm"],l=o+1,c=o+2,h=this.P,A=this.R,u=h[o],f=Y.len(Y.sub(h[l],u)),d=Y.len(Y.sub(h[c],h[l])),p=Y.lerp(h[c],e,s),g=Y.sub(p,u),m=Y.len(g),E=(f+d)*.999;m>E&&(g=Y.mul(g,E/m),m=E);let B=Y.norm(g),C=Y.norm(Y.sub(i,Y.mul(B,Y.dot(i,B)))),M=Math.max(-1,Math.min(1,(f*f+m*m-d*d)/(2*f*m))),x=Y.add(u,Y.add(Y.mul(B,f*M),Y.mul(C,f*Math.sqrt(1-M*M)))),I=Y.add(u,Y.mul(B,m)),_=at.from(Y.sub(h[l],u),Y.sub(x,u)),T=at.rot(_,Y.sub(h[c],h[l])),S=at.from(T,Y.sub(I,x)),Q=at.mul([],S,_),N=at.mul([],Q,A[c]);A[o]=at.mul([],_,A[o]),A[l]=at.mul([],Q,A[l]),h[l]=x,h[c]=I,A[c]=n?s<1?at.slerp(N,n,s):n:N,this.chain(c+1,15)}pal(t){let e=this.t,i=e.r[t],n=e.p[t],s=at.mul([],this.R[t],[-i[0],-i[1],-i[2],i[3]]),a=at.rot(s,[n[0]*this.s,n[1]*this.s,n[2]*this.s]);this.K.setMat(this.o.row,t,s,[this.P[t][0]-a[0],this.P[t][1]-a[1],this.P[t][2]-a[2]],this.s)}at(t,e){let i=this.K.bi[t],n=at.mul([],this.R[i],at.inv(this.t.r[i]));return Y.add(this.P[i],at.rot(n,Y.mul(Y.sub(e,this.t.p[i]),this.s)))}attach(t,e="R",i={}){let n=this.K.mesh(t),s={m:n,h:e,n:t,...i};return this.att.push(s),this.vis||this.vis1(n,!1),s}detach(t){let e=this.att.findIndex(i=>i.n===t);e>=0&&(this.K.drop(this.att[e].m),this.att.splice(e,1))}tip(t,e){let i=e?this.att.find(n=>n.n===e):this.att[0];return i?.p?Y.add(i.p,at.rot(i.q,[0,t,0])):this.P[0]}vis1(t,e){t.m.visible=t.s.visible=e}show(t){if(this.vis!==t){this.vis=t,this.vis1(this.o,t);for(let e of this.att)this.vis1(e.m,t);this.cape&&(this.cape.m.visible=this.cape.d.visible=t)}}hide(t){this.u.uFp.value=t?1:0,this.cape&&(this.cape.m.visible=!t)}bone(t){return this.P[this.K.bi[t]]}dispose(){if(!this.dead){this.dead=!0;for(let t of this.att)this.K.drop(t.m);this.att=[],this.K.drop(this.o),this.cape&&this.cape.dispose(),this.K.rigs.delete(this)}}},he=9,Bi=13,ih=class{constructor(t,e,i){this.K=t,this.r=e,this.o={w:.23,w1:.52,l:1.18,...i};let n=he*Bi;this.p=new Float32Array(n*3),this.l=new Float32Array(n*3),this.init=!1;let s=this.g=new Pe;this.pa=new zt(new Float32Array(n*3),3),this.na=new zt(new Float32Array(n*3),3),this.pa.setUsage(di),this.na.setUsage(di),s.setAttribute("position",this.pa),s.setAttribute("nn",this.na);let a=[],o=[];for(let c=0;c<Bi;c++)for(let h=0;h<he;h++)a.push(h/(he-1),c/(Bi-1));for(let c=0;c<Bi-1;c++)for(let h=0;h<he-1;h++){let A=c*he+h;o.push(A,A+he,A+1,A+1,A+he,A+he+1)}s.setAttribute("tuv",new zt(new Float32Array(a),2)),s.setIndex(o);let l={...t.CU,uC:{value:new U(...i.c)},uT:{value:new U(...i.t||[.5,.38,.18])}};this.m=t.E.add(new se(s,t.E.mat("in vec3 nn; in vec2 tuv; out vec3 vP, vN; out vec2 vUv; void main(){ vP = position; vN = nn; vUv = tuv; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }","uniform sampler2DArray uCA, uCN; uniform vec3 uC, uT; in vec3 vP, vN; in vec2 vUv; layout(location=0) out vec4 o; void main(){ vec3 N = normalize(vN), V = normalize(uCam - vP); float inn = 0.; if (dot(N, V) < 0.) { N = -N; inn = 1.; } vec2 u = vUv * vec2(3.2, 4.); vec3 c = texture(uCA, vec3(u, 4.)).rgb * 1.75; vec4 n = texture(uCN, vec3(u, 4.)); float e = min(min(vUv.x, 1. - vUv.x) * .9, 1. - vUv.y); float tr = smoothstep(.075, .065, e) * smoothstep(.035, .045, e); float fr = texture(uNoise, vUv * vec2(9., .4)).g; if (vUv.y > .985 - .05 * fr * fr) discard; vec3 a = c * mix(uC, uT, tr) * (inn > .5 ? .55 : 1.); a = mix(a, vec3(.16, .10, .06), smoothstep(.72, 1.05, vUv.y + fr * .12) * .55); N = bump(N, vP, u, n.xy * 2. - 1.); float sh = shadow(vP, N); o = vec4(fog(lit(vP, N, V, a, .74, 0., .95, sh, .45, a), vP), 1.); }",l,{side:ce}))),this.d=t.E.shade(s,t.E.smat("void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }"),3)}anchor(t){let e=t/(he-1)*2-1,i=1.462-.03*e*e,n=-.15+.055*e*e;return this.r.at("Spine2",[e*this.o.w,i,n])}update(t){let{p:e,l:i,r:n}=this,s=this.o.l/(Bi-1)*n.s,a=this.K.E.U.uWind.value,o=this.K.E.t,l=[];for(let p=0;p<he;p++)l.push(this.anchor(p));let c=at.rot(n.R[3],[0,0,0]),h=[Math.sin(n.yaw),0,Math.cos(n.yaw)],A=()=>{for(let p=0;p<Bi;p++)for(let g=0;g<he;g++){let m=(p*he+g)*3,E=1+(this.o.w1/this.o.w-1)*p/(Bi-1),B=g/(he-1)*2-1,C=l[he>>1];e[m]=i[m]=C[0]+(l[g][0]-C[0])*E-h[0]*.05*p*.4,e[m+1]=i[m+1]=l[g][1]-s*p*.96,e[m+2]=i[m+2]=C[2]+(l[g][2]-C[2])*E-h[2]*.05*p*.4}};(!this.init||Math.hypot(l[0][0]-e[0],l[0][2]-e[2])>2.5)&&(A(),this.init=!0);let u=Math.min(t,.033)/2;if(u>0)for(let p=0;p<2;p++){let g=Math.exp(-u*2.6);for(let B=0;B<Bi;B++)for(let C=0;C<he;C++){let M=(B*he+C)*3;if(B===0){for(let I=0;I<3;I++)i[M+I]=e[M+I],e[M+I]=l[C][I];continue}let x=.5+.5*Math.sin(o*2.3+C*.5+B*.35)+.4*Math.sin(o*5.1+C*1.1-B*.7);for(let I=0;I<3;I++){let _=(e[M+I]-i[M+I])*g,T=I===1?-9.8+x*.8:(I===0?a.x:a.y)*a.z*2.6*x;i[M+I]=e[M+I],e[M+I]+=_+T*u*u}}let m=this.ground?this.ground(l[0][0],l[0][2])+.03:-1e3,E=this.caps();for(let B=0;B<4;B++){for(let C=0;C<Bi;C++){let M=2*(this.o.w+(this.o.w1-this.o.w)*C/(Bi-1))/(he-1)*n.s;for(let x=0;x<he;x++){let I=(C*he+x)*3;C<Bi-1&&this.lim(I,I+he*3,s,C===0?0:.5,0),x<he-1&&C&&this.lim(I,I+3,M,.5,.55)}}for(let C=he*3;C<e.length;C+=3){for(let M of E)this.push(C,M);e[C+1]<m&&(e[C+1]=m)}}}let f=this.pa.array,d=this.na.array;f.set(e);for(let p=0;p<Bi;p++)for(let g=0;g<he;g++){let m=(p*he+Math.max(0,g-1))*3,E=(p*he+Math.min(he-1,g+1))*3,B=(Math.max(0,p-1)*he+g)*3,C=(Math.min(Bi-1,p+1)*he+g)*3,M=(p*he+g)*3,x=e[E]-e[m],I=e[E+1]-e[m+1],_=e[E+2]-e[m+2],T=e[C]-e[B],S=e[C+1]-e[B+1],Q=e[C+2]-e[B+2],N=I*Q-_*S,b=_*T-x*Q,F=x*S-I*T,P=Math.hypot(N,b,F)||1;d[M]=N/P,d[M+1]=b/P,d[M+2]=F/P}this.pa.needsUpdate=this.na.needsUpdate=!0}lim(t,e,i,n,s){let a=this.p,o=a[e]-a[t],l=a[e+1]-a[t+1],c=a[e+2]-a[t+2],h=Math.hypot(o,l,c)||1e-6;if(h<i&&h>i*s)return;let A=(h-(h>i?i:i*s))/h;a[t]+=o*A*n,a[t+1]+=l*A*n,a[t+2]+=c*A*n,a[e]-=o*A*(1-n),a[e+1]-=l*A*(1-n),a[e+2]-=c*A*(1-n)}caps(){let t=this.r,e=n=>t.bone(n),i=[[e("Spine2"),e("Pelvis"),.19],[e("L Thigh"),e("L Calf"),.13],[e("R Thigh"),e("R Calf"),.13],[e("L UpperArm"),e("L Forearm"),.1],[e("R UpperArm"),e("R Forearm"),.1]];return this.horse&&i.push(this.horse),i}push(t,[e,i,n]){let s=this.p,a=i[0]-e[0],o=i[1]-e[1],l=i[2]-e[2],c=a*a+o*o+l*l,h=((s[t]-e[0])*a+(s[t+1]-e[1])*o+(s[t+2]-e[2])*l)/c;h=h<0?0:h>1?1:h;let A=s[t]-e[0]-a*h,u=s[t+1]-e[1]-o*h,f=s[t+2]-e[2]-l*h,d=Math.hypot(A,u,f);if(d<n&&d>1e-5){let p=n/d-1;s[t]+=A*p,s[t+1]+=u*p,s[t+2]+=f*p}}dispose(){this.K.E.scene.remove(this.m),this.K.E.ss.remove(this.d),this.g.dispose(),this.m.material.dispose()}}});var nh,sh,Wn,oi,Td,WI,ta,tl=ue(()=>{fi();jo();nh=Math.sin,sh=Math.cos,Wn=Math.random,oi={xiahou:{name:"\uD558\uD6C4\uC740",han:"\u590F\u4FAF\u6069",side:1,w:"w_qing",tip:.95,base:.15,cape:[.35,.03,.03],st:"sword",hp:100,dm:1,v:["l7","l8"]},guan:{name:"\uAD00\uD3C9",han:"\u95DC\u5E73",side:0,w:"w_greend",tip:1.65,base:.85,cape:[.05,.2,.1],st:"pole",hp:100,dm:1,v:["c7","c8"]},xuchu:{name:"\uD5C8\uC800",han:"\u8A31\u891A",side:1,w:"w_dao",tip:1.2,base:.3,cape:[.1,.08,.07],st:"dao",hp:150,dm:1.25,v:["l12","l13"],s:1.06},fei:{name:"\uC7A5\uBE44",han:"\u5F35\u98DB",side:0,w:"w_serpent",tip:1.95,base:.9,cape:[.2,.05,.03],st:"pole",hp:150,dm:1.2,v:["c12","c13"],s:1.04}},Td={a:{c:"atk_a",h:.16,w:.5,n:.4,d:10,r:2.3,a:1,l:1.6},b:{c:"atk_b",h:.18,w:.4,n:.5,d:10,r:2.3,a:1,l:1.4},c:{c:"atk_c",h:.62,w:.78,n:1.25,d:17,r:2.6,a:.9,l:2.2},dash:{c:"atk_dash",h:.32,w:.6,n:.95,d:14,r:2.5,a:.7,l:4.8},spin:{c:"atk_s",h:.42,w:.95,n:1.2,d:24,r:3,a:2.2,l:2.2,red:1},leap:{c:"atk_h",h:.6,w:1,n:1.5,d:26,r:3.2,a:3.2,l:4.4,red:1},p1:{c:"p_a1",h:.28,w:.55,n:.48,d:11,r:2.9,a:1.1,l:1.6},p2:{c:"p_a2",h:.25,w:.42,n:.48,d:11,r:2.9,a:1.1,l:1.4},p3:{c:"p_a3",h:.32,w:.55,n:.7,d:13,r:3,a:3.2,l:1.4},p4:{c:"p_a4",h:.32,w:.6,n:.92,d:15,r:3.9,a:.32,l:2.6},pr:{c:"p_a3",h:.32,w:.95,n:.95,d:24,r:3.3,a:3.2,l:3,red:1}},WI={sword:[["a","b"],["a","b","c"],["dash"],["c"],["dash","a"]],dao:[["a","b","c"],["c"],["spin"],["leap"],["dash","b","c"]],pole:[["p1","p2"],["p1","p2","p3"],["p4"],["p1","p4"],["pr"]]},ta=class{constructor(t,e,i,n,s){let a=this.D=oi[e];this.G=t,this.id=e,this.p=[i,t.land.at(i,n),n],this.yaw=s,this.hp=this.hpM=a.hp,this.po=0,this.st="talk",this.t=0,this.q=[],this.rest=1,this.vx=this.vz=0,this.solid=!0,this.ang=1,this.guardT=0,this.pole=a.st==="pole";let o=this.rig=new qn(t.K,e,{side:a.side,anim:this.pole?"p_ready":"guard",scale:a.s||1,cape:{c:a.cape}});o.two=this.pole?1:0,o.ground=o.cape.ground=(l,c)=>t.land.at(l,c),o.attach(a.w),o.p=this.p.slice(),o.yaw=s,this.tr=t.fx.trail({life:.15,f:()=>[o.tip(a.base),o.tip(a.tip)]})}get active(){return this.st!=="talk"&&this.st!=="dead"}dispose(){this.rig.dispose(),this.tr.on=!1,this.tr.h=[]}stand(){this.rig.play(this.pole?"p_ready":"guard",{fade:.25})}begin(){this.st="move",this.rest=.9}update(t){let e=this.G,i=e.hero,n=this.rig,s=i.p[0]-this.p[0],a=i.p[2]-this.p[2],o=Math.hypot(s,a)||1,l=Math.atan2(s,a);this.t+=t;let c=0,h=0,A=9;if(this.po=Math.max(0,this.po-t*3.5),n.look=this.st==="dead"?null:Y.add(i.p,[0,1.5,0]),this.st==="move"){this.rest-=t,this.yaw+=Ie(l-this.yaw)*Math.min(1,t*7);let u=[s/o,a/o];Wn()<t*.5&&(this.ang*=-1);let f=this.rest>0?3.7:2.5;if(o>f+2.5)c=u[0]*5,h=u[1]*5;else{let g=Bt((o-f)*1.6,-1.7,2.6);c=u[0]*g+u[1]*this.ang*1.15,h=u[1]*g-u[0]*this.ang*1.15}let d=Math.hypot(this.vx,this.vz),p=this.vx*u[0]+this.vz*u[1];if(this.guardT>0?(this.guardT-=t,n.play("p_guard",{fade:.1})):d>3.4?n.play(this.pole?"p_run":"run",{fade:.2}):d>.4?n.play(this.pole?"p_walk":"walk_c",{fade:.25,speed:(p<-.4?-1:1)*Bt(d/1.4,.6,1.8)}):this.stand(),this.rest<=0&&i.hp>0&&!i.lock&&o<(this.D.st==="pole"?4.6:4.2)+(Wn()<.02?2:0)){let g=WI[this.D.st],m=this.hp<this.hpM*.5,E;do E=Wn()*g.length|0;while(E===this.li||Td[g[E][0]].red&&!m&&Wn()<.6);this.li=E,this.q=g[E].slice(),this.go()}}else if(this.st==="atk"){let u=this.a;u.t+=t,u.t<u.w*.86&&(this.yaw+=Ie(l-this.yaw)*Math.min(1,t*(u.red?5:8)));let f=n.act;if(f&&(f.sp=u.t<u.w?u.h/u.w:1.05),u.t>u.w-.2&&u.t<u.w+.06){let d=u.l/.26*Bt((o-1.2)/1.2);c=nh(this.yaw)*d,h=sh(this.yaw)*d,A=20}this.tr.on=u.t>u.w-.12&&u.t<u.w+.2,!u.sw&&u.t>u.w-.14&&(u.sw=1,e.au.play("whoosh",{p:this.p,v:1,ref:5})),!u.done&&u.t>=u.w&&(u.done=1,u.c==="atk_h"&&(e.fx.dust(this.p,16,.8,.7,2.6,.4),e.cam.shake(.4),e.au.play("smash",{p:this.p,v:1,ref:6})),o<u.r&&Math.abs(Ie(l-this.yaw))<u.a&&(u.red&&i.guard&&i.inv<=0&&(i.guard=!1),i.hurt(u.d*this.D.dm*e.army.dmg,[s/o,a/o],{boss:this,red:u.red}))),u.t>u.w+(u.n-u.h)&&(this.q.length&&this.st==="atk"?this.go():this.st==="atk"&&(this.st="move",this.rest=1+Wn()*.9,this.tr.on=!1,n.stop(.25)))}else this.st==="stag"&&(this.sT-=t,this.tr.on=!1,this.sT<=0&&(this.st="move",this.rest=.5,n.stop(.3)));if(this.vx=we(this.vx,c,A,t),this.vz=we(this.vz,h,A,t),this.st!=="talk"&&this.st!=="dead"){this.p[0]+=this.vx*t,this.p[2]+=this.vz*t;let u=e.army.ring;if(u){let f=this.p[0]-u.x,d=this.p[2]-u.z,p=Math.hypot(f,d);p>u.r-.6&&(this.p[0]=u.x+f/p*(u.r-.6),this.p[2]=u.z+d/p*(u.r-.6))}this.p[1]=e.land.at(this.p[0],this.p[2])}n.p=this.p.slice(),n.yaw=this.yaw,n.update(t),this.st!=="talk"&&e.push(1,this.p,.8)}go(){let t=Td[this.q.shift()],e=this.G,i=e.hard;if(this.st="atk",this.guardT=0,this.a={...t,w:t.w*i,t:0},this.rig.action(t.c,{fade:.1,out:.25,speed:t.h/(t.w*i)}),t.red){let n=this.rig.tip(this.D.tip);e.fx.sparks(n,[0,.4,0],10,3,[9,.7,.3]),e.au.play("parry",{v:.7,rate:1.55}),e.ui.danger(),this.rig.u.uHI.value.z=1.4}}hit(t,e){let i=this.G,n=this.rig;if(!this.active)return;let s=[nh(this.yaw),sh(this.yaw)],a=e[0]*s[0]+e[1]*s[1],o=Y.add(this.p,[-e[0]*.3,1.25,-e[1]*.3]),l=t.k!=="light";if(t.k!=="cut"&&this.st==="move"&&a<-.2&&(this.guardT>0||Wn()<(this.rest>.55?.12:.5))){if(this.guardT=.7,n.play("p_guard",{fade:.05}),i.fx.sparks(o,[-e[0],.4,-e[1]],16,6),i.au.play("clang",{p:o,v:1}),this.vx=e[0]*2.4,this.vz=e[1]*2.4,this.po+=l?26:5,this.po>100)return this.stun(2.3);Wn()<.35&&(this.rest=Math.min(this.rest,.15)),i.stop(.03);return}let c=this.st==="stag"?1.7:1;if(this.hp-=t.d*3.5*c*(t.pw||1),this.po+=l?24:7,n.u.uHI.value.z=1,i.fx.dust(o,2,.3,.3,.7,.22),i.fx.sparks(o,[e[0]*.5,.4,e[1]*.5],12,6),i.fx.chips(o,[e[0],0,e[1]],6,4),i.au.play("hit",{p:o,v:1}),this.vx=e[0]*(l?4.4:1.8),this.vz=e[1]*(l?4.4:1.8),i.stop(l?.09:.05),i.cam.shake(l?.24:.12),this.hp<=0)return this.lose(e);if(this.po>100&&this.st!=="stag")return this.stun(2.4);(this.st!=="atk"||l)&&n.flinch(l?1.5:1),this.st==="move"&&Wn()<.4&&(this.rest=Math.min(this.rest,.3))}parried(){this.po+=38,this.q=[],this.po>100?this.stun(2.6):(this.st="stag",this.sT=1,this.tr.on=!1,this.rig.action("hit_b",{fade:.05,out:.25,speed:.7}),this.vx=-nh(this.yaw)*3,this.vz=-sh(this.yaw)*3)}stun(t){this.st="stag",this.sT=t,this.po=0,this.q=[],this.tr.on=!1,this.rig.action("shield_break",{fade:.06,out:.3,speed:.55,hold:!0}),this.G.au.play("break",{p:this.p,v:1}),this.G.slow(.3,.35),this.G.ui.toast("\uC790\uC138\uAC00 \uBB34\uB108\uC84C\uC2B5\uB2C8\uB2E4!",1.3)}lose(t){this.hp=0,this.st="dead",this.solid=!1,this.tr.on=!1,this.vx=this.vz=0,this.rig.two=0,this.rig.look=null,this.rig.action("d_kneel",{fade:.12,hold:!0,speed:.9});let e=this.G;e.slow(.16,1.1),e.au.play("gong",{v:1}),e.cam.shake(.4),e.fx.dust(this.p,10,.6,.6,1.8,.3),e.ev("bossDown",this)}}});async function Rd(r,t){let e=r.ui,i=document.querySelector("#load"),n=r.hero,s={D:oi.xiahou,hp:100,hpM:100,po:0},a=document.querySelector.bind(document);i.style.background="rgba(11,7,5,.985)";let o=r.gt;n.hasSword=!0,e.hud(!0),e.bars(!1),e.foe(s),e.goal("\uAE30\uC218\uB97C \uC4F0\uB7EC\uB728\uB9AC\uC2ED\uC2DC\uC624");let l=async c=>{s.hp=100-c*6,s.po=c*7,n.hp=100-c*6,n.cmdN=c%5,n.cuts=c%2,n.sword=c%3===0,r.cnt[0]=3e3-c*13,r.cnt[1]=5200-c*31,e.mark([c*3-10,4,-60-c*9]),e.combo(3+c*4),c%3===0&&e.gap(1.5),c%4===0&&(e.hint([["W A S D","\uC774\uB3D9"],["\uC67C\uCABD \uBC84\uD2BC","\uBCA0\uAE30"],["F","\uB3CC\uACA9 \uBA85\uB839"]],9),e.line("\uC870\uC6B4","\uC804\uAD70, \uB098\uB97C \uB530\uB974\uB77C!",3),e.toast("\uBC29\uD328 \uC904\uC740 \uC815\uBA74\uC73C\uB85C \uB6AB\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",3)),c%4===1&&(e.toast("\uB3CC\uACA9!",3,"big"),e.danger(),e.hurt(.9,[1,0]),e.pulse("cut"),e.pulse("cmd")),c%4===2&&(c===6?e.banner("\uBC15\uB9DD\uC131\uC744 \uBE7C\uC557\uC558\uB2E4","\uC131\uB8E8\uC5D0 \u5289\u66F9 \uAE43\uBC1C\uC774 \uAC78\uB838\uC2B5\uB2C8\uB2E4",4,"low"):e.banner("\uAE30\uC218\uB97C \uC4F0\uB7EC\uB728\uB838\uB2E4","\uBD80\uB300\uAC00 \uD769\uC5B4\uC9D1\uB2C8\uB2E4",2),e.boss(oi.guan),e.line("\uD558\uD6C4\uC740","\uC774 \uAC80\uC774 \uCCAD\uAC15\uAC80\uC774\uB2E4",3)),c%4===3&&(e.item("\u9752\u91ED","\uCCAD\uAC15\uAC80","\uC1E0\uB97C \uC9C4\uD759\uCC98\uB7FC \uBCA4\uB2E4"),e.place("\uAC74\uC548 \uC2ED\uC0BC\uB144 \uAC00\uC744","\uBC15\uB9DD \uBC8C\uD310"),e.bars(c%8===3)),e.c={},e.tick(.05),await el(),t?.(c/16)};for(let c=0;c<14;c++)await l(c);e.bars(!1),e.mapBase(2,0,"M868 350Q900 270 1030 220"),await el(),e.stamp("\uBC15\uB9DD","\u5289"),await el(),e.$map.hidden=!0,e.$map.innerHTML="",a("#title").hidden=!1,a("#title").classList.add("on"),a("#title .neon").style.opacity=1,await el(),a("#title").classList.remove("on"),a("#title").hidden=!0,a("#title .neon").style.opacity=0;for(let c in e.tm)clearTimeout(e.tm[c]);e.$combo.style.opacity=0,e.c={},e.fb=null,r.gt=o,e.reset(),i.style.background=""}var el,Dd=ue(()=>{tl();el=()=>new Promise(r=>{let t=0,e=()=>{t||(t=1,r())};requestAnimationFrame(()=>requestAnimationFrame(e)),setTimeout(e,300)})});var il,rh=ue(()=>{il={l1:["\uC720\uBE44","\uD574\uAC00 \uC9C0\uAE30 \uC804\uC5D0 \uBC15\uB9DD\uC744 \uB418\uCC3E\uC544\uC57C \uD558\uC624. \uC790\uB8E1, \uC55E\uC7A5\uC11C \uC8FC\uC2DC\uC624."],l2:["\uC870\uC6B4","\uC131\uBB38\uAE4C\uC9C0 \uAE38\uC744 \uC5F4\uACA0\uC2B5\uB2C8\uB2E4."],l3:["\uC870\uC6B4","\uC804\uAD70, \uB098\uB97C \uB530\uB974\uB77C!"],l5:["\uC870\uC6B4","\uC800 \uAE43\uBC1C\uC744 \uAEBE\uC5B4\uB77C!"],l6:["\uC870\uC6B4","\uB9D0\uC740 \uC5EC\uAE30\uAE4C\uC9C0\uB2E4. \uAC78\uC5B4\uC11C \uB6AB\uB294\uB2E4!"],l7:["\uD558\uD6C4\uC740","\uC774 \uAC80\uC774 \uCCAD\uAC15\uAC80\uC774\uB2E4. \uC1E0\uB3C4 \uC9C4\uD759\uCC98\uB7FC \uBCA4\uB2E4!"],l8:["\uD558\uD6C4\uC740","\uC2B9\uC0C1\uAED8\uC11C \uB9E1\uAE30\uC2E0 \uAC80\uC744\u2026."],l9:["\uC870\uC6B4","\uC774\uAC83\uC774 \uCCAD\uAC15\uAC80\uC778\uAC00."],l11:["\uC870\uC6B4","\uBE44\uCF1C\uB77C."],l12:["\uD5C8\uC800","\uB098\uB294 \uD5C8\uC800\uB2E4. \uC5EC\uAE30\uC11C\uBD80\uD130\uB294 \uD55C \uAC78\uC74C\uB3C4 \uBABB \uC9C0\uB098\uAC04\uB2E4."],l13:["\uD5C8\uC800","\uAC15\uD558\uAD70. \uC131\uC740 \uAC00\uC838\uAC00\uB77C."],l14:["\uC720\uBE44","\uBC15\uB9DD\uC5D0 \uB2E4\uC2DC \uC6B0\uB9AC \uAE43\uBC1C\uC774 \uC130\uAD6C\uB824. \uACE0\uB9D9\uC18C, \uC790\uB8E1."],c1:["\uC870\uC870","\uBC15\uB9DD\uC774 \uC720\uBE44\uC5D0\uAC8C \uB118\uC5B4\uAC14\uB2E4. \uBB38\uC6D0, \uD574\uAC00 \uC9C0\uAE30 \uC804\uC5D0 \uCC3E\uC544\uC624\uB77C."],c2:["\uC7A5\uB8CC","\uC131\uBB38\uC744 \uC5F4\uC5B4 \uBC14\uCE58\uACA0\uC2B5\uB2C8\uB2E4."],c3:["\uC7A5\uB8CC","\uC804\uAD70, \uB098\uB97C \uB530\uB974\uB77C!"],c5:["\uC7A5\uB8CC","\uC800 \uAE43\uBC1C\uC744 \uAEBE\uC5B4\uB77C!"],c6:["\uC7A5\uB8CC","\uB9D0\uC5D0\uC11C \uB0B4\uB824\uB77C. \uAC78\uC5B4\uC11C \uB6AB\uB294\uB2E4!"],c7:["\uAD00\uD3C9","\uC5EC\uAE30\uB294 \uC9C0\uB098\uAC08 \uC218 \uC5C6\uC18C. \uC2B9\uC0C1\uC758 \uAC80\uB3C4 \uB3CC\uB824\uC904 \uC218 \uC5C6\uC18C."],c8:["\uAD00\uD3C9","\uC544\uBC84\uB2D8\uAED8 \uBB50\uB77C \uB9D0\uC500\uB4DC\uB824\uC57C\u2026."],c9:["\uC7A5\uB8CC","\uC2B9\uC0C1\uC758 \uCCAD\uAC15\uAC80, \uC5EC\uAE30 \uC788\uC5C8\uAD6C\uB098."],c11:["\uC7A5\uB8CC","\uBE44\uCF1C\uB77C."],c12:["\uC7A5\uBE44","\uB098 \uC7A5\uC775\uB355\uC774 \uC5EC\uAE30 \uC788\uB2E4! \uB204\uAC00 \uB098\uC640 \uACA8\uB8E8\uACA0\uB290\uB0D0!"],c13:["\uC7A5\uBE44","\uD06C\uD558\uD558! \uC81C\uBC95\uC774\uB2E4. \uC624\uB298\uC740 \uC131\uC744 \uB0B4\uC8FC\uB9C8!"],c14:["\uC870\uC870","\uBC15\uB9DD\uC744 \uB418\uCC3E\uC558\uB2E4. \uBB38\uC6D0, \uACFC\uC5F0 \uADF8\uB300\uB85C\uB2E4."],g1:["\uBCD1\uC0AC","\uBC29\uD328 \uC904\uC774\uB2E4! \uAE38\uC774 \uB9C9\uD614\uC2B5\uB2C8\uB2E4!"],g2:["\uBCD1\uC0AC","\uAE30\uC218\uAC00 \uC4F0\uB7EC\uC84C\uB2E4! \uBB3C\uB7EC\uB098\uB77C!"],g3:["\uBCD1\uC0AC","\uC131\uBB38\uC774 \uC5F4\uB9B0\uB2E4!"],g4:["\uBCD1\uC0AC","\uB3CC\uACA9\uD558\uB77C!"]}});var ea,XI,nl,Qd=ue(()=>{rh();ea=["arrow","battle","break","cavalry","cheer","clang0","clang1","clang2","click","crowd","cut","dash","draw","drum","fall0","fall1","fall2","fire","gallop","gong","heart","hit0","hit1","hit2","hit3","horn","hover","hum","hurt0","hurt1","hurt2","land","neigh0","neigh1","neon","paper","parry","roar","shield","slowin","slowout","smash","stab0","stab1","stab2","stamp","step0","step1","step2","step3","step4","step5","swing0","swing1","swing2","swing3","sword0","sword1","sword2","volley","wardrum","whoosh0","whoosh1","whoosh2","wind"],XI={title:3840/66,ride:7680/130,fight:7680/118,boss:7680/142},nl=class{constructor(){this.ok=!1,this.B={},this.V={},this.M={},this.vol={all:.8,voice:1,sfx:.9,mus:.6},this.raw={},this.loops=[],this.env={},this.cur=null,this.n={}}fetch(t,e){return this.raw[t]||=fetch(e).then(i=>{if(!i.ok)throw new Error(e+" "+i.status);return i.arrayBuffer()})}async preload(t,e){let i=0;await Promise.all(ea.map(n=>this.fetch(n,`${t}assets/sfx/${n}.mp3`).then(()=>e?.(++i/ea.length))))}async start(t){if(this.C){this.C.resume();return}this.base=t;let e=this.C=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});await e.resume?.();let i=(o,l)=>{let c=e.createGain();return c.gain.value=o,c.connect(l),c},n=e.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=12,n.attack.value=.002,n.release.value=.12,n.connect(e.destination),this.out=i(1,n),this.slowF=e.createBiquadFilter(),this.slowF.type="lowpass",this.slowF.frequency.value=2e4,this.slowF.connect(this.out),this.gS=i(1,this.slowF),this.gV=i(1,this.out),this.duck=i(1,this.out),this.gM=i(1,this.duck);let s=e.sampleRate*1.5|0,a=e.createBuffer(2,s,e.sampleRate);for(let o=0;o<2;o++){let l=a.getChannelData(o),c=0;for(let h=0;h<s;h++){let A=h/e.sampleRate;c+=((Math.random()*2-1)*Math.exp(-A*4.2)-c)*(.55-.3*A),l[h]=c*(A<.012?0:1)}}this.rev=e.createConvolver(),this.rev.buffer=a,this.rG=i(.16,this.slowF),this.rev.connect(this.rG),this.setVol(),await Promise.all(ea.map(async o=>{this.B[o]=await e.decodeAudioData((await this.fetch(o,`${t}assets/sfx/${o}.mp3`)).slice(0))})),this.ok=!0;for(let o of["wind","battle","crowd","cavalry","gallop"])this.bed(o,0);for(let o of Object.keys(il))this.fetch("v_"+o,`${t}assets/voice/${o}.mp3`).catch(()=>{});this.want&&this.music(this.want)}setVol(t){if(Object.assign(this.vol,t||{}),!this.C)return;let e=this.vol,i=this.C.currentTime;this.out.gain.setTargetAtTime(e.all,i,.05),this.gS.gain.setTargetAtTime(e.sfx,i,.05),this.gV.gain.setTargetAtTime(e.voice*1.25,i,.05),this.gM.gain.setTargetAtTime(e.mus*.8,i,.05)}listen(t,e){if(!this.C)return;let i=this.C.listener;this.lp=t,i.positionX?(i.positionX.value=t[0],i.positionY.value=t[1],i.positionZ.value=t[2],i.forwardX.value=e[0],i.forwardY.value=e[1],i.forwardZ.value=e[2],i.upX.value=0,i.upY.value=1,i.upZ.value=0):(i.setPosition(...t),i.setOrientation(...e,0,1,0))}pan(t,e=2.2,i=60){let n=this.C.createPanner();return n.panningModel="equalpower",n.distanceModel="inverse",n.refDistance=e,n.maxDistance=i,n.rolloffFactor=1.15,n.positionX?(n.positionX.value=t[0],n.positionY.value=t[1],n.positionZ.value=t[2]):n.setPosition(...t),n}play(t,{v:e=1,p:i=null,rate:n=1,jit:s=.06,rev:a=1,ref:o=2.2,delay:l=0}={}){if(!this.ok)return;let c=this.n[t]||(this.n[t]=[ea.includes(t)?[t]:ea.filter(p=>p.startsWith(t)&&/^\d$/.test(p.slice(t.length))),-1]);if(!c[0].length)throw new Error("\uC18C\uB9AC \uC5C6\uC74C "+t);if(i&&this.lp&&Math.hypot(i[0]-this.lp[0],i[2]-this.lp[2])>70)return;let h=this.C.currentTime;if((this.lt||={})[t]>h-.035)return;this.lt[t]=h;let A=Math.floor(Math.random()*c[0].length);c[0].length>1&&A===c[1]&&(A=(A+1)%c[0].length),c[1]=A;let u=this.C.createBufferSource();u.buffer=this.B[c[0][A]],u.playbackRate.value=n*(1+(Math.random()-.5)*2*s);let f=this.C.createGain();f.gain.value=e,u.connect(f);let d=f;if(i){let p=this.pan(i,o);f.connect(p),d=p}if(d.connect(this.gS),a){let p=this.C.createGain();p.gain.value=a,d.connect(p),p.connect(this.rev)}return u.start(this.C.currentTime+l),u}bed(t,e){let i=this.C.createBufferSource();i.buffer=this.B[t],i.loop=!0;let n=this.C.createGain();return n.gain.value=e,i.connect(n),n.connect(this.gS),i.start(0,Math.random()*i.buffer.duration),(this.src||={})[t]=i,this.env[t]=n}level(t,e,i=.4){this.env[t]&&this.env[t].gain.setTargetAtTime(e,this.C.currentTime,i)}rate(t,e){let i=this.src?.[t];i&&i.playbackRate.setTargetAtTime(e,this.C.currentTime,.1)}at(t,e,i,n=1.6){let s={k:t,p:e,v:i,ref:n,s:null};return this.loops.push(s),s}unat(t){let e=this.loops.indexOf(t);e>=0&&this.loops.splice(e,1),this.cut(t)}cut(t){if(t.s){try{t.s.stop()}catch{}t.s.disconnect(),t.n.disconnect(),t.s=null}}tick(){if(!(!this.ok||!this.lp))for(let t of this.loops){let e=Math.hypot(t.p[0]-this.lp[0],t.p[2]-this.lp[2]);if(e<24&&!t.s){t.s=this.C.createBufferSource(),t.s.buffer=this.B[t.k],t.s.loop=!0;let i=this.C.createGain();i.gain.value=t.v,t.n=this.pan(t.p,t.ref),t.s.connect(i),i.connect(t.n),t.n.connect(this.gS),t.s.start(0,Math.random()*t.s.buffer.duration)}else e>28&&t.s&&this.cut(t)}}async line(t,e,{v:i=1,wide:n=!1}={}){if(!this.C)return null;let s={stop:()=>{s.dead=!0;try{s.s?.stop()}catch{}this.duck.gain.setTargetAtTime(1,this.C.currentTime,.3)}};try{let a=this.V[t];if(a||(a=this.V[t]=await this.C.decodeAudioData((await this.fetch("v_"+t,`${this.base}assets/voice/${t}.mp3`)).slice(0))),s.dead)return s;let o=this.C.createBufferSource();o.buffer=a;let l=this.C.createGain();l.gain.value=i,o.connect(l);let c=l;if(e){let A=this.pan(e,n?14:3,90);l.connect(A),c=A}c.connect(this.gV);let h=this.C.createGain();h.gain.value=n?1.2:.35,c.connect(h),h.connect(this.rev),this.duck.gain.setTargetAtTime(.5,this.C.currentTime,.15),o.onended=()=>this.duck.gain.setTargetAtTime(1,this.C.currentTime,.5),o.start(),s.s=o}catch(a){console.warn("\uC74C\uC131\uC744 \uC7AC\uC0DD\uD558\uC9C0 \uBABB\uD568",t,a.message)}return s}async music(t,e=1.6){if(this.want=t,!this.C||this.cur===t)return;let i=this.C.currentTime,n=this.mg;if(this.cur=t,n&&(n.g.gain.cancelScheduledValues(i),n.g.gain.setTargetAtTime(0,i,e/3),setTimeout(()=>{try{n.s.stop()}catch{}},e*1e3+900),this.mg=null),!!t)try{let s=this.M[t]||=await this.C.decodeAudioData((await this.fetch("m_"+t,`${this.base}assets/music/${t}.mp3`)).slice(0));if(this.cur!==t)return;let a=this.C.createBufferSource();a.buffer=s,a.loop=t!=="end";{let l=XI[t];if(l){let c=s.duration>l+.015?.02505668934240363:0;a.loopStart=c,a.loopEnd=Math.min(s.duration,c+l)}}let o=this.C.createGain();o.gain.value=0,o.gain.setTargetAtTime(1,this.C.currentTime,e/3),a.connect(o),o.connect(this.gM),a.start(),this.mg={s:a,g:o}}catch(s){console.warn("\uC74C\uC545\uC744 \uC7AC\uC0DD\uD558\uC9C0 \uBABB\uD568",t,s.message)}}slow(t){!this.C||this.sk===t||(this.sk=t,this.slowF.frequency.setTargetAtTime(t?700:2e4,this.C.currentTime,t?.05:.12))}pause(t){this.C&&(t?this.C.suspend():this.C.resume())}}});var sl,Fd=ue(()=>{sl=class{constructor(t){this.el=t,this.k={},this.hit={},this.up={},this.mx=0,this.my=0,this.wheel=0,this.locked=!1,this.sens=1,this.inv=!1,this.bot=null,this.pad=null,this.ui=!1;let e={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",ShiftLeft:"run",ShiftRight:"run",Space:"roll",KeyF:"cmd",KeyR:"cut",KeyQ:"sw",KeyV:"view",KeyE:"ok",Escape:"esc",Enter:"ok"};addEventListener("keydown",i=>{let n=e[i.code];n&&(i.repeat||this.press(n),(["Space","ArrowUp","ArrowDown"].includes(i.code)||this.locked&&n!=="esc")&&i.preventDefault())}),addEventListener("keyup",i=>{let n=e[i.code];n&&this.rel(n)}),addEventListener("blur",()=>{for(let i in this.k)this.k[i]&&this.rel(i)}),t.addEventListener("mousedown",i=>{this.locked&&(this.press(["atk","mid","blk"][i.button]||"mid"),i.preventDefault())}),addEventListener("mouseup",i=>this.rel(["atk","mid","blk"][i.button]||"mid")),addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("mousemove",i=>{this.locked&&(Math.abs(i.movementX)>400||Math.abs(i.movementY)>400||(this.mx+=i.movementX,this.my+=i.movementY))}),addEventListener("wheel",i=>{this.locked&&(this.wheel+=Math.sign(i.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{let i=document.pointerLockElement===t;this.locked&&!i&&this.onUnlock?.(),this.locked=i})}lock(){if(!(this.bot||document.pointerLockElement===this.el))try{this.el.requestPointerLock({unadjustedMovement:!0})?.catch?.(()=>{try{this.el.requestPointerLock()?.catch?.(()=>{})}catch{}})}catch{try{this.el.requestPointerLock()}catch{}}}unlock(){document.pointerLockElement&&document.exitPointerLock()}press(t){this.k[t]||(this.hit[t]=!0),this.k[t]=!0}rel(t){this.k[t]&&(this.up[t]=!0),this.k[t]=!1}poll(t){let e=navigator.getGamepads?.()[0];if(this.ax=0,this.az=0,!e)return;let i=o=>Math.abs(o)<.16?0:(o-Math.sign(o)*.16)/.84;this.ax=i(e.axes[0]),this.az=i(e.axes[1]);let n=i(e.axes[2]),s=i(e.axes[3]);this.mx+=n*Math.abs(n)*1500*t,this.my+=s*Math.abs(s)*1e3*t;let a={0:"roll",1:"roll",2:"atk",3:"cut",4:"blk",5:"cmd",7:"atk",6:"blk",10:"run",11:"view",12:"sw",9:"esc"};this.ps||={};for(let o in a){let l=e.buttons[o]?.pressed;l&&!this.ps[o]&&(this.press(a[o]),this.pad=!0),!l&&this.ps[o]&&this.rel(a[o]),this.ps[o]=l}(this.ax||this.az||n||s)&&(this.pad=!0)}end(){this.hit={},this.up={},this.mx=this.my=0,this.wheel=0}}});var ln,rl,ia,Cr,vs,vn,ZI,al,ah,oh,$I,Jn,cn,Jt,jI,tE,eE,Nd,ol,lh=ue(()=>{fi();ln=0,rl=1,ia=2,Cr=3,vs=4,vn=5,ZI=6,al=7,ah=8,oh=9,$I=[3,2,4,3],Jn=2.5,cn=64,Jt=Math.random,jI=r=>r[Jt()*r.length|0],tE=["h_run","s_run","s_run","f_walk"],eE=["h_walk","s_walk","s_walk","f_walk"],Nd=["h_cut","s_thr","s_thr","s_thr"],ol=class{constructor(t){this.G=t;let e=this.M=t.K.men,i=e.max;for(let n of["st","hp","tm","cd","vx","vz","vy","ox","oz","gd","th","ang","dl"])this[n]=new Float32Array(i);this.un=new Int16Array(i).fill(-1),this.foe=new Int32Array(i).fill(-1),this.hitAt=new Float32Array(i).fill(-1),this.tok=new Uint8Array(i),this.hasFlag=new Array(i).fill(null),this.U=[],this.cell=new Int32Array(cn*cn),this.next=new Int32Array(i),this.near=[],this.tokens=0,this.lastAtk=0,this.ring=null,this.dead=[],this.rnd=Yn(7),this.kills=0,this.maxTok=3,this.gap=.55,this.dmg=1}clear(){this.M.clear(),this.U=[],this.G.flags.L.length=0,this.hasFlag.fill(null),this.un.fill(-1),this.tok.fill(0),this.tokens=0,this.ring=null,this.dead=[]}unit(t){let e=this.M,i={side:0,yaw:0,w:8,d:4,sx:1.05,sz:1.5,mode:"hold",v:0,line:"",aggro:0,wall:0,men:[],bearer:-1,alert:1,loss:0,id:this.U.length,...t};i.tx=i.x,i.tz=i.z,this.U.push(i);let n=i.flagAt??[Math.floor(i.d/2),Math.floor(i.w/2)];for(let s=0;s<i.d;s++)for(let a=0;a<i.w;a++){let o=i.flag&&s===n[0]&&a===n[1],l=o?3:i.types?i.types(s,a):s===0?0:1;if(l==null)continue;let c=this.man(i,l,(a-(i.w-1)/2)*i.sx+(Jt()-.5)*.22,-s*i.sz+(Jt()-.5)*.25);if(c<0)return i;if(o){i.bearer=c,this.hp[c]=i.flag.hp||3;let h=i.flag.tail;this.hasFlag[c]=this.G.flags.add({row:c,cell:i.flag.cell,side:i.side,w:h?1.5:1.15,h:h?2.5:2,top:h?4.6:3.7,tail:h?1:0})}}return i}man(t,e,i,n){let s=this.M,a=Math.cos(t.yaw),o=Math.sin(t.yaw),l=t.x+i*a+n*o,c=t.z-i*o+n*a,h=s.add(e,{x:l,z:c,y:this.G.land.at(l,c),side:t.side,yaw:t.yaw,clip:this.standClip(t,e)});return h<0||(this.st[h]=ln,this.hp[h]=$I[e],this.tm[h]=0,this.cd[h]=Jt()*2,this.vx[h]=this.vz[h]=this.vy[h]=0,this.ox[h]=i,this.oz[h]=n,this.gd[h]=3,this.th[h]=Jt()*.3,this.ang[h]=Jt()*6.28,this.dl[h]=0,this.un[h]=t.id,this.foe[h]=-1,this.hitAt[h]=-1,this.tok[h]=0,this.hasFlag[h]=null,t.men.push(h)),h}standClip(t,e){return e===0?"h_wall":e===3?"f_idle":t.alert?"s_ready":"s_up"}alive(t){return this.M.on[t]&&this.st[t]<al}kill(t){for(let e of t.men)this.rm(e);t.men.length=0,t.mode="gone"}rm(t){this.hasFlag[t]&&(this.G.flags.del(this.hasFlag[t]),this.hasFlag[t]=null),this.tok[t]&&this.free(t),this.M.del(t),this.un[t]=-1}free(t){this.tok[t]&&(this.tok[t]=0,this.tokens--)}grid(t,e){let i=this.M;this.gx=t-cn*Jn/2,this.gz=e-cn*Jn/2,this.cell.fill(-1),this.near.length=0;for(let n=0;n<i.n;n++){if(!i.on[n]||this.st[n]>=al)continue;let s=(i.x[n]-this.gx)/Jn|0,a=(i.z[n]-this.gz)/Jn|0;if(s<0||a<0||s>=cn||a>=cn||i.x[n]<this.gx||i.z[n]<this.gz)continue;let o=a*cn+s;this.next[n]=this.cell[o],this.cell[o]=n,(i.x[n]-t)**2+(i.z[n]-e)**2<2025&&this.near.push(n)}}each(t,e,i,n){let s=this.M,a=Math.max(0,(t-i-this.gx)/Jn|0),o=Math.min(cn-1,(t+i-this.gx)/Jn|0),l=Math.max(0,(e-i-this.gz)/Jn|0),c=Math.min(cn-1,(e+i-this.gz)/Jn|0),h=i*i;for(let A=l;A<=c;A++)for(let u=a;u<=o;u++)for(let f=this.cell[A*cn+u];f>=0;f=this.next[f]){let d=s.x[f]-t,p=s.z[f]-e,g=d*d+p*p;if(g<h&&n(f,Math.sqrt(g),d,p)===!1)return}}nearest(t,e){let i=this.M,n=i.side[t],s=-1,a=1e9;return this.each(i.x[t],i.z[t],e,(o,l)=>{if(i.side[o]===n||!this.alive(o)||this.un[o]===-2||this.U[this.un[o]]?.safe)return;let h=l+(this.st[o]===vs?6:0)+this.dl[o]*1.5;h<a&&(a=h,s=o)}),s}update(t){let e=this.G,i=this.M,n=e.hero,s=n.p[0],a=n.p[2],o=e.land,l=e.t;this.grid(s,a),this.dl.fill(0);for(let c of this.near)this.foe[c]>=0&&this.st[c]===rl&&this.dl[this.foe[c]]++;for(let c of this.U)this.moveUnit(c,t);for(let c=0;c<i.n;c++){if(!i.on[c]||this.un[c]===-2)continue;let h=this.st[c],A=this.U[this.un[c]],u=i.x[c],f=i.z[c],d=s-u,p=a-f,g=Math.sqrt(d*d+p*p);if(this.tm[c]>0&&(this.tm[c]-=t),this.cd[c]>0&&(this.cd[c]-=t),h===ah){this.tm[c]<=0&&(i.y[c]-=t*.28,this.tm[c]-=t,this.tm[c]<-1.6&&this.rm(c));continue}if(h===al||h===Cr){this.fall(c,t);continue}if(h===ia||h===vn){let E=Math.exp(-t*5);this.vx[c]*=E,this.vz[c]*=E,this.step(c,t),this.tm[c]<=0&&(this.st[c]=A.mode==="rout"?vs:ln,this.cd[c]=.4+Jt());continue}this.hitAt[c]>=0&&(this.hitAt[c]-=t,this.hitAt[c]<0&&(this.hitAt[c]=-1,this.land_(c))),this.th[c]-=t;let m=this.th[c]<=0;if(m&&(this.th[c]=g<16?.1+Jt()*.08:g<45?.22+Jt()*.12:.5+Jt()*.4),h===vs){m&&this.flee(c,A,g,d,p),this.step(c,t);continue}m&&this.think(c,A,g,d,p,l),this.step(c,t)}this.sep(t,s,a)}moveUnit(t,e){if(t.mode==="march"){let i=t.tx-t.x,n=t.tz-t.z,s=Math.hypot(i,n);if(s<.4)t.mode=t.next||"hold",t.v=0,t.arrive?.(t);else{t.v=t.sp||1.35;let a=Math.min(1,t.v*e/s);t.x+=i*a,t.z+=n*a,t.yaw+=Ie(Math.atan2(i,n)-t.yaw)*Math.min(1,e*1.5)}}else if(t.mode==="clash"&&t.loss&&(t.lt=(t.lt??Jt()/t.loss)-e,t.lt<=0)){t.lt=(.5+Jt())/t.loss;let i=jI(t.men);if(i!==void 0&&this.alive(i)&&this.st[i]===ln&&this.hasFlag[i]==null&&this.oz[i]>-t.sz*1.5){let n=t.yaw+(Jt()-.5);this.die(i,-Math.sin(n),-Math.cos(n),1.5,1)}}}slot(t,e){let i=Math.cos(t.yaw),n=Math.sin(t.yaw);return[t.x+this.ox[e]*i+this.oz[e]*n,t.z-this.ox[e]*n+this.oz[e]*i]}go(t,e,i,n,s=null,a=.18){let o=this.M,l=e-o.x[t],c=i-o.z[t],h=Math.hypot(l,c),A=o.type[t];if(h<a)return this.vx[t]*=.4,this.vz[t]*=.4,this.fy=s??o.yaw[t],0;let u=Math.min(n,h*2.6+.3);return this.vx[t]+=(l/h*u-this.vx[t])*.45,this.vz[t]+=(c/h*u-this.vz[t])*.45,this.fy=s!=null&&u<2.4?s:Math.atan2(l,c),u}gait(t,e,i){let n=this.M,s=n.type[t];if(!this.busy(t))if(e<.3)n.play(t,this.standClip(i,s),.22);else if(s===3)n.play(t,"f_walk",.22,Bt(e/1.5,.7,2.3));else if(e<2.3){let a=Math.sin(n.yaw[t])*this.vx[t]+Math.cos(n.yaw[t])*this.vz[t];n.play(t,!i.alert&&s!==0?"s_march":eE[s],.22,(a<-.2?-1:1)*Bt(e/1.45,.7,1.6))}else n.play(t,tE[s],.2,Bt(e/3.6,.75,1.45))}busy(t){let e=this.M;return!e.CL[e.ca[t]].l&&!e.done(t)}turn(t,e){let i=this.M;i.yaw[t]+=Ie(this.fy-i.yaw[t])*e}think(t,e,i,n,s,a){let o=this.M,l=this.G,c=o.type[t],h=l.hero,A=i<45,u=this.hasFlag[t]!=null;if(this.ring&&A&&this.ringThink(t,e,i))return;if(this.st[t]===oh)if(this.tm[t]<=0)this.st[t]=ln;else{this.vx[t]=this.vz[t]=0,c===3?o.play(t,"f_idle",.2):o.play(t,"s_cheer",.25,.9+Jt()*.3);return}if(this.busy(t)&&this.hitAt[t]<0&&o.CL[o.ca[t]].n!=="getup"){this.vx[t]*=.5,this.vz[t]*=.5;return}if(this.hitAt[t]>=0){let E=this.foe[t];this.vx[t]*=.5,this.vz[t]*=.5,E===-2?(this.fy=Math.atan2(n,s),this.turn(t,.25)):E>=0&&(this.fy=Math.atan2(o.x[E]-o.x[t],o.z[E]-o.z[t]),this.turn(t,.3));return}let f=e.side!==h.side&&h.targetable;if(e.wall){let[E,B]=this.slot(e,t),C=this.go(t,E,B,2.6,e.yaw,.12);if(C){this.turn(t,.25),this.gait(t,C,e);return}if(this.fy=e.yaw,f&&i<7){let M=Ie(Math.atan2(n,s)-e.yaw);this.fy=e.yaw+Bt(M,-.4,.4),Math.abs(M)>1.9&&i<3.6?(e.flank=(e.flank||0)+.15,e.flank>1&&(e.wall=0,e.aggro=14,l.ev("flank",e))):Math.abs(M)<.9&&i<2.5&&this.cd[t]<=0&&c===0&&a-this.lastAtk>this.gap*1.3&&(this.lastAtk=a,this.attack(t,-2,a))}this.turn(t,.3),this.gait(t,0,e);return}if(f&&e.aggro&&i<e.aggro&&h.mode==="foot"){if(u){let[T,S]=this.slot(e,t),Q=i<6?this.go(t,o.x[t]-n/i*2,o.z[t]-s/i*2,1.4,Math.atan2(n,s)):this.go(t,T,S,1.6,Math.atan2(n,s));this.turn(t,.25),this.gait(t,Q,e);return}this.st[t]=rl,this.foe[t]=-2;let E=c===0?1.75:2.35,B=Math.atan2(n,s);if(this.tok[t]&&this.cd[t]>3&&this.free(t),!this.tok[t]&&this.tokens<this.maxTok&&this.cd[t]<=0&&i<7.5&&(this.tok[t]=1,this.tokens++,this.tm[t]=3.5),this.tok[t]){if(i<E&&a-this.lastAtk>this.gap&&h.targetable){this.lastAtk=a,this.attack(t,-2,a);return}this.tm[t]<=0&&(this.free(t),this.cd[t]=1+Jt()*2);let T=this.go(t,h.p[0]-n/i*(E-.35),h.p[2]-s/i*(E-.35),i>5?4.6:2.6,B,.1);this.turn(t,.35),this.gait(t,T,e);return}this.ang[t]+=(Jt()-.5)*.35;let C=3.7+t%5*.55+(c===0?-.4:.3),M=Math.atan2(-n,-s)+Math.sin(this.ang[t])*.28,x=h.p[0]+Math.sin(M)*C,I=h.p[2]+Math.cos(M)*C,_=this.go(t,x,I,i>C+3?4.4:1.5,B,.45);this.turn(t,.3),this.gait(t,_,e);return}if(this.tok[t]&&this.free(t),f&&e.aggro&&h.mode==="horse"&&i<3.4&&this.cd[t]<=0&&!u){this.attack(t,-2,a);return}if(A&&e.aggro&&!u){let E=this.foe[t];if((E===-2||E<0||!this.alive(E)||o.side[E]===e.side||Jt()<.08)&&(E=this.foe[t]=this.nearest(t,10)),E>=0){this.st[t]=rl;let B=o.x[E]-o.x[t],C=o.z[E]-o.z[t],M=Math.hypot(B,C)||1,x=Math.atan2(B,C),I=c===0?1.55:2;if(M<I+.25){if(this.cd[t]<=0){this.attack(t,E,a);return}this.vx[t]*=.4,this.vz[t]*=.4,this.fy=x,this.turn(t,.35),this.gait(t,0,e);return}let _=this.go(t,o.x[E]-B/M*I,o.z[E]-C/M*I,M>4?4.2:1.8,x,.1);this.turn(t,.35),this.gait(t,_,e);return}}this.st[t]=ln,this.foe[t]=-1;let[d,p]=this.slot(e,t),g=e.mode==="march"?(e.v||1.4)*1.35:3.6,m=this.go(t,d,p,g,e.yaw,e.mode==="march"?.05:.22);if(e.mode==="clash"&&!m&&this.oz[t]>-e.sz*1.4&&c!==3){this.fy=e.yaw,this.turn(t,.4),this.cd[t]<=0?(o.play(t,Nd[c],.15,.85+Jt()*.35),this.cd[t]=1.4+Jt()*2.2,i<120&&Jt()<.3&&l.fx.sparks([o.x[t]+Math.sin(e.yaw),o.y[t]+1.2,o.z[t]+Math.cos(e.yaw)],[0,0,0],3,4)):this.gait(t,0,e);return}this.turn(t,.35),this.gait(t,e.mode==="march"?Math.max(m,.5):m,e)}ringThink(t,e,i){let n=this.M,s=this.ring,a=n.x[t]-s.x,o=n.z[t]-s.z,l=Math.hypot(a,o)||1;if(l>s.r+9)return!1;this.tok[t]&&this.free(t),this.foe[t]=-1,this.st[t]=ln;let c=s.r+.5+t%4*1.15,h=Math.atan2(-a,-o),A=l<c-.4||l>c+.8,u=A?this.go(t,s.x+a/l*c,s.z+o/l*c,l<s.r-2?3.8:1.8,h,.2):(this.vx[t]*=.4,this.vz[t]*=.4,this.fy=h,0);return l<s.r-2&&(this.fy=h),this.turn(t,.3),!u&&n.type[t]&&n.type[t]<3&&Math.sin(t*7.7+this.G.t*.21)>.75?n.play(t,"s_cheer",.3,1):this.gait(t,u,e),!0}attack(t,e,i){let n=this.M,s=n.type[t],a=(s===2?1.12:1)*(.92+Jt()*.16),o=Nd[s];this.foe[t]=e,this.hitAt[t]=.62/a,n.play(t,o,.12,a,0),this.cd[t]=(e===-2?2.2:1.6)+Jt()*2.4,this.vx[t]*=.3,this.vz[t]*=.3,e===-2&&this.G.ev("windup",t)}land_(t){let e=this.M,i=this.G,n=this.foe[t],s=Math.sin(e.yaw[t]),a=Math.cos(e.yaw[t]);if(!(this.st[t]>=ia&&this.st[t]!==ZI)){if(n===-2){let o=i.hero,l=o.p[0]-e.x[t],c=o.p[2]-e.z[t],h=Math.hypot(l,c)||1,A=e.type[t]===0?2.05:2.75;this.free(t),h<A&&(l*s+c*a)/h>.72&&o.hurt((e.type[t]===2?11:8)*this.dmg,[l/h,c/h],{man:t});return}if(n>=0&&this.alive(n)&&e.side[n]!==e.side[t]){if(Math.hypot(e.x[n]-e.x[t],e.z[n]-e.z[t])>3)return;let l=[(e.x[n]+e.x[t])/2,e.y[t]+1.15,(e.z[n]+e.z[t])/2];Jt()<(e.side[t]===i.hero.side?.5:.34)?this.hit(n,1,s,a,1.2,"ai"):(i.fx.sparks(l,[0,.2,0],5,4),Jt()<.5&&i.au.play("clang",{p:l,v:.35}))}}}hit(t,e,i,n,s=2,a="light"){let o=this.M,l=this.G;if(!this.alive(t))return"none";let c=this.U[this.un[t]],h=o.type[t],A=this.st[t],u=i*Math.sin(o.yaw[t])+n*Math.cos(o.yaw[t]);if(h===0&&u<-.3&&a!=="cut"&&A<ia){if(c.wall&&a!=="ai")return o.play(t,"h_brace",.05,1,0),"block";if(a==="heavy"||a!=="horse"&&a!=="cav"&&--this.gd[t]<=0)return this.gd[t]=3,this.stag(t,"shield_break",1.25,i,n,2.4,vn),"break";if(a!=="horse"&&a!=="cav")return o.play(t,"h_brace",.05,1,0),this.vx[t]=i*1.6,this.vz[t]=n*1.6,"block"}return this.hp[t]-=e*(A===vn?2:1),o.fx[t]=a==="ai"||a==="cav"?0:1,this.hp[t]<=0?(this.die(t,i,n,s,u),a!=="ai"&&a!=="cav"&&this.kills++,"kill"):a==="heavy"||a==="horse"||a==="cav"?(this.fly(t,i,n,s,2.6),"hit"):(this.stag(t,Jt()<.5?"hit_a":"hit_b",.42,i,n,s*.8,ia),"hit")}stag(t,e,i,n,s,a,o){let l=this.M;this.free(t),this.hitAt[t]=-1,this.st[t]=o,this.tm[t]=i,l.play(t,e,.06,1,0),this.vx[t]=n*a,this.vz[t]=s*a}fly(t,e,i,n,s){let a=this.M;this.free(t),this.hitAt[t]=-1,this.st[t]=Cr,this.vx[t]=e*n,this.vz[t]=i*n,this.vy[t]=s,a.yaw[t]=Math.atan2(-e,-i),a.play(t,"knock",.06,1.05,0),this.tm[t]=1.5+Jt()*.7}die(t,e,i,n=2,s=-1){let a=this.M,o=this.U[this.un[t]],l=this.G;this.free(t),this.hitAt[t]=-1,this.st[t]=al;let c=n>4.5;c&&(a.yaw[t]=Math.atan2(-e,-i)+(Jt()-.5)*.7,s=-1),a.play(t,s<-.35?"d_back":s>.5?"d_front":"d_side",.08,c?.95:1+Jt()*.15,0),this.vx[t]=e*n*(.8+Jt()*.4),this.vz[t]=i*n*(.8+Jt()*.4),this.vy[t]=c?1.6+n*.28*(.7+Jt()*.5):0,this.tm[t]=0;let h=o.men.indexOf(t);if(h>=0&&o.men.splice(h,1),l.lost(a.side[t],1),o.dn=(o.dn||0)+1,o.aggro&&!o.safe&&!o.flag?.tail&&o.side!==l.hero.side&&l.hero.mode==="foot"&&o.dn>=Math.min(14,(o.dn+o.men.length)*.5)&&(this.routU(o,l.hero.p),this.cheer(l.hero.side,l.hero.p,45,2.2),l.ev("broke",o)),this.hasFlag[t]){let A=this.hasFlag[t];A.tail=0,l.flagDown(o,t),l.after(5.2,()=>{l.flags.del(A),this.hasFlag[t]===A&&(this.hasFlag[t]=null)})}if(o.refill&&o.mode!=="rout"&&o.mode!=="gone"){let A=this.ox[t],u=this.oz[t],f=a.type[t],d=-1,p=1e9;for(let g of o.men)Math.abs(this.ox[g]-A)<o.sx*.6&&this.oz[g]<u-.5&&a.type[g]===f&&this.oz[g]<p&&(p=this.oz[g],d=g);if(d>=0){let g=this.oz[d];this.oz[d]=u,l.after(3,()=>{if(o.mode==="clash"){let m=this.man(o,f,A,g-1.5);m>=0&&(this.oz[m]=g)}})}}}fall(t,e){let i=this.M,n=this.G,s=n.land.at(i.x[t],i.z[t]);i.x[t]+=this.vx[t]*e,i.z[t]+=this.vz[t]*e;let a=i.y[t]>s+.02||this.vy[t]>0;if(a)this.vy[t]-=11*e,i.y[t]+=this.vy[t]*e,i.y[t]<=s&&(i.y[t]=s,this.vy[t]<-2&&!this.landed&&(n.fx.dust([i.x[t],s,i.z[t]],3,.5,.5,.9,.26),this.near.length<400&&n.au.play("fall",{p:[i.x[t],s,i.z[t]],v:.5})),this.vy[t]=0);else{i.y[t]=s;let o=Math.exp(-e*6);this.vx[t]*=o,this.vz[t]*=o}if(this.st[t]===Cr){this.tm[t]<=0&&!a&&(this.st[t]=vn,this.tm[t]=1.25,i.play(t,"getup",.15,1.2,0));return}if(i.done(t)&&!a)for(this.st[t]=ah,this.tm[t]=16+Jt()*8,this.dead.push(t);this.dead.length>130;){let o=this.dead.shift();i.on[o]&&this.st[o]===ah&&(this.tm[o]=Math.min(this.tm[o],0))}}step(t,e){let i=this.M;i.x[t]+=this.vx[t]*e,i.z[t]+=this.vz[t]*e,i.y[t]=this.G.land.at(i.x[t],i.z[t])}sep(t,e,i){let n=this.M,s=this.G.props.col,a=this.G.hero;for(let o of this.near){let l=(n.x[o]-e)**2+(n.z[o]-i)**2,c=this.U[this.un[o]];if(l>900||!c||this.st[o]>=Cr&&this.st[o]!==vs&&this.st[o]!==vn)continue;let h=c.wall&&this.st[o]===ln;if((!h&&this.st[o]!==ln||this.st[o]===ln&&c.mode!=="clash"&&!h)&&this.each(n.x[o],n.z[o],.78,(A,u,f,d)=>{if(A===o||this.st[A]>=Cr&&this.st[A]!==vs)return;let p=(.78-u)*Math.min(1,t*9)*.5/(u+.01);n.x[o]-=f*p,n.z[o]-=d*p}),l<9&&a.solid){let A=Math.sqrt(l)||.01,u=a.rad+.36;if(A<u&&!h){let f=(u-A)*Math.min(1,t*14)/A;n.x[o]+=(n.x[o]-e)*f,n.z[o]+=(n.z[o]-i)*f}}if(!h&&this.st[o]!==ln)for(let A of s){let u=n.x[o]-A[0],f=n.z[o]-A[1];if(A.length===3){let d=Math.hypot(u,f);if(d<A[2]+.3){let p=(A[2]+.3-d)/(d+.01);n.x[o]+=u*p,n.z[o]+=f*p}}}}}strike(t){let e=this.M,i=[];return this.each(t.x,t.z,t.r+.4,(n,s,a,o)=>{e.side[n]===t.side||!this.alive(n)||this.st[n]===Cr&&t.kind!=="heavy"||t.done?.has(n)||s>.7&&Math.abs(Ie(Math.atan2(a,o)-t.yaw))>t.half||Math.abs(e.y[n]-t.y)>1.6||i.push([s-(this.hasFlag[n]?.8:0),n,a/(s||1),o/(s||1)])}),i.sort((n,s)=>n[0]-s[0]),i.slice(0,t.max||99)}rout(t,e){for(let i of this.U)i.line===t&&this.routU(i,e)}routU(t,e){let i=this.M;{if(t.mode==="rout"||t.mode==="gone")return;t.mode="rout",t.wall=0,t.aggro=0;for(let n of t.men){if(!this.alive(n))continue;let s=Math.hypot(i.x[n]-e[0],i.z[n]-e[2]);this.free(n),this.hitAt[n]=-1,this.foe[n]=-1,(this.st[n]<ia||this.st[n]===oh)&&(this.st[n]=vs,this.th[n]=s*.022+Jt()*.5,this.vx[n]=this.vz[n]=0),this.tm[n]=Math.max(this.tm[n],13+Jt()*6),this.ang[n]=(Jt()-.5)*1.5,this.cd[n]=s<16&&Jt()<.16&&i.type[n]!==3?99:0,this.hasFlag[n]&&n!==t.bearer&&(this.hasFlag[n].tail=0)}}}flee(t,e,i,n,s){let a=this.M;if(this.cd[t]>50){this.vx[t]=this.vz[t]=0,a.is(t,"d_kneel")||a.play(t,"d_kneel",.25,1.4,0),(this.tm[t]<=0||i>70)&&this.rm(t);return}let o=(this.G.act.flee??Math.PI)+this.ang[t]+(i<9?Ie(Math.atan2(-n,-s)-(this.G.act.flee??Math.PI))*.5:0),l=4.3+t%7*.22;this.vx[t]+=(Math.sin(o)*l-this.vx[t])*.4,this.vz[t]+=(Math.cos(o)*l-this.vz[t])*.4,this.fy=Math.atan2(this.vx[t],this.vz[t]),this.turn(t,.5);let c=a.type[t];if(this.busy(t)||a.play(t,c===0?"h_run":c===3?"f_walk":"s_flee",.2,c===3?2.2:1.15+t%5*.05),this.tm[t]<=0&&i>28||i>95){let h=e.men.indexOf(t);h>=0&&e.men.splice(h,1),this.rm(t)}}cheer(t,e,i=60,n=3){let s=this.M;for(let a of this.near)s.side[a]===t&&this.st[a]<=rl&&Math.hypot(s.x[a]-e[0],s.z[a]-e[2])<i&&this.hitAt[a]<0&&(this.st[a]=oh,this.tm[a]=n*(.5+Jt()*.7),this.free(a))}open(t,e,i,n=0){let s=this.M,a=[];this.each(t[0],t[2],e+4,(o,l,c,h)=>{let A=this.U[this.un[o]];if(s.side[o]===this.G.hero.side||!A.wall)return;let u=Math.cos(A.yaw),f=Math.sin(A.yaw),d=c*u-h*f;Math.abs(d)>e||a.push([o,d,f,u])});for(let[o,l,c,h]of a){let A=l>=0?1:-1,u=(e-Math.abs(l))*.9+.5;this.free(o),this.hitAt[o]=-1,this.st[o]=vn,this.tm[o]=i*(.9+Jt()*.15),s.play(o,s.type[o]===0?"shield_break":"hit_b",.08,.8,0),this.vx[o]=(A*h*u-c*1.6)*4.6,this.vz[o]=(-A*c*u-h*1.6)*4.6,this.hp[o]=Math.min(this.hp[o],1)}return a.length}}});var pi,li,Bs,Bn,iE,nE,sE,na,ch=ue(()=>{fi();jo();lh();pi=Math.sin,li=Math.cos,Bs=Math.random,Bn={zhao:{name:"\uC870\uC6B4",han:"\u8D99\u96F2",ja:"\uC790\uB8E1",side:0,w:"w_zhao",tip:1.98,base:.8,cape:[.62,.6,.56],pow:4,cmd:2,cmdT:5,stat:{\uBB34\uB825:96,\uD1B5\uC194:91}},liao:{name:"\uC7A5\uB8CC",han:"\u5F35\u907C",ja:"\uBB38\uC6D0",side:1,w:"w_glaive",tip:1.72,base:.85,cape:[.04,.09,.35],pow:3,cmd:4,cmdT:9,stat:{\uBB34\uB825:92,\uD1B5\uC194:95}}},iE=[{c:"p_a1",s:1.18,h:[.2,.42],n:.44,e:.74,d:1,r:2.95,a:1.15,f:3.2,k:"light",l:1},{c:"p_a2",s:1.18,h:[.17,.39],n:.42,e:.72,d:1,r:2.95,a:1.15,f:3.2,k:"light",l:.9},{c:"p_a3",s:1.12,h:[.17,.6],n:.62,e:.9,d:1,r:3,a:3.15,f:3.8,k:"light",l:.8,m:2},{c:"p_a4",s:1.05,h:[.26,.5],n:.78,e:.92,d:2,r:4.1,a:.3,f:6,k:"heavy",l:1.5,m:2}],nE={c:"p_hv",s:1,h:[.03,.34],n:.72,e:.86,d:3,r:4.5,a:.42,f:7.5,k:"heavy",l:2.6,m:3},sE=[{c:"atk_a",s:.92,h:[.1,.34],n:.4,e:.43,d:2,r:2.5,a:1.2,f:3.4,k:"light",l:1},{c:"atk_b",s:.95,h:[.1,.36],n:.44,e:.53,d:2,r:2.5,a:1.2,f:3.4,k:"light",l:.9},{c:"atk_c",s:1.2,h:[.44,.8],n:1.02,e:1.3,d:3,r:2.9,a:1.3,f:6.5,k:"heavy",l:1.8,m:2}],na=class{constructor(t,e){this.G=t,this.id=e;let i=this.D=Bn[e];this.side=i.side,this.p=[0,0,40],this.yaw=Math.PI,this.vx=this.vz=0,this.hp=this.hpM=100,this.mode="foot",this.atk=null,this.q=0,this.combo=0,this.guardT=-9,this.guard=!1,this.inv=0,this.roll=null,this.hold=0,this.chg=0,this.calm=0,this.cuts=0,this.hasSword=!1,this.sword=!1,this.cmdN=i.cmd,this.cmdCd=0,this.cut=null,this.lock=!1,this.solid=!0,this.rad=.38,this.h=null,this.stepT=0,this.hitN=0;let n=this.rig=new qn(t.K,e,{side:i.side,anim:"p_ready",cape:{c:i.cape}});n.two=1,n.ground=n.cape.ground=(s,a)=>t.land.at(s,a),n.attach(i.w),this.tr=t.fx.trail({life:.16,f:()=>[n.tip(this.sword?.18:i.base,this.wn),n.tip(this.sword?.95:i.tip,this.wn)]}),this.wn=i.w}dispose(){this.rig.dispose(),this.tr.on=!1,this.tr.h=[],this.h&&(this.G.K.horses.del(this.h.i),this.h=null)}get targetable(){return this.hp>0&&!this.lock&&!this.G.act?.quiet}get fwd(){return[pi(this.yaw),0,li(this.yaw)]}place(t,e,i){this.p=[t,this.G.land.at(t,e),e],this.yaw=i,this.vx=this.vz=0}mount(){let t=this.G,e=t.K.horses,i=e.add(0,{x:this.p[0],z:this.p[2],y:this.p[1],yaw:this.yaw,seed:this.id==="zhao"?2:.4,side:this.side,clip:"idle"});this.mode="horse",this.rad=1,this.h={i,v:0,tv:0,rear:0,sw:0,lean:0,hitT:0},(e.need||=new Set).add(i),this.rig.base=[],this.rig.act=null,this.rig.play("r_idle",{fade:0}),this.atk=null,this.tr.on=!1,this.sword&&this.swap()}dismount(t=!0){let e=this.G,i=e.K.horses,n=this.h;if(!n)return;i.need?.delete(n.i),t?(i.play(n.i,"idle",.3),e.act.horse=n.i):i.del(n.i),this.h=null,this.mode="foot",this.rad=.38;let s=[li(this.yaw),-pi(this.yaw)];this.p[0]+=s[0]*1.3+pi(this.yaw)*1.6,this.p[2]+=s[1]*1.3+li(this.yaw)*1.6,this.p[1]=e.land.at(this.p[0],this.p[2]),this.rig.tilt=null,this.rig.base=[],this.rig.act=null,this.rig.off=null,this.rig.play("p_ready",{fade:0}),this.rig.p=this.p.slice(),this.rig.cape&&(this.rig.cape.init=!1)}ride(t){let e=this.G,i=e.I,n=this.h,s=e.K.horses,a=e.act.lane,o=e.act.dir??Math.PI,l=!this.lock&&n.rear<=0,c=l?(i.k.l?1:0)-(i.k.r?1:0)-(i.ax||0):0,h=e.act.vmax??12.4,A=this.lock?n.tv:i.k.b||i.az>.4?5:i.k.run||i.k.f||i.az<-.4?h+1.6:h;n.rear>0&&(n.rear-=t,A=n.rear>.9?-2.6:0,n.rear<=0&&s.play(n.i,"walk",.3)),n.v=we(n.v,A,A>n.v?.9:1.8,t),n.lean=we(n.lean,c,5,t),this.yaw+=n.lean*t*gr(1.3,.78,Bt(n.v/12));let u=Ie(this.yaw-o),f=n.v<5?2.6:1;if(Math.abs(u)>f&&(this.yaw=o+Math.sign(u)*f),!c&&n.v>5&&(this.yaw-=Ie(this.yaw-o)*t*.55),a){let _=a.cx?a.cx(this.p[2]):0,T=this.p[0]-_;if(Math.abs(T)>a.w){let S=Math.abs(T)-a.w;this.p[0]-=Math.sign(T)*S*Math.min(1,t*2),this.yaw+=Bt(Ie(o+(li(o)<0?1:-1)*Math.sign(T)*.35-this.yaw),-1,1)*t*1.4}}let d=this.fwd;this.vx=d[0]*n.v,this.vz=d[2]*n.v,this.p[0]+=this.vx*t,this.p[2]+=this.vz*t,this.p[1]=e.land.at(this.p[0],this.p[2]);let p=n.i;s.x[p]=this.p[0],s.z[p]=this.p[2],s.y[p]=this.p[1],s.yaw[p]=this.yaw;let g=e.land.at(this.p[0]+d[0],this.p[2]+d[2])-e.land.at(this.p[0]-d[0],this.p[2]-d[2]);s.tilt[p]=we(s.tilt[p],Bt(-g*.42,-.35,.35),6,t);let m=n.rear>0?null:n.v>4?"gallop":n.v>.4?"walk":"idle";m&&s.play(p,m,.3,m==="gallop"?Bt(n.v/11.6,.72,1.25):m==="walk"?Bt(n.v/1.3,.7,2.2):1);let E=s.CL[s.ca[p]].n,B=s.ta[p];if(n.v>6){let _=e.army.strike({x:this.p[0]+d[0]*1.1,z:this.p[2]+d[2]*1.1,y:this.p[1],r:1.45,yaw:this.yaw,half:3.2,side:this.side,kind:"horse"}),T=0;for(let[,S,Q,N]of _){if(e.army.U[e.army.un[S]]?.wall){T=1;break}let F=d[0]*.9+Q*.5,P=d[2]*.9+N*.5,z=Math.hypot(F,P)||1;e.army.hit(S,3,F/z,P/z,6.5+n.v*.22,"horse")!=="none"&&(n.v=Math.max(6.5,n.v-.3),this.impact(S,"horse",d),e.ev("trample",S))}T&&this.balk(),_.length>2&&e.cam.shake(.1)}if(n.sw>0&&(n.sw-=t,n.sd&&n.sw<.6)){let _=n.sd;n.sd=0;let T=-li(this.yaw)*_,S=pi(this.yaw)*_,Q=e.army.strike({x:this.p[0]+T*1.5+d[0]*1.2,z:this.p[2]+S*1.5+d[2]*1.2,y:this.p[1],r:2.7,yaw:0,half:4,max:5,side:this.side,kind:"heavy"});for(let[,N]of Q){let b=e.army.hit(N,3,d[0]*.8+T*.5,d[2]*.8+S*.5,7,"heavy");b!=="none"&&this.impact(N,b,d)}Q.length&&(e.stop(.05),e.cam.shake(.16))}if(l&&i.hit.atk&&n.sw<=.12){let _=0,T=0;e.army.each(this.p[0]+d[0]*3,this.p[2]+d[2]*3,6,(N,b,F,P)=>{if(e.K.men.side[N]===this.side||!e.army.alive(N))return;let z=(e.K.men.x[N]-this.p[0])*-li(this.yaw)+(e.K.men.z[N]-this.p[2])*pi(this.yaw),k=e.army.hasFlag[N]?20:1/(1+b);z>0?T+=k:_+=k});let S=Ie(e.cam.yaw-this.yaw),Q=_||T?T>=_?1:-1:S<0?1:-1;n.sw=.78,n.sd=Q,this.rig.action(Q>0?"r_swR":"r_swL",{fade:.06,out:.2,speed:1.15}),e.au.play("whoosh",{v:.8}),this.tr.on=!0,e.after(.55,()=>this.tr.on=!1)}let C=n.v>5&&!this.lock&&this.aheadFoe(22),M=n.v<4?"r_idle":C?"r_lance":this.up?"r_up":"r_gal",x=this.rig.play(M,{fade:.3}),I=this.rig.K.clips[M];n.v>=4&&E==="gallop"&&(x.t=B/s.C.gallop.len*I.len),this.sit(E,B,t),m==="gallop"&&(n.d=(n.d||0)+t*n.v,n.d>2.2&&(n.d=0,e.fx.dust([this.p[0]-d[0]*1,this.p[1],this.p[2]-d[2]*1],2,.7,.8,1.3,.24))),e.push(0,this.p,1.2),e.army.dmgHorse=1}sit(t,e,i){let n=this.G.K.saddle(t,e),s=at.axis(0,1,0,this.yaw),a=this.G.K.horses.tilt[this.h.i],o=at.axis(1,0,0,a),l=at.rot(o,n.p),c=at.mul([],o,n.q),h=at.rot(c,[0,.92,0]),A=at.rot(s,[l[0]-h[0],l[1]-h[1],l[2]-h[2]]);this.rig.tilt=at.mul([],c,at.axis(0,0,1,this.h.lean*-.1)),this.rig.p=Y.add(this.p,A),this.rig.yaw=this.yaw,this.rig.cape&&(this.rig.cape.horse=[Y.add(this.p,at.rot(s,[0,1.25,-.75])),Y.add(this.p,at.rot(s,[0,1.25,.4])),.34])}aheadFoe(t){let e=!1,i=this.fwd;return this.G.army.each(this.p[0]+i[0]*t*.55,this.p[2]+i[2]*t*.55,t*.5,n=>{if(this.G.K.men.side[n]!==this.side&&this.G.army.alive(n))return e=!0,!1}),e}balk(){let t=this.G,e=this.h;e.rear>0||(e.rear=1.7,e.v=-1.5,t.K.horses.play(e.i,"rear",.08,1.1,0),this.rig.action("r_cmd",{fade:.15,out:.3,speed:1.4}),t.au.play("neigh",{v:.9}),t.au.play("shield",{v:1}),t.cam.shake(.35),this.hp=Math.max(12,this.hp-9),t.ui.hurt(.5),t.ev("balk"))}update(t){let e=this.G,i=e.I,n=this.rig;if(this.inv=Math.max(0,this.inv-t),this.cmdCd=Math.max(0,this.cmdCd-t),this.calm+=t,this.hp>0&&this.calm>4&&this.hp<this.hpM&&(this.hp=Math.min(this.hpM,this.hp+t*6)),this.mode==="horse"){this.ride(t),n.update(t);return}if(this.mode==="cine"){n.p=this.p.slice(),n.yaw=this.yaw,n.update(t);return}let s=!this.lock&&this.hp>0,a=e.cam.yaw,o=0,l=0;if(s){let p=(i.k.r?1:0)-(i.k.l?1:0)+(i.ax||0),g=(i.k.f?1:0)-(i.k.b?1:0)-(i.az||0);o=pi(a)*g-li(a)*p,l=li(a)*g+pi(a)*p;let m=Math.hypot(o,l);m>1&&(o/=m,l/=m)}let c=Math.hypot(o,l);s&&this.input(t,o,l,c);let h=this.atk,A=0,u=0,f=11;if(this.roll){let p=this.roll;p.t+=t;let g=Bt(1-p.t/.62);A=p.x*8.2*(g>0?.35+.65*g:0),u=p.z*8.2*(g>0?.35+.65*g:0),f=30,p.t>.66&&(this.roll=null)}else if(h){h.t+=t*h.s;let p=h.h[0]>.05?Bt(h.t/h.h[1]):Bt(1-h.t/h.h[1]),g=h.t<h.h[1]?h.l/(h.h[1]/h.s)*(h.near<1.5?.15:1)*(h.k==="heavy"?1.6*(1-Math.abs(p-.6)):1):0;A=pi(this.yaw)*g+o*.7,u=li(this.yaw)*g+l*.7,f=16,this.yaw+=Ie(h.yaw-this.yaw)*Math.min(1,t*18),this.swing(h),h.t>=h.n&&this.q&&s?this.next():(h.t>=h.e||h.t>h.n&&c>.3&&!this.q)&&this.atk===h&&(this.atk=null,n.stop(.18),this.combo=h.i,this.comboT=e.t)}else if(this.chg)A=o*1.5,u=l*1.5,this.yaw+=Ie(a-this.yaw)*Math.min(1,t*10);else{let p=this.guard?2.1:i.k.run&&c>.3&&s?7.4:5.3;A=o*p,u=l*p;let g=this.guard||this.fp?a:c>.1?Math.atan2(o,l):this.combatYaw();g!=null&&(this.yaw+=Ie(g-this.yaw)*Math.min(1,t*(this.guard?16:11)))}this.vx=we(this.vx,A,f,t),this.vz=we(this.vz,u,f,t),this.p[0]+=this.vx*t,this.p[2]+=this.vz*t,this.collide(t),this.p[1]=e.land.at(this.p[0],this.p[2]),this.anim(t,c),n.p=this.p.slice(),n.yaw=this.yaw,n.update(t),this.tr.on=!!(h&&h.t>h.h[0]-.06&&h.t<h.h[1]+.04)||!!this.cut,e.push(0,this.p,.75);let d=Math.hypot(this.vx,this.vz);!this.roll&&d>1&&(this.stepT-=t*d,this.stepT<0&&(this.stepT=d>6?2.3:1.7,e.au.play("step",{v:.3}),d>5&&e.fx.dust(this.p,1,.3,.4,.5,.16)))}combatYaw(){let t=this.G;if(this.lock)return null;let e=t.boss?.active?Math.atan2(t.boss.p[0]-this.p[0],t.boss.p[2]-this.p[2]):null;if(e!=null)return e;let i=1e9;return this.nearD=1e9,t.army.each(this.p[0],this.p[2],8,(n,s)=>{t.K.men.side[n]!==this.side&&t.army.alive(n)&&s<i&&(i=s)}),this.nearD=i,i<8?t.cam.yaw:null}input(t,e,i,n){let s=this.G,a=s.I,o=this.rig;if(a.hit.roll&&!this.roll&&(!this.atk||this.atk.t>this.atk.h[1]*.9)&&!this.cut){let l=n>.2?[e/n,i/n]:[pi(this.yaw),li(this.yaw)];this.roll={t:0,x:l[0],z:l[1]},this.yaw=Math.atan2(l[0],l[1]),this.inv=.46,this.atk=null,this.chg=0,this.hold=0,o.action("roll",{fade:.06,out:.2,speed:1.95,from:.08,to:1.36}),o.two=0,s.au.play("dash",{v:.6}),s.fx.dust(this.p,3,.5,.5,.8,.22)}if(a.hit.blk&&(this.guardT=s.t),this.guard=!!a.k.blk&&!this.roll&&!this.atk&&!this.chg,!this.roll){if(a.hit.sw&&this.hasSword&&!this.atk&&(this.swap(),s.au.play("sword",{v:.7})),a.hit.cmd&&this.cmdN>0&&this.cmdCd<=0&&!this.atk&&(this.cmdN--,this.cmdCd=6,o.action("p_cmd",{mask:"upper",fade:.12,out:.25,speed:1.25}),s.command()),a.hit.cut&&this.hasSword&&!this.atk&&!this.cut){if(this.cuts>0)return this.slash();s.au.play("click",{v:.5}),s.ui.toast("\uAE30\uC218\uB97C \uC4F0\uB7EC\uB728\uB9AC\uBA74 \uB2E4\uC2DC \uAC00\uB97C \uC218 \uC788\uC2B5\uB2C8\uB2E4",1.6)}if(a.hit.atk&&!this.guard&&(this.hold=1e-4,this.q=1,this.atk||this.next()),a.k.atk&&this.hold&&(this.hold+=t,this.hold>.34&&!this.sword&&!this.chg&&(!this.atk||this.atk.t>this.atk.n)&&(this.atk=null,this.q=0,this.chg=.001,o.action("p_chg",{fade:.14,hold:!0,loop:!0}))),this.chg&&(this.chg+=t,this.chg>.42&&this.chg-t<=.42&&(s.au.play("sword",{v:.5,rate:1.3}),s.fx.sparks(o.tip(this.D.tip,this.wn),[0,0,0],4,2,[6,5,4])),!a.k.atk)){let l=this.chg;this.chg=0,this.hold=0,l>.16?this.start(nE,l>.42?1:.6):o.stop()}a.k.atk||(this.hold=0)}}next(){this.q=0;let t=this.sword?sE:iE,e=0;this.atk?e=((this.atk.i??-1)+1)%t.length:this.comboT&&this.G.t-this.comboT<.5&&this.combo>=0&&(e=(this.combo+1)%t.length),this.start(t[e],1,e)}start(t,e=1,i=-1){let n=this.G,s=this.atk={...t,t:0,i,done:new Set,pw:e,yaw:this.aim(),near:this.aimD};return this.rig.two=this.sword?0:1,this.rig.action(t.c,{fade:.07,out:.2,speed:t.s,to:t.e+.3}),n.after(Math.max(0,(t.h[0]-.1)/t.s),()=>n.au.play(t.k==="heavy"?"whoosh":"swing",{v:.8})),s}aim(){let t=this.G,e=t.cam.yaw,i=null,n=9;this.aimD=9;let s=(a,o,l=1)=>{let c=a-this.p[0],h=o-this.p[2],A=Math.hypot(c,h),u=Math.atan2(c,h),f=Math.abs(Ie(u-e));if(A>6||f>(A<2.2?1.5:.75))return;let d=A*.5*l+f*2;d<n&&(n=d,i=u,this.aimD=A)};return t.boss?.active&&s(t.boss.p[0],t.boss.p[2],.4),t.army.each(this.p[0],this.p[2],6,a=>{t.K.men.side[a]!==this.side&&t.army.alive(a)&&s(t.K.men.x[a],t.K.men.z[a],t.army.hasFlag[a]?.6:1)}),i??e}swing(t){let e=this.G;if(t.t<t.h[0]||t.t>t.h[1]+.03)return;let i=this.D.pow+(t.m||0)-t.done.size;if(e.boss?.active&&!t.done.has("b")){let l=e.boss,c=l.p[0]-this.p[0],h=l.p[2]-this.p[2],A=Math.hypot(c,h);A<t.r+.25&&Math.abs(Ie(Math.atan2(c,h)-this.yaw))<Math.min(t.a,1.3)+.15&&(t.done.add("b"),l.hit(t,[c/A,h/A]))}if(i<=0)return;let n=this.fwd,s=e.army.strike({x:this.p[0],z:this.p[2],y:this.p[1],r:t.r,yaw:this.yaw,half:t.a,max:i,side:this.side,done:t.done,kind:t.k});if(!s.length)return;let a=0,o=0;for(let[,l,c,h]of s){t.done.add(l);let A=t.a<.5?0:.5,u=n[0]*(1-A)+c*A,f=n[2]*(1-A)+h*A,d=Math.hypot(u,f)||1,p=e.army.hit(l,t.d*(t.pw||1),u/d,f/d,t.f*(.6+.4*(t.pw||1)),t.k);p!=="none"&&(p==="block"?o++:a++,p==="kill"&&(this.hp=Math.min(this.hpM,this.hp+1.5)),this.impact(l,p,n))}(a||o)&&(e.stop(t.k==="heavy"?.075:.042),e.cam.shake(t.k==="heavy"?.22:.1)),a&&(this.hitN+=a,e.ui.combo(this.hitN),this.hitT=e.t)}impact(t,e,i){let n=this.G,s=n.K.men,a=[s.x[t]-i[0]*.25,s.y[t]+1.2,s.z[t]-i[2]*.25];if(e==="block"||e==="break"){n.fx.sparks(a,[-i[0]*.5,.4,-i[2]*.5],14,6),n.au.play(e==="break"?"break":"clang",{p:a,v:.8}),e==="block"&&n.ev("block",t);return}n.fx.dust(a,2,.28,.3,.7,.22),n.fx.chips(a,i,e==="kill"?7:4,4),n.fx.sparks(a,[i[0]*.6,.3,i[2]*.6],5,5,[7,4.6,2.4]),n.au.play(Bs()<.5?"stab":"hit",{p:a,v:.8})}collide(t){let e=this.G,i=e.K.men,n=e.army;for(let o=0;o<2;o++)n.each(this.p[0],this.p[2],1.1,(l,c,h,A)=>{let u=n.U[n.un[l]];if(i.side[l]===this.side||!n.alive(l))return;let f=u?.wall&&n.st[l]!==vn,d=f?.8:.52,p=i.x[l]-this.p[0],g=i.z[l]-this.p[2],m=Math.hypot(p,g)||.01;if(m<d){let E=(d-m)/m*(f?1:.45);this.p[0]-=p*E,this.p[2]-=g*E,f&&this.roll&&(this.roll.x*=.5)}});if(e.boss?.solid){let o=e.boss,l=o.p[0]-this.p[0],c=o.p[2]-this.p[2],h=Math.hypot(l,c)||.01;h<.95&&(this.p[0]-=l*(.95-h)/h*.7,this.p[2]-=c*(.95-h)/h*.7)}for(let o of e.props.col){let l=o[0]-this.p[0],c=o[1]-this.p[2];if(o.length===3){let h=Math.hypot(l,c),A=o[2]+.34;h<A&&(this.p[0]-=l*(A-h)/(h+.01),this.p[2]-=c*(A-h)/(h+.01))}else{let[,,h,A,u]=o,f=pi(u),d=li(u),p=-(l*d-c*f),g=-(l*f+c*d),m=h+.34,E=A+.34;if(Math.abs(p)<m&&Math.abs(g)<E){let B=p,C=g;m-Math.abs(p)<E-Math.abs(g)?B=Math.sign(p)*m:C=Math.sign(g)*E,this.p[0]+=(B-p)*d+(C-g)*f,this.p[2]+=-(B-p)*f+(C-g)*d}}}let s=e.act.box;s&&(this.p[0]=Bt(this.p[0],s[0],s[1]),this.p[2]=Bt(this.p[2],s[2],s[3]));let a=n.ring;if(a?.lock){let o=this.p[0]-a.x,l=this.p[2]-a.z,c=Math.hypot(o,l);c>a.r&&(this.p[0]=a.x+o/c*a.r,this.p[2]=a.z+l/c*a.r)}}anim(t,e){let i=this.rig,n=this.sword,s=Math.hypot(this.vx,this.vz);if(!this.roll&&(i.two=n?0:1,i.pitch=this.atk?Bt(this.G.cam.pitch*.5,-.3,.3):0,!(this.hp<=0))){if(this.guard){let a=this.vx*pi(this.yaw)+this.vz*li(this.yaw);i.play("p_guard",{fade:.1,speed:Math.abs(a)>.5?1.4:1});return}if(s>6.1)i.play(n?"sprint":"p_sprint",{fade:.18,speed:s/7.4});else if(s>2.6)i.play(n?"run":"p_run",{fade:.18,speed:Bt(s/5.2,.7,1.2)});else if(s>.5){let a=this.vx*pi(this.yaw)+this.vz*li(this.yaw);i.play(n?"walk_c":"p_walk",{fade:.2,speed:(a<-.2?-1:1)*Bt(s/1.5,.7,1.7)})}else i.play(n?this.nearD<14||this.G.boss?.active?"guard":"idle":"p_ready",{fade:.25})}}swap(t){let e=this.rig;this.sword=t??!this.sword;for(let i of e.att)e.vis1(i.m,e.vis&&i.n==="w_qing"===this.sword);this.wn=this.sword?"w_qing":this.D.w,this.tr.h=[]}hurt(t,e,i={}){let n=this.G;if(this.hp<=0||this.lock||n.god)return;if(this.inv>0){this.roll&&n.ev("dodge",i);return}let s=this.fwd,a=e[0]*s[0]+e[1]*s[2];if(this.guard&&a<-.15){let o=Y.add(this.p,[s[0]*.7,1.25,s[2]*.7]);if(n.t-this.guardT<.24){this.rig.action("p_parry",{fade:.04,out:.15}),n.fx.sparks(o,[s[0],.5,s[2]],26,8,[9,7,4]),n.au.play("parry",{v:1}),n.slow(.25,.28),n.cam.shake(.2),this.inv=.3,i.man!=null&&n.army.stag(i.man,"shield_break",1.6,s[0],s[2],3,vn),i.boss?.parried(),n.ev("parry",i);return}let l=t*.18;this.hp-=l,this.calm=0,this.vx=e[0]*3.2,this.vz=e[1]*3.2,n.fx.sparks(o,[s[0],.4,s[2]],9,5),n.au.play(i.boss?"shield":"clang",{v:.9}),n.cam.shake(.14),this.hp<=0&&this.fall(e);return}this.hp-=t,this.calm=0,this.rig.flinch(t>14?1.4:.9),n.ui.hurt(Bt(t/18,.35,1),e),n.au.play("hurt",{v:.9}),n.cam.shake(t>14?.4:.2),this.vx=e[0]*(t>14?6:2.4),this.vz=e[1]*(t>14?6:2.4),t>14&&(this.atk=null,this.chg=0,this.rig.action("hit_b",{fade:.05,out:.2}),this.inv=.35),this.hitN=0,this.hp<=0&&this.fall(e)}fall(t){this.hp=0,this.atk=null,this.chg=0,this.guard=!1,this.rig.two=0,this.rig.action("d_kneel",{fade:.15,hold:!0}),this.G.lose("hero")}give(){let t=this.rig;this.hasSword=!0,t.att.some(e=>e.n==="w_qing")||(t.attach("w_qing"),this.swap(this.sword)),this.cuts=1}slash(){let t=this.G,e=this.rig;this.cuts=0,this.sword||this.swap(),this.cut={t:0,hit:0},this.lock=!0,this.guard=!1,this.chg=0,this.yaw=this.aim(),e.two=0,e.action("p_cut",{fade:.08,out:.25});let i=e.att.find(n=>n.n==="w_qing");this.tr.neon=!0,this.tr.life=.34,t.au.play("draw",{v:.55,rate:1.4}),this.inv=2.4,this.vx=this.vz=0,t.tween(.5,n=>{i.m.u.uNeo.value=n*5}),t.after(.5,()=>{t.slow(.1,.95),t.cam.kick(-6),this.doCut(i)})}doCut(t){let e=this.G,i=this.fwd,n=e.K.men,s=this.p[1],a=-li(this.yaw),o=pi(this.yaw);e.au.play("cut",{v:1.15}),e.once("cutline",()=>e.after(.9,()=>e.say(this.side?"c11":"l11"))),e.au.play("slowin",{v:.6}),e.cam.shake(.35),e.cutSlit(this.p,i,[a,0,o]);let l=0,c=[];e.army.each(this.p[0]+i[0]*5,this.p[2]+i[2]*5,9.5,h=>{if(n.side[h]===this.side||!e.army.alive(h))return;let A=n.x[h]-this.p[0],u=n.z[h]-this.p[2],f=A*i[0]+u*i[2],d=A*a+u*o;f<-.3||f>9.5||Math.abs(d)>2.2+f*.62||c.push([f,d,h])}),c.sort((h,A)=>h[0]-A[0]);for(let[h,A,u]of c){l++,n.fx[u]=1;let f=e.army.U[e.army.un[u]];if(n.type[u]===0){n.cut[u]=e.E.t;let d=n.yaw[u],p=[pi(d),li(d)],g=[n.x[u]+p[0]*.5,n.y[u]+1.45,n.z[u]+p[1]*.5];e.fx.shard(g,at.axis(0,1,0,d),[i[0]*2.4+a*A*.5,3.4+Bs()*1.6,i[2]*2.4+o*A*.5],n.side[u])}e.after(.1+h*.012,()=>{f&&(f.wall=0),e.army.hit(u,9,i[0]*.92+a*A*.09,i[2]*.92+o*A*.09,5.2+Bs()*1.5,"cut")})}if(e.boss?.active){let h=e.boss;Math.hypot(h.p[0]-this.p[0],h.p[2]-this.p[2])<9&&h.hit({d:4,k:"cut",pw:1},i.filter((u,f)=>f!==1))}e.land.cutG.value.set(this.p[0]+i[0]*4.4,this.p[2]+i[2]*4.4,5.2,1);for(let h=0;h<14;h++)e.fx.chips([this.p[0]+i[0]*(2+Bs()*6)+a*(Bs()-.5)*6,s+.4,this.p[2]+i[2]*(2+Bs()*6)+o*(Bs()-.5)*6],i,5,3);e.after(.16,()=>{e.au.play("slowout",{v:.4})}),e.after(.75,()=>{this.cut=null,this.tr.neon=!1,this.tr.life=.16,this.lock=!1,e.tween(.6,h=>{t.m.u.uNeo.value=5*(1-h)}),e.ev("cut",l)})}}});var Ct,rE,ll,hh,sa,cl,aE,hl,oE,Ld=ue(()=>{fi();ch();tl();Ct=(r,t=document)=>t.querySelector(r),rE={\uC720\uBE44:"liu",\uC870\uC870:"cao",\uC870\uC6B4:"zhao",\uC7A5\uB8CC:"liao",\uD558\uD6C4\uC740:"xiahou",\uAD00\uD3C9:"guan",\uD5C8\uC800:"xuchu",\uC7A5\uBE44:"fei"},ll=r=>`assets/img/${r}.jpg`,hh=["\uC720\uBE44\uAD70","\uC870\uC870\uAD70"],sa=["#4f9a6b","#5b7fd0","#8a7a5c","#a5483a"],cl=r=>Math.round(r).toLocaleString("ko-KR"),aE=[["\uC644",905,118,1],["\uC2E0\uC57C",868,372,0],["\uC591\uC591",716,452,2],["\uAC15\uB989",560,640,2],["\uD5C8\uCC3D",1240,92,1],["\uAC15\uD558",1010,690,2],["\uC2DC\uC0C1",1330,770,3]],hl=class{constructor(){this.tm={},this.vol={},this.cb=0;for(let t of["hud","cnt","goal","foe","me","mk","combo","hint","gapt","hurt","hdir","danger","bars","line","toast","banner","place","item","bname","map","title","menu","fade"])this[`$${t}`]=Ct("#"+t);this.c={}}set(t,e,i){this.c[e]!==i&&(this.c[e]=i,t.textContent=i)}later(t,e,i){clearTimeout(this.tm[t]),this.tm[t]=setTimeout(i,e*1e3)}flash(t,e="on"){t.classList.remove(e),t.offsetWidth,t.classList.add(e)}reset(){this.$line.classList.remove("end"),this.hudOff(),this.foe(null),this.mark(null),this.bars(!1),this.$goal.textContent="";for(let t of["$line","$toast","$hint","$banner","$place","$item","$bname"])this[t].classList.remove("on");this.gp=null,this.$gapt.style.opacity=0;for(let t of["#tcmd","#tcut"])Ct(t).classList.remove("pulse")}hud(t){if(this.$hud.hidden=!t,!t)return;let e=this.G.hero,i=Bn[e.id];Ct("img",this.$me).src=ll(e.id),Ct(".h",this.$me).textContent=i.han,Ct(".k",this.$me).textContent=i.name,this.$cnt.style.setProperty("--ca",sa[e.side]),this.$cnt.style.setProperty("--cb",sa[1-e.side]),Ct(".a i",this.$cnt).textContent=hh[e.side],Ct(".e i",this.$cnt).textContent=hh[1-e.side]}hudOff(){this.$hud.hidden=!0}goal(t){this.$goal.textContent=t||""}mark(t){this.mp=t?t.length===2?[t[0],this.G.land.at(t[0],t[1])+1.4,t[1]]:t:null}line(t,e,i){let n=rE[t],s=Ct("img",this.$line);s.hidden=!n,n&&(s.src=ll(n)),Ct("b",this.$line).textContent=t,Ct("p",this.$line).textContent=e,this.$line.classList.add("on"),this.later("line",i,()=>this.$line.classList.remove("on"))}toast(t,e=2,i=""){this.$toast.textContent=t,this.$toast.className="on "+i,this.later("toast",e,()=>this.$toast.className=i)}banner(t,e,i=2.6,n=""){let s=this.$banner;s.className=n,Ct("b",s).textContent=t,Ct("span",s).textContent=e,s.style.setProperty("--d",i+"s"),this.flash(s),this.$toast.className=""}place(t,e){Ct("b",this.$place).textContent=t,Ct("span",this.$place).textContent=e,this.flash(this.$place)}item(t,e,i){Ct("b",this.$item).textContent=t,Ct("strong",this.$item).textContent=e,Ct("span",this.$item).textContent=i,this.flash(this.$item)}boss(t){Ct("b",this.$bname).textContent=t.han,Ct("span",this.$bname).textContent=t.name,this.flash(this.$bname)}foe(t){this.fb=t,this.$foe.hidden=!t,t&&(Ct(".h",this.$foe).textContent=t.D.han,Ct(".k",this.$foe).textContent=t.D.name)}hint(t,e=8){this.$hint.innerHTML=t.map(([i,n])=>`<span>${i.length<3?`<kbd>${i}</kbd>`:i.split(" ").every(s=>s.length===1)?i.split(" ").map(s=>`<kbd>${s}</kbd>`).join(""):`<kbd>${i}</kbd>`}${n}</span>`).join(""),this.$hint.classList.add("on"),this.later("hint",e,()=>this.$hint.classList.remove("on"))}pulse(t){this.flash(Ct("#t"+t),"pulse")}bars(t){this.$bars.classList.toggle("on",t),this.$hud.classList.toggle("dim",t)}combo(t){t<3||(this.$combo.innerHTML=`<b>${t}</b>\uC5F0\uC18D`,this.$combo.style.opacity=1,this.later("combo",1.5,()=>{this.$combo.style.opacity=0,this.G.hero&&(this.G.hero.hitN=0)}))}gap(t){this.gp={t,d:t}}danger(){this.$danger.animate([{opacity:0},{opacity:1,offset:.2},{opacity:0}],{duration:620})}hurt(t,e){if(this.$hurt.animate([{opacity:t},{opacity:0}],{duration:700,easing:"ease-out"}),e){let i=this.G.cam.yaw,n=Math.atan2(-e[0],-e[1]),s=-(n-i)*180/Math.PI;this.$hdir.style.transform=`rotate(${s}deg)`,this.$hdir.animate([{opacity:1},{opacity:0}],{duration:900})}}fade(t,e){let i=this.$fade;i.getAnimations().forEach(s=>s.cancel());let n=+getComputedStyle(i).opacity;i.style.opacity=t,i.animate([{opacity:this.fv??n},{opacity:t}],{duration:e*1e3}),this.fv=t}tick(t){let e=this.G,i=e.hero;if(this.$hud.hidden||!i)return;let n=i.side,s=e.cnt[n],a=e.cnt[1-n];this.set(Ct(".a b",this.$cnt),"a",cl(s)),this.set(Ct(".e b",this.$cnt),"b",cl(a));let o=Bt(s/(s+a||1))*100|0;this.c.w!==o&&(this.c.w=o,Ct(".bal u",this.$cnt).style.width=o+"%");let l=Bt(i.hp/i.hpM);if(this.c.hp!==l){this.c.hp=l;let m=Ct(".bar",this.$me);Ct("i",m).style.transform=Ct("u",m).style.transform=`scaleX(${l})`,m.classList.toggle("low",l<.3)}if(this.set(Ct("#tcmd b"),"cmd",i.cmdN+"\uBC88"),Ct("#tcmd").classList.toggle("off",!i.cmdN||i.mode!=="foot"),Ct("#tcut").hidden=Ct("#tsw").hidden=!i.hasSword,i.hasSword&&(this.set(Ct("#tcut b"),"cut",i.cuts?"\uC900\uBE44\uB428":"\uAE30\uC218\uB97C \uC4F0\uB7EC\uB728\uB9AC\uBA74 \uB2E4\uC2DC"),Ct("#tcut").classList.toggle("off",!i.cuts),this.set(Ct("#tsw b"),"sw",i.sword?"\uCC3D\uC73C\uB85C \uBC14\uAFB8\uAE30":"\uCCAD\uAC15\uAC80\uC73C\uB85C \uBC14\uAFB8\uAE30")),this.fb){let m=Bt(this.fb.hp/this.fb.hpM);this.c.fh!==m&&(this.c.fh=m,Ct(".bar i",this.$foe).style.transform=Ct(".bar u",this.$foe).style.transform=`scaleX(${m})`),Ct(".po i",this.$foe).style.width=Bt(this.fb.po/100)*100+"%"}this.gp&&(this.gp.t-=t*(e.k||1),this.$gapt.style.opacity=this.gp.t>0?1:0,Ct("i",this.$gapt).style.transform=`scaleX(${Bt(this.gp.t/this.gp.d)})`,this.gp.t<=0&&(this.gp=null));let c=this.mp||(e.act.quiet||e.cam.cine?null:e.target()),h=this.$mk;if(!c){h.style.opacity=0;return}let A=e.cam.project(c),u=innerWidth,f=innerHeight,d=A[0],p=A[1];A[2]>1&&(d=1-d,p=.9),d=Bt(d,.04,.96),p=Bt(p,.21,.84),h.style.opacity=1,h.style.transform=`translate(${d*u}px,${p*f}px) translate(-50%,-100%)`;let g=Math.hypot(c[0]-i.p[0],c[2]-i.p[2]);this.set(Ct("span",h),"mk",this.mp?"\uBE48 \uACF3":(Array.isArray(e.gt?.())?"":"\uAE30\uC218 ")+(g>3?Math.round(g)+"\uBCF4":""))}async title(t){let e=this.G,i=this.$title,n=Ct(".ink",i),s=Ct(".neon",i),a=Ct(".menu",i);this.hudOff(),this.$map.hidden=this.$menu.hidden=!0,i.hidden=!1,i.classList.remove("on"),n.style.setProperty("--w",0),s.style.opacity=0,e.title(),this.fade(0,t?.9:.5),e.au.music("title",1.5);let o=null;try{o=JSON.parse(localStorage.getItem("bm208")||"null")}catch{}a.innerHTML=`<button class="b" id="mnew">\uC2DC\uC791</button>${o&&o.act!=="ride"?'<button class="b" id="mcon">\uC774\uC5B4\uC11C</button>':""}<button class="b" id="mopt">\uC124\uC815</button>`,Ct("#mnew").onclick=()=>{e.au.play("click"),this.mapPick()},Ct("#mcon")&&(Ct("#mcon").onclick=()=>{e.au.play("click"),e.take=o.take,this.go(o.id,o.act)}),Ct("#mopt").onclick=()=>this.menu(),a.querySelectorAll("button").forEach(A=>A.onmouseenter=()=>e.au.play("hover")),await oE(t?350:100),e.au.play("neon",{v:.8,rev:0});let l=e.E.post.fx,c=performance.now();await new Promise(A=>{let u=f=>{let d=(f-c)/1e3;if(d<1.15){let p=Math.sin(d*61)+Math.sin(d*23.7)>(d<.75?.25:-1.6);s.style.opacity=p?1:.06,s.style.transform=p&&Math.sin(d*97)>.6?`translateX(${Math.sin(d*211)*1.6}vh)`:"",l.glitch.value=p?.1:.45,requestAnimationFrame(u)}else s.style.opacity=1,l.glitch.value=0,A()};requestAnimationFrame(u)}),e.au.play("drum",{v:1}),s.animate([{opacity:1},{opacity:0}],{duration:750,fill:"forwards"}),n.animate([{"--w":0}],{duration:1});let h=performance.now();await new Promise(A=>{let u=f=>{let d=Bt((f-h)/950);n.style.setProperty("--w",1-(1-d)**2),d<1?requestAnimationFrame(u):A()};requestAnimationFrame(u)}),s.getAnimations().forEach(A=>A.cancel()),s.style.opacity=0,i.classList.add("on"),Ct("#mnew")?.focus({preventScroll:!0})}mapBase(t,e,i){let n=this.G,s=(a,o,l,c,h)=>`<div class="c${h?" big":""}" data-n="${a}" style="left:${o/15.36}%;top:${l/10.24}%"><svg viewBox="0 0 64 46"><path d="M4 45V22h7v-5h6v5h8v-5h14v5h8v-5h6v5h7v23z" fill="${sa[c]}" stroke="#1d120a" stroke-width="2"/><path d="M14 16h36l5 3-4-9H13l-4 9zM21 9h22l4 2-4-8H21l-4 8z" fill="#2a1a10" stroke="#1d120a"/><path d="M27 45V33q5-5 10 0v12z" fill="#1d120a"/></svg>${a}<div class="st"></div></div>`;this.$map.innerHTML=`<div class="m"><svg class="way" viewBox="0 0 1536 1024"><path d="${i}" fill="none" stroke="#a3271a" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 17" opacity=".9"/></svg>${aE.map(a=>s(...a)).join("")}${s("\uBC15\uB9DD",1052,196,t,1)}${e==null?"":`<div class="c" data-n="\uB454\uC601" style="left:${975/15.36}%;top:${292/10.24}%"><svg viewBox="0 0 64 46"><path d="M32 6L6 44h52z" fill="${sa[e]}" stroke="#1d120a" stroke-width="2"/><path d="M32 6v38M32 6V0" stroke="#1d120a" stroke-width="2"/></svg>\uB454\uC601<div class="st"></div></div>`}</div>`,this.$map.hidden=!1}stamp(t,e){let i=Ct(`[data-n="${t}"] .st`,this.$map);i.textContent=e,requestAnimationFrame(()=>i.classList.add("on")),setTimeout(()=>this.G.au.play("stamp",{v:1.1}),130)}tint(t,e){Ct(`[data-n="${t}"] svg path`,this.$map).setAttribute("fill",sa[e])}mapPick(){let t=this.G;this.fade(1,.35),setTimeout(()=>{this.$title.hidden=!0,t.au.play("paper",{v:.8}),this.mapBase(2,null,"M868 350Q900 270 1030 220"),this.fade(0,.4);let e=(i,n)=>{let s=Bn[i];return`<button class="card" data-id="${i}" style="--c:${["#7cc597","#8fabea"][s.side]}"><img src="${ll(i)}" alt=""><div class="t"><div class="f">${hh[s.side]}\uC758 \uC7A5\uC218</div><div class="h">${s.han}<small>${s.name}</small></div><dl><dt>\uBB34\uB825</dt><dd class="v">${s.stat.\uBB34\uB825}</dd><dd>\uD55C \uBC88\uC5D0 ${["","","\uB458","\uC14B","\uB137"][s.pow]}\uC744 \uCE5C\uB2E4</dd><dt>\uD1B5\uC194</dt><dd class="v">${s.stat.\uD1B5\uC194}</dd><dd>\uB3CC\uACA9 \uBA85\uB839 ${s.cmd}\uBC88, \uAE38\uC774 ${s.cmdT}\uCD08 \uC5F4\uB9B0\uB2E4</dd></dl><p>${n}</p></div></button>`};this.$map.insertAdjacentHTML("beforeend",`<h2>\uB204\uAD6C\uC758 \uC7A5\uC218\uAC00 \uB418\uACA0\uC2B5\uB2C8\uAE4C</h2><div class="cards">${e("zhao","\uC2E0\uC57C\uC5D0\uC11C \uBD81\uC73C\uB85C. \uC870\uC870\uC5D0\uAC8C \uBE7C\uC557\uAE34 \uBC15\uB9DD\uC744 \uB418\uCC3E\uC2B5\uB2C8\uB2E4.")}${e("liao","\uC644\uC5D0\uC11C \uB0A8\uC73C\uB85C. \uC720\uBE44\uC5D0\uAC8C \uB118\uC5B4\uAC04 \uBC15\uB9DD\uC744 \uB418\uCC3E\uC2B5\uB2C8\uB2E4.")}</div>`),this.$map.querySelectorAll(".card").forEach(i=>{i.onmouseenter=()=>t.au.play("hover"),i.onclick=()=>this.picked(i.dataset.id)}),Ct(".card",this.$map).focus({preventScroll:!0})},360)}picked(t){let e=this.G,i=Bn[t].side;Ct(".cards",this.$map).classList.add("off"),Ct("h2",this.$map).style.display="none",e.au.play("click"),i&&Ct(".way path",this.$map).setAttribute("d","M915 140Q960 130 1030 180"),this.tint("\uBC15\uB9DD",1-i),e.au.music(null,1.2),e.au.lineAt?.();let n=e.LINES,s=i?"c1":"l1",a=i?"c2":"l2",o=n[s][1].length*.135+.9;this.line(...n[s],o),e.au.line(s);let l=[setTimeout(()=>{this.line(...n[a],2),e.au.line(a)},o*1e3),setTimeout(()=>this.stamp("\uBC15\uB9DD",i?"\u66F9":"\u5289"),o*1e3+1500),setTimeout(()=>h(),o*1e3+2500)],c=0,h=()=>{c++||(l.forEach(clearTimeout),removeEventListener("keydown",A),this.$map.onclick=null,this.$line.classList.remove("on"),e.stats={},e.take=null,this.go(t,"ride"))},A=u=>{["Space","Enter","Escape"].includes(u.code)&&h()};setTimeout(()=>{addEventListener("keydown",A),this.$map.onclick=h},700)}go(t,e){let i=this.G;i.I.lock(),this.fade(1,.3),setTimeout(()=>{this.$map.hidden=this.$title.hidden=this.$menu.hidden=!0,this.$map.innerHTML="",i.begin(t,e),requestAnimationFrame(()=>requestAnimationFrame(()=>this.fade(0,.9)))},330)}map2(){let t=this.G,e=t.hero.side,i=e?"guan":"xiahou",n=oi[i];t.I.unlock(),this.reset(),this.mapBase(1-e,1-e,e?"M915 140Q940 230 965 265M990 270Q1010 250 1035 232":"M868 350Q900 310 945 298M990 270Q1010 250 1035 232"),this.fade(0,.5),t.paused=!0,t.au.music("title",1.5),setTimeout(()=>{this.tint("\uB454\uC601",e),this.stamp("\uB454\uC601",e?"\u66F9":"\u5289")},800);let s=(a,o,l)=>`<button class="card" data-k="${a}" style="--c:#f3cf86"><img src="${ll(a==="keep"?i:e?"liao":"zhao")}" alt=""><div class="t"><div class="h" style="font-family:Head;font-size:calc(3.7*var(--u))">${o}</div><p style="margin-top:.6em">${l}</p></div></button>`;setTimeout(()=>{this.$map.insertAdjacentHTML("beforeend",`<h2>${n.name}\uC774 \uD56D\uBCF5\uD588\uC2B5\uB2C8\uB2E4</h2><div class="cards">${s("keep","\uB454\uC601\uC744 \uB9E1\uAE34\uB2E4","\uB454\uC601\uC774 \uC6B0\uB9AC \uB545\uC73C\uB85C \uB0A8\uACE0 \uBCD1\uB825 \uC624\uBC31\uC774 \uB354 \uC635\uB2C8\uB2E4.")}${s("van","\uC120\uBD09\uC73C\uB85C \uB370\uB824\uAC04\uB2E4","\uC131\uBB38 \uC55E \uBC29\uD328 \uC904 \uD558\uB098\uB97C \uBA3C\uC800 \uC5F4\uC5B4 \uC90D\uB2C8\uB2E4. \uB454\uC601\uC740 \uB2E4\uC2DC \uBE7C\uC557\uAE41\uB2C8\uB2E4.")}</div>`),this.$map.querySelectorAll(".card").forEach(a=>{a.onmouseenter=()=>t.au.play("hover"),a.onclick=()=>{t.au.play("stamp"),t.take=a.dataset.k,t.take==="van"&&this.tint("\uB454\uC601",1-e),Ct(".cards",this.$map).classList.add("off"),setTimeout(()=>{t.paused=!1,this.go(t.id,"gate")},700)}}),Ct(".card",this.$map).focus({preventScroll:!0})},1500)}end(){let t=this.G,e=t.hero.side,i=t.stats,n=Bn[t.id],s=e?"zhao":"liao",a=Math.floor(i.t/60),o=Math.round(i.t%60);t.I.unlock(),t.paused=!0,this.reset(),this.mapBase(1-e,t.take==="keep"?e:1-e,e?"M915 140Q960 130 1030 180":"M868 350Q900 270 1030 220"),this.fade(0,.6),setTimeout(()=>{this.tint("\uBC15\uB9DD",e),this.stamp("\uBC15\uB9DD",e?"\u66F9":"\u5289")},900),setTimeout(()=>{if(this.$map.hidden)return;let l=e?"c14":"l14";this.$line.classList.add("end"),this.line(...t.LINES[l],7),t.au.line(l)},2500);try{localStorage.removeItem("bm208")}catch{}setTimeout(()=>{this.$map.insertAdjacentHTML("beforeend",`<div class="end"><h3>208\uB144 \uAC00\uC744, ${n.name}${e?"\uAC00":"\uC774"} \uBC15\uB9DD\uC744 \uB418\uCC3E\uB2E4</h3><table><tr><td>\uAC78\uB9B0 \uC2DC\uAC04</td><td>${a}\uBD84 ${o}\uCD08</td></tr><tr><td>\uC4F0\uB7EC\uB728\uB9B0 \uBCD1\uC0AC</td><td>${cl(i.kills||0)}\uBA85</td></tr><tr><td>\uAEBE\uC740 \uAE30\uC218</td><td>${i.flags||0}\uBA85</td></tr><tr><td>\uB0A8\uC740 \uBCD1\uB825</td><td>${cl(t.cnt[e])}</td></tr><tr><td>\uB454\uC601</td><td>${t.take==="keep"?"\uC6B0\uB9AC \uB545":"\uB2E4\uC2DC \uBE7C\uC557\uAE40"}</td></tr></table><small>\uBC15\uB9DD\uC740 202\uB144\uC5D0 \uC720\uBE44\uAC00 \uD558\uD6C4\uB3C8\uC744 \uBB3C\uB9AC\uCE5C \uACF3\uC785\uB2C8\uB2E4. 208\uB144\uC758 \uC774 \uC2F8\uC6C0\uC740 \uC9C0\uC5B4\uB0B8 \uC774\uC57C\uAE30\uC785\uB2C8\uB2E4.</small><div class="row"><button class="b" id="e1">${Bn[s].name}${e?"\uC73C\uB85C":"\uB85C"} \uB2E4\uC2DC</button><button class="b" id="e2">\uCC98\uC74C\uC73C\uB85C</button></div></div>`),Ct("#e1").onclick=()=>{t.paused=!1,t.stats={},this.$map.querySelector(".end").remove(),this.fade(1,.3),setTimeout(()=>{this.mapPick()},300)},Ct("#e2").onclick=()=>{t.paused=!1,this.fade(1,.3),setTimeout(()=>this.title(),350)}},1700)}lose(t){let e=this.G,i=this.$menu;e.I.unlock(),this.hudOff(),i.hidden=!1,i.innerHTML=`<div class="p"><h2>${t==="army"?"\uC544\uAD70\uC774 \uD769\uC5B4\uC84C\uC2B5\uB2C8\uB2E4":"\uC4F0\uB7EC\uC84C\uC2B5\uB2C8\uB2E4"}</h2><p>${t==="army"?"\uC2DC\uAC04\uC744 \uB04C\uBA74 \uBCD1\uB825\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4. \uAE30\uC218\uB97C \uBA3C\uC800 \uB178\uB9AC\uC2ED\uC2DC\uC624.":"\uCC3D\uB05D\uC774 \uC5EC\uB7FF \uBCF4\uC774\uBA74 \uAD6C\uB974\uAE30\uB85C \uBE60\uC838\uB098\uC628 \uB4A4 \uCE58\uC2ED\uC2DC\uC624. \uB2E4\uC12F \uC228 \uB3D9\uC548 \uB9DE\uC9C0 \uC54A\uC73C\uBA74 \uCCB4\uB825\uC774 \uB3CC\uC544\uC635\uB2C8\uB2E4."}</p><div class="row"><button class="b" id="r1">\uC774 \uC790\uB9AC\uBD80\uD130 \uB2E4\uC2DC</button><button class="b" id="r2">\uCC98\uC74C\uC73C\uB85C</button></div></div>`,Ct("#r1").onclick=()=>{i.hidden=!0,this.fade(1,.25),e.I.lock(),setTimeout(()=>e.retry(),280)},Ct("#r2").onclick=()=>{i.hidden=!0,this.fade(1,.3),setTimeout(()=>this.title(),350)},Ct("#r1").focus()}menu(){let t=this.G,e=this.$menu,i=t.opt,n=t.running||t.act.name;t.I.unlock(),t.running&&(t.paused=!0,t.au.pause(!0)),e.hidden=!1;let s=(o,l)=>`<div class="seg" data-k="${o}">${l.map(([c,h])=>`<button data-v="${c}" class="${String(i[o])===String(c)?"on":""}">${h}</button>`).join("")}</div>`;e.innerHTML=`<div class="p"><h2>${t.running?"\uBA48\uCDA4":"\uC124\uC815"}</h2><div class="g"><span>\uC18C\uB9AC</span><input type="range" min="0" max="1" step=".05" value="${i.all}" data-r="all"><span>\uC74C\uC545</span><input type="range" min="0" max="1" step=".05" value="${i.mus}" data-r="mus"><span>\uB9C8\uC6B0\uC2A4 \uBE60\uB974\uAE30</span><input type="range" min=".3" max="2.5" step=".05" value="${i.sens}" data-r="sens"><span>\uC2DC\uC810</span>${s("fp",[["false","\uC5B4\uAE68 \uB4A4"],["true","1\uC778\uCE6D"]])}<span>\uB09C\uC774\uB3C4</span>${s("diff",[[0,"\uC26C\uC6C0"],[1,"\uBCF4\uD1B5"],[2,"\uC5B4\uB824\uC6C0"]])}<span>\uADF8\uB798\uD53D</span>${s("q",[["auto","\uC790\uB3D9"],["high","\uB192\uC74C"],["mid","\uC911\uAC04"],["low","\uB0AE\uC74C"]])}</div><div class="keys"><span><kbd>W A S D</kbd>\uC774\uB3D9</span><span><kbd>Shift</kbd>\uB2EC\uB9AC\uAE30</span><span><kbd>\uC67C\uCABD \uBC84\uD2BC</kbd>\uBCA0\uAE30, \uAE38\uAC8C \uB204\uB974\uBA74 \uCC0C\uB974\uAE30</span><span><kbd>\uC624\uB978\uCABD \uBC84\uD2BC</kbd>\uB9C9\uAE30, \uB9DE\uB294 \uC21C\uAC04\uC774\uBA74 \uCCD0\uB0B4\uAE30</span><span><kbd>\uC2A4\uD398\uC774\uC2A4</kbd>\uAD6C\uB974\uAE30</span><span><kbd>F</kbd>\uB3CC\uACA9 \uBA85\uB839</span><span><kbd>R</kbd>\uCCAD\uAC15\uAC80\uC73C\uB85C \uAC00\uB974\uAE30</span><span><kbd>Q</kbd>\uCC3D\uACFC \uAC80 \uBC14\uAFB8\uAE30</span><span><kbd>V</kbd>\uC2DC\uC810 \uBC14\uAFB8\uAE30</span><span><kbd>Esc</kbd>\uBA48\uCDA4</span></div><div class="row"><button class="b" id="p1">${t.running?"\uACC4\uC18D":"\uB2EB\uAE30"}</button>${t.running?'<button class="b" id="p2">\uC774 \uC790\uB9AC\uBD80\uD130 \uB2E4\uC2DC</button><button class="b" id="p3">\uCC98\uC74C\uC73C\uB85C</button>':""}</div></div>`,e.querySelectorAll("input").forEach(o=>o.oninput=()=>{i[o.dataset.r]=+o.value,t.applyOpt()}),e.querySelectorAll(".seg button").forEach(o=>o.onclick=()=>{let l=o.parentNode.dataset.k,c=o.dataset.v;i[l]=c==="true"?!0:c==="false"?!1:isNaN(+c)?c:+c,o.parentNode.querySelectorAll("button").forEach(h=>h.classList.toggle("on",h===o)),t.applyOpt(l)});let a=()=>{e.hidden=!0,t.paused=!1,t.au.pause(!1)};Ct("#p1").onclick=()=>{a(),t.running&&t.I.lock()},Ct("#p2")&&(Ct("#p2").onclick=()=>{a(),this.fade(1,.2),t.I.lock(),setTimeout(()=>t.retry(),230)}),Ct("#p3")&&(Ct("#p3").onclick=()=>{a(),t.running=!1,this.fade(1,.3),setTimeout(()=>this.title(),330)}),Ct("#p1").focus()}},oE=r=>new Promise(t=>setTimeout(t,r))});var Ah,Ud,uh,Al,ul,dl,fl,Pd=ue(()=>{Ki();fi();Ah=1400,Ud=0,uh=1,Al=2,ul=3,dl=4,fl=class{constructor(t,e,i){this.E=t,this.K=e,this.land=i,this.n=0,this.P=new Float32Array(Ah*16);let n=this.g=new qe;n.setAttribute("position",new zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.a=["iA","iB","iC"].map(l=>{let c=new Oe(new Float32Array(Ah*4),4);return c.setUsage(di),n.setAttribute(l,c),c}),n.instanceCount=0;let s={transparent:!0,depthWrite:!1,side:ce,blending:On,blendSrc:In,blendDst:us};t.add(new se(n,t.mat("in vec4 iA, iB, iC; out vec2 vU; out vec3 vP; flat out vec4 vB; flat out float vK; void main(){ vec3 c = iA.xyz; vec3 z = normalize(uCam - c), x, y; float k = iC.w; if (k > .5 && k < 2.5 || k > 3.5) { vec3 v = iC.xyz; float l = length(v); vec3 d = v / max(l, 1e-4); x = normalize(cross(d, z)); y = d * (1. + l * (k < 1.5 ? 1.1 : .25)); if (k > 3.5) y = d * 5.; } else { x = normalize(cross(vec3(0., 1., 0.), z)); y = cross(z, x); float a = iC.x, cs = cos(a), sn = sin(a); vec3 q = x * cs + y * sn; y = y * cs - x * sn; x = q; } float w = iA.w; if (k > .5 && k < 2.5) w *= clamp(length(uCam - c) * .3, .22, 1.); vP = c + (x * position.x + y * position.y) * w; vU = position.xy; vB = iB; vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }","in vec2 vU; in vec3 vP; flat in vec4 vB; flat in float vK; layout(location=0) out vec4 o; void main(){ float r = length(vU); if (vK < .5 || abs(vK - 3.) < .5) { float n = texture(uNoise, vU * .16 + vB.z * 7.).b, m = texture(uNoise, vU * .34 - vB.z * 3.).r; float a = smoothstep(1., .1, r + (n - .5) * .9) * (.45 + .75 * m) * vB.w; vec3 V = normalize(uCam - vP); float b = pow(max(dot(-V, uSun), 0.), 5.); vec3 al = vec3(.36, .255, .175) * vB.x; vec3 c = al * (irr(vec3(0., 1., 0.)) * 1.05 + uSunC / PI * (.30 + 2.0 * b) * mix(1., shadow(vP, vec3(0., 1., 0.)), .55) + fires(vP, vec3(0., 1., 0.))); a *= smoothstep(0.3, 1.8, length(uCam - vP)); o = vec4(fog(c, vP) * a, a); return; } if (vK > 3.5) { vec3 c = vec3(.10, .06, .035) * (irr(vec3(0., 1., 0.)) + uSunC * .2); float a = vB.w * step(abs(vU.x), .9); o = vec4(fog(c, vP) * a, a); return; } float a = smoothstep(1., 0., abs(vU.x)) * smoothstep(1., .2, abs(vU.y)) * vB.w; o = vec4(vB.rgb * a, 0.); }",{},s)),{order:14}),this.tr=[],this.BL=s,this.ar=[];let a=this.ag=new qe;{let l=[],c=[],h=[];for(let[A,u]of[[1,0],[0,1]]){let f=l.length/3;for(let[d,p]of[[-1,0],[1,0],[1,1],[-1,1]])l.push(d*A,p,d*u),h.push(p);c.push(f,f+1,f+2,f,f+2,f+3)}a.setAttribute("position",new zt(new Float32Array(l),3)),a.setIndex(c)}this.aa=["iA","iB"].map(l=>{let c=new Oe(new Float32Array(1600),4);return a.setAttribute(l,c),c}),a.instanceCount=0,t.add(new se(a,t.mat("in vec4 iA, iB; out vec3 vP; out float vT, vF; void main(){ vec3 d = iB.xyz, x = normalize(cross(d, vec3(.01, 1., .02))), z = cross(x, d); float t = position.y; float w = .010 + (t < .5 ? .022 : 0.); w += length(uCam - iA.xyz) * .0007; vP = iA.xyz - d * .92 * (1. - t) + (x * position.x + z * position.z) * w; vT = t; vF = iB.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }","in vec3 vP; in float vT, vF; layout(location=0) out vec4 o; void main(){ vec3 c = mix(vec3(.5, .46, .40), vec3(.12, .07, .04), smoothstep(.2, .24, vT)) * (irr(vec3(0., 1., 0.)) + uSunC * .15); c += vec3(9., 2.6, .4) * vF * smoothstep(.72, 1., vT); o = vec4(fog(c, vP), 1.); }",{},{side:ce}))),this.dg=new qe;{let l=[],c=[],h=[];for(let u=0;u<=4;u++)for(let f=0;f<=5;f++){let d=f/5,p=d*2-1,g=.46+(d-.5)*.22,m=u/4*g;l.push(p*.36,.62-m*1.24,.09-.1*p*p),c.push(d,m)}for(let u=0;u<4;u++)for(let f=0;f<5;f++){let d=u*6+f;h.push(d,d+5+1,d+1,d+1,d+5+1,d+5+2)}this.dg.setAttribute("position",new zt(new Float32Array(l),3)),this.dg.setAttribute("tuv",new zt(new Float32Array(c),2)),this.dg.setIndex(h)}this.da=["iA","iQ","iB"].map(l=>{let c=new Oe(new Float32Array(192),4);return this.dg.setAttribute(l,c),c}),this.dg.instanceCount=0,this.db=[];let o="in vec4 iA, iQ, iB; vec3 rq(vec3 v){ return v + 2. * cross(iQ.xyz, cross(iQ.xyz, v) + iQ.w * v); }";t.add(new se(this.dg,t.mat(o+"in vec2 tuv; out vec3 vP, vN; out vec2 vU; flat out vec4 vB; void main(){ vP = iA.xyz + rq(position - vec3(0., .32, 0.)); vN = rq(vec3(0., 0., 1.)); vU = tuv; vB = iB; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }","uniform sampler2DArray uCA, uCN; uniform vec3 uFac[3]; in vec3 vP, vN; in vec2 vU; flat in vec4 vB; layout(location=0) out vec4 o; void main(){ vec3 N = normalize(vN), V = normalize(uCam - vP); bool bk = dot(N, V) < 0.; if (bk) N = -N; vec3 a = texture(uCA, vec3(vU, 8.)).rgb * uFac[int(vB.x)] * 1.1; if (bk) a = vec3(.10, .065, .04); vec3 c = lit(vP, N, V, a, .6, 0., 1., shadow(vP, N), 0., vec3(0.)); float ln = (.46 + (vU.x - .5) * .22) - vU.y; float g = smoothstep(.05, 0., ln) * exp(-(uTime - vB.y) * 1.1); c = mix(c, mix(vec3(1., .1, .6), vec3(.1, .95, 1.), smoothstep(.012, .034, ln)) * 7., g); o = vec4(fog(c, vP), 1.); }",e.CU,{side:ce}))),t.shade(this.dg,t.smat(o+"void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(iA.xyz + rq(position - vec3(0., .32, 0.)), 1.); }"),1)}spawn(t,e,i,n,s,a,o,l,c={}){if(this.n>=Ah)return;let h=this.P,A=this.n++*16;h[A]=e[0],h[A+1]=e[1],h[A+2]=e[2],h[A+3]=i[0],h[A+4]=i[1],h[A+5]=i[2],h[A+6]=0,h[A+7]=n,h[A+8]=s,h[A+9]=a,h[A+10]=o[0],h[A+11]=o[1],h[A+12]=o[2],h[A+13]=l,h[A+14]=t,h[A+15]=Math.random()*6.28}dust(t,e=4,i=.6,n=.8,s=1,a=.3){let o=Math.random;for(let l=0;l<e;l++){let c=o()*6.283,h=o()*s;this.spawn(Ud,[t[0]+Math.cos(c)*h*.4,t[1]+.08+o()*.2,t[2]+Math.sin(c)*h*.4],[Math.cos(c)*h*1.3,n*(.3+o()),Math.sin(c)*h*1.3],.9+o()*1.1,i*(.5+.4*o()),i*(1.6+1.4*o()),[.9+o()*.3,0,o()],a*(.6+.6*o()))}}haze(t,e=7,i=.16,n=7){let s=Math.random;this.spawn(ul,t,[(s()-.5)*.7,.15+s()*.3,(s()-.5)*.7],n*(.7+.6*s()),e*.7,e*1.7,[.95,0,s()],i)}sparks(t,e,i=14,n=7,s=[9,4.2,1.3]){let a=Math.random;for(let o=0;o<i;o++)this.spawn(uh,t,[e[0]*n*a()+(a()-.5)*n,e[1]*n*a()+a()*n*.7,e[2]*n*a()+(a()-.5)*n],.18+a()*.3,.01+a()*.01,.004,s,1)}chips(t,e,i=8,n=4){let s=Math.random;for(let a=0;a<i;a++)this.spawn(dl,t,[e[0]*n*s()+(s()-.5)*n,1.5+s()*3,e[2]*n*s()+(s()-.5)*n],.5+s()*.6,.01+s()*.014,.01,[1,1,1],1)}ember(t,e=1,i=1){let n=Math.random;for(let s=0;s<e;s++)this.spawn(Al,[t[0]+(n()-.5)*i,t[1]+n()*i*.5,t[2]+(n()-.5)*i],[(n()-.5)*1.2,.9+n()*1.6,(n()-.5)*1.2],1.5+n()*2.5,.012+n()*.012,.004,[6,1.9,.35],.9)}arrow(t,e,i=0,n=null){this.ar.length<390&&this.ar.push({p:t.slice(),v:e.slice(),fire:i,cb:n,t:0,st:0})}shard(t,e,i,n){this.db.length>46&&this.db.shift(),this.db.push({p:t.slice(),q:e.slice(),v:i.slice(),w:[(Math.random()-.5)*7,(Math.random()-.5)*5,(Math.random()-.5)*9],side:n,t0:this.E.t,t:0})}trail(t){let i=new Pe,n=new zt(new Float32Array(132),3),s=new zt(new Float32Array(88),2),a=[];n.setUsage(di),s.setUsage(di);for(let h=0;h<21;h++)a.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);i.setAttribute("position",n),i.setAttribute("q",s),i.setIndex(a);let o={uN:{value:0},uK:{value:0}},l=this.E.add(new se(i,this.E.mat("in vec2 q; out vec2 vQ; out vec3 vP; void main(){ vQ = q; vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }","in vec2 vQ; in vec3 vP; uniform float uN, uK; layout(location=0) out vec4 o; void main(){ vec2 Q = clamp(vQ, 0., 1.); float a = Q.x * Q.x * uK; if (uN < .5) { float e = pow(Q.y, 2.5); vec3 c = (uSunC * .055 + vec3(.20, .20, .26)); o = vec4(c * a * e * .9, a * e * .10); return; } float y = Q.y; vec3 c = vec3(.08, .85, 1.) * exp(-pow((y - .97) / .035, 2.)) * 5. + vec3(1., .08, .60) * exp(-pow((y - .86) / .05, 2.)) * 3.6 + vec3(.42, .16, .9) * smoothstep(.1, .95, y) * .40; o = vec4(c * a, a * .05); }",o,this.BL)),{order:15}),c={m:l,a:n,b:s,N:22,u:o,h:[],on:!1,k:0,...t};return l.visible=!1,this.tr.push(c),c}tick(t){let e=this.P,i=9.8,[n,s,a]=this.a.map(d=>d.array),o=this.E.U.uWind.value,l=0;for(let d=0;d<this.n;d++){let p=d*16;if(e[p+6]+=t,e[p+6]>=e[p+7])continue;let g=e[p+14];if(g===uh||g===dl)e[p+4]-=i*t;else{let m=Math.exp(-t*(g===Al?.8:1.7));e[p+3]=o.x*.9+(e[p+3]-o.x*.9)*m,e[p+4]*=m,e[p+5]=o.y*.9+(e[p+5]-o.y*.9)*m,g===Al&&(e[p+4]+=.7*t)}e[p]+=e[p+3]*t,e[p+1]+=e[p+4]*t,e[p+2]+=e[p+5]*t,l!==d&&e.copyWithin(l*16,p,p+16),l++}this.n=l;for(let d=0;d<l;d++){let p=d*16,g=d*4,m=e[p+6]/e[p+7],E=e[p+14];n[g]=e[p],n[g+1]=e[p+1],n[g+2]=e[p+2],n[g+3]=e[p+8]+(e[p+9]-e[p+8])*(E<1||E===ul?1-(1-m)*(1-m):m),s[g]=e[p+10],s[g+1]=e[p+11],s[g+2]=e[p+12],s[g+3]=e[p+13]*(E===Ud||E===ul?Math.min(1,m*(E===ul?5:9))*(1-m)*(1-m*.3):E===dl?1:1-m*m),E===uh||E===Al||E===dl?(a[g]=e[p+3],a[g+1]=e[p+4],a[g+2]=e[p+5]):a[g]=e[p+15]+m*.6,a[g+3]=E}this.g.instanceCount=l,this.a.forEach(d=>{d.clearUpdateRanges(),d.addUpdateRange(0,l*4),d.needsUpdate=!0});let[c,h]=this.aa.map(d=>d.array);for(let d=this.ar.length-1;d>=0;d--){let p=this.ar[d];if(p.t+=t,p.st){p.t>p.st&&this.ar.splice(d,1);continue}p.v[1]-=i*t;for(let m=0;m<3;m++)p.p[m]+=p.v[m]*t;if(p.fire&&Math.random()<t*14&&this.ember(p.p,1,.1),p.cb&&p.cb(p)){this.ar.splice(d,1);continue}let g=this.land.at(p.p[0],p.p[2]);p.p[1]<g+.15&&(p.p[1]=g+.25,p.st=p.t+9,p.d=Y.norm(p.v),this.dust([p.p[0],g,p.p[2]],1,.25,.4,.3,.2)),p.t>12&&this.ar.splice(d,1)}this.ar.forEach((d,p)=>{c.set([...d.p,0],p*4),h.set([...d.d||Y.norm(d.v),d.fire*(d.st?.5:1)],p*4)}),this.ag.instanceCount=this.ar.length,this.aa.forEach(d=>d.needsUpdate=!0);let[A,u,f]=this.da.map(d=>d.array);for(let d=this.db.length-1;d>=0;d--){let p=this.db[d];if(p.t+=t,p.t>14){this.db.splice(d,1);continue}if(!p.rest){p.v[1]-=i*t;for(let E=0;E<3;E++)p.p[E]+=p.v[E]*t;let g=Math.hypot(...p.w);p.q=at.mul([],at.axis(...p.w,g*t),p.q);let m=this.land.at(p.p[0],p.p[2])+.07;if(p.p[1]<m)if(p.p[1]=m,Math.abs(p.v[1])<1.2){p.rest=1;let E=Math.random()*6.28;p.q=at.mul([],at.axis(0,1,0,E),at.axis(1,0,0,(Math.random()<.5?1:-1)*1.53))}else p.v=[p.v[0]*.5,-p.v[1]*.32,p.v[2]*.5],p.w=p.w.map(E=>E*.6),this.dust(p.p,2,.3,.4,.4,.22)}}this.db.forEach((d,p)=>{A.set([...d.p,1],p*4),u.set(d.q,p*4),f.set([d.side,d.t0,0,0],p*4)}),this.dg.instanceCount=this.db.length,this.da.forEach(d=>d.needsUpdate=!0);for(let d of this.tr){if(d.k+=((d.on?1:0)-d.k)*Math.min(1,t*(d.on?30:9)),d.on||d.h.length){if(d.on){let[p,g]=d.f();d.h.unshift([p,g,0])}for(let p of d.h)p[2]+=t;for(;d.h.length&&(d.h.length>d.N||d.h[d.h.length-1][2]>d.life);)d.h.pop()}if(d.m.visible=d.h.length>1,!!d.m.visible){for(let p=0;p<d.N;p++){let g=d.h[Math.min(p,d.h.length-1)],m=p<d.h.length?1-g[2]/d.life:0;d.a.array.set(g[0],p*6),d.a.array.set(g[1],p*6+3),d.b.array.set([m,0,m,1],p*4)}d.a.needsUpdate=d.b.needsUpdate=!0,d.u.uN.value=d.neon?1:0,d.u.uK.value=d.on?1:d.k}}}}});var Mn,ra,pl,Od=ue(()=>{Ki();fi();Mn=Math.sin,ra=Math.cos,pl=class{constructor(t){this.G=t,this.yaw=Math.PI,this.pitch=-.08,this.fov=60,this.sh=0,this.kk=0,this.fp=!1,this.cine=null,this.d=3.4,this.pv=null,this.sens=1,this.idle=0,this.o=[0,0,0]}shake(t){this.sh=Math.min(.6,this.sh+t)}kick(t){this.kk=t}play(t,e={}){this.cine={k:t,t:0,end:t[t.length-1][0],...e}}stop(t=.8){this.cine&&(this.bl={t:0,d:t,p:this.lp,l:this.ll,f:this.lf},this.cine=null)}update(t,e){let i=this.G,n=i.E,s=i.I,a=i.hero,o=n.cam,l,c,h;if(s.mx||s.my?this.idle=0:this.idle+=e,(!this.cine||this.cine.free)&&(this.yaw=Ie(this.yaw-s.mx*.0021*this.sens),this.pitch=Bt(this.pitch-s.my*.0019*this.sens,-.85,.55)),this.cine){let u=this.cine,f=u.k;u.t+=u.real?e:t;let d=0;for(;d<f.length-2&&u.t>f[d+1][0];)d++;let p=f[d],g=f[d+1]||p,m=g===p?1:Bt((u.t-p[0])/(g[0]-p[0])),E=u.lin?m:m*m*(3-2*m),B=M=>typeof M=="function"?M():M;l=Y.lerp(B(p[1]),B(g[1]),E),c=Y.lerp(B(p[2]),B(g[2]),E),h=gr(p[3]||50,g[3]||p[3]||50,E);let C=u.fill&&u.t>u.fill[0]?Y.norm(Y.sub(c,l)):null;n.fill=C?[l[0]-C[2]*.9,l[1]+.7,l[2]+C[0]*.9,u.fill[1]]:null,u.t>=u.end&&!u.hold&&(this.stop(u.blend??.8),u.done?.())}if(!l){n.fill=null;let u=a.mode==="horse",f=i.boss?.active?i.boss:null;if(u&&this.idle>.6&&(this.yaw+=Ie(a.yaw-this.yaw)*Math.min(1,e*2.4),this.pitch=we(this.pitch,-.1,1.2,e)),f&&!a.lock&&this.idle>.15){let m=Math.atan2(f.p[0]-a.p[0],f.p[2]-a.p[2]);this.yaw+=Ie(m-this.yaw)*Math.min(1,e*3),this.pitch=we(this.pitch,-.12,2,e)}let d=[Mn(this.yaw)*ra(this.pitch),Mn(this.pitch),ra(this.yaw)*ra(this.pitch)],p=[-ra(this.yaw),0,Mn(this.yaw)],g=u?Y.add(a.p,[0,2.45,0]):Y.add(a.p,[0,1.58,0]);if(this.pv=this.pv&&Y.len(Y.sub(g,this.pv))<6?[we(this.pv[0],g[0],u?14:16,t),we(this.pv[1],g[1],9,t),we(this.pv[2],g[2],u?14:16,t)]:g,this.fp&&a.hp>0){let m=a.rig.bone("Head"),E=Y.sub(Y.add(m,[Mn(a.yaw)*.06,.1,ra(a.yaw)*.06]),a.p);this.hd=this.hd?Y.lerp(this.hd,E,1-Math.exp(-e*9)):E,l=Y.add(a.p,this.hd),c=Y.add(l,d),h=u?72:70}else{let m=we(this.d,u?5.6:f?4.3:a.chg?2.9:3.5,4,e),E=this.sd=we(this.sd??.8,u?.95:f?1.25:.8,3,e);this.d=m;let B=1,C=x=>Y.add(Y.add(this.pv,Y.mul(p,E)),Y.mul(d,-m*x));l=C(1);let M=i.land.at(l[0],l[2])+.38;l[1]<M&&(l[1]=M);for(let x of i.props.col)if(!(x.length!==3||x[2]<1.2))for(let I=0;I<6&&Math.hypot(l[0]-x[0],l[2]-x[1])<x[2]+.3&&B>.3;I++)B-=.14,l=C(B);c=Y.add(Y.add(this.pv,Y.mul(p,E)),Y.mul(d,8)),h=u?gr(58,71,Bt((a.h?.v||0)/13)):a.chg?54:a.cut?62:60}h+=this.kk,this.kk*=Math.exp(-e*3)}if(this.bl){let u=this.bl;u.t+=e;let f=ye(0,1,u.t/u.d);if(f>=1)this.bl=null;else{l=Y.lerp(u.p,l,f);let d=Y.norm(Y.sub(u.l,u.p)),p=Y.norm(Y.sub(c,l));c=Y.add(l,Y.norm(Y.lerp(d,p,f))),h=gr(u.f,h,f)}}if(this.lp=l,this.ll=c,this.lf=h,this.sh>.001){let u=n.t*1+performance.now()*.001,f=this.sh*.16;l=Y.add(l,[Mn(u*71)*f,Mn(u*83+2)*f,Mn(u*67+4)*f]),c=Y.add(c,[Mn(u*59)*f*2,Mn(u*77)*f*2,0]),this.sh*=Math.exp(-e*7)}this.fov=we(this.fov,h,this.cine?60:7,e),o.position.set(...l),o.fov=this.fov,o.updateProjectionMatrix(),o.lookAt(...c),o.updateMatrixWorld(),n.gy=i.land.at(l[0],l[2]);let A=Y.norm(Y.sub(c,l));i.au.listen(l,A),a?.rig.hide?.(this.fp&&!this.cine)}project(t){let e=new U(...t).project(this.G.E.cam);return[e.x*.5+.5,.5-e.y*.5,e.z]}}});function Gd(r){let t=r.props,e=r.fires,i=r.land,n=Yn(23),s=(c,h)=>i.at(c,h),a=(c,h,A,u,f,d)=>e.add(c,s(c,h)+A,h,u,f,0,1,d),o=(c,h,A,u,f)=>e.add(c,s(c,h)-1,h,A,u,1,f);for(let[c,h,A]of[[-22,62,.3],[-34,56,.9],[24,60,-.4],[37,64,.1],[-12,74,0],[12,78,.2],[48,52,-.7]])t.put("tent",c,h,A,1,{r:3.8});for(let c of[-15,15])t.put("drum",c,44,c>0?gi-.3:gi+.3,1.2,{r:1.4}),t.put("brazier",c*.7,47,0,1,{r:.5}),a(c*.7,47,1.5,.42,1.1,5);t.put("watch",-44,40,.5,1,{r:2.6}),t.put("watch",46,34,-.5,1,{r:2.6});for(let c=0;c<150;c++){let h=n()<.5?-1:1,A=h*(44+n()*n()*200),u=40-n()*860,f=n()<.42?"rock1":n()<.5?"rock2":n()<.55?"tree1":"tree2";if(u<-585&&u>-710&&Math.abs(A)<75||u<-800)continue;let d=f[0]==="r"?.8+n()*2.6:.8+n()*.7;t.put(f,A,u,n()*6.28,d,f[0]==="r"?{r:d*.9,dy:-.15*d}:{r:.4})}for(let[c,h,A,u,f]of[["cart",-26,-168,.8,1],["cart",27,-190,2.1,1],["cart",25,-74,1,1],["catapult",34,-262,2.8,1],["catapult",-40,-352,3.4,1],["cart",-30,-404,1.2,1],["cart",27,-448,.3,1],["catapult",34,-560,3.3,1],["catapult",-38,-530,3,1],["cart",21,-524,2.6,1]])t.put(c,h,A,u,f,{r:c==="cart"?1.7:2.8});for(let[c,h,A,u,f]of[[-96,-262,26,78,.95],[120,-330,30,96,.95],[-150,-430,34,110,.9],[74,-470,24,74,.9],[-64,-590,24,84,.85],[170,-600,36,120,.9],[-120,-760,32,105,.9],[96,-800,28,92,.9],[-60,-960,34,118,.8],[66,-975,30,104,.8]])o(c,h,A,u,f);for(let[c,h]of[[-96,-262],[74,-470],[-52,-352],[46,-300],[34,-560]])a(c,h,.2,1.6,2.8,7);for(let c=0;c<15;c++){let h=-31.5+c*4.5;Math.abs(h-2)<4||t.put("geoma",h+xi(-470),-470+c%2*1.2,gi+(n()-.5)*.3,1,{box:[1.7,.7]})}for(let[c,h,A]of[[-16.5,-504,.1],[-20.5,-505,-.1],[-24.5,-503.5,.2],[-28.5,-505,0],[-17.5,-557,.1],[-21.5,-558,-.1],[-25.5,-557,.2],[17,-557,.15],[21,-558.5,-.1]])t.put("geoma",c,h,gi+A,1,{box:[1.7,.7]});let l=(c,h,A,u)=>{let f=Math.hypot(A-c,u-h),d=Math.round(f/6),p=Math.atan2(-(u-h),A-c);for(let g=0;g<d;g++){let m=(g+.5)/d;t.put("palis",c+(A-c)*m,h+(u-h)*m,p,1,{box:[3.05,.35]})}};l(-42,-600,-6,-600),l(6,-600,42,-600),l(-42,-600,-42,-690),l(42,-600,42,-690),l(-42,-690,-6,-690),l(6,-690,42,-690);for(let c of[-9,9])t.put("watch",c*1.25,-606,c>0?gi:0,.92,{r:2.4}),t.put("brazier",c*.72,-597,0,1,{r:.5}),a(c*.72,-597,1.5,.42,1.1,6);for(let[c,h,A]of[[-26,-616,.4],[-31,-632,1.4],[-29,-652,1.7],[-24,-674,2.4],[27,-614,-.5],[32,-630,-1.4],[30,-668,-2.3],[-35,-644,1.5]])t.put("tent",c,h,A,1,{r:3.9});t.put("bigtent",25,-650,-gi/2,1.05,{r:6.2});for(let[c,h,A]of[[-15,-628,gi/2],[-16,-648,gi/2],[15.5,-634,-gi/2]])t.put("rack",c,h,A,1,{box:[1.4,.4]});t.put("drum",-14.5,-660,1.9,1.1,{r:1.3});for(let[c,h]of[[-13,-622],[13,-624],[-13.5,-655],[13.5,-657]])t.put("brazier",c,h,0,1.1,{r:.55}),a(c,h,1.65,.5,1.3,9);t.put("castle",0,-905,0,1,{y:0}),t.put("leafL",-3.7,-902.6,0,1,{y:0}),t.put("leafR",3.7,-902.6,0,1,{y:0});for(let c of[-11,11,-26,26])t.put("brazier",c,-884+(Math.abs(c)>20?6:0),0,1.2,{r:.6}),a(c,-884+(Math.abs(c)>20?6:0),1.8,.55,1.5,9);t.put("drum",-17,-880,0,1.25,{r:1.4}),t.put("drum",17,-880,0,1.25,{r:1.4});for(let[c,h,A,u]of[["catapult",-44,-846,.3],["catapult",48,-838,-.2],["cart",-30,-822,1.1],["cart",33,-858,2.2]])t.put(c,h,A,u,1,{r:c==="cart"?1.7:2.8});for(let c of[-36,-30,-24,24,30,36])t.put("geoma",c,-852,gi,1,{box:[1.7,.7]});t.build()}function dh(r,t){let e=r.flags,i=r.land,n=[[0,1],[2,2]],s=(l,c)=>n[l][c%2],a=(l,c,h,A,u={})=>e.add({x:l,y:u.y??i.at(l,c),z:c,bot:0,side:h,cell:u.cell??s(h,A),w:1.5,h:3,top:6.4,yaw:0,...u}),o=1-t;r.gateFlags=[];for(let l=0;l<8;l++)a((l<4?-1:1)*(8+l%4*7),40+l%4*2,t,l);for(let[l,c]of[[-7,-603],[7,-603],[-20,-640],[20,-640],[-12,-686],[12,-686]])(r.campFlags||=[]).push(a(l,c,o,l>0?1:0));for(let l of[-15,-9,-3.4,3.4,9,15])r.gateFlags.push(a(l,-898.6,o,Math.abs(l)>5?0:1,{y:13.2,w:1.7,h:3.4,top:6.6}));for(let l=0;l<8;l++)r.gateFlags.push(a((l<4?-1:1)*(26+l%4*15),-906,o,l,{y:11}));r.gateFlags.push(a(0,-904.6,o,1,{y:32.6,w:3.4,h:5,top:9.4}))}function _r(r,t,e,i,n={}){let s=r.army,a=r.hero.side,o=kd(r),l=[];o<3&&(i=Math.ceil(i/2));for(let c=0;c<i;c++)for(let h of[-1,1]){let A=h*((n.x0??50)+c%2*24+(h>0?3:0)),u=t+(e-t)*(i>1?c/(i-1):0)+(h>0?-14:0);for(let f of[0,1])l.push(s.unit({side:f?1-a:a,x:A,z:u+(f?-1.05:1.05),yaw:f?0:gi,w:14,d:o,types:aa,flag:{cell:a!==f?f?c%2:2:f?2:c%2},mode:"clash",loss:f?.3:.22,refill:1,line:"far",safe:1}))}return l}function Hd(r){let t=r.army,e=r.hero.side,i=1-e,n=e?[2,4]:[0,3],s=e?[1,0]:[2,7],a=kd(r);r.inf=[];for(let[l,c,h]of[[-15,12,0],[15,12,1],[-15,-4,0],[15,-4,1],[-31,6,0],[31,6,1]].slice(0,a>2?6:4))r.inf.push(t.unit({side:e,x:l+xi(c),z:c,yaw:gi,w:12,d:a+1,types:aa,flag:{cell:n[h]},alert:0,line:"ally",safe:1}));_r(r,-56,-268,5,{x0:38});for(let[l,c,h]of[[-13,-84,6],[1,-78,7],[15,-86,6]])t.unit({side:i,x:l+xi(c),z:c,yaw:0,w:h,d:2,sx:2,sz:2.6,types:oa,aggro:9,line:"a0"});for(let[l,c]of[[-30,-168],[-15,-171],[0,-168],[15,-171],[30,-168]])t.unit({side:i,x:l+xi(c),z:c,yaw:0,w:11,d:a,sx:1.3,sz:1.7,types:h=>h===0&&l?0:1,flag:{cell:s[Math.abs(l/15)%2]},aggro:9,line:"a1"});let o=xi(-256);t.unit({side:i,x:o-11,z:-256,yaw:0,w:44,d:2,sx:.86,sz:1.1,types:l=>l?1:0,wall:1,line:"a1"}),r.gap1=[o+14,-256],r.f1=t.unit({side:i,x:xi(-302)+3,z:-300,yaw:0,w:9,d:4,sx:1.5,sz:1.8,types:(l,c)=>l===0?0:(l+c)%2?2:1,flag:{cell:s[1],tail:1,hp:3},aggro:9,line:"a1"});for(let[l,c]of[[-16,-344],[14,-358],[-3,-396],[15,-424]])t.unit({side:i,x:l+xi(c),z:c,yaw:0,w:9,d:3,sx:1.4,sz:1.7,types:oa,flag:{cell:s[0]},aggro:9,line:"a1"});if(a>2)for(let l of[-62,60])for(let c of[-440,-520])t.unit({side:i,x:l,z:c,yaw:0,w:14,d:a,types:aa,flag:{cell:s[c%40?1:0]},line:"back",safe:1})}function fh(r){let t=r.army,e=1-r.hero.side,i=r.hero.side?[1,0]:[2,7];t.unit({side:e,x:-4.5,z:-504,yaw:0,w:24,d:2,sx:.86,sz:1.1,types:n=>n?1:0,wall:1,line:"A"}),t.unit({side:e,x:13,z:-510,yaw:0,w:5,d:2,sx:1.5,types:oa,aggro:11,line:"A"}),r.fA=t.unit({side:e,x:0,z:-515,yaw:0,w:8,d:3,sx:1.5,sz:1.8,types:(n,s)=>s===3&&n===2?2:n===0&&s%3===0?0:1,flag:{cell:i[0],tail:1,hp:4},flagAt:[1,4],aggro:12,line:"A"}),t.unit({side:e,x:0,z:-557,yaw:0,w:36,d:3,sx:.86,sz:1.1,types:n=>n>1?1:0,wall:1,line:"B"}),r.fB=t.unit({side:e,x:0,z:-569,yaw:0,w:9,d:3,sx:1.5,sz:1.8,types:(n,s)=>n===1?2:n===0&&s%4===0?0:1,flag:{cell:i[1],tail:1,hp:4},aggro:12,line:"B"}),t.unit({side:e,x:27,z:-566,yaw:0,w:5,d:2,sx:1.4,types:n=>n?1:0,aggro:11,line:"B"})}function ph(r){let t=r.army,e=1-r.hero.side,i=r.hero.side?5:7,n=[];for(let s=0;s<10;s++){let a=s/10*6.283+.3;if(Math.abs(Math.sin(a))<.3&&Math.cos(a)>0)continue;let o=Math.sin(a)*13.5,l=-640+Math.cos(a)*13.5;n.push(t.unit({side:e,x:o,z:l,yaw:Math.atan2(-Math.sin(a),-Math.cos(a)),w:7,d:2,sx:1.1,sz:1.2,types:c=>c?1:s%2?0:2,flag:s%3===0?{cell:i}:null,line:"camp",safe:1}))}return n}function zd(r,t){let e=r.army,i=r.hero.side,n=1-i,s=i?[1,4]:[2,6],a=i?[2,4]:[1,3];_r(r,-790,-836,2,{x0:52});for(let[o,l]of[[-20,-772],[0,-775],[20,-772]])e.unit({side:n,x:o,z:l,yaw:0,w:11,d:3,sx:1.3,sz:1.7,types:oa,flag:{cell:s[0]},aggro:9,line:"g1"});t||e.unit({side:n,x:0,z:-845,yaw:0,w:46,d:2,sx:.86,sz:1.1,types:o=>o?1:0,wall:1,line:"G"}),e.unit({side:n,x:0,z:-855,yaw:0,w:26,d:2,sx:.86,sz:1.1,types:o=>o?2:0,wall:1,line:"G"});for(let o of[-19,19])e.unit({side:n,x:o,z:-858,yaw:0,w:6,d:2,sx:1.4,types:oa,aggro:11,line:"G"});r.fG=e.unit({side:n,x:0,z:-867,yaw:0,w:10,d:3,sx:1.5,sz:1.8,types:()=>2,flag:{cell:s[1],tail:1,hp:5},aggro:12,line:"G"});for(let o of[-46,46,-70,70])e.unit({side:n,x:o,z:-872,yaw:0,w:14,d:4,types:aa,flag:{cell:s[0]},line:"G2",safe:1});r.inf=[];for(let o of[-14,14])r.inf.push(e.unit({side:i,x:o,z:-712,yaw:gi,w:11,d:5,types:aa,flag:{cell:a[o>0?1:0]},alert:0,line:"ally",safe:1}))}function gh(r,t,e=3){let i=r.army,n=r.hero.side,s=[];for(let a=0;a<e;a++)s.push(i.unit({side:n,x:(a-(e-1)/2)*9,z:t+Math.abs(a-(e-1)/2)*3,yaw:gi,w:7,d:3,sx:1.3,sz:1.6,types:(o,l)=>o===0&&l%2?0:1,flag:a===e>>1?{cell:n?4:3}:null,aggro:13,line:"squad",k:a}));return s}var gi,aa,oa,kd,Vd=ue(()=>{fi();Ko();gi=Math.PI;aa=(r,t)=>r===0?0:1,oa=()=>1,kd=r=>r.E.Q.men>=2400?4:r.E.Q.men>=1700?3:2});var fe,la,yr,Re,gl,ml,Kd=ue(()=>{fi();$c();Pd();Ko();lh();ch();tl();Od();Vd();fe=Math.PI,la=Math.sin,yr=Math.cos,Re=Math.random,gl=class{constructor(t,e,i,n,s,a,o,l){Object.assign(this,{E:t,land:e,env:i,K:n,au:s,I:a,ui:o,LINES:l}),this.t=0,this.rt=0,this.ts=1,this.sl=null,this.stopT=0,this.jobs=[],this.tw=[],this.cnt=[3e3,5200],this.running=!1,this.paused=!1,this.hard=1,this.act={name:"none"},this.stats={},this.props=new Yo(t,i,e),this.flags=new qo(t,n,i,n.men),this.fires=new Wo(t),this.fx=new fl(t,n,e),this.cam=new pl(this),this.hero=null,this.army=null,Gd(this),this.army=new ol(this),this.said={},this.cp=null,this.rigs=[],this.uNeo=null,o.G=this}after(t,e){this.jobs.push([this.t+t,e])}tween(t,e){this.tw.push({t:0,d:t,f:e})}stop(t){this.stopT=Math.max(this.stopT,t)}slow(t,e){this.sl={k:t,d:e,t:0}}push(t,e,i){this.land.push.value[t].set(e[0],e[1],e[2],i)}frame(t){let e=this.E;if(this.rt+=t,this.paused){e.render(0);return}let i=this.ts;if(this.sl){let s=this.sl;s.t+=t,i*=s.t<s.d?s.k:s.k+(1-s.k)*ye(0,.35,s.t-s.d),s.t>s.d+.35&&(this.sl=null)}this.stopT>0&&(this.stopT-=t,i*=.06);let n=t*i;this.k=i,this.t+=n,this.au.slow(i<.5);for(let s=0;s<this.jobs.length;s++)this.jobs[s][0]<=this.t&&this.jobs.splice(s--,1)[0][1]();for(let s=0;s<this.tw.length;s++){let a=this.tw[s];a.t+=t,a.f(Bt(a.t/a.d)),a.t>=a.d&&this.tw.splice(s--,1)}this.hero&&(this.army.update(n),this.hero.update(n),this.boss?.update(n),this.cav?.update(n),this.act.update?.(n,t),this.ambient(n)),this.K.men.tick(n),this.K.horses.tick(n);for(let s of this.rigs)s.update(n);this.fx.tick(n),(this.hero||this.cam.cine)&&this.cam.update(n,t),this.post(t),this.ui.tick(t),this.au.tick(),e.render(n)}post(t){let e=this.E.post.fx,i=this.hero,n=i?.mode==="horse"?Bt((i.h.v-8)/6):0;if(e.rad.value=we(e.rad.value,n*.55+(this.cam.cine?0:i?.cut?.5:0),4,t),e.hurt.value=we(e.hurt.value,i&&i.hp>0&&i.hp<28&&this.running?.45+.15*la(this.rt*5):0,4,t),e.sat.value=we(e.sat.value,i?.cut&&this.k<.5?.3:i?.hp<=0&&this.running?.25:1,7,t),e.flash.value=Math.max(0,e.flash.value-t*5),this.slit){let s=this.slit;s.t+=t,e.slitK.value=s.t<.12?s.t/.12:s.t<.62?1:Math.max(0,1-(s.t-.62)/.3),e.ca.value=e.slitK.value*.7,s.t>.95&&(this.slit=null,e.slitK.value=e.ca.value=0)}}cutSlit(t,e,i){let n=t[1]+1.35,s=this.cam.project([t[0]+e[0]*5-i[0]*7,n+1.1,t[2]+e[2]*5-i[2]*7]),a=this.cam.project([t[0]+e[0]*5+i[0]*7,n-.6,t[2]+e[2]*5+i[2]*7]),o=s[0]<a[0]?[s,a]:[a,s];this.E.post.fx.slit.value.set(Bt(o[0][0],-.1,.4),1-o[0][1],Bt(o[1][0],.6,1.1),1-o[1][1]),this.slit={t:0},this.E.post.fx.flash.value=.5}ambient(t){let e=this.hero,i=this.army;if(this.at=(this.at||0)-t,this.at<0){this.at=.25;let s=0,a=0;for(let l of i.U){if(l.mode!=="clash"&&l.mode!=="rout"&&l.mode!=="march")continue;let c=Math.hypot(l.x-e.p[0],l.z-e.p[2]);c<190&&(s+=1/(1+c/60),Re()<.3&&l.mode==="clash"&&this.fx.haze([l.x+(Re()-.5)*l.w,this.land.at(l.x,l.z)+1.4,l.z+(Re()-.5)*5],5+Re()*4,.1,6))}for(let l of i.near)this.K.men.side[l]!==e.side&&a++;let o=this.act.vol??1;this.au.level("battle",Bt(s*.24+a*.006,0,.95)*o),this.au.level("crowd",Bt(a*.01+s*.12,0,.6)*o),this.au.level("wind",.3)}let n=e.mode==="horse"?e.h.v:0;this.au.level("gallop",n>4?.75:0,.12),this.au.rate("gallop",Bt(n/11.6,.7,1.25)),this.au.level("cavalry",n>4&&this.cav?.62:0,.4),this.running&&!this.act.quiet&&(this.att=(this.att||0)+t,this.att>1.1&&(this.att=0,this.lost(e.side,1)))}volley(t,e,i,n=14,s=2.4){this.au.play("volley",{v:.75,p:t});for(let a=0;a<i;a++){let o=[t[0]+(Re()-.5)*n,t[1]+1.5,t[2]+(Re()-.5)*4],l=[e[0]+(Re()-.5)*n*1.2,0,e[2]+(Re()-.5)*13];l[1]=this.land.at(l[0],l[2]);let c=s*(.92+Re()*.16),h=[(l[0]-o[0])/c,(l[1]-o[1])/c+4.9*c,(l[2]-o[2])/c];this.after(Re()*.5,()=>this.fx.arrow(o,h,0,A=>{let u=this.hero;return A.t>c*.8&&!A.dn&&Math.hypot(A.p[0]-u.p[0],A.p[2]-u.p[2])<.55&&A.p[1]<u.p[1]+1.9?(A.dn=1,u.hurt(4,Y.norm([h[0],h[2],0]).slice(0,2),{arrow:1}),!0):!1}))}this.after(s*.95,()=>this.au.play("arrow",{p:e,v:.7}))}lost(t,e){this.cnt[t]=Math.max(0,this.cnt[t]-e),this.running&&t===this.hero.side&&this.cnt[t]<=0&&this.lose("army")}drain(t,e,i=2.5){let n=this.cnt[t],s=Math.max(0,n-e),a=n;this.tween(i,o=>{let l=Math.round(n+(s-n)*o);this.cnt[t]+=l-a,a=l})}say(t,e){let[i,n]=this.LINES[t],s=Math.max(1.5,n.length*.135+.9);return this.ui.line(i,n,s),this.au.line(t,null,{wide:i==="\uBCD1\uC0AC"}),e&&this.after(s*.9,e),s}once(t,e){return this.said[t]?!1:(this.said[t]=1,e?.(),!0)}ev(t,e){this.act.ev?.(t,e),t==="parry"&&this.once("parry",()=>this.ui.toast("\uCCD0\uB0C8\uC2B5\uB2C8\uB2E4! \uC9C0\uAE08 \uCE58\uC2ED\uC2DC\uC624",1.6)),t==="broke"&&(this.once("broke",()=>this.ui.toast("\uC801 \uBD80\uB300\uAC00 \uBB34\uB108\uC838 \uB2EC\uC544\uB0A9\uB2C8\uB2E4",2.4)),this.t-(this.brT??-9)>2.5&&(this.brT=this.t,this.au.play("cheer",{v:.8}),this.au.play("roar",{v:.5})))}command(){let t=this.hero,e=this.army,i=t.fwd,n=this.K.men;this.au.play("drum",{v:1.1}),this.after(.35,()=>this.au.play("drum",{v:1.1})),this.after(.55,()=>{this.au.play("horn",{v:.8}),this.au.play("roar",{v:1})}),this.ui.toast("\uB3CC\uACA9!",1.2,"big"),this.after(.3,()=>this.au.line("g4",null,{wide:!0,v:.9})),this.cam.shake(.12);let s=null,a=16;e.each(t.p[0],t.p[2],16,(f,d,p,g)=>{n.side[f]===t.side||!e.U[e.un[f]]?.wall||p*i[0]+g*i[2]<0||d<a&&(a=d,s=f)});let o=s!=null?[n.x[s],n.y[s],n.z[s]]:Y.add(t.p,Y.mul(i,7)),l=[];e.each(t.p[0],t.p[2],30,(f,d)=>{n.side[f]===t.side&&e.un[f]>=0&&e.st[f]<=1&&l.length<14&&l.push([d,f])}),l.sort((f,d)=>f[0]-d[0]);let c=14-l.length,h=c>5?e.unit({side:t.side,x:t.p[0]-i[0]*9,z:t.p[2]-i[2]*9,yaw:t.yaw,w:7,d:2,sx:1.1,types:(f,d)=>d%2?0:1,aggro:13,line:"squad"}):null;if((h?h.men.slice():l.map(f=>f[1])).forEach((f,d)=>{e.st[f]=0,e.foe[f]=-1;let p=(d%7-3)*.85,g=o[0]+yr(t.yaw)*p-i[0]*(.9+Math.floor(d/7)),m=o[2]-la(t.yaw)*p-i[2]*(.9+Math.floor(d/7));n.x[f]+=(t.p[0]-i[0]*(3+Math.floor(d/7)*1.4)+yr(t.yaw)*p*1.3-n.x[f])*(Math.hypot(n.x[f]-t.p[0],n.z[f]-t.p[2])>9?.7:0),e.un[f]=e.un[f],e.rush||=[],e.rush.push({i:f,tx:g,tz:m,t:2.1})}),s==null)return;let u=Bn[t.id];this.after(1.15,()=>{e.open(o,3.1,u.cmdT)&&(this.au.play("smash",{p:o,v:1.2,ref:8}),this.au.play("shield",{p:o,v:1}),this.fx.dust(o,20,.8,.8,2.6,.4),this.fx.sparks(Y.add(o,[0,1.2,0]),[0,.3,0],24,7),this.cam.shake(.4),this.stop(.06),this.ev("open",o),this.ui.gap(u.cmdT,o))})}flagDown(t,e){let i=this.K.men,n=[i.x[e],i.y[e],i.z[e]],s=this.hero,a=this.army;this.flagN=this.flagN||0,t.flag?.tail&&(this.flagN++,this.slow(.14,.95),this.stop(.1),this.au.play("gong",{v:1.1}),this.after(.25,()=>this.au.play("roar",{v:1.1})),this.cam.shake(.4),this.fx.dust(n,16,.7,.9,2,.36),this.fx.chips(Y.add(n,[0,1.5,0]),s.fwd,26,6),this.ui.banner("\uAE30\uC218\uB97C \uC4F0\uB7EC\uB728\uB838\uB2E4","\uBD80\uB300\uAC00 \uD769\uC5B4\uC9D1\uB2C8\uB2E4"),a.rout(t.line,n),this.after(.5,()=>a.cheer(s.side,n,70,3.2)),this.drain(1-s.side,t.worth||820),this.once("v"+t.id,()=>this.after(1.3,()=>this.say("g2"))),s.hasSword&&s.cuts<1&&(s.cuts=1,this.ui.pulse("cut")),s.hp=Math.min(s.hpM,s.hp+35),this.act.flag?.(t,n))}lose(t){this.over||(this.over=t,this.running=!1,this.slow(.25,1.6),this.au.play("gong",{v:.8,rate:.8}),this.after(.5,()=>{this.au.music(null,2),this.ui.lose(t)}))}door(t){this.props.turn("leafL",t*1.42),this.props.turn("leafR",-t*1.42)}clear(){this.door(0),this.E.fill=null,this.hero?.dispose(),this.boss?.dispose(),this.boss=null,this.cav=null;for(let t of this.rigs)t.dispose();this.rigs=[],this.jobs=[],this.tw=[],this.sl=null,this.stopT=0,this.army.clear(),this.army.rush=null,this.K.horses.clear(),this.K.horses.need?.clear(),this.fx.n=0,this.fx.ar=[],this.fx.db=[],this.campFlags=null,this.land.cutG.value.w=0,this.over=null,this.slit=null,this.gap1=null,this.cam.cine=null,this.cam.bl=null,this.cam.pv=null;for(let t of["slitK","ca","glitch","hurt","flash","ink"])this.E.post.fx[t].value=0;for(let t of[0,1,2])this.land.push.value[t].set(0,-99,0,.8);this.ui.reset()}begin(t,e){this.clear(),e==="ride"&&(this.said={}),this.id=t,this.hero=new na(this,t),this.army.maxTok=[2,3,4][this.diff??1],this.army.gap=[.85,.62,.44][this.diff??1];let i=e===this.cp?this.ez=Math.min(3,(this.ez||0)+1):this.ez=0;this.army.dmg=[.6,1,1.35][this.diff??1]*(1-.15*i),this.hard=[1.18,1,.88][this.diff??1],dh(this,this.hero.side),(e==="ride"||!this.stats.t0)&&(this.stats={t0:this.t,kills:0,flags:0,retry:this.stats.retry||0,dark:0}),this.act={name:""},this[e](),this.cp=e,this.running=!0;try{localStorage.setItem("bm208",JSON.stringify({id:t,act:e,take:this.take}))}catch{}}retry(){this.stats.retry++;let t=this.id,e=this.cp;this.begin(t,e),this.ui.fade(0,.8)}allyN(t,e){let i=this.hero.side;this.cnt[i]=t,this.cnt[1-i]=e}title(){this.clear(),this.hero=new na(this,"zhao");let t=this.hero;this.running=!1,dh(this,0);let e=16,i=-3;t.place(i,e,fe-.25),t.mount(),t.lock=!0,t.h.tv=0,t.up=1,this.act={name:"title",quiet:1,vol:.35,lane:{w:60}};for(let[s,a]of[[-17,9],[-31,12],[15,5],[30,8],[-22,-8],[-6,-14],[12,-12],[30,-10]])this.army.unit({side:0,x:s,z:a,yaw:fe,w:12,d:4,types:o=>o?1:0,flag:{cell:Math.abs(s)%2?3:0},alert:0,line:"ally",safe:1});_r(this,-150,-260,4,{x0:40});for(let[s,a]of[[-40,-330],[-14,-330],[14,-333],[40,-330]])this.army.unit({side:1,x:s,z:a,yaw:0,w:14,d:4,types:o=>o?1:0,flag:{cell:2},line:"x",safe:1});let n=this.land.at(i,e);this.cam.play([[0,[i+4.6,n+1,e+6.6],[i+.6,n+3,e-12.6],46],[40,[i+7.6,n+1.7,e+8.4],[i+.6,n+3.1,e-12.6],44]],{hold:!0,lin:!0})}ride(){let t=this.hero,e=this,i=fe;this.allyN(3e3,5200),t.place(xi(30),30,fe),t.mount(),t.lock=!0,t.h.tv=0,t.up=1,this.cav=new ml(this,this.E.Q.men>1500?30:18),Hd(this),fh(this),this.cam.yaw=fe,this.cam.pitch=-.1;let n=this.land.at(t.p[0],t.p[2]),s=this.act={name:"ride",dir:i,flee:fe,vmax:12.4,quiet:1,lane:{w:27,cx:xi},box:[-34,34,-596,60],t:0,goal:null};this.au.music("ride",1.2),this.ui.bars(!0),this.ui.place("\uAC74\uC548 \uC2ED\uC0BC\uB144 \uAC00\uC744","\uBC15\uB9DD \uBC8C\uD310"),this.cam.play([[0,[-16,n+15,66],[4,2,-80],52],[4.6,[6.5,n+5.6,42],[0,3,-60],50],[4.61,()=>[t.p[0]+3.3,t.p[1]+2.5,t.p[2]-4.8],()=>[t.p[0],t.p[1]+2.5,t.p[2]],42],[7.8,()=>[t.p[0]+2.3,t.p[1]+2.1,t.p[2]-4],()=>[t.p[0],t.p[1]+2.65,t.p[2]],36],[9.3,()=>[t.p[0]+3.4,t.p[1]+1.7,t.p[2]-5.4],()=>[t.p[0],t.p[1]+2.35,t.p[2]],46]],{blend:1,fill:[4.6,12]}),this.after(5.5,()=>{t.up=0,t.rig.action("r_cmd",{fade:.2,out:.4}),this.after(.5,()=>this.say(t.side?"c3":"l3")),this.after(.9,()=>{this.au.play("horn",{v:1})}),this.after(1.6,()=>{this.au.play("roar",{v:1.2}),this.au.play("cheer",{v:.9}),this.au.play("neigh",{v:.7})})}),this.after(7.4,()=>{t.h.tv=11,this.cav.go=1;for(let a of this.inf)a.alert=1,a.mode="march",a.sp=3.4,a.tx=a.x*.8,a.tz=a.z-300}),this.after(9.3,()=>{t.lock=!1,s.quiet=0,this.ui.bars(!1),this.ui.hud(!0),this.ui.hint([["A D","\uBC29\uD5A5"],["W","\uB354 \uBE68\uB9AC"],["\uC67C\uCABD \uBC84\uD2BC","\uD718\uB450\uB974\uAE30"]],9),this.goal("\uC801\uC9C4\uC744 \uB6AB\uACE0 \uAE30\uC218\uB97C \uC4F0\uB7EC\uB728\uB9AC\uC2ED\uC2DC\uC624",()=>this.f1&&this.army.alive(this.f1.bearer)?this.f1.bearer:null)}),s.ev=(a,o)=>{a==="trample"&&this.once("crash",()=>{this.slow(.16,.95),this.au.play("slowin",{v:.9}),this.au.play("smash",{v:1}),this.after(.18,()=>this.au.play("slowout",{v:.5})),this.cam.kick(-8),this.cam.shake(.4);let l=this.K.men;this.fx.dust([l.x[o],l.y[o],l.z[o]],14,.7,.9,2,.34)}),a==="balk"&&this.ui.toast("\uBC29\uD328 \uC904\uC740 \uC815\uBA74\uC73C\uB85C \uB6AB\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uBE48 \uACF3\uC73C\uB85C \uB3CC\uC544\uAC00\uC2ED\uC2DC\uC624",3)},s.flag=a=>{a===this.f1&&(s.done=1,this.stats.flags++,this.goal("\uC801\uC9C4 \uC548\uCABD\uC73C\uB85C \uB2EC\uB9AC\uC2ED\uC2DC\uC624",null))},s.update=a=>{s.t+=a;let o=t.p[2];o<-10&&o>-226&&(s.v=(s.v||0)-a,s.v<0&&(s.v=3.4+Re()*1.6,this.volley([t.p[0]+(Re()-.5)*50,this.land.at(t.p[0],o-95)+1,o-95],[t.p[0]+(Re()-.5)*12,0,o-24],34,24,2.3))),o<-206&&this.once("wall1",()=>{this.say("g1"),this.ui.mark(this.gap1),this.ui.toast("\uBC29\uD328\uAC00 \uC5C6\uB294 \uC624\uB978\uCABD\uC73C\uB85C \uB3C4\uC2ED\uC2DC\uC624",3.2)}),o<-260&&this.gap1&&(this.gap1=null,this.ui.mark(null)),o<-268&&o>-296&&this.once("f1say",()=>this.say(t.side?"c5":"l5")),o<-461&&t.mode==="horse"&&!s.off&&(s.off=1,this.toFoot())}}toFoot(){let t=this.hero;t.lock=!0,t.h.tv=1.2,this.K.horses.play(t.h.i,"halt",.1,1,0),t.h.rear=.9,this.au.play("neigh",{v:.7}),this.after(.55,()=>this.ui.fade(1,.22)),this.after(.85,()=>{t.dismount(!0),t.p[2]=Math.min(t.p[2],-466),t.p[0]=Bt(t.p[0],-6,8),this.cav.go=0;for(let e of this.cav.L)e.stay=1;this.act.name="x",this.foot(!0),this.ui.fade(0,.5)})}foot(t){let e=this.hero,i=fe;if(!t)this.allyN(2700,4300),e.place(2,-473,fe),fh(this),_r(this,-470,-560,4,{x0:46});else{e.place(2,-473,fe),this.cp="foot",this.save("foot");for(let s of this.army.U)(s.line==="far"||s.line==="a0"||s.line==="a1")&&s.z>-400&&this.army.kill(s);for(let s of this.inf)this.army.kill(s);_r(this,-476,-560,4,{x0:46})}e.yaw=fe,this.cam.yaw=fe,this.cam.pitch=-.12,this.cam.pv=null,ph(this);let n=this.act={name:"foot",dir:i,flee:fe,box:[-33,33,-603,-458],t:0,quiet:1};this.au.music("fight",1.4),this.sq=gh(this,-452,3);for(let s of this.sq)s.sp=4.2;t||this.ui.hud(!0),e.lock=!0,this.after(.5,()=>this.say(e.side?"c6":"l6")),this.after(1,()=>{e.lock=!1,n.quiet=0,this.ui.hint([["\uC67C\uCABD \uBC84\uD2BC","\uBCA0\uAE30 \xB7 \uAE38\uAC8C \uB204\uB974\uBA74 \uCC0C\uB974\uAE30"],["\uC624\uB978\uCABD \uBC84\uD2BC","\uB9C9\uAE30"],["\uC2A4\uD398\uC774\uC2A4","\uAD6C\uB974\uAE30"]],10),this.goal("\uAE30\uC218\uB97C \uC4F0\uB7EC\uB728\uB9AC\uC2ED\uC2DC\uC624",()=>this.army.alive(this.fA.bearer)&&!n.a?this.fA.bearer:this.army.alive(this.fB.bearer)?this.fB.bearer:null)}),n.flag=s=>{this.stats.flags++,s===this.fA&&(n.a=1,this.after(2.6,()=>{this.goal("\uB2E4\uC74C \uC804\uC5F4\uC758 \uAE30\uC218\uB97C \uC4F0\uB7EC\uB728\uB9AC\uC2ED\uC2DC\uC624",()=>this.army.alive(this.fB.bearer)?this.fB.bearer:null)})),s===this.fB&&(n.b=1,this.after(2.4,()=>{this.goal("\uB454\uC601\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC2ED\uC2DC\uC624",()=>[0,1.5,-602])}))},n.ev=s=>{s==="block"&&this.once("blk",()=>this.ui.toast("\uBC29\uD328 \uC904\uC740 \uC815\uBA74\uC73C\uB85C \uB6AB\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC606\uC73C\uB85C \uB3CC\uAC70\uB098 \uB3CC\uACA9 \uBA85\uB839\uC744 \uB0B4\uB9AC\uC2ED\uC2DC\uC624",3.4))},n.update=s=>{n.t+=s;let[a,,o]=e.p;this.follow(s),o<-486&&!n.a&&this.once("gapA",()=>{this.ui.mark([13,-504]),this.ui.toast("\uBC29\uD328 \uC904 \uC624\uB978\uCABD \uB05D\uC774 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4",3)}),(n.a||o<-508)&&!n.ma&&(n.ma=1,this.ui.mark(null)),o<-530&&!n.b&&this.once("cmd",()=>{this.say("g1"),this.ui.hint([["F",`\uB3CC\uACA9 \uBA85\uB839 (${e.cmdN}\uBC88)`]],12),this.ui.pulse("cmd")}),o<-596&&Math.abs(a)<7&&!n.in&&(n.in=1,this.camp(!0)),n.b&&o<-575&&(n.box[3]=-575)}}follow(t){this.fT=(this.fT||0)-t;let e=this.army;if(e.rush){let n=this.K.men;e.rush=e.rush.filter(s=>{if(s.t-=t,!e.alive(s.i)||e.st[s.i]>1)return!1;e.foe[s.i]=-1,e.st[s.i]=0;let a=e.go(s.i,s.tx,s.tz,7.2,null,.3);return e.turn(s.i,.4),e.gait(s.i,a?5.5:0,e.U[e.un[s.i]]),e.th[s.i]=.1,!a&&!s.h&&(s.h=1,n.play(s.i,"s_thr",.1,1.2,.3)),s.t>0})}if(this.fT>0)return;this.fT=.4;let i=this.hero;for(let n of this.sq||[]){let s=(n.k-1)*8.5,a=i.p[2]+7+Math.abs(n.k-1)*2;(a<n.z-1.5||Math.abs(i.p[0]+s-n.x)>5)&&(n.tx=Bt(i.p[0]+s,-30,30),n.tz=Math.min(n.z,a),n.mode="march")}}camp(t){let e=this.hero,i=e.side?"guan":"xiahou",n=[0,-640];t||(this.allyN(2450,2700),e.place(0,-606,fe),ph(this)),this.save("camp"),this.cam.yaw=fe,this.army.ring=null;for(let l of this.sq||[])l.mode="march",l.tx=(l.k-1)*7,l.tz=-612,l.aggro=0;let s=this.act={name:"camp",dir:fe,flee:fe,box:[-38,38,-688,-599],quiet:1,t:0};e.lock=!0,this.goal(null),this.au.music(null,1.5),this.ui.bars(!0);let a=this.boss=new ta(this,i,n[0],n[1],0),o=this.land.at(...n);this.after(.1,()=>{e.place(0,-624,fe)}),this.army.ring={x:n[0],z:n[1],r:11};for(let l of this.army.U)l.line==="camp"&&(l.alert=1);this.cam.play([[0,[9,o+5.2,-606],[0,o+1.6,-640],48],[2.2,[3.4,o+2,-632],[0,o+1.6,-640],42],[2.9,[1.5,o+1.55,-637.2],[0,o+1.62,-640],38],[6.4,[1.1,o+1.5,-637.4],[0,o+1.66,-640],34]],{blend:.9,fill:[1.4,13]}),this.after(1.2,()=>this.au.play("drum",{v:1})),this.after(2.3,()=>{this.ui.boss(oi[i]),this.au.play("gong",{v:.8}),a.rig.action(i==="xiahou"?"p_take":"p_cmd",{fade:.25,out:.4,speed:.9})}),this.after(3,()=>this.say(oi[i].v[0])),this.after(6.5,()=>{this.au.music("boss",.8),e.lock=!1,this.army.ring.lock=!0,a.begin(),s.quiet=0,this.ui.bars(!1),this.ui.hud(!0),this.ui.foe(a),this.ui.hint([["\uC624\uB978\uCABD \uBC84\uD2BC","\uB9DE\uB294 \uC21C\uAC04 \uB204\uB974\uBA74 \uCCD0\uB0B4\uAE30"],["\uC2A4\uD398\uC774\uC2A4","\uBD89\uC740 \uACF5\uACA9\uC740 \uAD6C\uB974\uAE30"]],9),this.goal(`${oi[i].name}\uC744 \uAEBE\uC73C\uC2ED\uC2DC\uC624`,null)}),s.ev=l=>{l==="bossDown"&&(this.goal(null),s.quiet=1,this.drain(1-e.side,700),this.after(1.2,()=>{this.ui.foe(null),this.au.music(null,2.5),this.say(oi[i].v[1])}),this.after(3.2,()=>this.takeSword(a))),l==="cut"&&s.gate&&this.after(.7,()=>{this.ui.mark(null),this.goal("\uB454\uC601\uC744 \uBE60\uC838\uB098\uAC00\uC2ED\uC2DC\uC624",()=>[0,1.5,-694]),s.box[2]=-704,this.army.rout("exit",e.p),this.drain(1-e.side,380),s.out=1})},s.update=l=>{s.t+=l,s.out&&e.p[2]<-693&&!s.end&&(s.end=1,e.lock=!0,this.running=!1,this.ui.fade(1,.8),this.after(1,()=>this.ui.map2()))}}takeSword(t){let e=this.hero,i=this.act,n=t.D.w==="w_qing";e.lock=!0,this.ui.bars(!0);let s=e.p[0]-t.p[0],a=e.p[2]-t.p[2],o=Math.hypot(s,a)||1;this.ui.fade(1,.25),this.after(.35,()=>{e.place(t.p[0]+s/o*1.7,t.p[2]+a/o*1.7,Math.atan2(-s,-a)),n&&t.rig.detach("w_qing"),e.mode="cine",e.rig.two=0,e.rig.act=null,e.give(),e.swap(!0),e.rig.play("idle",{fade:0}),e.rig.action("p_take",{fade:.05,out:.4,hold:!0});let l=e.fwd,c=[-yr(e.yaw),0,la(e.yaw)],h=e.p[1],A=e.p,u=e.rig.att.find(f=>f.n==="w_qing");this.ui.fade(0,.35),this.cam.play([[0,Y.add(A,[l[0]*1.5+c[0]*.9,1.25,l[2]*1.5+c[2]*.9]),Y.add(A,[l[0]*.35,1.35,l[2]*.35]),36],[1.8,Y.add(A,[l[0]*1.35+c[0]*.6,1.45,l[2]*1.35+c[2]*.6]),Y.add(A,[l[0]*.3,1.62,l[2]*.3]),30],[3.9,Y.add(A,[l[0]*2.6+c[0]*1.3,1,l[2]*2.6+c[2]*1.3]),Y.add(A,[0,1.85,0]),42]],{blend:.7}),this.after(.4,()=>this.say(e.side?"c9":"l9")),this.after(1.5,()=>{this.au.play("draw",{v:1}),this.tween(.35,f=>{u.m.u.uNeo.value=f*5}),this.E.post.fx.glitch.value=.35,this.tween(.5,f=>{this.E.post.fx.glitch.value=.35*(1-f)}),this.ui.item("\u9752\u91ED","\uCCAD\uAC15\uAC80","\uC1E0\uB97C \uC9C4\uD759\uCC98\uB7FC \uBCA4\uB2E4"),this.after(1.6,()=>this.tween(.8,f=>{u.m.u.uNeo.value=5*(1-f)}))}),this.after(4,()=>{e.rig.stop(.4),e.mode="foot",e.yaw=fe,this.cam.yaw=fe,this.exitWall()})})}exitWall(){let t=this.hero,e=this.act,i=this,n=1-t.side;this.army.ring=null,this.army.rout("camp",t.p),this.ui.bars(!1),this.au.music("fight",.8),this.au.play("horn",{v:.7});let s=this.army.unit({side:n,x:0,z:-697,yaw:0,w:15,d:3,sx:.84,sz:1.05,types:a=>a<2?0:1,wall:1,line:"exit",mode:"march",sp:5.4});s.tz=-684,e.box[2]=-682.4;for(let a of[-1,1]){let o=this.army.unit({side:n,x:a*3,z:-703,yaw:0,w:4,d:2,sx:1.3,types:()=>1,aggro:0,line:"exit",mode:"march",sp:5});o.tx=a*4,o.tz=-688}e.quiet=0,e.gate=1,t.lock=!1,this.after(1.6,()=>{this.say("g1"),this.ui.hint([["R","\uCCAD\uAC15\uAC80\uC73C\uB85C \uAC00\uB974\uAE30"]],30),this.ui.pulse("cut"),this.goal("\uCD9C\uAD6C\uB97C \uB9C9\uC740 \uBC29\uD328 \uC904\uC744 \uAC00\uB974\uC2ED\uC2DC\uC624",()=>[0,1.8,-683])})}gate(){let t=this.hero,e=this.take==="keep",i=t.side?"fei":"xuchu";this.allyN(e?2600:2100,e?2300:2700),t.give(),t.swap(!1),t.place(0,-700,fe),t.mount(),this.cav=new ml(this,this.E.Q.men>1500?24:16),zd(this,!e),this.save("gate"),this.cam.yaw=fe,this.cam.pitch=-.06,t.h.v=9,t.h.tv=11,this.cav.go=1;for(let s of this.cav.L)s.v=9;let n=this.act={name:"gate",dir:fe,flee:fe,vmax:12,lane:{w:24},box:[-34,34,-893,-690],t:0,quiet:0};this.au.music("ride",.8),this.ui.hud(!0);for(let s of this.inf)s.alert=1,s.mode="march",s.sp=4,s.tz=-826;this.goal("\uC131\uBB38 \uC55E \uD638\uC704\uB300\uC758 \uAE30\uC218\uB97C \uC4F0\uB7EC\uB728\uB9AC\uC2ED\uC2DC\uC624",()=>this.army.alive(this.fG.bearer)?this.fG.bearer:null),n.flag=s=>{s===this.fG&&(this.stats.flags++,this.army.rout("g1",t.p),this.goal(null),this.after(3.4,()=>this.lord(i)))},n.update=s=>{n.t+=s,t.mode==="horse"?t.p[2]<-826&&!n.off&&(n.off=1,t.lock=!0,t.h.tv=0,this.K.horses.play(t.h.i,"halt",.1,1,0),t.h.rear=.9,this.after(.5,()=>this.ui.fade(1,.2)),this.after(.8,()=>{let a=Math.max(-836,t.p[2]);t.dismount(!0),t.place(Bt(t.p[0],-14,14),a,fe),t.lock=!1,this.cav.go=0;for(let o of this.cav.L)o.stay=1;this.ui.fade(0,.4),this.sq=gh(this,-818,3),this.au.music("fight",1)})):n.lord||this.follow(s)}}lord(t){let e=this.hero,i=this.act;i.lord=1,i.quiet=1,e.lock=!0,this.ui.fade(1,.3),this.after(.36,()=>{let n=this.K.men,s=[];for(let a=0;a<n.n;a++)n.on[a]&&this.army.st[a]===4&&n.z[a]<-835&&Math.abs(n.x[a])<34&&s.push(a);for(let a of s){let o=this.army.U[this.army.un[a]],l=o?.men.indexOf(a);l>=0&&o.men.splice(l,1),this.army.rm(a)}e.place(0,-858,fe),this.lordIn(t),this.ui.fade(0,.45)})}lordIn(t){let e=this.hero,i=this.act;this.au.music(null,1.2),this.ui.bars(!0);for(let o of this.sq||[])o.mode="march",o.tx=(o.k-1)*9,o.tz=-846,o.aggro=0;this.army.rout("G",e.p);let n=this.boss=new ta(this,t,0,-899,0);this.army.ring={x:0,z:-868,r:13};for(let o of this.army.U)o.line==="G2"&&(o.mode="march",o.tx=Math.sign(o.x)*17,o.tz=-872,o.sp=3);this.after(.4,()=>this.say("g3"));let s=()=>[n.p[0],n.p[1]+1.7,n.p[2]];this.cam.play([[0,[5,2,-872],[0,4.6,-900],52],[2.4,[3,1.5,-880],[0,3.2,-900],46],[3.8,()=>[n.p[0]+2.2,1.5,n.p[2]+4.2],s,40],[7,()=>[n.p[0]+1.2,1.55,n.p[2]+2.9],s,34]],{blend:.9,fill:[2.6,13]}),this.after(.35,()=>{this.au.play("smash",{v:.5}),this.au.play("drum",{v:1}),this.tween(1.9,o=>this.door(o*o*(3-2*o)))}),n.rig.play(n.pole?"p_walk":"walk_c",{fade:.1});let a=1;this.tween(6.3,o=>{a&&(n.p[2]=-899+20*o,n.p[1]=this.land.at(n.p[0],n.p[2]),o>=1&&(a=0,n.stand()))}),this.after(3.4,()=>{this.ui.boss(oi[t]),this.au.play("gong",{v:1})}),this.after(4,()=>this.say(oi[t].v[0])),this.after(7.1,()=>{n.stand(),n.p[2]=-877,e.lock=!1,i.quiet=0,n.begin(),this.army.ring.lock=!0,this.ui.bars(!1),this.ui.foe(n),this.au.music("boss",.6),this.goal(`\uC131\uC8FC ${oi[t].name}\uB97C \uAEBE\uC73C\uC2ED\uC2DC\uC624`,null)}),i.ev=o=>{o==="bossDown"&&(i.quiet=1,this.goal(null),this.after(1.4,()=>{this.ui.foe(null),this.au.music(null,2),this.say(oi[t].v[1])}),this.after(4.2,()=>this.win()))}}win(){let t=this.hero;t.lock=!0,this.running=!1,this.ui.bars(!0),this.ui.hudOff(),this.au.music("end",2),this.ui.fade(1,.5),this.after(.7,()=>{this.army.ring=null,this.army.rout("G2",t.p),t.place(2,-872,0),t.yaw=0,t.mode="cine",t.rig.act=null,t.rig.play("p_stand",{fade:0}),t.rig.two=0;for(let e of this.army.U)e.side===t.side&&e.mode!=="gone"&&(e.mode="hold");for(let e=0;e<6;e++)this.army.unit({side:t.side,x:(e%3-1)*17,z:-846+Math.floor(e/3)*9,yaw:fe,w:12,d:4,types:i=>i?1:0,flag:{cell:t.side?[2,4][e%2]:[1,3][e%2]},line:"win",safe:1});this.ui.fade(0,.8),this.cam.play([[0,[-9,42.6,-918],[.8,39.4,-904.6],52],[5.4,[-7,41.4,-916],[1.2,39.8,-904.6],46],[5.41,[15,8,-838],[0,25,-905],56],[11,[22,6,-828],[0,21,-905],58]],{hold:!0})}),this.after(3,()=>{let e=t.side;for(let i of this.gateFlags)this.tween(1.4,n=>{i.h0||(i.h0=i.h),i.h=i.h0*(n<.5?1-n*1.96:(n-.5)*1.96+.02),n>=.5&&i.side!==e&&(i.side=e,i.cell=e?i.h0>4.5||Re()<.5?2:4:i.h0>4.5||Re()<.5?1:3),n>=1&&(i.h=i.h0)});this.au.play("drum",{v:1}),this.after(1,()=>this.ui.banner("\uBC15\uB9DD\uC131\uC744 \uBE7C\uC557\uC558\uB2E4",t.side?"\uC131\uB8E8\uC5D0 \u66F9 \uAE43\uBC1C\uC774 \uAC78\uB838\uC2B5\uB2C8\uB2E4":"\uC131\uB8E8\uC5D0 \u5289 \uAE43\uBC1C\uC774 \uAC78\uB838\uC2B5\uB2C8\uB2E4",4.4,"low")),this.after(.8,()=>{this.au.play("cheer",{v:1.1}),this.au.play("roar",{v:1});let i=this.K.men,n=this.army;for(let s=0;s<i.n;s++)i.on[s]&&i.side[s]===e&&n.st[s]===0&&n.un[s]>=0&&(n.st[s]=9,n.tm[s]=14)})}),this.after(10.5,()=>{this.ui.fade(1,1),this.after(1.2,()=>{this.stats.t=this.t-this.stats.t0,this.stats.kills=this.army.kills,this.ui.end()})})}save(t){t!==this.cp&&(this.ez=0),this.cp=t;try{localStorage.setItem("bm208",JSON.stringify({id:this.id,act:t,take:this.take}))}catch{}}goal(t,e){this.gt=e,this.ui.goal(t)}target(){let t=this.gt?.();if(t==null)return null;if(Array.isArray(t))return[t[0],this.land.at(t[0],t[2])+t[1],t[2]];let e=this.K.men;return[e.x[t],e.y[t]+5.1,e.z[t]]}},ml=class{constructor(t,e){this.G=t,this.L=[],this.go=0;let i=t.hero,n=t.K.horses,s=t.K.men,a=t.army;for(let o=0;o<e;o++){let l=Math.floor(o/8),c=o%8-3.5,h=(c+Math.sign(c)*.75)*3.5+(Re()-.5)*1.4,A=-7.5+l*5.6+(4-Math.abs(c))*1.7+Re()*2.4,u=i.p[0]+h,f=i.p[2]+A,d=n.add(0,{x:u,z:f,y:t.land.at(u,f),yaw:i.yaw,side:i.side,clip:"idle"}),p=s.add(o%5===0?2:1,{x:u,z:f,side:i.side,yaw:i.yaw,clip:"r_idle"});d<0||p<0||(a.un[p]=-2,a.st[p]=0,a.hp[p]=9,a.foe[p]=-1,a.hitAt[p]=-1,a.tok[p]=0,a.hasFlag[p]=null,o===3&&(a.hasFlag[p]=null),this.L.push({i:d,m:p,ox:h,oz:A,v:0,yaw:i.yaw,d:Re()*.18,sd:Re()}))}}update(t){let e=this.G,i=e.hero,n=e.K.horses,s=e.K.men,a=e.army;for(let o of this.L){let{i:l,m:c}=o;this.go&&(o.d-=t);let h=0,A=i.yaw,u=i.p[0],f=i.p[2],d=e.act.dir??fe;if(this.go&&o.d<=0&&!o.stay){let I=u+o.ox,_=n.z[l]-(f+o.oz);h=Bt((i.h?.v||9)+_*.55,0,15),o.bl>0&&(o.bl-=t,h=0),A=d+Bt((n.x[l]-I)*.055,-.4,.4)*(yr(d)<0?1:-1),i.mode!=="horse"&&(h=0)}o.stay&&(h=0,A=o.yaw),o.v=we(o.v,h,h>o.v?3.4:1.8,t),o.v<.25&&(o.v=0),o.yaw+=Bt(Ie(A-o.yaw),-1.4*t,1.4*t);let p=la(o.yaw),g=yr(o.yaw);n.x[l]+=p*o.v*t,n.z[l]+=g*o.v*t;for(let I of this.L){if(I===o)continue;let _=n.x[l]-n.x[I.i],T=n.z[l]-n.z[I.i],S=_*_+T*T;if(S<3.2&&S>.001){let Q=Math.sqrt(S);n.x[l]+=_/Q*t*1.6,n.z[l]+=T/Q*t*.8}}{let I=n.x[l]-u,_=n.z[l]-f,T=Math.hypot(I,_);T<2.4&&T>.01&&i.mode==="horse"&&(n.x[l]+=Math.sign(I||1)*t*3.4)}if(n.y[l]=e.land.at(n.x[l],n.z[l]),n.yaw[l]=o.yaw,o.v>6){let I=a.strike({x:n.x[l]+p,z:n.z[l]+g,y:n.y[l],r:1.35,yaw:0,half:4,side:i.side,kind:"horse",max:2});for(let[,_]of I){if(a.U[a.un[_]]?.wall){o.bl=3+Re()*3,o.v=-.5,n.play(l,"rear",.1,1,0),o.rr=1.6;break}a.hasFlag[_]?.tail||(a.hit(_,3,p+(Re()-.5)*.5,g,6.5,"cav"),o.v*=.985)}}if(o.rr>0)o.rr-=t;else{let I=o.v>4?"gallop":o.v>.4?"walk":"idle";n.play(l,I,.3,I==="gallop"?Bt(o.v/11.6,.75,1.25)*(.97+o.sd*.06):I==="walk"?Bt(o.v/1.3,.7,2.4):1)}let m=n.CL[n.ca[l]].n,E=e.K.saddle(m,n.ta[l]),B=2*Math.asin(Bt(E.q[0],-1,1)),C=E.p[1]-.92*yr(B),M=E.p[2]-.92*la(B);s.x[c]=n.x[l]+p*M,s.z[c]=n.z[l]+g*M,s.y[c]=n.y[l]+C,s.yaw[c]=o.yaw,s.tilt[c]=B;let x=o.v<4?"r_idle":a.near.length&&n.z[l]<-84?"r_lance":o.sd<.4?"r_up":"r_gal";s.play(c,x,.3),m==="gallop"&&(s.ta[c]=n.ta[l]/n.C.gallop.len*s.C[x].len,o.ds=(o.ds||Re()*3)+t*o.v,o.ds>4.5&&(o.ds=0,e.fx.dust([n.x[l]-p,n.y[l],n.z[l]-g],1,.9,.7,1.2,.2)))}}}});var hE=jd(()=>{_d();Ko();$c();eh();jo();Dd();Qd();Fd();Ld();Kd();rh();var ci=r=>document.querySelector(r),Yd=new URLSearchParams(location.search),mh="./",qd=ci("#cv"),Ms=(r,t)=>{ci("#load .bar i").style.transform=`scaleX(${r})`,t&&(ci("#lt").textContent=t)},Ih=(r,t="\uC2E4\uD589\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4")=>{ci("#load").classList.remove("off"),ci("#load").hidden=!1,ci("#lt").textContent=t,ci("#ln").textContent=r},Xt=null,xr=()=>new Promise(r=>setTimeout(r,0));async function cE(){let r=document.createElement("canvas").getContext("webgl2");if(!r)return Ih("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 WebGL2\uB97C \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uCD5C\uC2E0 Chrome\uC774\uB098 Edge\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC2ED\uC2DC\uC624.");let t=r.getExtension("WEBGL_debug_renderer_info"),e=t?r.getParameter(t.UNMASKED_RENDERER_WEBGL):"";if(r.getExtension("WEBGL_lose_context")?.loseContext(),matchMedia("(pointer:coarse)").matches&&!matchMedia("(pointer:fine)").matches)return ci("#load .bar").hidden=!0,Ih("\uD0A4\uBCF4\uB4DC\uC640 \uB9C8\uC6B0\uC2A4\uB97C \uC501\uB2C8\uB2E4. \uCEF4\uD4E8\uD130\uC758 Chrome\uC774\uB098 Edge\uC5D0\uC11C \uC774 \uC8FC\uC18C\uB97C \uC5F4\uC5B4 \uC8FC\uC2ED\uC2DC\uC624.","\uCEF4\uD4E8\uD130\uC5D0\uC11C \uD558\uB294 \uAC8C\uC784\uC785\uB2C8\uB2E4");let i={all:.8,mus:.6,sens:1,fp:!1,diff:1,q:"auto"};try{Object.assign(i,JSON.parse(localStorage.getItem("bm208o")||"{}"))}catch{}let n=/intel|uhd|iris|mali|adreno|swiftshader|llvmpipe|basic render/i.test(e)&&!/arc/i.test(e),s=Yd.get("q")||(i.q!=="auto"?i.q:n?"low":"high");Ms(.03);let a=Promise.all(["400 20px Brush","400 20px Han","400 20px Head","400 20px Body"].map(b=>document.fonts.load(b,"\uBC15\uB9DD \u535A\u671B").catch(()=>{}))),o=0,l=()=>Ms(.05+.7*Math.min(1,++o/12),"\uC804\uC7A5\uC744 \uBD88\uB7EC\uC624\uB294 \uC911"),c=new zo(qd,mh,s),h=new nl,A=new sl(qd),u=new hl,f=()=>Math.min(devicePixelRatio||1,1.25)*(Zc[c.qn].px||1),d=()=>c.size(innerWidth,innerHeight,Math.min(f(),Math.sqrt(26e5*(c.scl||1)/(innerWidth*innerHeight)))/c.Q.px);d(),addEventListener("resize",d);let[p,g]=await Promise.all([xd(c,l),bd(c,l),a,h.preload(mh).then(l)]);Ms(.8,"\uBCD1\uC0AC\uB97C \uC138\uC6B0\uB294 \uC911"),await xr();let m=new Vo;m.build(c,p),await xr(),Xt=new gl(c,m,p,g,h,A,u,il),window.__G=Xt,Xt.opt=i,Xt.applyOpt=b=>{h.setVol({all:i.all,mus:i.mus}),Xt.cam.sens=i.sens,Xt.cam.fp=i.fp,Xt.diff=i.diff,b==="q"&&i.q!=="auto"&&i.q!==c.qn&&u.toast("\uADF8\uB798\uD53D \uB2E8\uACC4\uB294 \uB2E4\uC2DC \uC5F4\uBA74 \uBC14\uB01D\uB2C8\uB2E4",2.4);try{localStorage.setItem("bm208o",JSON.stringify(i))}catch{}},Xt.applyOpt();let E=()=>{let b=[],F=()=>{for(let P of[c.scene,c.ss])P.traverse(z=>{!z.isMesh||z.visible&&z.geometry.instanceCount!==0||(b.push([z,z.visible,z.geometry,z.geometry.instanceCount]),z.visible=!0,z.geometry.instanceCount===0&&(z.geometry.instanceCount=1))})};c.pre.push(F),c.render(1/60),c.pre.splice(c.pre.indexOf(F),1);for(let[P,z,k,$]of b)P.visible=z,$===0&&(k.instanceCount=0)};Ms(.88,"\uADF8\uB9BC\uC744 \uC900\uBE44\uD558\uB294 \uC911"),await xr(),Xt.begin("zhao","ride"),Xt.running=!1,Xt.cam.cine=null,Xt.frame(1/60),await xr(),Xt.hero.give(),Xt.hero.swap(!0),Xt.fx.shard([0,6,20],[0,0,0,1],[0,0,0],0),Xt.fx.sparks([0,6,20],[0,0,0],3),Xt.fx.arrow([0,8,20],[0,0,-1],1),Xt.hero.tr.on=!0;let B=["xiahou","guan","xuchu","fei","liao"].map((b,F)=>{let P=new qn(g,b,{side:F&1,cape:{c:[.1,.1,.1]}});return P.ground=P.cape.ground=()=>-9,P.attach(["w_dao","w_greend","w_serpent","w_glaive","w_qing"][F]),P.p=[F*2-4,6,8],P.update(.016),P});try{await c.gl.compileAsync(c.scene,c.cam),await c.gl.compileAsync(c.ss,c.sc[0])}catch{}for(let b of[30,-400,-640,-860]){Xt.cam.cine={k:[[0,[0,8,b+20],[0,3,b-20],60]],t:0,end:1,hold:!0};for(let F of B)F.p=[F.p[0],5,b+2],F.update(.016);Xt.frame(1/60),b===30&&(E(),await xr()),Ms(.9+(30-b)/890*.09),await xr()}Xt.cam.cine=null,await Rd(Xt,b=>Ms(.985+b*.014,"\uD654\uBA74\uC744 \uC900\uBE44\uD558\uB294 \uC911")),B.forEach((b,F)=>{F?b.dispose():(b.show(!1),g.rigs.delete(b))}),Xt.clear(),Xt.hero=null,u.reset(),Ms(1,"\uC900\uBE44\uD588\uC2B5\uB2C8\uB2E4"),A.onUnlock=()=>{Xt.running&&!Xt.paused&&!A.bot&&u.menu()};let C=n?[1,.72,.5]:[1,.78,.58,.42],M=0,x=performance.now(),I=0,_=0,T=0,S=window.__ft=[],Q=b=>{if(requestAnimationFrame(Q),Xt.hold){x=b;return}let F=Math.max(0,(b-x)/1e3);if(x=b,S.length<4e4&&S.push(F*1e3),F>.045&&(window.__lag||=[]).push([+Xt.t.toFixed(2),Xt.act.name,Math.round(F*1e3),c.gl.info.programs.length,c.gl.info.memory.geometries,Math.round(performance.now())]),F=Math.min(F,.06),A.poll(F),Xt.drive?.(F),A.hit.esc&&Xt.running&&!Xt.paused&&u.menu(),A.hit.view&&Xt.running&&(i.fp=!i.fp,Xt.applyOpt()),Xt.frame(F),A.end(),Xt.running&&!Xt.paused&&!document.hidden&&(I+=F,++_>=45)){let P=I/_*1e3;i.q==="auto"&&!Yd.get("q")&&(P>(n?36:21.5)?T++:T=Math.max(0,T-.5),T>=3&&M<C.length-1&&(M++,T=0,c.scl=C[M],d())),I=_=0}};requestAnimationFrame(Q);let N=async()=>{ci("#go").disabled=!0,ci("#lt").textContent="\uC18C\uB9AC\uB97C \uC5EC\uB294 \uC911",h.want=null,await Promise.race([h.start(mh),new Promise(b=>setTimeout(b,4e3))]),h.setVol({all:i.all,mus:i.mus}),ci("#load").classList.add("off"),setTimeout(()=>ci("#load").hidden=!0,600),u.title(!0)};ci("#ln").innerHTML='<button class="b" id="go">\uB4E4\uC5B4\uAC00\uAE30</button>',ci("#go").onclick=N,ci("#go").focus(),window.__booted=!0}cE().catch(r=>{console.error(r),Ih(r.message||String(r))})});export default hE();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
