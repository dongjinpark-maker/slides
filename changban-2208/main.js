var ce=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Gd=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Hd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lA(){let n=_r("canvas");return n.style.display="block",n}function yr(...n){let t="THREE."+n.shift();ks?ks("log",t,...n):console.log(t,...n)}function cA(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=cA(n);let t="THREE."+n.shift();if(ks)ks("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Dt(...n){n=cA(n);let t="THREE."+n.shift();if(ks)ks("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Vi(...n){let t=n.join(" ");t in ah||(ah[t]=!0,Qt(...n))}function hA(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function ps(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function Jt(n,t,e){return Math.max(t,Math.min(e,n))}function Kd(n,t){return(n%t+t)%t}function fl(n,t,e){return(1-e)*n+e*t}function So(n){return Math.pow(2,Math.floor(Math.log2(n)))}function wo(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uA(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function dA(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Yd(){let n={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=hn(s.r),s.g=hn(s.g),s.b=hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[An]:{primaries:t,whitePoint:i,transfer:Os,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:i,transfer:ie,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),n}function hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ha.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}function yl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Tl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Zn.fromArray(n,r);let o=s.x*Math.abs(Zn.x)+s.y*Math.abs(Zn.y)+s.z*Math.abs(Zn.z),l=t.dot(Zn),c=e.dot(Zn),h=i.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Ih(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ps()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function hf(n,t,e,i,s,r,a,o){let l;if(t.side===We?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Un,o),l===null)return null;va.copy(o),va.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:n}}function xa(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ga),n.getVertexAttribute("position",l,ma),n.getVertexAttribute("position",c,Ia);let h=hf(n,t,e,i,ga,ma,Ia,xh);if(h){let A=new k;Br.getBarycoord(xh,ga,ma,Ia,A),s&&(n.getVertexAttribute("uv",o,Ea),n.getVertexAttribute("uv",l,Ca),n.getVertexAttribute("uv",c,_a),h.uv=new Ot().addScaledVector(Ea,A.x).addScaledVector(Ca,A.y).addScaledVector(_a,A.z)),r&&(n.getVertexAttribute("uv1",o,Ea),n.getVertexAttribute("uv1",l,Ca),n.getVertexAttribute("uv1",c,_a),h.uv1=new Ot().addScaledVector(Ea,A.x).addScaledVector(Ca,A.y).addScaledVector(_a,A.z)),a&&(n.getVertexAttribute("normal",o,_h),n.getVertexAttribute("normal",l,yh),n.getVertexAttribute("normal",c,vh),h.normal=new k().addScaledVector(_h,A.x).addScaledVector(yh,A.y).addScaledVector(vh,A.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};Br.getNormal(ga,ma,Ia,d.normal),h.face=d,h.barycoord=A}return h}function gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Mh(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=gs(n[e]);for(let s in i)t[s]=i[s]}return t}function Mh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function uf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}function Ls(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ma(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function gA(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function pf(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function gf(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=gA(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=pf(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Sh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function wh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function bh(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function pc(n,t,e,i){let s=Bf(i);switch(e){case ac:return n*t;case Oi:return n*t/s.components*s.byteLength;case co:return n*t/s.components*s.byteLength;case oi:return n*t*2/s.components*s.byteLength;case ho:return n*t*2/s.components*s.byteLength;case ls:return n*t*3/s.components*s.byteLength;case xe:return n*t*4/s.components*s.byteLength;case Ao:return n*t*4/s.components*s.byteLength;case On:case pn:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hr:case gn:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uo:case cs:return Math.max(n,16)*Math.max(t,8)/4;case $s:case kn:return Math.max(n,8)*Math.max(t,8)/2;case tr:case hs:case er:case ir:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case As:case us:case nr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mn:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case go:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gn:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Co:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hn:case Mo:case sr:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rr:case ar:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ds:case or:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bf(n){switch(n){case Lt:case Gr:return{byteLength:1,components:1};case fn:case rc:case fe:return{byteLength:2,components:1};case oo:case lo:return{byteLength:2,components:4};case fi:case ao:case Fe:return{byteLength:4,components:1};case Zs:case js:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Dh,Vl,Qh,Pr,Lh,qs,Un,We,ve,rs,Js,Kl,Yl,Wl,xi,dn,Nh,Fh,Uh,Ph,Oh,si,kh,Gh,ql,as,Hh,zh,Vh,Kh,Yh,Wh,qh,Jh,Xh,Da,Qa,La,Ps,Na,Fa,Ua,Pa,Jl,Zh,jh,Bi,Xl,Zl,jl,$l,tc,ec,ic,nc,Zi,Pn,Or,kr,Ki,ui,Oa,jt,Xs,sc,$t,$h,Te,Lt,Gr,rc,fn,ao,fi,Fe,fe,oo,lo,os,Zs,js,ac,ls,xe,Yi,ji,Oi,co,oi,ho,Ao,On,pn,Hr,gn,$s,uo,kn,cs,tr,hs,As,er,ir,us,nr,mn,fo,po,go,Gn,mo,Io,Eo,Co,_o,yo,vo,xo,Bo,Hn,Mo,sr,rr,ar,ds,or,Er,ka,Ta,Fl,Ul,Pl,Ol,tA,oc,eA,ti,be,An,Os,ie,Ra,iA,nA,sA,rA,lc,aA,oA,cc,hc,Ac,fs,Oe,_i,Cr,zd,ah,ks,AA,Wi,Xe,dl,Ga,Ot,ai,k,pl,oh,Ft,gl,lh,ch,Yt,xs,Ha,Wd,Gs,qd,Il,je,zt,za,Ne,Hs,vr,bn,se,Bs,Ri,Jd,Xd,Bn,ra,hi,hh,Ah,qi,xr,Zd,uh,Ms,sn,aa,pr,jd,$d,dh,fh,ph,gh,tf,Ss,El,Cl,_l,Ji,Fi,ef,zs,fA,Di,Jn,te,Ze,un,Qi,rn,vl,an,ws,bs,mh,xl,Bl,Ml,Sl,wl,bl,Br,Tn,on,Li,oa,Ts,Rs,Ds,Mn,Sn,Xn,gr,la,ca,Zn,nf,Le,ha,sf,ne,Mr,Sr,Ie,rf,mr,Rl,Rn,af,Ci,Dl,Qs,Ai,Ir,Hi,Aa,ua,Me,wr,ni,Vs,Ql,of,lf,Ni,cf,ts,ln,Ll,da,fa,Va,Ka,Eh,jn,pa,Ch,ga,ma,Ia,_h,yh,vh,Ea,Ca,_a,Nl,ya,xh,va,Xt,yi,$e,$n,Af,Ba,es,Bh,Ya,Dn,br,Ks,Tr,Rr,Ui,Dr,Qr,Pi,Ys,Lr,Xi,Nr,Fr,pA,df,ff,re,Wa,qa,Ja,Qn,Xa,Za,ja,$a,di,Ln,to,eo,io,Ur,Nn,no,kl,so,mA,is,cn,Gl,ns,Sa,wa,zi,ss,wn,Th,Rh,Ye,Ws,vi,Ns,Fs,Fn,ro,dc,mf,fc,If,Ef,Cf,_f,yf,vf,xf,ba,Hl,me,eE,zl,gc=ce(()=>{Dh=0,Vl=1,Qh=2,Pr=1,Lh=2,qs=3,Un=0,We=1,ve=2,rs=0,Js=1,Kl=2,Yl=3,Wl=4,xi=5,dn=100,Nh=101,Fh=102,Uh=103,Ph=104,Oh=200,si=201,kh=202,Gh=203,ql=204,as=205,Hh=206,zh=207,Vh=208,Kh=209,Yh=210,Wh=211,qh=212,Jh=213,Xh=214,Da=0,Qa=1,La=2,Ps=3,Na=4,Fa=5,Ua=6,Pa=7,Jl=0,Zh=1,jh=2,Bi=0,Xl=1,Zl=2,jl=3,$l=4,tc=5,ec=6,ic=7,nc=300,Zi=301,Pn=302,Or=303,kr=304,Ki=1e3,ui=1001,Oa=1002,jt=1003,Xs=1004,sc=1005,$t=1006,$h=1007,Te=1008,Lt=1009,Gr=1010,rc=1011,fn=1012,ao=1013,fi=1014,Fe=1015,fe=1016,oo=1017,lo=1018,os=1020,Zs=35902,js=35899,ac=1021,ls=1022,xe=1023,Yi=1026,ji=1027,Oi=1028,co=1029,oi=1030,ho=1031,Ao=1033,On=33776,pn=33777,Hr=33778,gn=33779,$s=35840,uo=35841,kn=35842,cs=35843,tr=36196,hs=37492,As=37496,er=37488,ir=37489,us=37490,nr=37491,mn=37808,fo=37809,po=37810,go=37811,Gn=37812,mo=37813,Io=37814,Eo=37815,Co=37816,_o=37817,yo=37818,vo=37819,xo=37820,Bo=37821,Hn=36492,Mo=36494,sr=36495,rr=36283,ar=36284,ds=36285,or=36286,Er=2300,ka=2301,Ta=2302,Fl=2303,Ul=2400,Pl=2401,Ol=2402,tA=3200,oc=0,eA=1,ti="",be="srgb",An="srgb-linear",Os="linear",ie="srgb",Ra=7680,iA=519,nA=512,sA=513,rA=514,lc=515,aA=516,oA=517,cc=518,hc=519,Ac=35044,fs=35048,Oe="300 es",_i=2e3,Cr=2001;zd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zd.Float16Array=Float16Array);ah={},ks=null;AA={[Da]:Da,[La]:Ua,[Na]:Na,[Ps]:Fa,[Qa]:Qa,[Ua]:La,[Pa]:Pa,[Fa]:Ps},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dl=Math.PI/180,Ga=180/Math.PI;Ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],A=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(A!==g||l!==d||c!==f||h!==m){let u=l*d+c*f+h*m+A*g;u<0&&(d=-d,f=-f,m=-m,g=-g,u=-u);let p=1-o;if(u<.9995){let E=Math.acos(u),y=Math.sin(E);p=Math.sin(p*E)/y,o=Math.sin(o*E)/y,l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,A=A*p+g*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,A=A*p+g*o;let E=1/Math.sqrt(l*l+c*c+h*h+A*A);l*=E,c*=E,h*=E,A*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=A}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],A=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*A+l*f-c*d,t[e+1]=l*m+h*d+c*A-o*f,t[e+2]=c*m+h*f+o*d-l*A,t[e+3]=h*m-o*A-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),A=o(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*A+c*f*m,this._y=c*f*A-d*h*m,this._z=c*h*m+d*f*A,this._w=c*h*A-d*f*m;break;case"YXZ":this._x=d*h*A+c*f*m,this._y=c*f*A-d*h*m,this._z=c*h*m-d*f*A,this._w=c*h*A+d*f*m;break;case"ZXY":this._x=d*h*A-c*f*m,this._y=c*f*A+d*h*m,this._z=c*h*m+d*f*A,this._w=c*h*A-d*f*m;break;case"ZYX":this._x=d*h*A-c*f*m,this._y=c*f*A+d*h*m,this._z=c*h*m-d*f*A,this._w=c*h*A+d*f*m;break;case"YZX":this._x=d*h*A+c*f*m,this._y=c*f*A+d*h*m,this._z=c*h*m-d*f*A,this._w=c*h*A-d*f*m;break;case"XZY":this._x=d*h*A-c*f*m,this._y=c*f*A-d*h*m,this._z=c*h*m+d*f*A,this._w=c*h*A+d*f*m;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],A=e[10],d=i+o+A;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>A){let f=2*Math.sqrt(1+i-o-A);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>A){let f=2*Math.sqrt(1+o-i-A);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+A-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),A=2*(r*i-a*e);return this.x=e+l*c+a*A-o*h,this.y=i+l*h+o*c-r*A,this.z=s+l*A+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new k,oh=new ai,Ft=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],A=i[7],d=i[2],f=i[5],m=i[8],g=s[0],u=s[3],p=s[6],E=s[1],y=s[4],_=s[7],v=s[2],C=s[5],I=s[8];return r[0]=a*g+o*E+l*v,r[3]=a*u+o*y+l*C,r[6]=a*p+o*_+l*I,r[1]=c*g+h*E+A*v,r[4]=c*u+h*y+A*C,r[7]=c*p+h*_+A*I,r[2]=d*g+f*E+m*v,r[5]=d*u+f*y+m*C,r[8]=d*p+f*_+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],A=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*A+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=A*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gl.makeScale(t,e)),this}rotate(t){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new Ft,lh=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt=Yd();Ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xs===void 0&&(xs=_r("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hn(e[i]/255)*255):e[i]=hn(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wd=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);i.url=r}return e||(t.images[this.uuid]=i),i}};qd=0,Il=new k,je=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ui,s=ui,r=$t,a=Te,o=xe,l=Lt,c=n.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ps(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=nc;je.DEFAULT_ANISOTROPY=1;zt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],A=l[8],d=l[1],f=l[5],m=l[9],g=l[2],u=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(A-g)<.01&&Math.abs(m-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(A+g)<.1&&Math.abs(m+u)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(f+1)/2,v=(p+1)/2,C=(h+d)/4,I=(A+g)/4,x=(m+u)/4;return y>_&&y>v?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=C/i,r=I/i):_>v?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=C/s,r=x/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=I/r,s=x/r),this.set(i,s,r,e),this}let E=Math.sqrt((u-m)*(u-m)+(A-g)*(A-g)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(u-m)/E,this.y=(A-g)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends Wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new zt(0,0,t,e),this.scissorTest=!1,this.viewport=new zt(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends za{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Hs=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},vr=class extends Ne{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Hs(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},bn=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},se=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,A,d,f,m,g,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,A,d,f,m,g,u)}set(t,e,i,s,r,a,o,l,c,h,A,d,f,m,g,u){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=A,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),A=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*A,m=o*h,g=o*A;e[0]=l*h,e[4]=-l*A,e[8]=c,e[1]=f+m*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*A,m=c*h,g=c*A;e[0]=d+g*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*A,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*A,m=c*h,g=c*A;e[0]=d-g*o,e[4]=-a*A,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*A,m=o*h,g=o*A;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+g,e[1]=l*A,e[5]=g*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=g-d*A,e[8]=m*A+f,e[1]=A,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*A+m,e[10]=d-g*A}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=-A,e[8]=c*h,e[1]=d*A+g,e[5]=a*h,e[9]=f*A-m,e[2]=m*A-f,e[6]=o*h,e[10]=g*A+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,Xd)}lookAt(t,e,i){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Bn.crossVectors(i,hi),Bn.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Bn.crossVectors(i,hi)),Bn.normalize(),ra.crossVectors(hi,Bn),s[0]=Bn.x,s[4]=ra.x,s[8]=hi.x,s[1]=Bn.y,s[5]=ra.y,s[9]=hi.y,s[2]=Bn.z,s[6]=ra.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],A=i[5],d=i[9],f=i[13],m=i[2],g=i[6],u=i[10],p=i[14],E=i[3],y=i[7],_=i[11],v=i[15],C=s[0],I=s[4],x=s[8],D=s[12],S=s[1],R=s[5],w=s[9],b=s[13],Q=s[2],F=s[6],H=s[10],U=s[14],z=s[3],G=s[7],Y=s[11],X=s[15];return r[0]=a*C+o*S+l*Q+c*z,r[4]=a*I+o*R+l*F+c*G,r[8]=a*x+o*w+l*H+c*Y,r[12]=a*D+o*b+l*U+c*X,r[1]=h*C+A*S+d*Q+f*z,r[5]=h*I+A*R+d*F+f*G,r[9]=h*x+A*w+d*H+f*Y,r[13]=h*D+A*b+d*U+f*X,r[2]=m*C+g*S+u*Q+p*z,r[6]=m*I+g*R+u*F+p*G,r[10]=m*x+g*w+u*H+p*Y,r[14]=m*D+g*b+u*U+p*X,r[3]=E*C+y*S+_*Q+v*z,r[7]=E*I+y*R+_*F+v*G,r[11]=E*x+y*w+_*H+v*Y,r[15]=E*D+y*b+_*U+v*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],A=t[6],d=t[10],f=t[14],m=t[3],g=t[7],u=t[11],p=t[15],E=l*f-c*d,y=o*f-c*A,_=o*d-l*A,v=a*f-c*h,C=a*d-l*h,I=a*A-o*h;return e*(g*E-u*y+p*_)-i*(m*E-u*v+p*C)+s*(m*y-g*v+p*I)-r*(m*_-g*C+u*I)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],A=t[9],d=t[10],f=t[11],m=t[12],g=t[13],u=t[14],p=t[15],E=e*o-i*a,y=e*l-s*a,_=e*c-r*a,v=i*l-s*o,C=i*c-r*o,I=s*c-r*l,x=h*g-A*m,D=h*u-d*m,S=h*p-f*m,R=A*u-d*g,w=A*p-f*g,b=d*p-f*u,Q=E*b-y*w+_*R+v*S-C*D+I*x;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/Q;return t[0]=(o*b-l*w+c*R)*F,t[1]=(s*w-i*b-r*R)*F,t[2]=(g*I-u*C+p*v)*F,t[3]=(d*C-A*I-f*v)*F,t[4]=(l*S-a*b-c*D)*F,t[5]=(e*b-s*S+r*D)*F,t[6]=(u*_-m*I-p*y)*F,t[7]=(h*I-d*_+f*y)*F,t[8]=(a*w-o*S+c*x)*F,t[9]=(i*S-e*w-r*x)*F,t[10]=(m*C-g*_+p*E)*F,t[11]=(A*_-h*C-f*E)*F,t[12]=(o*D-a*R-l*x)*F,t[13]=(e*R-i*D+s*x)*F,t[14]=(g*y-m*v-u*E)*F,t[15]=(h*v-A*y+d*E)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,A=o+o,d=r*c,f=r*h,m=r*A,g=a*h,u=a*A,p=o*A,E=l*c,y=l*h,_=l*A,v=i.x,C=i.y,I=i.z;return s[0]=(1-(g+p))*v,s[1]=(f+_)*v,s[2]=(m-y)*v,s[3]=0,s[4]=(f-_)*C,s[5]=(1-(d+p))*C,s[6]=(u+E)*C,s[7]=0,s[8]=(m+y)*I,s[9]=(u-E)*I,s[10]=(1-(d+g))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let c=1/a,h=1/o,A=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=A,Ri.elements[9]*=A,Ri.elements[10]*=A,e.setFromRotationMatrix(Ri),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=_i,l=!1){let c=this.elements,h=2*r/(e-t),A=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===_i)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Cr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=A,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=_i,l=!1){let c=this.elements,h=2/(e-t),A=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===_i)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===Cr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=A,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Bs=new k,Ri=new se,Jd=new k(0,0,0),Xd=new k(1,1,1),Bn=new k,ra=new k,hi=new k,hh=new se,Ah=new ai,qi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],A=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-A,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zd=0,uh=new k,Ms=new ai,sn=new se,aa=new k,pr=new k,jd=new k,$d=new ai,dh=new k(1,0,0),fh=new k(0,1,0),ph=new k(0,0,1),gh={type:"added"},tf={type:"removed"},Ss={type:"childadded",child:null},El={type:"childremoved",child:null},Cl=!0,_l=!0,Ji=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new qi,i=new ai,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Ft}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Cl,this.matrixWorldAutoUpdate=_l,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(dh,t)}rotateY(t){return this.rotateOnAxis(fh,t)}rotateZ(t){return this.rotateOnAxis(ph,t)}translateOnAxis(t,e){return uh.copy(t).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dh,t)}translateY(t){return this.translateOnAxis(fh,t)}translateZ(t){return this.translateOnAxis(ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?aa.copy(t):aa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(pr,aa,this.up):sn.lookAt(aa,pr,this.up),this.quaternion.setFromRotationMatrix(sn),s&&(sn.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(sn),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,$d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let A=l[c];r(t.shapes,A)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),A=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),A.length>0&&(i.shapes=A),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l=t}};Ji.DEFAULT_UP=new k(0,1,0);Fi=class extends Ji{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let u=e.getJointPose(g,i),p=this._getHandJoint(c,g);u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=u.radius),p.visible=u!==null}let h=c.joints["index-finger-tip"],A=c.joints["thumb-tip"],d=h.position.distanceTo(A.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},fA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Jn={h:0,s:0,l:0};te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Yt.workingColorSpace){if(t=Kd(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yl(a,r,t+1/3),this.g=yl(a,r,t),this.b=yl(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=be){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let i=fA[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return Yt.workingToColorSpace(Ze.copy(this),t),Math.round(Jt(Ze.r*255,0,255))*65536+Math.round(Jt(Ze.g*255,0,255))*256+Math.round(Jt(Ze.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Ze.copy(this),e);let i=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let A=a-o;switch(c=h<=.5?A/(a+o):A/(2-a-o),a){case i:l=(s-r)/A+(s<r?6:0);break;case s:l=(r-i)/A+2;break;case r:l=(i-s)/A+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=be){Yt.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,i=Ze.g,s=Ze.b;return t!==be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Jn),Di.s===0&&(Di.h=Jn.h),Jn.s===0&&(Jn.h=Di.h);let i=fl(Di.h,Jn.h,e),s=fl(Di.s,Jn.s,e),r=fl(Di.l,Jn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new te;te.NAMES=fA;un=class extends Ji{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qi=new k,rn=new k,vl=new k,an=new k,ws=new k,bs=new k,mh=new k,xl=new k,Bl=new k,Ml=new k,Sl=new zt,wl=new zt,bl=new zt,Br=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qi.subVectors(t,e),s.cross(Qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qi.subVectors(s,e),rn.subVectors(i,e),vl.subVectors(t,e);let a=Qi.dot(Qi),o=Qi.dot(rn),l=Qi.dot(vl),c=rn.dot(rn),h=rn.dot(vl),A=a*c-o*o;if(A===0)return r.set(0,0,0),null;let d=1/A,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,an.x),l.addScaledVector(a,an.y),l.addScaledVector(o,an.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Sl.setScalar(0),wl.setScalar(0),bl.setScalar(0),Sl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,i),bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(wl,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(t,e,i,s){return Qi.subVectors(i,e),rn.subVectors(t,e),Qi.cross(rn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qi.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Qi.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,i),bs.subVectors(r,i),xl.subVectors(t,i);let l=ws.dot(xl),c=bs.dot(xl);if(l<=0&&c<=0)return e.copy(i);Bl.subVectors(t,s);let h=ws.dot(Bl),A=bs.dot(Bl);if(h>=0&&A<=h)return e.copy(s);let d=l*A-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ws,a);Ml.subVectors(t,r);let f=ws.dot(Ml),m=bs.dot(Ml);if(m>=0&&f<=m)return e.copy(r);let g=f*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(bs,o);let u=h*m-f*A;if(u<=0&&A-h>=0&&f-m>=0)return mh.subVectors(r,s),o=(A-h)/(A-h+(f-m)),e.copy(s).addScaledVector(mh,o);let p=1/(u+g+d);return a=g*p,o=d*p,e.copy(i).addScaledVector(ws,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gr),la.subVectors(this.max,gr),Ts.subVectors(t.a,gr),Rs.subVectors(t.b,gr),Ds.subVectors(t.c,gr),!Tl(nf,Ts,Rs,Ds,la)))return!1;Mn.subVectors(Rs,Ts),Sn.subVectors(Ds,Rs),Xn.subVectors(Ts,Ds);let e=[0,-Mn.z,Mn.y,0,-Sn.z,Sn.y,0,-Xn.z,Xn.y,Mn.z,0,-Mn.x,Sn.z,0,-Sn.x,Xn.z,0,-Xn.x,-Mn.y,Mn.x,0,-Sn.y,Sn.x,0,-Xn.y,Xn.x,0];return Tl(e,Ts,Rs,Ds,la)?(ca.crossVectors(Mn,Sn),e=[ca.x,ca.y,ca.z],Tl(e,Ts,Rs,Ds,la)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},on=[new k,new k,new k,new k,new k,new k,new k,new k],Li=new k,oa=new Tn,Ts=new k,Rs=new k,Ds=new k,Mn=new k,Sn=new k,Xn=new k,gr=new k,la=new k,ca=new k,Zn=new k,nf=[1,0,0,0,1,0,0,0,1];Le=new k,ha=new Ot,sf=0,ne=class extends Wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ac,this.updateRanges=[],this.gpuType=Fe,this.version=0,this._normalizationScale=t!==void 0?wo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uA(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dA(t,this.array)}},Mr=class extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Sr=class extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ie=class extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},rf=new Tn,mr=new k,Rl=new k,Rn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Rl)),this.expandByPoint(mr.copy(t.center).sub(Rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},af=0,Ci=new se,Dl=new Ji,Qs=new k,Ai=new Tn,Ir=new Tn,Hi=new k,Aa=new k,ua=new k,Me=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hd(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,i){return Ci.makeTranslation(t,e,i),this.applyMatrix4(Ci),this}scale(t,e,i){return Ci.makeScale(t,e,i),this.applyMatrix4(Ci),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Aa.addVectors(this.boundingBox.min,Ai.min),ua.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Aa.addVectors(Ai.min,Ir.min),ua.addVectors(Ai.max,Ir.max),Ai.expandByPoint(Aa),Ai.expandByPoint(ua)):(Ai.expandByPoint(Ir.min),Ai.expandByPoint(Ir.max))}Ai.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Hi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Hi.fromBufferAttribute(o,c),l&&(Qs.fromBufferAttribute(t,c),Hi.add(Qs)),s=Math.max(s,i.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new k,l[D]=new k;let h=new k,A=new k,d=new k,f=new Ot,m=new Ot,g=new Ot,u=new k,p=new k;function E(D,S,R){c[D]=c[S]=c[R]=1,h.fromBufferAttribute(i,D),A.fromBufferAttribute(i,S),d.fromBufferAttribute(i,R),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,R),A.sub(h),d.sub(h),m.sub(f),g.sub(f);let w=1/(m.x*g.y-g.x*m.y);isFinite(w)&&(u.copy(A).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(w),p.copy(d).multiplyScalar(m.x).addScaledVector(A,-g.x).multiplyScalar(w),o[D].add(u),o[S].add(u),o[R].add(u),l[D].add(p),l[S].add(p),l[R].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,S=y.length;D<S;++D){let R=y[D],w=R.start,b=R.count;for(let Q=w,F=Math.min(t.count,w+b);Q<F;Q+=3)E(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let _=new k,v=new k,C=new k,I=new k;function x(D){C.fromBufferAttribute(s,D),I.copy(C);let S=o[D];_.copy(S),_.sub(C.multiplyScalar(C.dot(S))).normalize(),_.lengthSq()===0&&(Math.abs(I.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(I,_).normalize()),v.crossVectors(I,S);let w=v.dot(l[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,w)}for(let D=0,S=i.count;D<S;++D)c[D]&&x(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,A=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),u=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,u),h.subVectors(a,r),A.subVectors(s,r),h.cross(A),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,u),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),A.subVectors(s,r),h.cross(A),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,A=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let g=0,u=l.length;g<u;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new ne(d,h,A)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,A=c.length;h<A;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let A=0,d=c.length;A<d;A++){let f=c[A];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],A=r[c];for(let d=0,f=A.length;d<f;d++)h.push(A[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let A=a[c];this.addGroup(A.start,A.count,A.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ac,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ih(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ih(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};ni=new k,Vs=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?wo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uA(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dA(t,this.data.array)}},Ql=new k,of=new k,lf=new Ft,Ni=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ql.subVectors(i,e).cross(of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lf.getNormalMatrix(t),s=this.coplanarPoint(Ql).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cf=0,ts=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Js,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=as,this.blendEquation=dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ni().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ln=new k,Ll=new k,da=new k,fa=new k,Va=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ll.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(Ll);let r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),h=Math.abs(1-a*a),A,d,f,m;if(h>0)if(A=a*l-o,d=a*o-l,m=r*h,A>=0)if(d>=-m)if(d<=m){let g=1/h;A*=g,d*=g,f=A*(A+a*d+2*o)+d*(a*A+d+2*l)+c}else d=r,A=Math.max(0,-(a*d+o)),f=-A*A+d*(d+2*l)+c;else d=-r,A=Math.max(0,-(a*d+o)),f=-A*A+d*(d+2*l)+c;else d<=-m?(A=Math.max(0,-(-a*r+o)),d=A>0?-r:Math.min(Math.max(-r,-l),r),f=-A*A+d*(d+2*l)+c):d<=m?(A=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(A=Math.max(0,-(a*r+o)),d=A>0?r:Math.min(Math.max(-r,-l),r),f=-A*A+d*(d+2*l)+c);else d=a>0?-r:r,A=Math.max(0,-(a*d+o)),f=-A*A+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,A),s&&s.copy(Ll).addScaledVector(da,d),f}intersectSphere(t,e){if(t.radius<0)return null;ln.subVectors(t.center,this.origin);let i=ln.dot(this.direction),s=ln.dot(ln)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,A=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),A>=0?(o=(t.min.z-d.z)*A,l=(t.max.z-d.z)*A):(o=(t.max.z-d.z)*A,l=(t.min.z-d.z)*A),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,A=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,g=e.y-a.y,u=e.z-a.z,p=i.x-a.x,E=i.y-a.y,y=i.z-a.z,_=Math.abs(l),v=Math.abs(c),C=Math.abs(h),I,x,D,S,R,w,b,Q,F,H,U,z;if(_>=v&&_>=C?(D=l,w=A,F=m,z=p,l>=0?(I=c,x=h,S=d,R=f,b=g,Q=u,H=E,U=y):(I=h,x=c,S=f,R=d,b=u,Q=g,H=y,U=E)):v>=C?(D=c,w=d,F=g,z=E,c>=0?(I=h,x=l,S=f,R=A,b=u,Q=m,H=y,U=p):(I=l,x=h,S=A,R=f,b=m,Q=u,H=p,U=y)):(D=h,w=f,F=u,z=y,h>=0?(I=l,x=c,S=A,R=d,b=m,Q=g,H=p,U=E):(I=c,x=l,S=d,R=A,b=g,Q=m,H=E,U=p)),D===0)return null;let G=I/D,Y=x/D,X=1/D,rt=S-G*w,Bt=R-Y*w,J=b-G*F,lt=Q-Y*F,Ct=H-G*z,wt=U-Y*z,mt=Ct*lt-wt*J,Pt=rt*wt-Bt*Ct,Be=J*Bt-lt*rt;if(s){if(mt<0||Pt<0||Be<0)return null}else if((mt<0||Pt<0||Be<0)&&(mt>0||Pt>0||Be>0))return null;let bt=mt+Pt+Be;if(bt===0)return null;let ae=X*(mt*w+Pt*F+Be*z);return(bt>0?ae<0:ae>0)?null:this.at(ae/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ka=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Eh=new se,jn=new Va,pa=new Rn,Ch=new k,ga=new k,ma=new k,Ia=new k,_h=new k,yh=new k,vh=new k,Ea=new Ot,Ca=new Ot,_a=new Ot,Nl=new zt,ya=new zt,xh=new k,va=new k,Xt=class extends Ji{constructor(t=new Me,e=new Ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ya.setScalar(0);for(let c=0,h=a.length;c<h;c++){let A=l[c];A!==0&&(Nl.fromBufferAttribute(a[c],e),o?ya.addScaledVector(Nl,A):ya.addScaledVector(Nl.sub(i),A))}i.add(ya)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(pa.containsPoint(jn.origin)===!1&&(jn.intersectSphere(pa,Ch)===null||jn.origin.distanceToSquared(Ch)>(t.far-t.near)**2))&&(Eh.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Eh),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,A=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let u=d[m],p=a[u.materialIndex],E=Math.max(u.start,f.start),y=Math.min(o.count,Math.min(u.start+u.count,f.start+f.count));for(let _=E,v=y;_<v;_+=3){let C=o.getX(_),I=o.getX(_+1),x=o.getX(_+2);s=xa(this,p,t,i,c,h,A,C,I,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let u=m,p=g;u<p;u+=3){let E=o.getX(u),y=o.getX(u+1),_=o.getX(u+2);s=xa(this,a,t,i,c,h,A,E,y,_),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let u=d[m],p=a[u.materialIndex],E=Math.max(u.start,f.start),y=Math.min(l.count,Math.min(u.start+u.count,f.start+f.count));for(let _=E,v=y;_<v;_+=3){let C=_,I=_+1,x=_+2;s=xa(this,p,t,i,c,h,A,C,I,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let u=m,p=g;u<p;u+=3){let E=u,y=u+1,_=u+2;s=xa(this,a,t,i,c,h,A,E,y,_),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};yi=class extends je{constructor(t=null,e=1,i=1,s,r,a,o,l,c=jt,h=jt,A,d){super(null,a,o,l,c,h,s,r,A,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$e=class extends ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$n=new Rn,Af=new Ot(.5,.5),Ba=new k,es=class{constructor(t=new Ni,e=new Ni,i=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],A=r[5],d=r[6],f=r[7],m=r[8],g=r[9],u=r[10],p=r[11],E=r[12],y=r[13],_=r[14],v=r[15];if(s[0].setComponents(c-a,f-h,p-m,v-E).normalize(),s[1].setComponents(c+a,f+h,p+m,v+E).normalize(),s[2].setComponents(c+o,f+A,p+g,v+y).normalize(),s[3].setComponents(c-o,f-A,p-g,v-y).normalize(),i)s[4].setComponents(l,d,u,_).normalize(),s[5].setComponents(c-l,f-d,p-u,v-_).normalize();else if(s[4].setComponents(c-l,f-d,p-u,v-_).normalize(),e===_i)s[5].setComponents(c+l,f+d,p+u,v+_).normalize();else if(e===Cr)s[5].setComponents(l,d,u,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){$n.center.set(0,0,0);let e=Af.distanceTo(t.center);return $n.radius=.7071067811865476+e,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bh=new se,Ya=class n{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new es),i[s].setFromProjectionMatrix(Bh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Dn=class extends je{constructor(t=[],e,i,s,r,a,o,l,c,h,A,d){super(null,a,o,l,c,h,s,r,A,d),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},br=class extends Dn{constructor(t,e,i,s,r,a){super(t,e,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=ui,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ks=class extends Dn{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,Zi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Tr=class extends je{constructor(t=[],e=Zi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rr=class extends je{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ui=class extends je{constructor(t,e,i=fi,s,r,a,o=jt,l=jt,c,h=Yi,A=1){if(h!==Yi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:A};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Dr=class extends Ui{constructor(t,e=fi,i=Zi,s,r,a=jt,o=jt,l,c=Yi){let h={width:t,height:t,depth:1},A=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=A,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pi=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],A=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(A,2));function m(g,u,p,E,y,_,v,C,I,x,D){let S=_/I,R=v/x,w=_/2,b=v/2,Q=C/2,F=I+1,H=x+1,U=0,z=0,G=new k;for(let Y=0;Y<H;Y++){let X=Y*R-b;for(let rt=0;rt<F;rt++){let Bt=rt*S-w;G[g]=Bt*E,G[u]=X*y,G[p]=Q,c.push(G.x,G.y,G.z),G[g]=0,G[u]=0,G[p]=C>0?1:-1,h.push(G.x,G.y,G.z),A.push(rt/I),A.push(1-Y/x),U+=1}}for(let Y=0;Y<x;Y++)for(let X=0;X<I;X++){let rt=d+X+F*Y,Bt=d+X+F*(Y+1),J=d+(X+1)+F*(Y+1),lt=d+(X+1)+F*Y;l.push(rt,Bt,lt),l.push(Bt,J,lt),z+=6}o.addGroup(f,z,D),f+=z,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ys=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],A=[],d=[],f=[],m=0,g=[],u=i/2,p=0;E(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ie(A,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(f,2));function E(){let _=new k,v=new k,C=0,I=(e-t)/i;for(let x=0;x<=r;x++){let D=[],S=x/r,R=S*(e-t)+t;for(let w=0;w<=s;w++){let b=w/s,Q=b*l+o,F=Math.sin(Q),H=Math.cos(Q);v.x=R*F,v.y=-S*i+u,v.z=R*H,A.push(v.x,v.y,v.z),_.set(F,I,H).normalize(),d.push(_.x,_.y,_.z),f.push(b,1-S),D.push(m++)}g.push(D)}for(let x=0;x<s;x++)for(let D=0;D<r;D++){let S=g[D][x],R=g[D+1][x],w=g[D+1][x+1],b=g[D][x+1];(t>0||D!==0)&&(h.push(S,R,b),C+=3),(e>0||D!==r-1)&&(h.push(R,w,b),C+=3)}c.addGroup(p,C,0),p+=C}function y(_){let v=m,C=new Ot,I=new k,x=0,D=_===!0?t:e,S=_===!0?1:-1;for(let w=1;w<=s;w++)A.push(0,u*S,0),d.push(0,S,0),f.push(.5,.5),m++;let R=m;for(let w=0;w<=s;w++){let Q=w/s*l+o,F=Math.cos(Q),H=Math.sin(Q);I.x=D*H,I.y=u*S,I.z=D*F,A.push(I.x,I.y,I.z),d.push(0,S,0),C.x=F*.5+.5,C.y=H*.5*S+.5,f.push(C.x,C.y),m++}for(let w=0;w<s;w++){let b=v+w,Q=R+w;_===!0?h.push(Q,Q+1,b):h.push(Q+1,Q,b),x+=3}c.addGroup(p,x,_===!0?1:2),p+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lr=class n extends Ys{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,A=t/o,d=e/l,f=[],m=[],g=[],u=[];for(let p=0;p<h;p++){let E=p*d-a;for(let y=0;y<c;y++){let _=y*A-r;m.push(_,-E,0),g.push(0,0,1),u.push(y/o),u.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let y=E+c*p,_=E+c*(p+1),v=E+1+c*(p+1),C=E+1+c*p;f.push(y,_,C),f.push(_,v,C)}this.setIndex(f),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Nr=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],A=new k,d=new k,f=[],m=[],g=[],u=[];for(let p=0;p<=i;p++){let E=[],y=p/i,_=a+y*o,v=t*Math.cos(_),C=Math.sqrt(t*t-v*v),I=0;p===0&&a===0?I=.5/e:p===i&&l===Math.PI&&(I=-.5/e);for(let x=0;x<=e;x++){let D=x/e,S=s+D*r;A.x=-C*Math.cos(S),A.y=v,A.z=C*Math.sin(S),m.push(A.x,A.y,A.z),d.copy(A).normalize(),g.push(d.x,d.y,d.z),u.push(D+I,1-y),E.push(c++)}h.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){let y=h[p][E+1],_=h[p][E],v=h[p+1][E],C=h[p+1][E+1];(p!==0||a>0)&&f.push(y,_,C),(p!==i-1||l<Math.PI)&&f.push(_,v,C)}this.setIndex(f),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Fr=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],A=[],d=new k,f=new k,m=new k;for(let g=0;g<=i;g++){let u=a+g/i*o;for(let p=0;p<=s;p++){let E=p/s*r;f.x=(t+e*Math.cos(u))*Math.cos(E),f.y=(t+e*Math.cos(u))*Math.sin(E),f.z=e*Math.sin(u),c.push(f.x,f.y,f.z),d.x=t*Math.cos(E),d.y=t*Math.sin(E),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),A.push(p/s),A.push(g/i)}}for(let g=1;g<=i;g++)for(let u=1;u<=s;u++){let p=(s+1)*g+u-1,E=(s+1)*(g-1)+u-1,y=(s+1)*(g-1)+u,_=(s+1)*g+u;l.push(p,E,_),l.push(E,y,_)}this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};pA={clone:gs,merge:ei},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,re=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qa=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Qn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends Qn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=t,o=2*e-i;break;case Ol:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pl:a=t,l=2*i-e;break;case Ol:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,A=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),g=m*m,u=g*m,p=-d*u+2*d*g-d*m,E=(1+d)*u+(-1.5-2*d)*g+(-.5+d)*m+1,y=(-1-f)*u+(1.5+f)*g+.5*m,_=f*u-f*g;for(let v=0;v!==o;++v)r[v]=p*a[h+v]+E*a[c+v]+y*a[l+v]+_*a[A+v];return r}},Za=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),A=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*A+a[l+d]*h;return r}},ja=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$a=class extends Qn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,A=this.outTangents;if(!h||!A){let m=(i-e)/(s-e),g=1-m;for(let u=0;u!==o;++u)r[u]=a[c+u]*g+a[l+u]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let g=a[c+m],u=a[l+m],p=f*d+m*2,E=A[p],y=A[p+1],_=t*d+m*2,v=h[_],C=h[_+1],I=gf(i,e,E,v,s);r[m]=gA(I,g,y,C,u)}return r}};di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ma(t.settings)&&(i.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $a(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case Fl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ma(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ma(this.settings)&&(wh(this.settings.inTangents,t),wh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Vd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let A=o*i,d=A-i,f=A+i;for(let m=0;m!==i;++m){let g=e[A+m];if(g!==e[d+m]||g!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let A=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[A+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=ka;Ln=class extends di{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=Er;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;to=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};to.prototype.ValueTypeName="color";eo=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};eo.prototype.ValueTypeName="number";io=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ur=class extends di{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;Nn=class extends di{constructor(t,e,i){super(t,e,i)}};Nn.prototype.ValueTypeName="string";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=Er;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;no=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};no.prototype.ValueTypeName="vector";kl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(bh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!bh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};so=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,A){return c.push(h,A),this},this.removeHandler=function(h){let A=c.indexOf(h);return A!==-1&&c.splice(A,2),this},this.getHandler=function(h){for(let A=0,d=c.length;A<d;A+=2){let f=c[A],m=c[A+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mA=new so,is=class{constructor(t){this.manager=t!==void 0?t:mA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";cn={},Gl=class extends Error{constructor(t,e){super(t),this.response=e}},ns=class extends is{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=kl.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(cn[t]!==void 0){cn[t].push({onLoad:e,onProgress:i,onError:s});return}cn[t]=[],cn[t].push({onLoad:e,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Qt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=cn[t],A=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,g=0,u=new ReadableStream({start(p){E();function E(){A.read().then(({done:y,value:_})=>{if(y)p.close();else{g+=_.byteLength;let v=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:f});for(let C=0,I=h.length;C<I;C++){let x=h[C];x.onProgress&&x.onProgress(v)}p.enqueue(_),E()}},y=>{p.error(y)})}}});return new Response(u)}else throw new Gl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let A=/charset="?([^;"\s]*)"?/i.exec(o),d=A&&A[1]?A[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{kl.add(`file:${t}`,c);let h=cn[t];delete cn[t];for(let A=0,d=h.length;A<d;A++){let f=h[A];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=cn[t];if(h===void 0)throw this.manager.itemError(t),c;delete cn[t];for(let A=0,d=h.length;A<d;A++){let f=h[A];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Sa=new k,wa=new ai,zi=new k,ss=class extends Ji{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,wa,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,wa,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Sa,wa,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,wa,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wn=new k,Th=new Ot,Rh=new Ot,Ye=class extends ss{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wn.x,wn.y).multiplyScalar(-t/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wn.x,wn.y).multiplyScalar(-t/wn.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Rh),e.subVectors(Rh,Th)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=class extends ss{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vi=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ns=-90,Fs=1,Fn=class extends Ji{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(Ns,Fs,t,e);s.layers=this.layers,this.add(s);let r=new Ye(Ns,Fs,t,e);r.layers=this.layers,this.add(r);let a=new Ye(Ns,Fs,t,e);a.layers=this.layers,this.add(a);let o=new Ye(Ns,Fs,t,e);o.layers=this.layers,this.add(o);let l=new Ye(Ns,Fs,t,e);l.layers=this.layers,this.add(l);let c=new Ye(Ns,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,A=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(A,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ro=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},dc="\\[\\]\\.:\\/",mf=new RegExp("["+dc+"]","g"),fc="[^"+dc+"]",If="[^"+dc.replace("\\.","")+"]",Ef=/((?:WC+[\/:])*)/.source.replace("WC",fc),Cf=/(WCOD+)?/.source.replace("WCOD",If),_f=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),vf=new RegExp("^"+Ef+Cf+_f+yf+"$"),xf=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],Hl=class{constructor(t,e,i){let s=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mf,"")}static parseTrackName(t){let e=vf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(i)||ba.includes(e.objectIndex)||ba.includes(s)||ba.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Hl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];eE=new Float32Array(1),zl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function OA(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Sf(n){let t=new WeakMap;function e(l,c){let h=l.array,A=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,A),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let A=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,A);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let g=d[f],u=d[m];u.start<=g.start+g.count+1?g.count=Math.max(g.count,u.start+u.count-g.start):(++f,d[f]=u)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){let u=d[m];n.bufferSubData(h,u.start*A.BYTES_PER_ELEMENT,A,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let A=t.get(l);(!A||A.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Do(n,t,e){return new ms(n,{minFilter:Te,generateMipmaps:t,type:fe,colorSpace:An,depthBuffer:e})}function cr(n,t,e){return new re({name:n,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:We,blending:rs,depthTest:!1,depthWrite:!1})}function IA(n){return cr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function EA(n){return cr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function cm(){return cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Am(n,t,e,i,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,A=0,d=null,f=new WeakMap,m=null;function g(v){let C=v.isScene===!0?v.background:null;if(C&&C.isTexture){let I=C.mapping;(I===Zi||I===Pn||I===Or||I===kr)&&v.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=u(v):C=t.get(C)}return C}function u(v){let C=v.background,I=f.get(v);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},f.set(v,I));let x=v.backgroundBlurriness;if(I.texture!==C||I.version!==C.pmremVersion||I.blurriness!==x){let D=C.image;if(!(D&&(C.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Ec(n)),I.renderTarget=m.fromTexture(C,x,I.renderTarget),I.texture!==C&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),C.addEventListener("dispose",I.onTextureDispose),I.texture=C),I.version=C.pmremVersion,I.blurriness=x}return I.renderTarget.texture}function p(v){let C=!1,I=g(v);I===null?y(a,o):I&&I.isColor&&(y(I,1),C=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(v,C){let I=g(C);I&&I.isCubeTexture?(c===void 0&&(c=new Xt(new Pi(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:gs(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,D,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=I,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(C.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kA),c.material.toneMapped=Yt.getTransfer(I.colorSpace)!==ie,(h!==I||A!==I.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=I,A=I.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Xt(new Xi(2,2),new re({name:"BackgroundMaterial",uniforms:gs(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(I.colorSpace)!==ie,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||A!==I.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=I,A=I.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function y(v,C){v.getRGB(bo,uc(n)),e.buffers.color.setClear(bo.r,bo.g,bo.b,C,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(v,C=1){a.set(v),o=C,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,y(a,o)},render:p,addToRenderList:E,dispose:_}}function um(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,w,b,Q,F){let H=!1,U=A(R,Q,b,w);r!==U&&(r=U,c(r.object)),H=f(R,Q,b,F),H&&m(R,Q,b,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(R,w,b,Q),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function A(R,w,b,Q){let F=Q.wireframe===!0,H=i[w.id];H===void 0&&(H={},i[w.id]=H);let U=R.isInstancedMesh===!0?R.id:0,z=H[U];z===void 0&&(z={},H[U]=z);let G=z[b.id];G===void 0&&(G={},z[b.id]=G);let Y=G[F];return Y===void 0&&(Y=d(l()),G[F]=Y),Y}function d(R){let w=[],b=[],Q=[];for(let F=0;F<e;F++)w[F]=0,b[F]=0,Q[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:b,attributeDivisors:Q,object:R,attributes:{},index:null}}function f(R,w,b,Q){let F=r.attributes,H=w.attributes,U=0,z=b.getAttributes();for(let G in z)if(z[G].location>=0){let X=F[G],rt=H[G];if(rt===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor)),X===void 0||X.attribute!==rt||rt&&X.data!==rt.data)return!0;U++}return r.attributesNum!==U||r.index!==Q}function m(R,w,b,Q){let F={},H=w.attributes,U=0,z=b.getAttributes();for(let G in z)if(z[G].location>=0){let X=H[G];X===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(X=R.instanceColor));let rt={};rt.attribute=X,X&&X.data&&(rt.data=X.data),F[G]=rt,U++}r.attributes=F,r.attributesNum=U,r.index=Q}function g(){let R=r.newAttributes;for(let w=0,b=R.length;w<b;w++)R[w]=0}function u(R){p(R,0)}function p(R,w){let b=r.newAttributes,Q=r.enabledAttributes,F=r.attributeDivisors;b[R]=1,Q[R]===0&&(n.enableVertexAttribArray(R),Q[R]=1),F[R]!==w&&(n.vertexAttribDivisor(R,w),F[R]=w)}function E(){let R=r.newAttributes,w=r.enabledAttributes;for(let b=0,Q=w.length;b<Q;b++)w[b]!==R[b]&&(n.disableVertexAttribArray(b),w[b]=0)}function y(R,w,b,Q,F,H,U){U===!0?n.vertexAttribIPointer(R,w,b,F,H):n.vertexAttribPointer(R,w,b,Q,F,H)}function _(R,w,b,Q){g();let F=Q.attributes,H=b.getAttributes(),U=w.defaultAttributeValues;for(let z in H){let G=H[z];if(G.location>=0){let Y=F[z];if(Y===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){let X=Y.normalized,rt=Y.itemSize,Bt=t.get(Y);if(Bt===void 0)continue;let J=Bt.buffer,lt=Bt.type,Ct=Bt.bytesPerElement,wt=lt===n.INT||lt===n.UNSIGNED_INT||Y.gpuType===ao;if(Y.isInterleavedBufferAttribute){let mt=Y.data,Pt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Be=Y.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let bt=0;bt<G.locationSize;bt++)p(G.location+bt,mt.meshPerAttribute);R.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let bt=0;bt<G.locationSize;bt++)u(G.location+bt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let bt=0;bt<G.locationSize;bt++)y(G.location+bt,rt/G.locationSize,lt,X,Pt*Ct,(Be+rt/G.locationSize*bt)*Ct,wt)}else{if(Y.isInstancedBufferAttribute){for(let mt=0;mt<G.locationSize;mt++)p(G.location+mt,Y.meshPerAttribute);R.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let mt=0;mt<G.locationSize;mt++)u(G.location+mt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let mt=0;mt<G.locationSize;mt++)y(G.location+mt,rt/G.locationSize,lt,X,rt*Ct,rt/G.locationSize*mt*Ct,wt)}}else if(U!==void 0){let X=U[z];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(G.location,X);break;case 3:n.vertexAttrib3fv(G.location,X);break;case 4:n.vertexAttrib4fv(G.location,X);break;default:n.vertexAttrib1fv(G.location,X)}}}}E()}function v(){D();for(let R in i){let w=i[R];for(let b in w){let Q=w[b];for(let F in Q){let H=Q[F];for(let U in H)h(H[U].object),delete H[U];delete Q[F]}}delete i[R]}}function C(R){if(i[R.id]===void 0)return;let w=i[R.id];for(let b in w){let Q=w[b];for(let F in Q){let H=Q[F];for(let U in H)h(H[U].object),delete H[U];delete Q[F]}}delete i[R.id]}function I(R){for(let w in i){let b=i[w];for(let Q in b){let F=b[Q];if(F[R.id]===void 0)continue;let H=F[R.id];for(let U in H)h(H[U].object),delete H[U];delete F[R.id]}}}function x(R){for(let w in i){let b=i[w],Q=R.isInstancedMesh===!0?R.id:0,F=b[Q];if(F!==void 0){for(let H in F){let U=F[H];for(let z in U)h(U[z].object),delete U[z];delete F[H]}delete b[Q],Object.keys(b).length===0&&delete i[w]}}}function D(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:C,releaseStatesOfObject:x,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:u,disableUnusedAttributes:E}}function dm(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==xe&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let x=I===fe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Lt&&I!==Fe&&!x&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let A=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&A===!1;e.reversedDepthBuffer===!0&&A===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&A===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:A,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:_,maxSamples:v,samples:C}}function pm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ni,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(A,d){let f=A.length!==0||d||i!==0||s;return s=d,i=A.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,d){e=h(A,d,0)},this.setState=function(A,d,f){let m=A.clippingPlanes,g=A.clipIntersection,u=A.clipShadows,p=n.get(A);if(!s||m===null||m.length===0||r&&!u)r?h(null):c();else{let E=r?0:i,y=E*4,_=p.clippingState||null;l.value=_,_=h(m,d,y,f);for(let v=0;v!==y;++v)_[v]=e[v];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(A,d,f,m){let g=A!==null?A.length:0,u=null;if(g!==0){if(u=l.value,m!==!0||u===null){let p=f+g*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(u===null||u.length<p)&&(u=new Float32Array(p));for(let y=0,_=f;y!==g;++y,_+=4)a.copy(A[y]).applyMatrix4(E,o),a.normal.toArray(u,_),u[_+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,u}}function _m(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${GA}u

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
	`)}function ym(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:HA}},`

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
	`)}function vm(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mm}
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
	`)}function xm(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Or||f===kr)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let g=new ms(m.height);return g.fromEquirectangularTexture(n,d),t.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Or||f===kr,g=f===Zi||f===Pn;if(m||g){let u=e.get(d),p=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Qo(n)),u=m?i.fromEquirectangular(d,u):i.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),u.texture;if(u!==void 0)return u.texture;{let E=d.image;return m&&E&&E.height>0||g&&E&&l(E)?(i===null&&(i=new Qo(n)),u=m?i.fromEquirectangular(d):i.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function o(d,f){return f===Or?d.mapping=Zi:f===kr&&(d.mapping=Pn),d}function l(d){let f=0,m=6;for(let g=0;g<m;g++)d[g]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function A(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:A}}function Bm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Vi("WebGLRenderer: "+i+" extension not supported."),s}}}function Mm(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let u in m.attributes)t.remove(m.attributes[u]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(m){let g=m.attributes;for(let u in g)t.update(g[u],n.ARRAY_BUFFER)}function A(m){let g=m.index,u=m.attributes.position,p=0;if(u===void 0)return;let E=g!==null?g.count:u.count-1,y=u.count>=65535?Sr:Mr,_=new y(Math.ceil(E/3)*6,1),v=_.array;if(g!==null){let I=g.array;p=g.version;for(let x=0,D=0;x<E;x+=3){let S=I[x+0],R=I[x+1],w=I[x+2];v[D++]=S,v[D++]=R,v[D++]=R,v[D++]=w,v[D++]=w,v[D++]=S}}else{p=u.version;for(let I=0,x=0;I<E;I+=3){let D=I+0,S=I+1,R=I+2;v[x++]=D,v[x++]=S,v[x++]=S,v[x++]=R,v[x++]=R,v[x++]=D}}_.version=p;let C=r.get(m);C&&t.remove(C),r.set(m,_)}function d(m){let g=r.get(m);if(g){let u=m.index;u!==null&&g.version<u.version&&A(m)}else A(m);return r.get(m)}function f(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Sm(n,t,e){let i;function s(A){i=A}let r,a;function o(A){r=A.type,a=A.bytesPerElement}function l(A,d){n.drawElements(i,d,r,A*a),e.update(d,i,1)}function c(A,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,A*a,f),e.update(d,i,f))}function h(A,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,A,0,f);let g=0;for(let u=0;u<f;u++)g+=d[u];e.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function bm(n,t,e){let i=new WeakMap,s=new zt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,A=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==A){let D=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let _=o.attributes.position.count*y,v=1;_>t.maxTextureSize&&(v=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*v*4*A),I=new Hs(C,_,v,A);I.type=Fe,I.needsUpdate=!0;let x=y*4;for(let S=0;S<A;S++){let R=u[S],w=p[S],b=E[S],Q=_*v*4*S;for(let F=0;F<R.count;F++){let H=F*x;f===!0&&(s.fromBufferAttribute(R,F),C[Q+H+0]=s.x,C[Q+H+1]=s.y,C[Q+H+2]=s.z,C[Q+H+3]=0),m===!0&&(s.fromBufferAttribute(w,F),C[Q+H+4]=s.x,C[Q+H+5]=s.y,C[Q+H+6]=s.z,C[Q+H+7]=0),g===!0&&(s.fromBufferAttribute(b,F),C[Q+H+8]=s.x,C[Q+H+9]=s.y,C[Q+H+10]=s.z,C[Q+H+11]=b.itemSize===4?s.w:1)}}d={count:A,texture:I,size:new Ot(_,v)},i.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Tm(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,A=c.geometry,d=t.get(c,A);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Dm(n,t,e,i,s,r){let a=new Ne(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Me;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let A=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xt(h,A),f=new Ws(-1,1,1,-1,0,1),m=null,g=null,u=!1,p,E=null,y=[],_=!1,v=performance.now();this.setSize=function(C,I){a.setSize(C,I),o!==null&&o.setSize(C,I),l!==null&&l.setSize(C,I);for(let x=0;x<y.length;x++){let D=y[x];D.setSize&&D.setSize(C,I)}},this.setEffects=function(C){y=C,_=y.length>0&&y[0].isRenderPass===!0;let I=a.width,x=a.height;y.length>0&&o===null&&(o=new Ne(I,x,{type:fe,depthBuffer:!1,stencilBuffer:!1}),l=new Ne(I,x,{type:fe,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&y.some(S=>S.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ui(I,x),r===!0&&(c.format=ji,c.type=os)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let S=0;S<y.length;S++){let R=y[S];R.setSize&&R.setSize(I,x),D&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(C,I){if(u||C.toneMapping===Bi&&y.length===0)return!1;if(E=I,I!==null){let x=I.width,D=I.height;(a.width!==x||a.height!==D)&&this.setSize(x,D)}return _===!1&&C.setRenderTarget(a),p=C.toneMapping,C.toneMapping=Bi,!0},this.hasRenderPass=function(){return _},this.end=function(C){C.toneMapping=p,u=!0;let I=performance.now(),x=(I-v)/1e3;v=I;let D=a,S=o;for(let R=0;R<y.length;R++){let w=y[R];w.enabled!==!1&&(w.render(C,S,D,x),w.needsSwap!==!1&&(D=S,S=S===o?l:o))}if(m!==C.outputColorSpace||g!==C.toneMapping){m=C.outputColorSpace,g=C.toneMapping,A.defines={},Yt.getTransfer(m)===ie&&(A.defines.SRGB_TRANSFER="");let R=Rm[g];R&&(A.defines[R]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=D.texture,C.setRenderTarget(E),C.render(d,f),E=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),A.dispose()}}function hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yA[s];if(r===void 0&&(r=new Float32Array(s),yA[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function No(n,t){let e=vA[t];e===void 0&&(e=new Int32Array(t),vA[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function Nm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function Fm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function Um(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,i))return;MA.set(i),n.uniformMatrix2fv(this.addr,!1,MA),Ge(e,i)}}function Pm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,i))return;BA.set(i),n.uniformMatrix3fv(this.addr,!1,BA),Ge(e,i)}}function Om(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,i))return;xA.set(i),n.uniformMatrix4fv(this.addr,!1,xA),Ge(e,i)}}function km(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function Hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function zm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function Vm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Km(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function Ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function Wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function Fo(n){return n.version===0&&(n.compareFunction=hc,n.needsUpdate=!0),n}function qm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Fo(VA):r=zA,e.setTexture2D(t||r,s)}function Jm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||WA,s)}function Xm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Fo(KA):r=qA,e.setTextureCube(t||r,s)}function Zm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||YA,s)}function jm(n){switch(n){case 5126:return Qm;case 35664:return Lm;case 35665:return Nm;case 35666:return Fm;case 35674:return Um;case 35675:return Pm;case 35676:return Om;case 5124:case 35670:return km;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return zm;case 5125:return Vm;case 36294:return Km;case 36295:return Ym;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Zm}}function $m(n,t){n.uniform1fv(this.addr,t)}function t0(n,t){let e=hr(t,this.size,2);n.uniform2fv(this.addr,e)}function e0(n,t){let e=hr(t,this.size,3);n.uniform3fv(this.addr,e)}function i0(n,t){let e=hr(t,this.size,4);n.uniform4fv(this.addr,e)}function n0(n,t){let e=hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function s0(n,t){let e=hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function r0(n,t){let e=hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function a0(n,t){n.uniform1iv(this.addr,t)}function o0(n,t){n.uniform2iv(this.addr,t)}function l0(n,t){n.uniform3iv(this.addr,t)}function c0(n,t){n.uniform4iv(this.addr,t)}function h0(n,t){n.uniform1uiv(this.addr,t)}function A0(n,t){n.uniform2uiv(this.addr,t)}function u0(n,t){n.uniform3uiv(this.addr,t)}function d0(n,t){n.uniform4uiv(this.addr,t)}function f0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Fo(VA):a=zA;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function p0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||WA,r[a])}function g0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Fo(KA):a=qA;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function m0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||YA,r[a])}function I0(n){switch(n){case 5126:return $m;case 35664:return t0;case 35665:return e0;case 35666:return i0;case 35674:return n0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return A0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return m0}}function SA(n,t){n.seq.push(t),n.map[t.id]=t}function E0(n,t,e){let i=n.name,s=i.length;for(mc.lastIndex=0;;){let r=mc.exec(i),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){SA(e,c===void 0?new Cc(o,n,t):new _c(o,n,t));break}else{let A=e.map[o];A===void 0&&(A=new yc(o),SA(e,A)),e=A}}}function wA(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function y0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function v0(n){Yt._getMatrix(bA,Yt.workingColorSpace,n);let t=`mat3( ${bA.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(n)){case Os:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function TA(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y0(n.getShaderSource(t),o)}else return r}function x0(n,t){let e=v0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function M0(n,t){let e=B0[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function S0(){Yt.getLuminanceCoefficients(To);let n=To.x.toFixed(4),t=To.y.toFixed(4),e=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function b0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function T0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Vr(n){return n!==""}function RA(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function DA(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function vc(n){return n.replace(R0,D0)}function D0(n,t){let e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vc(e)}function QA(n){return n.replace(Q0,L0)}function L0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function LA(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function F0(n){return N0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function P0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function k0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":O0[n.combine]||"ENVMAP_BLENDING_NONE"}function G0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=F0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P0(e),A=k0(e),d=w0(e),f=b0(r),m=s.createProgram(),g,u,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Vr).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Vr).join(`
`),u.length>0&&(u+=`
`)):(g=[LA(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),u=[LA(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+A:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Bi?M0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,x0("linearToOutputTexel",e.outputColorSpace),S0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),a=vc(a),a=RA(a,e),a=DA(a,e),o=vc(o),o=RA(o,e),o=DA(o,e),a=QA(a),o=QA(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===Oe?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oe?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=p+g+a,y=p+u+o,_=wA(s,s.VERTEX_SHADER,E),v=wA(s,s.FRAGMENT_SHADER,y);s.attachShader(m,_),s.attachShader(m,v),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function C(S){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",w=s.getShaderInfoLog(_)||"",b=s.getShaderInfoLog(v)||"",Q=R.trim(),F=w.trim(),H=b.trim(),U=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,v);else{let G=TA(s,_,"vertex"),Y=TA(s,v,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+Q+`
`+G+`
`+Y)}else Q!==""?Qt("WebGLProgram: Program Info Log:",Q):(F===""||H==="")&&(z=!1);z&&(S.diagnostics={runnable:U,programLog:Q,vertexShader:{log:F,prefix:g},fragmentShader:{log:H,prefix:u}})}s.deleteShader(_),s.deleteShader(v),I=new lr(s,m),x=T0(s,m)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,C0)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=v,this}function z0(n){return n===oi||n===us||n===ds}function V0(n,t,e,i,s,r){let a=new xr,o=new xc,l=new Set,c=[],h=new Map,A=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(I){return l.add(I),I===0?"uv":`uv${I}`}function m(I,x,D,S,R,w){let b=S.fog,Q=R.geometry,F=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?S.environment:null,H=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,U=t.get(I.envMap||F,H),z=d[I.type],G=i.precision;I.precision!==null&&(G=i.getMaxPrecision(I.precision),G!==I.precision&&Qt("WebGLProgram.getParameters:",I.precision,"not supported, using",G,"instead."));let Y=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,X=Y!==void 0?Y.length:0,rt=0;Q.morphAttributes.position!==void 0&&(rt=1),Q.morphAttributes.normal!==void 0&&(rt=2),Q.morphAttributes.color!==void 0&&(rt=3);let Bt,J,lt,Ct;if(z){let gt=tn[z];Bt=gt.vertexShader,J=gt.fragmentShader}else{Bt=I.vertexShader,J=I.fragmentShader;let gt=o.getVertexShaderStage(I),Gt=o.getFragmentShaderStage(I);o.update(I,gt,Gt),lt=gt.id,Ct=Gt.id}let wt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Pt=R.isInstancedMesh===!0,Be=R.isBatchedMesh===!0,bt=!!I.map,ae=!!I.matcap,Ee=!!U,Wt=Ee&&U.isPMREMTexture===!0,Ve=!!I.aoMap,Se=!!I.lightMap,gi=!!I.bumpMap&&I.wireframe===!1,Ce=!!I.normalMap,wi=!!I.displacementMap,Ke=!!I.emissiveMap,ci=!!I.metalnessMap,mi=!!I.roughnessMap,Ii=I.anisotropy>0,O=I.clearcoat>0,Ei=I.diffuseRoughness>0,_e=I.dispersion>0,ye=I.retroreflectivity>0,ht=I.iridescence>0,Ue=I.sheen>0,Tt=I.transmission>0,Ut=Ii&&!!I.anisotropyMap,T=O&&!!I.clearcoatMap,B=O&&!!I.clearcoatNormalMap,V=O&&!!I.clearcoatRoughnessMap,it=Ei&&!!I.diffuseRoughnessMap,tt=ht&&!!I.iridescenceMap,ot=ht&&!!I.iridescenceThicknessMap,At=Ue&&!!I.sheenColorMap,j=Ue&&!!I.sheenRoughnessMap,$=!!I.specularMap,ct=!!I.specularColorMap,_t=!!I.specularIntensityMap,N=Tt&&!!I.transmissionMap,Z=Tt&&!!I.thicknessMap,nt=!!I.gradientMap,at=!!I.alphaMap,ft=I.alphaTest>0,pt=!!I.alphaHash,Rt=!!I.extensions,st=Bi;I.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(st=n.toneMapping);let kt=Wt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Mt={shaderID:z,shaderType:I.type,shaderName:I.name,vertexShader:Bt,fragmentShader:J,defines:I.defines,customVertexShaderID:lt,customFragmentShaderID:Ct,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:G,batching:Be,batchingColor:Be&&R._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&R.instanceColor!==null,instancingMorph:Pt&&R.morphTexture!==null,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:bt,matcap:ae,envMap:Ee,envMapMode:Ee&&U.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?kt.length-1:null,envMapSize:Wt?kt[0].width:null,aoMap:Ve,lightMap:Se,bumpMap:gi,normalMap:Ce,displacementMap:wi,emissiveMap:Ke,normalMapObjectSpace:Ce&&I.normalMapType===eA,normalMapTangentSpace:Ce&&I.normalMapType===oc,packedNormalMap:Ce&&I.normalMapType===oc&&z0(I.normalMap.format),metalnessMap:ci,roughnessMap:mi,anisotropy:Ii,anisotropyMap:Ut,clearcoat:O,clearcoatMap:T,clearcoatNormalMap:B,clearcoatRoughnessMap:V,diffuseRoughness:Ei,diffuseRoughnessMap:it,dispersion:_e,retroreflection:ye,iridescence:ht,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:Ue,sheenColorMap:At,sheenRoughnessMap:j,specularMap:$,specularColorMap:ct,specularIntensityMap:_t,transmission:Tt,transmissionMap:N,thicknessMap:Z,gradientMap:nt,opaque:I.transparent===!1&&I.blending===Js&&I.alphaToCoverage===!1,alphaMap:at,alphaTest:ft,alphaHash:pt,combine:I.combine,mapUv:bt&&f(I.map.channel),aoMapUv:Ve&&f(I.aoMap.channel),lightMapUv:Se&&f(I.lightMap.channel),bumpMapUv:gi&&f(I.bumpMap.channel),normalMapUv:Ce&&f(I.normalMap.channel),displacementMapUv:wi&&f(I.displacementMap.channel),emissiveMapUv:Ke&&f(I.emissiveMap.channel),metalnessMapUv:ci&&f(I.metalnessMap.channel),roughnessMapUv:mi&&f(I.roughnessMap.channel),anisotropyMapUv:Ut&&f(I.anisotropyMap.channel),clearcoatMapUv:T&&f(I.clearcoatMap.channel),clearcoatNormalMapUv:B&&f(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(I.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(I.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(I.iridescenceThicknessMap.channel),sheenColorMapUv:At&&f(I.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(I.sheenRoughnessMap.channel),specularMapUv:$&&f(I.specularMap.channel),specularColorMapUv:ct&&f(I.specularColorMap.channel),specularIntensityMapUv:_t&&f(I.specularIntensityMap.channel),transmissionMapUv:N&&f(I.transmissionMap.channel),thicknessMapUv:Z&&f(I.thicknessMap.channel),alphaMapUv:at&&f(I.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ce||Ii),vertexNormals:!!Q.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!Q.attributes.uv&&(bt||at),fog:!!b,useFog:I.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||Q.attributes.normal===void 0&&Ce===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:mt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:rt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:bt&&I.map.isVideoTexture===!0&&Yt.getTransfer(I.map.colorSpace)===ie,decodeVideoTextureEmissive:Ke&&I.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(I.emissiveMap.colorSpace)===ie,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===ve,flipSided:I.side===We,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Rt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&I.extensions.multiDraw===!0||Be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function g(I){let x=[];if(I.shaderID?x.push(I.shaderID):(x.push(I.customVertexShaderID),x.push(I.customFragmentShaderID)),I.defines!==void 0)for(let D in I.defines)x.push(D),x.push(I.defines[D]);return I.isRawShaderMaterial===!1&&(u(x,I),p(x,I)),x.push(I.customProgramCacheKey),x.join()}function u(I,x){I.push(x.precision),I.push(x.outputColorSpace),I.push(x.envMapMode),I.push(x.envMapPMREM),I.push(x.envMapMaxLod),I.push(x.envMapSize),I.push(x.mapUv),I.push(x.alphaMapUv),I.push(x.lightMapUv),I.push(x.aoMapUv),I.push(x.bumpMapUv),I.push(x.normalMapUv),I.push(x.displacementMapUv),I.push(x.emissiveMapUv),I.push(x.metalnessMapUv),I.push(x.roughnessMapUv),I.push(x.anisotropyMapUv),I.push(x.clearcoatMapUv),I.push(x.clearcoatNormalMapUv),I.push(x.clearcoatRoughnessMapUv),I.push(x.diffuseRoughnessMapUv),I.push(x.iridescenceMapUv),I.push(x.iridescenceThicknessMapUv),I.push(x.sheenColorMapUv),I.push(x.sheenRoughnessMapUv),I.push(x.specularMapUv),I.push(x.specularColorMapUv),I.push(x.specularIntensityMapUv),I.push(x.transmissionMapUv),I.push(x.thicknessMapUv),I.push(x.combine),I.push(x.fogExp2),I.push(x.sizeAttenuation),I.push(x.morphTargetsCount),I.push(x.numSunLights),I.push(x.numDirLights),I.push(x.numPointLights),I.push(x.numSpotLights),I.push(x.numSpotLightMaps),I.push(x.numHemiLights),I.push(x.numRectAreaLights),I.push(x.numSunLightShadows),I.push(x.numDirLightShadows),I.push(x.numPointLightShadows),I.push(x.numSpotLightShadows),I.push(x.numSpotLightShadowsWithMaps),I.push(x.numLightProbeGrids),I.push(x.shadowMapType),I.push(x.toneMapping),I.push(x.numClippingPlanes),I.push(x.numClipIntersection),I.push(x.depthPacking)}function p(I,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),I.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),I.push(a.mask)}function E(I){let x=d[I.type],D;if(x){let S=tn[x];D=pA.clone(S.uniforms)}else D=I.uniforms;return D}function y(I,x){let D=h.get(x);return D!==void 0?++D.usedTimes:(D=new G0(n,x,I,s),c.push(D),h.set(x,D)),D}function _(I){if(--I.usedTimes===0){let x=c.indexOf(I);c[x]=c[c.length-1],c.pop(),h.delete(I.cacheKey),I.destroy()}}function v(I){o.remove(I)}function C(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:E,acquireProgram:y,releaseProgram:_,releaseShaderCache:v,programs:c,dispose:C}}function K0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Y0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function NA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function FA(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,g,u,p){let E=n[t];return E===void 0?(E={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:u,group:p},n[t]=E):(E.id=d.id,E.object=d,E.geometry=f,E.material=m,E.materialVariant=a(d),E.groupOrder=g,E.renderOrder=d.renderOrder,E.z=u,E.group=p),t++,E}function l(d,f,m,g,u,p,E){E.reversedDepth===!0&&(u=-u);let y=o(d,f,m,g,u,p);m.transmission>0?i.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(d,f,m,g,u,p){let E=o(d,f,m,g,u,p);m.transmission>0?i.unshift(E):m.transparent===!0?s.unshift(E):e.unshift(E)}function h(d,f){e.length>1&&e.sort(d||Y0),i.length>1&&i.sort(f||NA),s.length>1&&s.sort(f||NA)}function A(){for(let d=t,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:A,sort:h}}function W0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new FA,n.set(i,[a])):s>=r.length?(a=new FA,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function q0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new te};break;case"SpotLight":e={position:new k,direction:new k,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function J0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function Z0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function j0(n){let t=new q0,e=J0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new se,a=new se;function o(c){let h=0,A=0,d=0,f=0,m=0,g=0,u=0,p=0,E=0,y=0,_=0,v=0,C=0,I=0,x=0,D=0;c.sort(Z0);for(let R=0,w=c.length;R<w;R++){let b=c[R],Q=b.color,F=b.intensity,H=b.distance,U=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===oi?U=b.shadow.map.texture:U=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=Q.r*F,A+=Q.g*F,d+=Q.b*F;else if(b.isSunLight){let z=t.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let G=b.shadow,Y=e.get(b);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=Y,i.sunShadowMap[m]=U;let X=G.getViewportCount();for(let rt=0;rt<X;rt++)i.sunShadowMatrix[g+rt]=G.getMatrix(rt),i.sunShadowCascade[g+rt]=G._cascadeData[rt];g+=X,m++}i.sun[f]=z,f++}else if(b.isDirectionalLight){let z=t.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let G=b.shadow,Y=e.get(b);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[u]=Y,i.directionalShadowMap[u]=U,i.directionalShadowMatrix[u]=b.shadow.matrix,v++}i.directional[u]=z,u++}else if(b.isSpotLight){let z=t.get(b);z.position.setFromMatrixPosition(b.matrixWorld),z.color.copy(Q).multiplyScalar(F),z.distance=H,z.coneCos=Math.cos(b.angle),z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),z.decay=b.decay,i.spot[E]=z;let G=b.shadow;if(b.map&&(i.spotLightMap[x]=b.map,x++,G.updateMatrices(b),b.castShadow&&D++),i.spotLightMatrix[E]=G.matrix,b.castShadow){let Y=e.get(b);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[E]=Y,i.spotShadowMap[E]=U,I++}E++}else if(b.isRectAreaLight){let z=t.get(b);z.color.copy(Q).multiplyScalar(F),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),i.rectArea[y]=z,y++}else if(b.isPointLight){let z=t.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),z.distance=b.distance,z.decay=b.decay,b.castShadow){let G=b.shadow,Y=e.get(b);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[p]=Y,i.pointShadowMap[p]=U,i.pointShadowMatrix[p]=b.shadow.matrix,C++}i.point[p]=z,p++}else if(b.isHemisphereLight){let z=t.get(b);z.skyColor.copy(b.color).multiplyScalar(F),z.groundColor.copy(b.groundColor).multiplyScalar(F),i.hemi[_]=z,_++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=A,i.ambient[2]=d;let S=i.hash;(S.sunLength!==f||S.directionalLength!==u||S.pointLength!==p||S.spotLength!==E||S.rectAreaLength!==y||S.hemiLength!==_||S.numSunShadows!==m||S.numDirectionalShadows!==v||S.numPointShadows!==C||S.numSpotShadows!==I||S.numSpotMaps!==x)&&(i.sun.length=f,i.directional.length=u,i.spot.length=E,i.rectArea.length=y,i.point.length=p,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+x-D,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=D,S.sunLength=f,S.directionalLength=u,S.pointLength=p,S.spotLength=E,S.rectAreaLength=y,S.hemiLength=_,S.numSunShadows=m,S.numDirectionalShadows=v,S.numPointShadows=C,S.numSpotShadows=I,S.numSpotMaps=x,i.version=X0++)}function l(c,h){let A=0,d=0,f=0,m=0,g=0,u=0,p=h.matrixWorldInverse;for(let E=0,y=c.length;E<y;E++){let _=c[E];if(_.isSunLight){let v=i.sun[A];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(p),A++}else if(_.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(_.isSpotLight){let v=i.spot[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let v=i.hemi[u];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(p),u++}}}return{setup:o,setupView:l,state:i}}function UA(n){let t=new j0(n),e=[],i=[],s=[];function r(A){h.camera=A,e.length=0,i.length=0,s.length=0}function a(A){A.isLightProbeGrid?s.push(A):e.push(A)}function o(A){i.push(A)}function l(){t.setup(e),s.sort((A,d)=>A.priority-d.priority||A.id-d.id)}function c(A){t.setupView(e,A)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $0(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new UA(n),t.set(s,[o])):r>=a.length?(o=new UA(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function sI(n,t,e){let i=new es,s=new Ot,r=new Ot,a=new zt,o=new qa,l=new Ja,c={},h=e.maxTextureSize,A={[Un]:We,[We]:Un,[ve]:ve},d=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:tI,fragmentShader:eI}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Xt(m,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let p=this.type;this.render=function(C,I,x){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||C.length===0)return;this.type===Lh&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let D=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),w=n.state;w.setBlending(rs),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let b=p!==this.type;b&&I.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(F=>F.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,F=C.length;Q<F;Q++){let H=C[Q],U=H.shadow;if(U===void 0){Qt("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let z=U.getFrameExtents();s.multiply(z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,U.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||b===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===qs){if(H.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ne(s.x,s.y,{format:oi,type:fe,minFilter:$t,magFilter:$t,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new Ui(s.x,s.y,Fe),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=Yi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=jt,U.map.depthTexture.magFilter=jt}else H.isPointLight?(U.map=new ms(s.x),U.map.depthTexture=new Dr(s.x,fi)):(U.map=new Ne(s.x,s.y),U.map.depthTexture=new Ui(s.x,s.y,fi)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=Yi,this.type===Pr?(U.map.depthTexture.compareFunction=G?cc:lc,U.map.depthTexture.minFilter=$t,U.map.depthTexture.magFilter=$t):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=jt,U.map.depthTexture.magFilter=jt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,x);let X=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:x.layers;for(let rt=0;rt<Y;rt++){let Bt=U.getCamera(rt);if(H.isPointLight){let J=U.camera,lt=U.matrix,Ct=H.distance||J.far;Ct!==J.far&&(J.far=Ct,J.updateProjectionMatrix()),zr.setFromMatrixPosition(H.matrixWorld),J.position.copy(zr),Ic.copy(J.position),Ic.add(iI[rt]),J.up.copy(nI[rt]),J.lookAt(Ic),J.updateMatrixWorld(),lt.makeTranslation(-zr.x,-zr.y,-zr.z),PA.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(PA,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(U.map),n.clear());let J=U.getViewport(rt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),w.viewport(a)}i=U.getFrustum(rt),_(I,x,Bt,H,X,this.type)}U.isPointLightShadow!==!0&&this.type===qs&&E(U,x),U.needsUpdate=!1}p=this.type,u.needsUpdate=!1,n.setRenderTarget(D,S,R)};function E(C,I){let x=t.update(g);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new Ne(s.x,s.y,{format:oi,type:fe}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(I,null,x,d,g,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(I,null,x,f,g,null)}function y(C,I,x,D){let S=null,R=x.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)S=R;else if(S=x.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let w=S.uuid,b=I.uuid,Q=c[w];Q===void 0&&(Q={},c[w]=Q);let F=Q[b];F===void 0&&(F=S.clone(),Q[b]=F,I.addEventListener("dispose",v)),S=F}if(S.visible=I.visible,S.wireframe=I.wireframe,D===qs?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:A[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,x.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let w=n.properties.get(S);w.light=x}return S}function _(C,I,x,D,S,R){if(C.visible===!1)return;if(C.layers.test(S)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&R===qs)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,C.matrixWorld);let Q=t.update(C),F=C.material;if(Array.isArray(F)){let H=Q.groups;for(let U=0,z=H.length;U<z;U++){let G=H[U],Y=F[G.materialIndex];if(Y&&Y.visible){let X=y(C,Y,D,R);C.onBeforeShadow(n,C,I,x,Q,X,G),n.renderBufferDirect(x,null,Q,X,C,G),C.onAfterShadow(n,C,I,x,Q,X,G)}}}else if(F.visible){let H=y(C,F,D,R);C.onBeforeShadow(n,C,I,x,Q,H,null),n.renderBufferDirect(x,null,Q,H,C,null),C.onAfterShadow(n,C,I,x,Q,H,null)}}let b=C.children;for(let Q=0,F=b.length;Q<F;Q++)_(b[Q],I,x,D,S,R)}function v(C){C.target.removeEventListener("dispose",v);for(let x in c){let D=c[x],S=C.target.uuid;S in D&&(D[S].dispose(),delete D[S])}}}function rI(n,t){function e(){let N=!1,Z=new zt,nt=null,at=new zt(0,0,0,0);return{setMask:function(ft){nt!==ft&&!N&&(n.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){N=ft},setClear:function(ft,pt,Rt,st,kt){kt===!0&&(ft*=st,pt*=st,Rt*=st),Z.set(ft,pt,Rt,st),at.equals(Z)===!1&&(n.clearColor(ft,pt,Rt,st),at.copy(Z))},reset:function(){N=!1,nt=null,at.set(-1,0,0,0)}}}function i(){let N=!1,Z=!1,nt=null,at=null,ft=null;return{setReversed:function(pt){if(Z!==pt){let Rt=t.get("EXT_clip_control");pt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),Z=pt;let st=ft;ft=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(pt){pt?mt(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(pt){nt!==pt&&!N&&(n.depthMask(pt),nt=pt)},setFunc:function(pt){if(Z&&(pt=AA[pt]),at!==pt){switch(pt){case Da:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case Na:n.depthFunc(n.EQUAL);break;case Fa:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Pa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=pt}},setLocked:function(pt){N=pt},setClear:function(pt){ft!==pt&&(ft=pt,Z&&(pt=1-pt),n.clearDepth(pt))},reset:function(){N=!1,nt=null,at=null,ft=null,Z=!1}}}function s(){let N=!1,Z=null,nt=null,at=null,ft=null,pt=null,Rt=null,st=null,kt=null;return{setTest:function(Mt){N||(Mt?mt(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(Mt){Z!==Mt&&!N&&(n.stencilMask(Mt),Z=Mt)},setFunc:function(Mt,gt,Gt){(nt!==Mt||at!==gt||ft!==Gt)&&(n.stencilFunc(Mt,gt,Gt),nt=Mt,at=gt,ft=Gt)},setOp:function(Mt,gt,Gt){(pt!==Mt||Rt!==gt||st!==Gt)&&(n.stencilOp(Mt,gt,Gt),pt=Mt,Rt=gt,st=Gt)},setLocked:function(Mt){N=Mt},setClear:function(Mt){kt!==Mt&&(n.clearStencil(Mt),kt=Mt)},reset:function(){N=!1,Z=null,nt=null,at=null,ft=null,pt=null,Rt=null,st=null,kt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},A={},d={},f=new WeakMap,m=[],g=null,u=!1,p=null,E=null,y=null,_=null,v=null,C=null,I=null,x=new te(0,0,0),D=0,S=!1,R=null,w=null,b=null,Q=null,F=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=z>=2);let Y=null,X={},rt=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),J=new zt().fromArray(rt),lt=new zt().fromArray(Bt);function Ct(N,Z,nt,at){let ft=new Uint8Array(4),pt=n.createTexture();n.bindTexture(N,pt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<nt;Rt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(Z+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return pt}let wt={};wt[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(Ps),Ce(!1),wi(Vl),mt(n.CULL_FACE),Se(rs);function mt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Pt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Be(N,Z){return N===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Z&&d[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),d[n.DRAW_FRAMEBUFFER]=Z,d[n.READ_FRAMEBUFFER]=Z,!0):d[N]===Z?!1:(n.bindFramebuffer(N,Z),d[N]=Z,!0)}function bt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),d[N]||null}function ae(N,Z){let nt=m,at=!1;if(N){nt=f.get(Z),nt===void 0&&(nt=[],f.set(Z,nt));let ft=N.textures;if(nt.length!==ft.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Rt=ft.length;pt<Rt;pt++)nt[pt]=n.COLOR_ATTACHMENT0+pt;nt.length=ft.length,at=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,at=!0);at&&n.drawBuffers(nt)}function Ee(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Wt={[dn]:n.FUNC_ADD,[Nh]:n.FUNC_SUBTRACT,[Fh]:n.FUNC_REVERSE_SUBTRACT};Wt[Uh]=n.MIN,Wt[Ph]=n.MAX;let Ve={[Oh]:n.ZERO,[si]:n.ONE,[kh]:n.SRC_COLOR,[ql]:n.SRC_ALPHA,[Yh]:n.SRC_ALPHA_SATURATE,[Vh]:n.DST_COLOR,[Hh]:n.DST_ALPHA,[Gh]:n.ONE_MINUS_SRC_COLOR,[as]:n.ONE_MINUS_SRC_ALPHA,[Kh]:n.ONE_MINUS_DST_COLOR,[zh]:n.ONE_MINUS_DST_ALPHA,[Wh]:n.CONSTANT_COLOR,[qh]:n.ONE_MINUS_CONSTANT_COLOR,[Jh]:n.CONSTANT_ALPHA,[Xh]:n.ONE_MINUS_CONSTANT_ALPHA};function Se(N,Z,nt,at,ft,pt,Rt,st,kt,Mt){if(N===rs){u===!0&&(Pt(n.BLEND),u=!1);return}if(u===!1&&(mt(n.BLEND),u=!0),N!==xi){if(N!==p||Mt!==S){if((E!==dn||v!==dn)&&(n.blendEquation(n.FUNC_ADD),E=dn,v=dn),Mt)switch(N){case Js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kl:n.blendFunc(n.ONE,n.ONE);break;case Yl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",N);break}else switch(N){case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yl:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",N);break}y=null,_=null,C=null,I=null,x.set(0,0,0),D=0,p=N,S=Mt}return}ft=ft||Z,pt=pt||nt,Rt=Rt||at,(Z!==E||ft!==v)&&(n.blendEquationSeparate(Wt[Z],Wt[ft]),E=Z,v=ft),(nt!==y||at!==_||pt!==C||Rt!==I)&&(n.blendFuncSeparate(Ve[nt],Ve[at],Ve[pt],Ve[Rt]),y=nt,_=at,C=pt,I=Rt),(st.equals(x)===!1||kt!==D)&&(n.blendColor(st.r,st.g,st.b,kt),x.copy(st),D=kt),p=N,S=!1}function gi(N,Z){N.side===ve?Pt(n.CULL_FACE):mt(n.CULL_FACE);let nt=N.side===We;Z&&(nt=!nt),Ce(nt),N.blending===Js&&N.transparent===!1?Se(rs):Se(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let at=N.stencilWrite;o.setTest(at),at&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ci(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function wi(N){N!==Dh?(mt(n.CULL_FACE),N!==w&&(N===Vl?n.cullFace(n.BACK):N===Qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),w=N}function Ke(N){N!==b&&(U&&n.lineWidth(N),b=N)}function ci(N,Z,nt){N?(mt(n.POLYGON_OFFSET_FILL),(Q!==Z||F!==nt)&&(Q=Z,F=nt,a.getReversed()&&(Z=-Z,nt=-nt),n.polygonOffset(Z,nt))):Pt(n.POLYGON_OFFSET_FILL)}function mi(N){N?mt(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function Ii(N){N===void 0&&(N=n.TEXTURE0+H-1),Y!==N&&(n.activeTexture(N),Y=N)}function O(N,Z,nt){nt===void 0&&(Y===null?nt=n.TEXTURE0+H-1:nt=Y);let at=X[nt];at===void 0&&(at={type:void 0,texture:void 0},X[nt]=at),(at.type!==N||at.texture!==Z)&&(Y!==nt&&(n.activeTexture(nt),Y=nt),n.bindTexture(N,Z||wt[N]),at.type=N,at.texture=Z)}function Ei(){let N=X[Y];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _e(){try{n.compressedTexImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function ye(){try{n.compressedTexImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function ht(){try{n.texSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function Ue(){try{n.texSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function Tt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function T(){try{n.texStorage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function B(){try{n.texStorage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function V(){try{n.texImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function it(){try{n.texImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function tt(N){return A[N]!==void 0?A[N]:n.getParameter(N)}function ot(N,Z){A[N]!==Z&&(n.pixelStorei(N,Z),A[N]=Z)}function At(N){J.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function j(N){lt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),lt.copy(N))}function $(N,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let at=nt.get(N);at===void 0&&(at=n.getUniformBlockIndex(Z,N.name),n.uniformBlockBinding(Z,at,at),nt.set(N,at))}function ct(N,Z,nt){let ft=c.get(Z).get(N);l[ft]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,ft,nt),l[ft]=nt)}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},A={},Y=null,X={},d={},l={},f=new WeakMap,m=[],g=null,u=!1,p=null,E=null,y=null,_=null,v=null,C=null,I=null,x=new te(0,0,0),D=0,S=!1,R=null,w=null,b=null,Q=null,F=null,J.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Pt,bindFramebuffer:Be,getBoundFramebuffer:bt,drawBuffers:ae,useProgram:Ee,setBlending:Se,setMaterial:gi,setFlipSided:Ce,setCullFace:wi,setLineWidth:Ke,setPolygonOffset:ci,setScissorTest:mi,activeTexture:Ii,bindTexture:O,unbindTexture:Ei,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:V,texImage3D:it,pixelStorei:ot,getParameter:tt,updateUBOMapping:$,uniformBlockBinding:ct,texStorage2D:T,texStorage3D:B,texSubImage2D:ht,texSubImage3D:Ue,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ut,scissor:At,viewport:j,reset:_t}}function aI(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,A=new Set,d,f=new WeakMap,m=new Set,g=new FinalizationRegistry(T=>m.delete(T)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,B){return u?new OffscreenCanvas(T,B):_r("canvas")}function E(T,B,V){let it=1,tt=Ut(T);if((tt.width>V||tt.height>V)&&(it=V/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ot=Math.floor(it*tt.width),At=Math.floor(it*tt.height);d===void 0&&(d=p(ot,At));let j=B?p(ot,At):d;return j.width=ot,j.height=At,j.getContext("2d").drawImage(T,0,0,ot,At),Qt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+At+")."),j}else return"data"in T&&Qt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function y(T){return T.type===Fe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function _(T){n.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(T,B,V,it,tt,ot=!1){if(T!==null){if(n[T]!==void 0)return n[T];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let At;it&&(At=t.get("EXT_texture_norm16"),At||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=B;if(B===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8),V===n.UNSIGNED_SHORT&&At&&(j=At.R16_EXT),V===n.SHORT&&At&&(j=At.R16_SNORM_EXT)),B===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),B===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8),V===n.UNSIGNED_SHORT&&At&&(j=At.RG16_EXT),V===n.SHORT&&At&&(j=At.RG16_SNORM_EXT)),B===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),B===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),B===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),B===n.RGB&&(V===n.UNSIGNED_SHORT&&At&&(j=At.RGB16_EXT),V===n.SHORT&&At&&(j=At.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),B===n.RGBA){let $=ot?Os:Yt.getTransfer(tt);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=$===ie?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&At&&(j=At.RGBA16_EXT),V===n.SHORT&&At&&(j=At.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function I(T,B){let V;return T?B===null||B===fi||B===os?V=n.DEPTH24_STENCIL8:B===Fe?V=n.DEPTH32F_STENCIL8:B===fn&&(V=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===fi||B===os?V=n.DEPTH_COMPONENT24:B===Fe?V=n.DEPTH_COMPONENT32F:B===fn&&(V=n.DEPTH_COMPONENT16),V}function x(T,B){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==jt&&T.minFilter!==$t?Math.log2(Math.max(B.width,B.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?B.mipmaps.length:1}function D(T){let B=new WeakRef(T);i.get(T).__ref=B,m.add(B),g.register(T,B,B)}function S(T){let B=i.get(T).__ref;B!==void 0&&(m.delete(B),g.unregister(B))}function R(T){b(T.target)}function w(T){Q(T.target)}function b(T){T.removeEventListener("dispose",R),S(T),H(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&A.delete(T)}function Q(T){T.removeEventListener("dispose",w),S(T),z(T)}function F(){for(let T of m){let B=T.deref();B!==void 0&&(B.isRenderTarget===!0?Q(B):b(B))}m.clear(),A.clear()}function H(T){let B=i.get(T);if(B.__webglInit===void 0)return;let V=T.source,it=f.get(V);if(it){let tt=it[B.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&U(T),Object.keys(it).length===0&&f.delete(V)}i.remove(T)}function U(T){let B=i.get(T);n.deleteTexture(B.__webglTexture);let V=T.source,it=f.get(V);delete it[B.__cacheKey],a.memory.textures--}function z(T){let B=i.get(T);B.__depthDisposeCallback&&B.__depthDisposeCallback();let V=T.depthTexture;if(V&&V.renderTarget===T&&b(V),T.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(B.__webglFramebuffer[tt]))for(let ot=0;ot<B.__webglFramebuffer[tt].length;ot++)n.deleteFramebuffer(B.__webglFramebuffer[tt][ot]);else n.deleteFramebuffer(B.__webglFramebuffer[tt]);B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer[tt])}else{if(Array.isArray(B.__webglFramebuffer))for(let tt=0;tt<B.__webglFramebuffer.length;tt++)n.deleteFramebuffer(B.__webglFramebuffer[tt]);else n.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&n.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let tt=0;tt<B.__webglColorRenderbuffer.length;tt++)B.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(B.__webglColorRenderbuffer[tt]);B.__webglDepthRenderbuffer&&n.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let it=T.textures;for(let tt=0,ot=it.length;tt<ot;tt++){let At=i.get(it[tt]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(it[tt])}i.remove(T)}let G=0;function Y(){G=0}function X(){return G}function rt(T){G=T}function Bt(){let T=G;return T>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,T}function J(T){let B=[];return B.push(T.wrapS),B.push(T.wrapT),B.push(T.wrapR||0),B.push(T.magFilter),B.push(T.minFilter),B.push(T.anisotropy),B.push(T.internalFormat),B.push(T.format),B.push(T.type),B.push(T.generateMipmaps),B.push(T.mipmapsAutoUpdate),B.push(T.premultiplyAlpha),B.push(T.flipY),B.push(T.unpackAlignment),B.push(T.colorSpace),B.join()}function lt(T,B){let V=i.get(T);if(T.isVideoTexture&&Ue(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let it=T.image;if(it===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(V,T,B);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+B)}function Ct(T,B){let V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Se(V,T,B);return}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+B)}function wt(T,B){let V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Se(V,T,B);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+B)}function mt(T,B){let V=i.get(T);if(T.version>0&&V.__version!==T.version){gi(V,T,B);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+B)}let Pt={[Ki]:n.REPEAT,[ui]:n.CLAMP_TO_EDGE,[Oa]:n.MIRRORED_REPEAT},Be={[jt]:n.NEAREST,[Xs]:n.NEAREST_MIPMAP_NEAREST,[sc]:n.NEAREST_MIPMAP_LINEAR,[$t]:n.LINEAR,[$h]:n.LINEAR_MIPMAP_NEAREST,[Te]:n.LINEAR_MIPMAP_LINEAR},bt={[nA]:n.NEVER,[hc]:n.ALWAYS,[sA]:n.LESS,[lc]:n.LEQUAL,[rA]:n.EQUAL,[cc]:n.GEQUAL,[aA]:n.GREATER,[oA]:n.NOTEQUAL};function ae(T,B){let V=B.magFilter,it=B.minFilter;if(B.type===Fe&&B.format!==Yi&&B.format!==ji&&t.has("OES_texture_float_linear")===!1&&((V!==jt||it!==jt&&it!==Xs)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=jt,it=it!==jt&&it!==$t&&B.mipmaps.length>0?Xs:jt),n.texParameteri(T,n.TEXTURE_WRAP_S,Pt[B.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Pt[B.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Pt[B.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Be[V]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Be[it]),B.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,bt[B.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===jt||B.minFilter!==sc&&B.minFilter!==Te||B.type===Fe&&t.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||i.get(B).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),i.get(B).__currentAnisotropy=B.anisotropy}}}function Ee(T,B){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,B.addEventListener("dispose",R),D(B));let it=B.source,tt=f.get(it);tt===void 0&&(tt={},f.set(it,tt));let ot=J(B);if(ot!==T.__cacheKey){tt[ot]===void 0&&(tt[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[ot].usedTimes++;let At=tt[T.__cacheKey];At!==void 0&&(tt[T.__cacheKey].usedTimes--,At.usedTimes===0&&U(B)),T.__cacheKey=ot,T.__webglTexture=tt[ot].texture}return V}function Wt(T,B,V){return Math.floor(Math.floor(T/V)/B)}function Ve(T,B,V,it){let ot=T.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,B.width,B.height,V,it,B.data);else{ot.sort((_t,N)=>_t.start-N.start);let At=0;for(let _t=1;_t<ot.length;_t++){let N=ot[At],Z=ot[_t],nt=N.start+N.count,at=Wt(Z.start,B.width,4),ft=Wt(N.start,B.width,4);Z.start<=nt+1&&at===ft&&Wt(Z.start+Z.count-1,B.width,4)===at?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++At,ot[At]=Z)}ot.length=At+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,B.width);for(let _t=0,N=ot.length;_t<N;_t++){let Z=ot[_t],nt=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),ft=nt%B.width,pt=Math.floor(nt/B.width),Rt=at,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(n.TEXTURE_2D,0,ft,pt,Rt,st,V,it,B.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function Se(T,B,V){let it=n.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),B.isData3DTexture&&(it=n.TEXTURE_3D);let tt=Ee(T,B),ot=B.source;e.bindTexture(it,T.__webglTexture,n.TEXTURE0+V);let At=i.get(ot);if(ot.version!==At.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let st=Yt.getPrimaries(Yt.workingColorSpace),kt=B.colorSpace===ti?null:Yt.getPrimaries(B.colorSpace),Mt=B.colorSpace===ti||st===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}e.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment);let $=E(B.image,!1,s.maxTextureSize);$=Tt(B,$);let ct=r.convert(B.format,B.colorSpace),_t=r.convert(B.type),N=C(B.internalFormat,ct,_t,B.normalized,B.colorSpace,B.isVideoTexture);ae(it,B);let Z,nt=B.mipmaps,at=B.isVideoTexture!==!0,ft=At.__version===void 0||tt===!0,pt=ot.dataReady,Rt=x(B,$);if(B.isDepthTexture)N=I(B.format===ji,B.type),ft&&(at?e.texStorage2D(n.TEXTURE_2D,1,N,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,N,$.width,$.height,0,ct,_t,null));else if(B.isDataTexture)if(nt.length>0){at&&ft&&e.texStorage2D(n.TEXTURE_2D,Rt,N,nt[0].width,nt[0].height);for(let st=0,kt=nt.length;st<kt;st++)Z=nt[st],at?pt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,ct,_t,Z.data):e.texImage2D(n.TEXTURE_2D,st,N,Z.width,Z.height,0,ct,_t,Z.data);B.generateMipmaps=!1}else at?(ft&&e.texStorage2D(n.TEXTURE_2D,Rt,N,$.width,$.height),pt&&Ve(B,$,ct,_t)):e.texImage2D(n.TEXTURE_2D,0,N,$.width,$.height,0,ct,_t,$.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){at&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,N,nt[0].width,nt[0].height,$.depth);for(let st=0,kt=nt.length;st<kt;st++)if(Z=nt[st],B.format!==xe)if(ct!==null)if(at){if(pt)if(B.layerUpdates.size>0){let Mt=pc(Z.width,Z.height,B.format,B.type);for(let gt of B.layerUpdates){let Gt=Z.data.subarray(gt*Mt/Z.data.BYTES_PER_ELEMENT,(gt+1)*Mt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,gt,Z.width,Z.height,1,ct,Gt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,$.depth,ct,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,N,Z.width,Z.height,$.depth,0,Z.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,$.depth,ct,_t,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,N,Z.width,Z.height,$.depth,0,ct,_t,Z.data);B.layerUpdates.size>0&&B.clearLayerUpdates()}else{at&&ft&&e.texStorage2D(n.TEXTURE_2D,Rt,N,nt[0].width,nt[0].height);for(let st=0,kt=nt.length;st<kt;st++)Z=nt[st],B.format!==xe?ct!==null?at?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,ct,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,st,N,Z.width,Z.height,0,Z.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?pt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Z.width,Z.height,ct,_t,Z.data):e.texImage2D(n.TEXTURE_2D,st,N,Z.width,Z.height,0,ct,_t,Z.data)}else if(B.isDataArrayTexture)if(at){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,N,$.width,$.height,$.depth),pt)if(B.layerUpdates.size>0){let st=pc($.width,$.height,B.format,B.type);for(let kt of B.layerUpdates){let Mt=$.data.subarray(kt*st/$.data.BYTES_PER_ELEMENT,(kt+1)*st/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,kt,$.width,$.height,1,ct,_t,Mt)}B.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ct,_t,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,$.width,$.height,$.depth,0,ct,_t,$.data);else if(B.isData3DTexture)at?(ft&&e.texStorage3D(n.TEXTURE_3D,Rt,N,$.width,$.height,$.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ct,_t,$.data)):e.texImage3D(n.TEXTURE_3D,0,N,$.width,$.height,$.depth,0,ct,_t,$.data);else if(B.isFramebufferTexture){if(ft)if(at)e.texStorage2D(n.TEXTURE_2D,Rt,N,$.width,$.height);else{let st=$.width,kt=$.height;for(let Mt=0;Mt<Rt;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,N,st,kt,0,ct,_t,null),st>>=1,kt>>=1}}else if(B.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==st){st.appendChild($),A.add(B),st.onpaint=Gt=>{let Qe=Gt.changedElements;for(let bi of A)Qe.includes(bi.image)&&(bi.needsUpdate=!0)},st.requestPaint();return}let kt;try{kt=st.getElementImageDefaultSize($)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;st.requestPaint();return}let Mt=Math.ceil(kt.width),gt=Math.ceil(kt.height);if(Mt===0||gt===0)return;(ft||T.__width!==Mt||T.__height!==gt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Mt,gt,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Mt,T.__height=gt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Mt,height:gt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(nt.length>0){if(at&&ft){let st=Ut(nt[0]);e.texStorage2D(n.TEXTURE_2D,Rt,N,st.width,st.height)}for(let st=0,kt=nt.length;st<kt;st++)Z=nt[st],at?pt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ct,_t,Z):e.texImage2D(n.TEXTURE_2D,st,N,ct,_t,Z);B.generateMipmaps=!1}else if(at){if(ft){let st=Ut($);e.texStorage2D(n.TEXTURE_2D,Rt,N,st.width,st.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,_t,$)}else e.texImage2D(n.TEXTURE_2D,0,N,ct,_t,$);y(B)&&B.mipmapsAutoUpdate===!0&&_(it),At.__version=ot.version,B.onUpdate&&B.onUpdate(B)}T.__version=B.version}function gi(T,B,V){if(B.image.length!==6)return;let it=Ee(T,B),tt=B.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);let ot=i.get(tt);if(tt.version!==ot.__version||it===!0){e.activeTexture(n.TEXTURE0+V);let At=Yt.getPrimaries(Yt.workingColorSpace),j=B.colorSpace===ti?null:Yt.getPrimaries(B.colorSpace),$=B.colorSpace===ti||At===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ct=B.isCompressedTexture||B.image[0].isCompressedTexture,_t=B.image[0]&&B.image[0].isDataTexture,N=[];for(let gt=0;gt<6;gt++)!ct&&!_t?N[gt]=E(B.image[gt],!0,s.maxCubemapSize):N[gt]=_t?B.image[gt].image:B.image[gt],N[gt]=Tt(B,N[gt]);let Z=N[0],nt=r.convert(B.format,B.colorSpace),at=r.convert(B.type),ft=C(B.internalFormat,nt,at,B.normalized,B.colorSpace),pt=B.isVideoTexture!==!0,Rt=ot.__version===void 0||it===!0,st=tt.dataReady,kt=x(B,Z);ae(n.TEXTURE_CUBE_MAP,B);let Mt;if(B.isDepthTexture){if(ft=I(B.format===ji,B.type),Rt)if(pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,Z.width,Z.height,0,nt,at,null)}else if(ct){pt&&Rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,ft,Z.width,Z.height);for(let gt=0;gt<6;gt++){Mt=N[gt].mipmaps;for(let Gt=0;Gt<Mt.length;Gt++){let Qe=Mt[Gt];B.format!==xe?nt!==null?pt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,Qe.width,Qe.height,nt,Qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,ft,Qe.width,Qe.height,0,Qe.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,Qe.width,Qe.height,nt,at,Qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,ft,Qe.width,Qe.height,0,nt,at,Qe.data)}}}else{if(Mt=B.mipmaps,pt&&Rt){Mt.length>0&&kt++;let gt=Ut(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,ft,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(_t){pt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,N[gt].width,N[gt].height,nt,at,N[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,N[gt].width,N[gt].height,0,nt,at,N[gt].data);for(let Gt=0;Gt<Mt.length;Gt++){let bi=Mt[Gt].image[gt].image;pt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,bi.width,bi.height,nt,at,bi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,ft,bi.width,bi.height,0,nt,at,bi.data)}}else{pt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,at,N[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,nt,at,N[gt]);for(let Gt=0;Gt<Mt.length;Gt++){let Qe=Mt[Gt];pt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,nt,at,Qe.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,ft,nt,at,Qe.image[gt])}}}y(B)&&B.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ot.__version=tt.version,B.onUpdate&&B.onUpdate(B)}T.__version=B.version}function Ce(T,B,V,it,tt,ot){let At=r.convert(V.format,V.colorSpace),j=r.convert(V.type),$=C(V.internalFormat,At,j,V.normalized,V.colorSpace),ct=i.get(B),_t=i.get(V);if(_t.__renderTarget=B,!ct.__hasExternalTextures){let N=Math.max(1,B.width>>ot),Z=Math.max(1,B.height>>ot);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ot,$,N,Z,B.depth,0,At,j,null):e.texImage2D(tt,ot,$,N,Z,0,At,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),ht(B)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,tt,_t.__webglTexture,0,ye(B)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,tt,_t.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wi(T,B,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),B.depthBuffer){let it=B.depthTexture,tt=it&&it.isDepthTexture?it.type:null,ot=I(B.stencilBuffer,tt),At=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(B)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(B),ot,B.width,B.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(B),ot,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,ot,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,T)}else{let it=B.textures;for(let tt=0;tt<it.length;tt++){let ot=it[tt],At=r.convert(ot.format,ot.colorSpace),j=r.convert(ot.type),$=C(ot.internalFormat,At,j,ot.normalized,ot.colorSpace);ht(B)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(B),$,B.width,B.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(B),$,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,$,B.width,B.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ke(T,B,V){let it=B.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(B.depthTexture);tt.__renderTarget=B;let ot=it?B.depthTexture.image[0]:B.depthTexture.image;(!tt.__webglTexture||ot.width!==B.width||ot.height!==B.height)&&(ot.width=B.width,ot.height=B.height,B.depthTexture.needsUpdate=!0),it?mt(B.depthTexture,0):lt(B.depthTexture,0);let At=tt.__webglTexture,j=ye(B),$=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ct=B.depthTexture.format===ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(B.depthTexture.format===Yi)ht(B)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,$,At,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ct,$,At,0);else if(B.depthTexture.format===ji)ht(B)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,$,At,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ct,$,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ci(T){let B=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),it){let tt=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),B.__depthDisposeCallback=tt}B.__boundDepthTexture=it}if(T.depthTexture&&!B.__autoAllocateDepthBuffer)if(V)for(let it=0;it<6;it++)Ke(B.__webglFramebuffer[it],T,it);else T.texture.mipmaps.length>0?Ke(B.__webglFramebuffer[0],T,0):Ke(B.__webglFramebuffer,T,0);else if(V){B.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer[it]),B.__webglDepthbuffer[it]===void 0)B.__webglDepthbuffer[it]=n.createRenderbuffer(),wi(B.__webglDepthbuffer[it],T,!1);else{let tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=B.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ot)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=n.createRenderbuffer(),wi(B.__webglDepthbuffer,T,!1);else{let tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=B.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mi(T,B,V){let it=i.get(T);B!==void 0&&Ce(it.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ci(T)}function Ii(T){let B=T.texture,V=i.get(T),it=i.get(B);T.addEventListener("dispose",w),D(T);let tt=T.textures,ot=T.isWebGLCubeRenderTarget===!0,At=tt.length>1;if(At||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=B.version,a.memory.textures++),ot){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(B.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let $=0;$<B.mipmaps.length;$++)V.__webglFramebuffer[j][$]=n.createFramebuffer()}else V.__webglFramebuffer[j]=n.createFramebuffer()}else{if(B.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<B.mipmaps.length;j++)V.__webglFramebuffer[j]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(At)for(let j=0,$=tt.length;j<$;j++){let ct=i.get(tt[j]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&ht(T)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let $=tt[j];V.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let ct=r.convert($.format,$.colorSpace),_t=r.convert($.type),N=C($.internalFormat,ct,_t,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),Z=ye(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,N,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,V.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),wi(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),ae(n.TEXTURE_CUBE_MAP,B);for(let j=0;j<6;j++)if(B.mipmaps.length>0)for(let $=0;$<B.mipmaps.length;$++)Ce(V.__webglFramebuffer[j][$],T,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else Ce(V.__webglFramebuffer[j],T,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(B)?_(n.TEXTURE_CUBE_MAP):B.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),e.unbindTexture()}else if(At){for(let j=0,$=tt.length;j<$;j++){let ct=tt[j],_t=i.get(ct),N=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(N=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,_t.__webglTexture),ae(N,ct),Ce(V.__webglFramebuffer,T,ct,n.COLOR_ATTACHMENT0+j,N,0),y(ct)&&_(N)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),ae(j,B),B.mipmaps.length>0)for(let $=0;$<B.mipmaps.length;$++)Ce(V.__webglFramebuffer[$],T,B,n.COLOR_ATTACHMENT0,j,$);else Ce(V.__webglFramebuffer,T,B,n.COLOR_ATTACHMENT0,j,0);y(B)?_(j):B.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&ci(T)}function O(T){let B=T.textures;for(let V=0,it=B.length;V<it;V++){let tt=B[V];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let ot=v(T),At=i.get(tt).__webglTexture;e.bindTexture(ot,At),_(ot),e.unbindTexture()}}}let Ei=[];function _e(T){if(T.samples>0){if(ht(T)===!1){let B=T.textures,V=T.width,it=T.height,tt=n.COLOR_BUFFER_BIT,ot=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(T),j=B.length>1;if(j)for(let ct=0;ct<B.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let ct=0;ct<B.length;ct++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[ct]);let _t=i.get(B[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_t,0)}n.blitFramebuffer(0,0,V,it,0,0,V,it,tt,n.NEAREST),l===!0&&(Ei.length=0,Ei.push(n.COLOR_ATTACHMENT0+ct),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ei.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ei))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ct=0;ct<B.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,At.__webglColorRenderbuffer[ct]);let _t=i.get(B[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,_t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let B=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[B])}}}function ye(T){return Math.min(s.maxSamples,T.samples)}function ht(T){let B=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function Ue(T){let B=a.render.frame;h.get(T)!==B&&(h.set(T,B),T.update())}function Tt(T,B){let V=T.colorSpace,it=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==An&&V!==ti&&(Yt.getTransfer(V)===ie?(it!==xe||tt!==Lt)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",V)),B}function Ut(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=Y,this.getTextureUnits=X,this.setTextureUnits=rt,this.setTexture2D=lt,this.setTexture2DArray=Ct,this.setTexture3D=wt,this.setTextureCube=mt,this.rebindTextures=mi,this.setupRenderTarget=Ii,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=ci,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ht,this.dispose=F}function oI(n,t){function e(i,s=ti){let r,a=Yt.getTransfer(s);if(i===Lt)return n.UNSIGNED_BYTE;if(i===oo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zs)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===js)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gr)return n.BYTE;if(i===rc)return n.SHORT;if(i===fn)return n.UNSIGNED_SHORT;if(i===ao)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===Fe)return n.FLOAT;if(i===fe)return n.HALF_FLOAT;if(i===ac)return n.ALPHA;if(i===ls)return n.RGB;if(i===xe)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===Oi)return n.RED;if(i===co)return n.RED_INTEGER;if(i===oi)return n.RG;if(i===ho)return n.RG_INTEGER;if(i===Ao)return n.RGBA_INTEGER;if(i===On||i===pn||i===Hr||i===gn)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===On)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===On)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$s||i===uo||i===kn||i===cs)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$s)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kn)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tr||i===hs||i===As||i===er||i===ir||i===us||i===nr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tr||i===hs)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===As)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===er)return r.COMPRESSED_R11_EAC;if(i===ir)return r.COMPRESSED_SIGNED_R11_EAC;if(i===us)return r.COMPRESSED_RG11_EAC;if(i===nr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mn||i===fo||i===po||i===go||i===Gn||i===mo||i===Io||i===Eo||i===Co||i===_o||i===yo||i===vo||i===xo||i===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mn)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===po)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===go)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gn)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Co)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_o)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hn||i===Mo||i===sr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hn)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rr||i===ar||i===ds||i===or)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===rr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ar)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ds)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===or)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function AI(n,t){function e(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function i(u,p){p.color.getRGB(u.fogColor.value,uc(n)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function s(u,p,E,y,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(u,p):p.isMeshLambertMaterial?(r(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(u,p),A(u,p)):p.isMeshPhongMaterial?(r(u,p),h(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(u,p),d(u,p),p.isMeshPhysicalMaterial&&f(u,p,_)):p.isMeshMatcapMaterial?(r(u,p),m(u,p)):p.isMeshDepthMaterial?r(u,p):p.isMeshDistanceMaterial?(r(u,p),g(u,p)):p.isMeshNormalMaterial?r(u,p):p.isLineBasicMaterial?(a(u,p),p.isLineDashedMaterial&&o(u,p)):p.isPointsMaterial?l(u,p,E,y):p.isSpriteMaterial?c(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,e(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===We&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,e(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===We&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,e(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,e(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);let E=t.get(p),y=E.envMap,_=E.envMapRotation;y&&(u.envMap.value=y,u.envMapRotation.value.setFromMatrix4(hI.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(JA),u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,u.aoMapTransform))}function a(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform))}function o(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function l(u,p,E,y){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*E,u.scale.value=y*.5,p.map&&(u.map.value=p.map,e(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function c(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function h(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function A(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function d(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function f(u,p,E){u.ior.value=p.ior,p.diffuseRoughness>0&&(u.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.retroreflectivity>0&&(u.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=E.texture,u.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,u.specularIntensityMapTransform))}function m(u,p){p.matcap&&(u.matcap.value=p.matcap)}function g(u,p){let E=t.get(p).light;u.referencePosition.value.setFromMatrixPosition(E.matrixWorld),u.nearDistance.value=E.shadow.camera.near,u.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uI(n,t,e,i){let s={},r={};function a(E,y){let _=y.program;i.uniformBlockBinding(E,_,s[E.id])}function o(E,y){let _=s[E.id];_===void 0&&(m(E),_=l(E),s[E.id]=_,E.addEventListener("dispose",u));let v=y.program;i.updateUBOMapping(E,v);let C=t.render.frame;r[E.id]!==C&&(c(E),r[E.id]=C)}function l(E){let y=n.createBuffer(),_=E.__size,v=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,_,v),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(E){let y=s[E.id],_=E.uniforms,v=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let C=0,I=_.length;C<I;C++){let x=_[C];if(Array.isArray(x))for(let D=0,S=x.length;D<S;D++)h(x[D],C,D,v);else h(x,C,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,y,_,v){if(d(E,y,_,v)===!0){let C=E.__offset,I=E.value;if(Array.isArray(I)){let x=0;for(let D=0;D<I.length;D++){let S=I[D],R=g(S,!0);A(S,E.__data,x),x+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else A(I,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,E.__data)}}function A(E,y,_){typeof E=="number"||typeof E=="boolean"?y[_]=E:E.isMatrix3?(y[_]=E.elements[0],y[_+1]=E.elements[1],y[_+2]=E.elements[2],y[_+3]=0,y[_+4]=E.elements[3],y[_+5]=E.elements[4],y[_+6]=E.elements[5],y[_+7]=0,y[_+8]=E.elements[6],y[_+9]=E.elements[7],y[_+10]=E.elements[8],y[_+11]=0):ArrayBuffer.isView(E)?y.set(E.subarray(0,y.length-_),_):E.toArray(y,_)}function d(E,y,_,v){let C=E.value,I=y+"_"+_;if(Array.isArray(C)){v[I]===void 0&&(v[I]=[]);let x=v[I],D=!1;for(let S=0;S<C.length;S++)f(C[S],x,S)===!0&&(D=!0);return D}return f(C,v,I)}function f(E,y,_){if(y[_]===void 0)return typeof E=="number"||typeof E=="boolean"?y[_]=E:ArrayBuffer.isView(E)?y[_]=E.slice():y[_]=E.clone(),!0;{let v=y[_];if(typeof E=="number"||typeof E=="boolean"){if(v!==E)return y[_]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(v.equals(E)===!1)return v.copy(E),!0}}return!1}function m(E){let y=E.uniforms,_=0,v=16;for(let I=0,x=y.length;I<x;I++){let D=Array.isArray(y[I])?y[I]:[y[I]];for(let S=0,R=D.length;S<R;S++){let w=D[S],b=Array.isArray(w.value)?w.value:[w.value],Q=Array.isArray(y[I])||Array.isArray(w.value),F=_;for(let U=0,z=b.length;U<z;U++){let G=b[U],Y=g(G,Q),X=_%v,rt=X%Y.boundary,Bt=X+rt;_+=rt,Bt!==0&&v-Bt<Y.storage&&(_+=v-Bt),U===0&&(F=_),_+=Y.storage}let H=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new H((_-F)/Float32Array.BYTES_PER_ELEMENT),w.__offset=F}}let C=_%v;return C>0&&(_+=v-C),E.__size=_,E.__cache={},this}function g(E,y){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=16,_.storage=48):E.isMatrix4?(_.boundary=16,_.storage=64):E.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(_.boundary=16,_.storage=E.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",E),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function u(E){let y=E.target;y.removeEventListener("dispose",u),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let E in s)n.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:p}}function fI(){return $i===null&&($i=new yi(dI,16,16,oi,fe),$i.name="DFG_LUT",$i.minFilter=$t,$i.magFilter=$t,$i.wrapS=ui,$i.wrapT=ui,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var wf,bf,Tf,Rf,Df,Qf,Lf,Nf,Ff,Uf,Pf,Of,kf,Gf,Hf,zf,Vf,Kf,Yf,Wf,qf,Jf,Xf,Zf,jf,$f,tp,ep,ip,np,sp,rp,ap,op,lp,cp,hp,Ap,up,dp,fp,pp,gp,mp,Ip,Ep,Cp,_p,yp,vp,xp,Bp,Mp,Sp,wp,bp,Tp,Rp,Dp,Qp,Lp,Np,Fp,Up,Pp,Op,kp,Gp,Hp,zp,Vp,Kp,Yp,Wp,qp,Jp,Xp,Zp,jp,$p,tg,eg,ig,ng,sg,rg,ag,og,lg,cg,hg,Ag,ug,dg,fg,pg,gg,mg,Ig,Eg,Cg,_g,yg,vg,xg,Bg,Mg,Sg,wg,bg,Tg,Rg,Dg,Qg,Lg,Ng,Fg,Ug,Pg,Og,kg,Gg,Hg,zg,Vg,Kg,Yg,Wg,qg,Jg,Xg,Zg,jg,$g,tm,em,im,nm,sm,rm,am,Ht,ms,Ro,om,CA,lm,Ec,It,tn,bo,hm,kA,_A,gm,mm,GA,HA,Im,Em,Cm,Qo,Rm,zA,VA,KA,YA,WA,qA,yA,vA,xA,BA,MA,Cc,_c,yc,mc,lr,C0,_0,bA,B0,To,R0,Q0,N0,U0,O0,H0,xc,Bc,X0,tI,eI,iI,nI,PA,zr,Ic,lI,cI,Mc,Sc,hI,JA,dI,$i,Lo,Mi=ce(()=>{gc();gc();wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gf=`#ifdef USE_IRIDESCENCE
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
#endif`,Hf=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ANISOTROPY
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,Bp=`uniform sampler2D dfgLUT;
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
}`,Mp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,jg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,tm=`#define TOON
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
}`,em=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:wf,alphahash_pars_fragment:bf,alphamap_fragment:Tf,alphamap_pars_fragment:Rf,alphatest_fragment:Df,alphatest_pars_fragment:Qf,aomap_fragment:Lf,aomap_pars_fragment:Nf,batching_pars_vertex:Ff,batching_vertex:Uf,begin_vertex:Pf,beginnormal_vertex:Of,bsdfs:kf,iridescence_fragment:Gf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:Yf,color_fragment:Wf,color_pars_fragment:qf,color_pars_vertex:Jf,color_vertex:Xf,common:Zf,defaultnormal_vertex:jf,displacementmap_pars_vertex:$f,displacementmap_vertex:tp,emissivemap_fragment:ep,emissivemap_pars_fragment:ip,colorspace_fragment:np,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:ap,envmap_pars_fragment:op,envmap_pars_vertex:lp,envmap_physical_pars_fragment:Ep,envmap_vertex:cp,fog_vertex:hp,fog_pars_vertex:Ap,fog_fragment:up,fog_pars_fragment:dp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:mp,lights_pars_begin:Ip,lights_toon_fragment:Cp,lights_toon_pars_fragment:_p,lights_phong_fragment:yp,lights_phong_pars_fragment:vp,lights_physical_fragment:xp,lights_physical_pars_fragment:Bp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:wp,lightprobes_pars_fragment:bp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Qp,map_fragment:Lp,map_pars_fragment:Np,map_particle_fragment:Fp,map_particle_pars_fragment:Up,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Op,morphinstance_vertex:kp,morphcolor_vertex:Gp,morphnormal_vertex:Hp,morphtarget_pars_vertex:zp,morphtarget_vertex:Vp,normal_fragment_begin:Kp,normal_fragment_maps:Yp,normal_pars_fragment:Wp,normal_pars_vertex:qp,normal_vertex:Jp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:$p,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ig,premultiplied_alpha_fragment:ng,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:ag,roughnessmap_fragment:og,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:hg,shadowmap_vertex:Ag,shadowmask_pars_fragment:ug,skinbase_vertex:dg,skinning_pars_vertex:fg,skinning_vertex:pg,skinnormal_vertex:gg,specularmap_fragment:mg,specularmap_pars_fragment:Ig,tonemapping_fragment:Eg,tonemapping_pars_fragment:Cg,transmission_fragment:_g,transmission_pars_fragment:yg,uv_pars_fragment:vg,uv_pars_vertex:xg,uv_vertex:Bg,worldpos_vertex:Mg,background_vert:Sg,background_frag:wg,backgroundCube_vert:bg,backgroundCube_frag:Tg,cube_vert:Rg,cube_frag:Dg,depth_vert:Qg,depth_frag:Lg,distance_vert:Ng,distance_frag:Fg,equirect_vert:Ug,equirect_frag:Pg,linedashed_vert:Og,linedashed_frag:kg,meshbasic_vert:Gg,meshbasic_frag:Hg,meshlambert_vert:zg,meshlambert_frag:Vg,meshmatcap_vert:Kg,meshmatcap_frag:Yg,meshnormal_vert:Wg,meshnormal_frag:qg,meshphong_vert:Jg,meshphong_frag:Xg,meshphysical_vert:Zg,meshphysical_frag:jg,meshtoon_vert:$g,meshtoon_frag:tm,points_vert:em,points_frag:im,shadow_vert:nm,shadow_frag:sm,sprite_vert:rm,sprite_frag:am},ms=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new re({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:rs});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===Te&&(e.minFilter=$t),new Fn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ro=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fn(1,10,null),this._boxMesh=new Xt(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Zi||t.mapping===Pn?(this._cubemapMaterial===null&&(this._cubemapMaterial=EA(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=IA(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=EA(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=IA(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};om=256,CA=256,lm=512,Ec=class{constructor(t){this._cubeMapGenerator=new Ro(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(So(6/r),16),om),o=Math.min(2*a,CA),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Do(a,!1,!1),i.texture.minFilter=$t);let A=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cm());let d=this._blurMaterial.uniforms;return d.envMap.value=A.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(A.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Zi||t.mapping===Pn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(So(s),CA),lm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Do(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};It={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},tn={basic:{uniforms:ei([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:ei([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:ei([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:ei([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:ei([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new te(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:ei([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:ei([It.points,It.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:ei([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:ei([It.common,It.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:ei([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:ei([It.sprite,It.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:ei([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:ei([It.lights,It.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};tn.physical={uniforms:ei([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};bo={r:0,b:0,g:0},hm=new se,kA=new Ft;kA.set(-1,0,0,0,1,0,0,0,1);_A=256,gm=3,mm=20,GA=256,HA=16,Im=3,Em=new k,Cm=new te,Qo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ro(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Em}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let A=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Cm));let u=new Fn(i,s,h);return u.position.copy(o),u.update(l,t),l.autoClear=A,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_A,So(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===Pn?this._setSize(t.image.length===0?_A:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Do(t,!1,!1),i=Math.log2(t)-gm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Do(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=ym());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/HA);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Im)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(GA*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vm());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};Rm={[Xl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[$l]:"ACES_FILMIC_TONE_MAPPING",[ec]:"AGX_TONE_MAPPING",[ic]:"NEUTRAL_TONE_MAPPING",[tc]:"CUSTOM_TONE_MAPPING"};zA=new je,VA=new Ui(1,1),KA=new Dr(1),YA=new Hs,WA=new bn,qA=new Tr,yA=[],vA=[],xA=new Float32Array(16),BA=new Float32Array(9),MA=new Float32Array(4);Cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}},_c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I0(e.type)}},yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},mc=/(\w+)(\])?(\[|\.)?/g;lr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);E0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};C0=37297,_0=0;bA=new Ft;B0={[Xl]:"Linear",[Zl]:"Reinhard",[jl]:"Cineon",[$l]:"ACESFilmic",[ec]:"AgX",[ic]:"Neutral",[tc]:"Custom"};To=new k;R0=/^[ \t]*#include +<([\w\d./]+)>/gm;Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;N0={[Pr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};U0={[Pn]:"ENVMAP_MODE_REFRACTION"};O0={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[Zh]:"ENVMAP_BLENDING_MIX",[jh]:"ENVMAP_BLENDING_ADD"};H0=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bc(t),e.set(t,i)),i}},Bc=class{constructor(t){this.id=H0++,this.code=t,this.usedTimes=0}};X0=0;tI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eI=`uniform sampler2D shadow_pass;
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
}`,iI=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],nI=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],PA=new se,zr=new k,Ic=new k;lI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cI=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new re({vertexShader:lI,fragmentShader:cI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,A=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",u=new Mc,p={},E=e.getContextAttributes(),y=null,_=null,v=[],C=[],I=new Ot,x=null,D=null,S=new Ye;S.viewport=new zt;let R=new Ye;R.viewport=new zt;let w=[S,R],b=new ro,Q=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=v[J];return lt===void 0&&(lt=new zs,v[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=v[J];return lt===void 0&&(lt=new zs,v[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=v[J];return lt===void 0&&(lt=new zs,v[J]=lt),lt.getHandSpace()};function H(J){let lt=C.indexOf(J.inputSource);if(lt===-1)return;let Ct=v[lt];Ct!==void 0&&(Ct.update(J.inputSource,J.frame,c||a),Ct.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let J=0;J<v.length;J++){let lt=C[J];lt!==null&&(C[J]=null,v[J].disconnect(lt))}Q=null,F=null,u.reset();for(let J in p)delete p[J];if(t.setRenderTarget(y),f=null,d=null,A=null,s=null,_=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(I.width,I.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return A===null&&g&&(A=new XRWebGLBinding(s,e)),A},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),E.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,wt=null,mt=null;E.depth&&(mt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=E.stencil?ji:Yi,wt=E.stencil?os:fi);let Pt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};A=this.getBinding(),d=A.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ne(d.textureWidth,d.textureHeight,{format:xe,type:Lt,depthTexture:new Ui(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ne(f.framebufferWidth,f.framebufferHeight,{format:xe,type:Lt,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function z(J){for(let lt=0;lt<J.removed.length;lt++){let Ct=J.removed[lt],wt=C.indexOf(Ct);wt>=0&&(C[wt]=null,v[wt].disconnect(Ct))}for(let lt=0;lt<J.added.length;lt++){let Ct=J.added[lt],wt=C.indexOf(Ct);if(wt===-1){for(let Pt=0;Pt<v.length;Pt++)if(Pt>=C.length){C.push(Ct),wt=Pt;break}else if(C[Pt]===null){C[Pt]=Ct,wt=Pt;break}if(wt===-1)break}let mt=v[wt];mt&&mt.connect(Ct)}}function G(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,Ct=J.far;u.texture!==null&&(u.depthNear>0&&(lt=u.depthNear),u.depthFar>0&&(Ct=u.depthFar)),b.near=R.near=S.near=lt,b.far=R.far=S.far=Ct,(Q!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),Q=b.near,F=b.far),b.layers.mask=J.layers.mask|6,S.layers.mask=b.layers.mask&-5,R.layers.mask=b.layers.mask&-3;let wt=J.parent,mt=b.cameras;G(b,wt);for(let Pt=0;Pt<mt.length;Pt++)G(mt[Pt],wt);b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrixInverse.copy(S.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,b,wt)};function Y(J,lt,Ct){Ct===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(Ct.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ga*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(b)},this.getCameraTexture=function(J){return p[J]};let X=null;function rt(J,lt){if(h=lt.getViewerPose(c||a),m=lt,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let wt=!1;Ct.length!==b.cameras.length&&(b.cameras.length=0,wt=!0);for(let bt=0;bt<Ct.length;bt++){let ae=Ct[bt],Ee=null;if(f!==null)Ee=f.getViewport(ae);else{let Ve=A.getViewSubImage(d,ae);Ee=Ve.viewport,bt===0&&(t.setRenderTargetTextures(_,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(_))}let Wt=w[bt];Wt===void 0&&(Wt=new Ye,Wt.layers.enable(bt),Wt.viewport=new zt,w[bt]=Wt),Wt.matrix.fromArray(ae.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(ae.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),bt===0&&(b.matrix.copy(Wt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),wt===!0&&b.cameras.push(Wt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){A=i.getBinding();let bt=A.getDepthInformation(Ct[0]);bt&&bt.isValid&&bt.texture&&u.init(bt,s.renderState)}if(mt&&mt.includes("camera-access")&&g){t.state.unbindTexture(),A=i.getBinding();for(let bt=0;bt<Ct.length;bt++){let ae=Ct[bt].camera;if(ae){let Ee=p[ae];Ee||(Ee=new Qr,p[ae]=Ee);let Wt=A.getCameraImage(ae);Ee.sourceTexture=Wt}}}}for(let Ct=0;Ct<v.length;Ct++){let wt=C[Ct],mt=v[Ct];wt!==null&&mt!==void 0&&mt.update(wt,lt,c||a)}X&&X(J,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),m=null}let Bt=new OA;Bt.setAnimationLoop(rt),this.setAnimationLoop=function(J){X=J},this.dispose=function(){}}},hI=new se,JA=new Ft;JA.set(-1,0,0,0,1,0,0,0,1);dI=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;Lo=class{constructor(t={}){let{canvas:e=lA(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Lt}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let g=f,u=new Set([Ao,ho,co]),p=new Set([Lt,fi,fn,os,oo,lo]),E=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,C=null,I=[],x=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1,w=null,b=null,Q=null,F=null;this._outputColorSpace=be;let H=0,U=0,z=null,G=-1,Y=null,X=new zt,rt=new zt,Bt=null,J=new te(0),lt=0,Ct=e.width,wt=e.height,mt=1,Pt=null,Be=null,bt=new zt(0,0,Ct,wt),ae=new zt(0,0,Ct,wt),Ee=!1,Wt=new es,Ve=new Ya,Se=!1,gi=!1,Ce=new se,wi=new k,Ke=new zt,ci={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mi=!1;function Ii(){return z===null?mt:1}let O=i;function Ei(M,P){return e.getContext(M,P)}let _e,ye,ht,Ue,Tt,Ut,T,B,V,it,tt,ot,At,j,$,ct,_t,N,Z,nt,at,ft,pt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:A};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),O===null){let P="webgl2";if(O=Ei(P,M),O===null)throw Ei(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(M){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt("WebGLRenderer: "+M.message),M}function Rt(){_e=new Bm(O),_e.init(),at=new oI(O,_e),ye=new fm(O,_e,t,at),ht=new rI(O,_e),ye.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),b=O.createFramebuffer(),Q=O.createFramebuffer(),F=O.createFramebuffer(),Ue=new wm(O),Tt=new K0,Ut=new aI(O,_e,ht,Tt,ye,at,Ue),T=new xm(S),B=new Sf(O),ft=new um(O,B),V=new Mm(O,B,Ue,ft),it=new Tm(O,V,B,ft,Ue),N=new bm(O,ye,Ut),$=new pm(Tt),tt=new V0(S,T,_e,ye,ft,$),ot=new AI(S,Tt),At=new W0,j=new $0(_e),_t=new Am(S,T,ht,it,m,l),ct=new sI(S,it,ye),pt=new uI(O,Ue,ye,ht),Z=new dm(O,_e,Ue),nt=new Sm(O,_e,Ue),Ue.programs=tt.programs,S.capabilities=ye,S.extensions=_e,S.properties=Tt,S.renderLists=At,S.shadowMap=ct,S.state=ht,S.info=Ue}g!==Lt&&(D=new Dm(g,e.width,e.height,o,s,r));let st=new Sc(S,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=_e.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=_e.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(M){M===void 0||M===mt||(mt=M,this.setSize(Ct,wt,!1))},this.getSize=function(M){return M.set(Ct,wt)},this.setSize=function(M,P,q=!0){if(st.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=M,wt=P,e.width=Math.floor(M*mt),e.height=Math.floor(P*mt),q===!0&&(e.style.width=M+"px",e.style.height=P+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(Ct*mt,wt*mt).floor()},this.setDrawingBufferSize=function(M,P,q){Ct=M,wt=P,mt=q,e.width=Math.floor(M*q),e.height=Math.floor(P*q),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(g===Lt){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(X)},this.getViewport=function(M){return M.copy(bt)},this.setViewport=function(M,P,q,K){M.isVector4?bt.set(M.x,M.y,M.z,M.w):bt.set(M,P,q,K),ht.viewport(X.copy(bt).multiplyScalar(Ii()).round())},this.getScissor=function(M){return M.copy(ae)},this.setScissor=function(M,P,q,K){M.isVector4?ae.set(M.x,M.y,M.z,M.w):ae.set(M,P,q,K),ht.scissor(rt.copy(ae).multiplyScalar(Ii()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(M){ht.setScissorTest(Ee=M)},this.setOpaqueSort=function(M){Pt=M},this.setTransparentSort=function(M){Be=M},this.getClearColor=function(M){return M.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,q=!0){let K=0;if(M){let W=!1;if(z!==null){let ut=z.texture.format;W=u.has(ut)}if(W){let ut=z.texture.type,yt=p.has(ut),dt=_t.getClearColor(),Et=_t.getClearAlpha(),St=dt.r,Nt=dt.g,qt=dt.b;yt?(E[0]=St,E[1]=Nt,E[2]=qt,E[3]=Et,O.clearBufferuiv(O.COLOR,0,E)):(y[0]=St,y[1]=Nt,y[2]=qt,y[3]=Et,O.clearBufferiv(O.COLOR,0,y))}else K|=O.COLOR_BUFFER_BIT}P&&(K|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),w=M},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),D!==null&&D.dispose(),_t.dispose(),At.dispose(),j.dispose(),Ut.dispose(),Tt.dispose(),T.dispose(),it.dispose(),V.dispose(),ft.dispose(),pt.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Xc),st.removeEventListener("sessionend",Zc),Yn.stop()};function kt(M){M.preventDefault(),yr("WebGLRenderer: Context Lost."),R=!0}function Mt(){yr("WebGLRenderer: Context Restored."),R=!1;let M=Ue.autoReset,P=ct.enabled,q=ct.autoUpdate,K=ct.needsUpdate,W=ct.type;Rt(),Ue.autoReset=M,ct.enabled=P,ct.autoUpdate=q,ct.needsUpdate=K,ct.type=W}function gt(M){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Gt(M){let P=M.target;P.removeEventListener("dispose",Gt),Qe(P)}function Qe(M){bi(M),Tt.remove(M)}function bi(M){let P=Tt.get(M).programs;P!==void 0&&(P.forEach(function(q){tt.releaseProgram(q)}),(M.isShaderMaterial||M.isNodeMaterial)&&tt.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,q,K,W,ut){P===null&&(P=ci);let yt=W.isMesh&&W.matrixWorld.determinantAffine()<0,dt=Pd(M,P,q,K,W);ht.setMaterial(K,yt);let Et=q.index,St=1;if(K.wireframe===!0){if(Et=V.getWireframeAttribute(q),Et===void 0)return;St=2}let Nt=q.drawRange,qt=q.attributes.position,xt=Nt.start*St,Kt=(Nt.start+Nt.count)*St;ut!==null&&(xt=Math.max(xt,ut.start*St),Kt=Math.min(Kt,(ut.start+ut.count)*St)),Et!==null?(xt=Math.max(xt,0),Kt=Math.min(Kt,Et.count)):qt!=null&&(xt=Math.max(xt,0),Kt=Math.min(Kt,qt.count));let we=Kt-xt;if(we<0||we===1/0)return;ft.setup(W,K,dt,q,Et);let de,le=Z;if(Et!==null&&(de=B.get(Et),le=nt,le.setIndex(de)),W.isMesh)K.wireframe===!0?(ht.setLineWidth(K.wireframeLinewidth*Ii()),le.setMode(O.LINES)):le.setMode(O.TRIANGLES);else if(W.isLine){let qe=K.linewidth;qe===void 0&&(qe=1),ht.setLineWidth(qe*Ii()),W.isLineSegments?le.setMode(O.LINES):W.isLineLoop?le.setMode(O.LINE_LOOP):le.setMode(O.LINE_STRIP)}else W.isPoints?le.setMode(O.POINTS):W.isSprite&&le.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))le.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,vt=W._multiDrawCounts,ii=W._multiDrawCount,ee=Et?B.get(Et).bytesPerElement:1,Wn=Tt.get(K).currentProgram.getUniforms();for(let Je=0;Je<ii;Je++)Wn.setValue(O,"_gl_DrawID",Je),le.render(qe[Je]/ee,vt[Je])}else if(W.isInstancedMesh)le.renderInstances(xt,we,W.count);else if(q.isInstancedBufferGeometry){let qe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,vt=Math.min(q.instanceCount,qe);le.renderInstances(xt,we,vt)}else le.render(xt,we)};function Jc(M,P,q,K){w!==null&&M.isNodeMaterial&&w.setObject(K,M),Se===!0&&$.setState(M,q,!1),M.transparent===!0&&M.side===ve&&M.forceSinglePass===!1?(M.side=We,M.needsUpdate=!0,fr(M,P,K),M.side=Un,M.needsUpdate=!0,fr(M,P,K),M.side=ve):fr(M,P,K)}this.compile=function(M,P,q=null){q===null&&(q=M),w!==null&&w.renderStart(M,P,q),C=j.get(q),C.init(P),x.push(C),q.traverseVisible(function(W){W.isLight&&W.layers.test(P.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),M!==q&&M.traverseVisible(function(W){W.isLight&&W.layers.test(P.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),C.setupLights(),w!==null&&w.updateLights(C.state.lightsArray),gi=this.localClippingEnabled,Se=$.init(this.clippingPlanes,gi),Se===!0&&$.setGlobalState(this.clippingPlanes,P),w!==null&&ct.render(C.state.shadowsArray,q,P);let K=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){let dt=ut[yt];Jc(dt,q,P,W),K.add(dt)}else Jc(ut,q,P,W),K.add(ut)}),C=x.pop(),w!==null&&w.renderEnd(),K},this.compileAsync=function(M,P,q=null){let K=this.compile(M,P,q);return new Promise(W=>{function ut(){if(K.forEach(function(yt){let Et=Tt.get(yt).currentProgram;(Et===void 0||Et.isReady())&&K.delete(yt)}),K.size===0){W(M);return}setTimeout(ut,10)}_e.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Al=null;function Fd(M){Al&&Al(M)}function Xc(){Yn.stop()}function Zc(){Yn.start()}let Yn=new OA;Yn.setAnimationLoop(Fd),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(M){Al=M,st.setAnimationLoop(M),M===null?Yn.stop():Yn.start()},st.addEventListener("sessionstart",Xc),st.addEventListener("sessionend",Zc),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;w!==null&&w.renderStart(M,P);let q=st.enabled===!0&&st.isPresenting===!0,K=D!==null&&(z===null||q)&&D.begin(S,z);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(P),P=st.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,P,z),C=j.get(M,x.length),C.init(P),C.state.textureUnits=Ut.getTextureUnits(),x.push(C),Ce.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ve.setFromArrayCamera(P):Wt.setFromProjectionMatrix(Ce,_i,P.reversedDepth),gi=this.localClippingEnabled,Se=$.init(this.clippingPlanes,gi),v=At.get(M,I.length),v.init(),I.push(v),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let yt=S.xr.getDepthSensingMesh();yt!==null&&ul(yt,P,-1/0,S.sortObjects)}ul(M,P,0,S.sortObjects),v.finish(),w!==null&&w.updateLights(C.state.lightsArray),S.sortObjects===!0&&v.sort(Pt,Be),mi=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,mi&&_t.addToRenderList(v,M),this.info.autoReset===!0&&this.info.reset(),Se===!0&&$.beginShadows();let W=C.state.shadowsArray;if(ct.render(W,M,P),Se===!0&&$.endShadows(),(K&&D.hasRenderPass())===!1){let yt=v.opaque,dt=v.transmissive;if(C.setupLights(),P.isArrayCamera){let Et=P.cameras;if(dt.length>0)for(let St=0,Nt=Et.length;St<Nt;St++){let qt=Et[St];$c(yt,dt,M,qt)}mi&&_t.render(M);for(let St=0,Nt=Et.length;St<Nt;St++){let qt=Et[St];jc(v,M,qt,qt.viewport)}}else dt.length>0&&$c(yt,dt,M,P),mi&&_t.render(M),jc(v,M,P)}z!==null&&U===0&&(Ut.updateMultisampleRenderTarget(z),Ut.updateRenderTargetMipmap(z)),K&&D.end(S),M.isScene===!0&&M.onAfterRender(S,M,P),ft.resetDefaultState(),G=-1,Y=null,x.pop(),x.length>0?(C=x[x.length-1],Ut.setTextureUnits(C.state.textureUnits),Se===!0&&$.setGlobalState(S.clippingPlanes,C.state.camera)):C=null,I.pop(),I.length>0?v=I[I.length-1]:v=null,w!==null&&w.renderEnd()};function ul(M,P,q,K){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)C.pushLight(M),M.castShadow&&C.pushShadow(M);else if(M.isSprite){let yt=P.isArrayCamera?Ve:Wt;if(!M.frustumCulled||M.intersectsFrustum(yt)){K&&Ke.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ce);let dt=it.update(M),Et=M.material;Et.visible&&v.push(M,dt,Et,q,Ke.z,null,P)}}else if(M.isMesh||M.isLine||M.isPoints){let yt=P.isArrayCamera?Ve:Wt;if(!M.frustumCulled||M.intersectsFrustum(yt)){let dt=it.update(M),Et=M.material;if(K&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ke.copy(M.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ke.copy(dt.boundingSphere.center)),Ke.applyMatrix4(M.matrixWorld).applyMatrix4(Ce)),Array.isArray(Et)){let St=dt.groups;for(let Nt=0,qt=St.length;Nt<qt;Nt++){let xt=St[Nt],Kt=Et[xt.materialIndex];Kt&&Kt.visible&&v.push(M,dt,Kt,q,Ke.z,xt,P)}}else Et.visible&&v.push(M,dt,Et,q,Ke.z,null,P)}}}let ut=M.children;for(let yt=0,dt=ut.length;yt<dt;yt++)ul(ut[yt],P,q,K)}function jc(M,P,q,K){let{opaque:W,transmissive:ut,transparent:yt}=M;C.setupLightsView(q),Se===!0&&$.setGlobalState(S.clippingPlanes,q),K&&ht.viewport(X.copy(K)),W.length>0&&na(W,P,q),ut.length>0&&na(ut,P,q),yt.length>0&&na(yt,P,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function $c(M,P,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[K.id]===void 0){let xt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[K.id]=new Ne(1,1,{generateMipmaps:!0,type:xt?fe:Lt,minFilter:Te,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let ut=C.state.transmissionRenderTarget[K.id],yt=K.viewport||X;ut.setSize(yt.z*S.transmissionResolutionScale,yt.w*S.transmissionResolutionScale);let dt=S.getRenderTarget(),Et=S.getActiveCubeFace(),St=S.getActiveMipmapLevel();S.setRenderTarget(ut),S.getClearColor(J),lt=S.getClearAlpha(),lt<1&&S.setClearColor(16777215,.5),S.clear(),mi&&_t.render(q);let Nt=S.toneMapping;S.toneMapping=Bi;let qt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),C.setupLightsView(K),Se===!0&&$.setGlobalState(S.clippingPlanes,K),na(M,q,K),Ut.updateMultisampleRenderTarget(ut),Ut.updateRenderTargetMipmap(ut),_e.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Kt=0,we=P.length;Kt<we;Kt++){let de=P[Kt],{object:le,geometry:qe,material:vt,group:ii}=de;if(vt.side===ve&&le.layers.test(K.layers)){let ee=vt.side;vt.side=We,vt.needsUpdate=!0,th(le,q,K,qe,vt,ii),vt.side=ee,vt.needsUpdate=!0,xt=!0}}xt===!0&&(Ut.updateMultisampleRenderTarget(ut),Ut.updateRenderTargetMipmap(ut))}S.setRenderTarget(dt,Et,St),S.setClearColor(J,lt),qt!==void 0&&(K.viewport=qt),S.toneMapping=Nt}function na(M,P,q){let K=P.isScene===!0?P.overrideMaterial:null;for(let W=0,ut=M.length;W<ut;W++){let yt=M[W],{object:dt,geometry:Et,group:St}=yt,Nt=yt.material;Nt.allowOverride===!0&&K!==null&&(Nt=K),dt.layers.test(q.layers)&&th(dt,P,q,Et,Nt,St)}}function th(M,P,q,K,W,ut){w!==null&&W.isNodeMaterial&&w.setObject(M,W),M.onBeforeRender(S,P,q,K,W,ut),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(S,P,q,K,M,ut),W.transparent===!0&&W.side===ve&&W.forceSinglePass===!1?(W.side=We,W.needsUpdate=!0,S.renderBufferDirect(q,P,K,W,M,ut),W.side=Un,W.needsUpdate=!0,S.renderBufferDirect(q,P,K,W,M,ut),W.side=ve):S.renderBufferDirect(q,P,K,W,M,ut),M.onAfterRender(S,P,q,K,W,ut)}function eh(M){let P=0;for(let q of M)q.texture!==null&&P++;return P}function fr(M,P,q){P.isScene!==!0&&(P=ci);let K=Tt.get(M),W=C.state.lights,ut=C.state.shadowsArray,yt=W.state.version,dt=tt.getParameters(M,W.state,ut,P,q,C.state.lightProbeGridArray),Et=tt.getProgramCacheKey(dt),St=K.programs;K.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,K.fog=P.fog;let Nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;K.envMap=T.get(M.envMap||K.environment,Nt),K.envMapRotation=K.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,St===void 0&&(M.addEventListener("dispose",Gt),St=new Map,K.programs=St,K.programVariants=new Map);let qt=St.get(Et);if(qt!==void 0){if(K.currentProgram===qt&&K.lightsStateVersion===yt)return nh(M,dt),qt}else dt.uniforms=tt.getUniforms(M),w!==null&&M.isNodeMaterial&&w.build(M,q,dt),M.onBeforeCompile(dt,S),qt=tt.acquireProgram(dt,Et),St.set(Et,qt),K.uniforms=dt.uniforms;let xt=K.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(xt.clippingPlanes=$.uniform),nh(M,dt),K.needsLights=kd(M),K.lightsStateVersion=yt,K.needsLights&&(xt.ambientLightColor.value=W.state.ambient,xt.sunLights.value=W.state.sun,xt.sunLightShadows.value=W.state.sunShadow,xt.directionalLights.value=W.state.directional,xt.directionalLightShadows.value=W.state.directionalShadow,xt.spotLights.value=W.state.spot,xt.spotLightShadows.value=W.state.spotShadow,xt.rectAreaLights.value=W.state.rectArea,xt.ltc_1.value=W.state.rectAreaLTC1,xt.ltc_2.value=W.state.rectAreaLTC2,xt.pointLights.value=W.state.point,xt.pointLightShadows.value=W.state.pointShadow,xt.hemisphereLights.value=W.state.hemi,xt.sunShadowMatrix.value=W.state.sunShadowMatrix,xt.sunShadowCascade.value=W.state.sunShadowCascade,xt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,xt.spotLightMatrix.value=W.state.spotLightMatrix,xt.spotLightMap.value=W.state.spotLightMap,xt.pointShadowMatrix.value=W.state.pointShadowMatrix),K.numLightProbeGrids=eh(C.state.lightProbeGridArray),K.currentProgram=qt,K.uniformsList=null,qt}function Ud(M,P,q,K,W){let ut=Tt.get(M),yt=ut.currentProgram.id+","+K+","+W,dt=ut.programVariants.get(yt);return dt===void 0?(dt=fr(M,P,q),ut.programVariants.set(yt,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=K,ut.toneMapping=W),dt}function ih(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=lr.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function nh(M,P){let q=Tt.get(M);q.outputColorSpace=P.outputColorSpace,q.batching=P.batching,q.batchingColor=P.batchingColor,q.instancing=P.instancing,q.instancingColor=P.instancingColor,q.instancingMorph=P.instancingMorph,q.skinning=P.skinning,q.morphTargets=P.morphTargets,q.morphNormals=P.morphNormals,q.morphColors=P.morphColors,q.morphTargetsCount=P.morphTargetsCount,q.numClippingPlanes=P.numClippingPlanes,q.numIntersection=P.numClipIntersection,q.vertexAlphas=P.vertexAlphas,q.vertexTangents=P.vertexTangents,q.toneMapping=P.toneMapping}function Pd(M,P,q,K,W){P.isScene!==!0&&(P=ci),Ut.resetTextureUnits();let ut=P.fog,yt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?P.environment:null,dt=z===null?S.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Yt.workingColorSpace,Et=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,St=T.get(K.envMap||yt,Et),Nt=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qt=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),xt=!!q.morphAttributes.position,Kt=!!q.morphAttributes.normal,we=!!q.morphAttributes.color,de=Bi;K.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(de=S.toneMapping);let le=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,qe=le!==void 0?le.length:0,vt=Tt.get(K),ii=C.state.lights;if(Se===!0&&(gi===!0||M!==Y)){let ge=M===Y&&K.id===G;$.setState(K,M,ge)}let ee=!1,Wn=!1;K.version===vt.__version?vt.needsLights&&vt.lightsStateVersion!==ii.state.version||W.isBatchedMesh&&vt.batching===!1||!W.isBatchedMesh&&vt.batching===!0||W.isBatchedMesh&&vt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&vt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&vt.instancing===!1||!W.isInstancedMesh&&vt.instancing===!0||W.isSkinnedMesh&&vt.skinning===!1||!W.isSkinnedMesh&&vt.skinning===!0||W.isInstancedMesh&&vt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&vt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&vt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&vt.instancingMorph===!1&&W.morphTexture!==null||vt.envMap!==St||K.fog===!0&&vt.fog!==ut||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==$.numPlanes||vt.numIntersection!==$.numIntersection)||vt.vertexAlphas!==Nt||vt.vertexTangents!==qt||vt.morphTargets!==xt||vt.morphNormals!==Kt||vt.morphColors!==we||vt.morphTargetsCount!==qe||vt.numLightProbeGrids!==eh(C.state.lightProbeGridArray)?ee=!0:(vt.outputColorSpace!==dt||vt.toneMapping!==de)&&(Wn=!0):(ee=!0,vt.__version=K.version);let Je=vt.currentProgram;(ee===!0||Wn===!0)&&(Je=Wn===!0?Ud(K,P,W,dt,de):fr(K,P,W),w&&K.isNodeMaterial&&w.onUpdateProgram(K,Je,vt));let sa=!1,xn=!1,qn=!1,Zt=Je.getUniforms(),ze=vt.uniforms;if(ht.useProgram(Je.program)&&(sa=!0,xn=!0,qn=!0),K.id!==G&&(G=K.id,xn=!0),sa||Y!==M){ht.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Zt.setValue(O,"projectionMatrix",M.projectionMatrix),Zt.setValue(O,"viewMatrix",M.matrixWorldInverse);let Pe=Zt.map.cameraPosition;Pe!==void 0&&Pe.setValue(O,wi.setFromMatrixPosition(M.matrixWorld)),ye.logarithmicDepthBuffer&&Zt.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Zt.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),Y!==M&&(Y=M,xn=!0,qn=!0)}if(vt.needsLights&&(ii.state.sunShadowMap.length>0&&Zt.setValue(O,"sunShadowMap",ii.state.sunShadowMap,Ut),ii.state.directionalShadowMap.length>0&&Zt.setValue(O,"directionalShadowMap",ii.state.directionalShadowMap,Ut),ii.state.spotShadowMap.length>0&&Zt.setValue(O,"spotShadowMap",ii.state.spotShadowMap,Ut),ii.state.pointShadowMap.length>0&&Zt.setValue(O,"pointShadowMap",ii.state.pointShadowMap,Ut)),W.isSkinnedMesh){Zt.setOptional(O,W,"bindMatrix"),Zt.setOptional(O,W,"bindMatrixInverse");let ge=W.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),Zt.setValue(O,"boneTexture",ge.boneTexture,Ut))}W.isBatchedMesh&&(Zt.setOptional(O,W,"batchingTexture"),Zt.setValue(O,"batchingTexture",W._matricesTexture,Ut),Zt.setOptional(O,W,"batchingIdTexture"),Zt.setValue(O,"batchingIdTexture",W._indirectTexture,Ut),Zt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Zt.setValue(O,"batchingColorTexture",W._colorsTexture,Ut));let Ti=q.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&N.update(W,q,Je),(xn||vt.receiveShadow!==W.receiveShadow)&&(vt.receiveShadow=W.receiveShadow,Zt.setValue(O,"receiveShadow",W.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&P.environment!==null&&(ze.envMapIntensity.value=P.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=fI()),xn){if(Zt.setValue(O,"toneMappingExposure",S.toneMappingExposure),vt.needsLights&&Od(ze,qn),ut&&K.fog===!0&&ot.refreshFogUniforms(ze,ut),ot.refreshMaterialUniforms(ze,K,mt,wt,C.state.transmissionRenderTarget[M.id]),vt.needsLights&&vt.numLightProbeGrids>0){let ge=_,Pe=0;for(let Gi of C.state.lightProbeGridArray)Gi.texture!==null&&(ge.textures[Pe]=Gi.texture,ge.min[Pe]=Gi.boundingBox.min,ge.max[Pe]=Gi.boundingBox.max,ge.resolution[Pe]=Gi.resolution,ge.intensity[Pe]=Gi.intensity,Pe++);for(let Gi in ge)ge[Gi].length=Pe;ze.probesSH.value=ge.textures,ze.probesMin.value=ge.min,ze.probesMax.value=ge.max,ze.probesResolution.value=ge.resolution,ze.probesIntensity.value=ge.intensity}lr.upload(O,ih(vt),ze,Ut)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(lr.upload(O,ih(vt),ze,Ut),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Zt.setValue(O,"center",W.center),Zt.setValue(O,"modelViewMatrix",W.modelViewMatrix),Zt.setValue(O,"normalMatrix",W.normalMatrix),Zt.setValue(O,"modelMatrix",W.matrixWorld),K.uniformsGroups!==void 0){let ge=K.uniformsGroups;for(let Pe=0,Gi=ge.length;Pe<Gi;Pe++){let rh=ge[Pe];pt.update(rh,Je),pt.bind(rh,Je)}}return Je}function Od(M,P){M.ambientLightColor.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function kd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,P,q){let K=Tt.get(M);K.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Tt.get(M.texture).__webglTexture=P,Tt.get(M.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){let q=Tt.get(M);q.__webglFramebuffer=P,q.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,q=0){z=M,H=P,U=q;let K=null,W=!1,ut=!1;if(M){let dt=Tt.get(M);if(dt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),X.copy(M.viewport),rt.copy(M.scissor),Bt=M.scissorTest,ht.viewport(X),ht.scissor(rt),ht.setScissorTest(Bt),G=-1;return}else if(dt.__webglFramebuffer===void 0)Ut.setupRenderTarget(M);else if(dt.__hasExternalTextures)Ut.rebindTextures(M,Tt.get(M.texture).__webglTexture,Tt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Nt=M.depthTexture;if(dt.__boundDepthTexture!==Nt){if(Nt!==null&&Tt.has(Nt)&&(M.width!==Nt.image.width||M.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(M)}}let Et=M.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(ut=!0);let St=Tt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(St[P])?K=St[P][q]:K=St[P],W=!0):M.samples>0&&Ut.useMultisampledRTT(M)===!1?K=Tt.get(M).__webglMultisampledFramebuffer:Array.isArray(St)?K=St[q]:K=St,X.copy(M.viewport),rt.copy(M.scissor),Bt=M.scissorTest}else X.copy(bt).multiplyScalar(mt).round(),rt.copy(ae).multiplyScalar(mt).round(),Bt=Ee;if(q!==0&&(K=b),ht.bindFramebuffer(O.FRAMEBUFFER,K)&&ht.drawBuffers(M,K),ht.viewport(X),ht.scissor(rt),ht.setScissorTest(Bt),W){let dt=Tt.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+P,dt.__webglTexture,q)}else if(ut){let dt=P;for(let Et=0;Et<M.textures.length;Et++){let St=Tt.get(M.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,St.__webglTexture,q,dt)}}else if(M!==null&&q!==0){let dt=Tt.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,q)}G=-1};function sh(M){let P=Tt.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=ye.textureFormatReadable(M.format),P.__typeReadable=ye.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,q,K,W,ut,yt,dt=0){if(!(M&&M.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Tt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&yt!==void 0&&(Et=Et[yt]),Array.isArray(Et)&&(Et=Et[0]),Et){let St=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,Et);try{let Nt=M.textures[dt],qt=Nt.format,xt=Nt.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Kt=sh(Nt);if(Kt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-K&&q>=0&&q<=M.height-W&&O.readPixels(P,q,K,W,at.convert(qt),at.convert(xt),ut)}finally{ht.bindFramebuffer(O.READ_FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(M,P,q,K,W,ut,yt,dt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Tt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&yt!==void 0&&(Et=Et[yt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(P>=0&&P<=M.width-K&&q>=0&&q<=M.height-W){let St=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,Et);let Nt=M.textures[dt],qt=Nt.format,xt=Nt.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Kt=sh(Nt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.bufferData(O.PIXEL_PACK_BUFFER,ut.byteLength,O.STREAM_READ),O.readPixels(P,q,K,W,at.convert(qt),at.convert(xt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(O.READ_FRAMEBUFFER,St);let de=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hA(O,de,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ut),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(we),O.deleteSync(de),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,q=0){let K=Math.pow(2,-q),W=Math.floor(M.image.width*K),ut=Math.floor(M.image.height*K),yt=P!==null?P.x:0,dt=P!==null?P.y:0;Ut.setTexture2D(M,0),ht.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,yt,dt,W,ut),ht.unbindTexture()},this.copyTextureToTexture=function(M,P,q=null,K=null,W=0,ut=0){let yt,dt,Et,St,Nt,qt,xt,Kt,we,de=M.isCompressedTexture?M.mipmaps[ut]:M.image;if(q!==null)yt=q.max.x-q.min.x,dt=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,St=q.min.x,Nt=q.min.y,qt=q.isBox3?q.min.z:0;else{let Zt=Math.pow(2,-W);yt=Math.floor(M.width*Zt),dt=Math.floor(M.height*Zt),M.isDataArrayTexture?Et=de.depth:M.isData3DTexture?Et=Math.floor(de.depth*Zt):Et=1,St=0,Nt=0,qt=0}K!==null?(xt=K.x,Kt=K.y,we=K.z):(xt=0,Kt=0,we=0);let le=at.convert(P.format),qe=at.convert(P.type),vt;P.isData3DTexture?(Ut.setTexture3D(P,0),vt=O.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ut.setTexture2DArray(P,0),vt=O.TEXTURE_2D_ARRAY):(Ut.setTexture2D(P,0),vt=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,P.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,P.unpackAlignment);let ii=ht.getParameter(O.UNPACK_ROW_LENGTH),ee=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),Wn=ht.getParameter(O.UNPACK_SKIP_PIXELS),Je=ht.getParameter(O.UNPACK_SKIP_ROWS),sa=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,de.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,St),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Nt),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,qt);let xn=M.isDataArrayTexture||M.isData3DTexture,qn=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){let Zt=Tt.get(M),ze=Tt.get(P),Ti=Tt.get(Zt.__renderTarget),ge=Tt.get(ze.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,Ti.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Pe=0;Pe<Et;Pe++)xn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tt.get(M).__webglTexture,W,qt+Pe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tt.get(P).__webglTexture,ut,we+Pe)),O.blitFramebuffer(St,Nt,St+yt,Nt+dt,xt,Kt,xt+yt,Kt+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Tt.has(M)){let Zt=Tt.get(M),ze=Tt.get(P);ht.bindFramebuffer(O.READ_FRAMEBUFFER,Q),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let Ti=0;Ti<Et;Ti++)xn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.__webglTexture,W,qt+Ti):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Zt.__webglTexture,W),qn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.__webglTexture,ut,we+Ti):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ze.__webglTexture,ut),W!==0?O.blitFramebuffer(St,Nt,St+yt,Nt+dt,xt,Kt,xt+yt,Kt+dt,O.COLOR_BUFFER_BIT,O.NEAREST):qn?O.copyTexSubImage3D(vt,ut,xt,Kt,we+Ti,St,Nt,yt,dt):O.copyTexSubImage2D(vt,ut,xt,Kt,St,Nt,yt,dt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else qn?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(vt,ut,xt,Kt,we,yt,dt,Et,le,qe,de.data):P.isCompressedArrayTexture?O.compressedTexSubImage3D(vt,ut,xt,Kt,we,de.width,de.height,Et,le,de.data):O.texSubImage3D(vt,ut,xt,Kt,we,yt,dt,Et,le,qe,de):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ut,xt,Kt,yt,dt,le,qe,de.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ut,xt,Kt,de.width,de.height,le,de.data):O.texSubImage2D(O.TEXTURE_2D,ut,xt,Kt,yt,dt,le,qe,de);ht.pixelStorei(O.UNPACK_ROW_LENGTH,ii),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ee),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Wn),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Je),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,sa),ut===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&O.generateMipmap(vt),ht.unbindTexture()},this.initRenderTarget=function(M){Tt.get(M).__webglFramebuffer===void 0&&Ut.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ut.setTextureCube(M,0):M.isData3DTexture?Ut.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ut.setTexture2DArray(M,0):Ut.setTexture2D(M,0),ht.unbindTexture()},this.resetState=function(){H=0,U=0,z=null,ht.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}});var Uo,XA=ce(()=>{Uo=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let i=this.workersResolve[t];if(i&&i(e),this.queue.length){let{resolve:s,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=i,this.workers[s].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}});function ZA(n){return new TextDecoder().decode(n)}function jA(n){let t=new Uint8Array(n.buffer,n.byteOffset,ri.length);if(t[0]!==ri[0]||t[1]!==ri[1]||t[2]!==ri[2]||t[3]!==ri[3]||t[4]!==ri[4]||t[5]!==ri[5]||t[6]!==ri[6]||t[7]!==ri[7]||t[8]!==ri[8]||t[9]!==ri[9]||t[10]!==ri[10]||t[11]!==ri[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,s=new Is(n,ri.length,i,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),a=s._nextUint32(),o=s._nextUint32(),l=s._nextUint32(),c=s._nextUint64(),h=s._nextUint64(),A=3*Math.max(e.levelCount,1)*8,d=new Is(n,ri.length+i,A,!0);for(let X=0,rt=Math.max(e.levelCount,1);X<rt;X++)e.levels.push({levelData:new Uint8Array(n.buffer,n.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});let f=new Is(n,r,a,!0);f._skip(4);let m=f._nextUint16(),g=f._nextUint16(),u=f._nextUint16(),p=f._nextUint16(),E={vendorId:m,descriptorType:g,versionNumber:u,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},y=(p/4-6)/4;for(let X=0;X<y;X++){let rt={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&rt.channelType?(rt.sampleLower=f._nextInt32(),rt.sampleUpper=f._nextInt32()):(rt.sampleLower=f._nextUint32(),rt.sampleUpper=f._nextUint32()),E.samples[X]=rt}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(E);let _=new Is(n,o,l,!0);for(;_._offset<l;){let X=_._nextUint32(),rt=_._scan(X),Bt=ZA(rt);if(e.keyValue[Bt]=_._nextUint8Array(X-rt.byteLength-1),Bt.match(/^ktx/i)){let J=ZA(e.keyValue[Bt]);e.keyValue[Bt]=J.substring(0,J.lastIndexOf("\0"))}_._skip(X%4?4-X%4:0)}if(h<=0)return e;let v=new Is(n,c,h,!0),C=v._nextUint16(),I=v._nextUint16(),x=v._nextUint32(),D=v._nextUint32(),S=v._nextUint32(),R=v._nextUint32(),w=[];for(let X=0,rt=Math.max(e.levelCount,1);X<rt;X++)w.push({imageFlags:v._nextUint32(),rgbSliceByteOffset:v._nextUint32(),rgbSliceByteLength:v._nextUint32(),alphaSliceByteOffset:v._nextUint32(),alphaSliceByteLength:v._nextUint32()});let b=c+v._offset,Q=b+x,F=Q+D,H=F+S,U=new Uint8Array(n.buffer,n.byteOffset+b,x),z=new Uint8Array(n.buffer,n.byteOffset+Q,D),G=new Uint8Array(n.buffer,n.byteOffset+F,S),Y=new Uint8Array(n.buffer,n.byteOffset+H,R);return e.globalData={endpointCount:C,selectorCount:I,imageDescs:w,endpointsData:U,selectorsData:z,tablesData:G,extendedData:Y},e}var Is,Ty,ri,$A=ce(()=>{Is=class{constructor(t,e,i,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let i=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,s)}},Ty=new Uint8Array([0]),ri=[171,75,84,88,32,50,48,187,13,10,26,10]});var Kr,pe,Ar,en,wc,eu,tu,iu=ce(()=>{wc={env:{emscripten_notify_memory_growth:n=>{Ar=new Uint8Array(pe.exports.memory.buffer),en=new DataView(Ar.buffer)}}},eu=class{init(){return Kr||(typeof fetch<"u"?Kr=fetch(`data:application/wasm;base64,${tu}`).then(n=>n.arrayBuffer()).then(n=>WebAssembly.instantiate(n,wc)).then(this._init):Kr=WebAssembly.instantiate(Buffer.from(tu,"base64"),wc).then(this._init),Kr)}_init(n){pe=n.instance,wc.env.emscripten_notify_memory_growth(0)}decode(n,t=0){if(!pe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=n.byteLength,i=pe.exports.malloc(e);if(Ar.set(n,i),t===0&&(t=Number(pe.exports.ZSTD_findDecompressedSize(i,e))),t===-1){pe.exports.free(i);let o=[];for(let A of this.decodeStreaming([n]))o.push(A);if(o.length===1)return o[0];let l=o.reduce((A,d)=>A+d.byteLength,0),c=new Uint8Array(l),h=0;for(let A of o)c.set(A,h),h+=A.byteLength;return c}let s=pe.exports.malloc(t),r=pe.exports.ZSTD_decompress(s,t,i,e),a=Ar.slice(s,s+r);return pe.exports.free(i),pe.exports.free(s),a}*decodeStreaming(n){if(!pe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=pe.exports.ZSTD_DStreamInSize(),e=pe.exports.malloc(t),i=pe.exports.ZSTD_DStreamOutSize(),s=pe.exports.malloc(i),r=pe.exports.ZSTD_createDCtx(),a=4,o=4,l=pe.exports.malloc(12),c=pe.exports.malloc(12),h=0;for(let A of n){let d=pe.exports.malloc(A.byteLength);for(Ar.set(A,d),en.setInt32(l,d,!0),en.setInt32(l+a,A.byteLength,!0),en.setInt32(l+a+o,0,!0);en.getUint32(l+a+o,!0)<en.getUint32(l+a,!0);){en.setInt32(c,s,!0),en.setInt32(c+a,i,!0),en.setInt32(c+a+o,0,!0),h=pe.exports.ZSTD_decompressStream(r,c,l);let f=en.getUint32(c+a+o,!0);yield Ar.slice(s,s+f)}pe.exports.free(d)}if(pe.exports.ZSTD_freeDCtx(r),pe.exports.free(e),pe.exports.free(s),pe.exports.free(l),pe.exports.free(c),h!==0)throw new Error("Incomplete stream, more data expected.")}},tu="AGFzbQEAAAABpgEVYAF/AGADf39/AX9gA39/fwBgAX8Bf2AFf39/f38Bf2ACf38AYAABf2ACf38Bf2AEf39/fwF/YAd/f39/f39/AGAGf39/f39/AX9gB39/f39/f38Bf2AEf39/fwF+YAJ/fwF+YAF/AX5gDn9/f39/f39/f39/f39/AX9gCH9/f39/f39/AX9gCX9/f39/f39/fwF/YAN+f38BfmAFf39/f38AYAAAAicBA2Vudh9lbXNjcmlwdGVuX25vdGlmeV9tZW1vcnlfZ3Jvd3RoAAADPTwDAAMABgQLAQIHBwAICAkMBAQDBAIGAwEDAAgBDQEBAgMKBQAJAQoCDgAJDwICAhAREhMIBAcGBgEEABQEBQFwAQICBQcBAYICgIACBggBfwFBoJ8ECwepAg4GbWVtb3J5AgAPWlNURF9jcmVhdGVEQ3R4ABYNWlNURF9mcmVlREN0eAAZGVpTVERfZmluZERlY29tcHJlc3NlZFNpemUAHQ9aU1REX2RlY29tcHJlc3MANBJaU1REX0RTdHJlYW1JblNpemUANxNaU1REX0RTdHJlYW1PdXRTaXplADgVWlNURF9kZWNvbXByZXNzU3RyZWFtADkGbWFsbG9jAAEEZnJlZQACGV9faW5kaXJlY3RfZnVuY3Rpb25fdGFibGUBABlfZW1zY3JpcHRlbl9zdGFja19yZXN0b3JlAAQcZW1zY3JpcHRlbl9zdGFja19nZXRfY3VycmVudAAFIl9fY3hhX2luY3JlbWVudF9leGNlcHRpb25fcmVmY291bnQAOwkHAQBBAQsBPAwBCgrxtwM81ScBC38jAEEQayIKJAACQAJAAkACQAJAAkACQAJAAkACQCAAQfQBTQRAQagbKAIAIgRBECAAQQtqQfgDcSAAQQtJGyIGQQN2IgB2IgFBA3EEQAJAIAFBf3NBAXEgAGoiAkEDdCIBQdAbaiIAIAFB2BtqKAIAIgEoAggiBUYEQEGoGyAEQX4gAndxNgIADAELIAUgADYCDCAAIAU2AggLIAFBCGohACABIAJBA3QiAkEDcjYCBCABIAJqIgEgASgCBEEBcjYCBAwLCyAGQbAbKAIAIghNDQEgAQRAAkBBAiAAdCICQQAgAmtyIAEgAHRxaCIBQQN0IgBB0BtqIgIgAEHYG2ooAgAiACgCCCIFRgRAQagbIARBfiABd3EiBDYCAAwBCyAFIAI2AgwgAiAFNgIICyAAIAZBA3I2AgQgACAGaiIHIAFBA3QiASAGayIFQQFyNgIEIAAgAWogBTYCACAIBEAgCEF4cUHQG2ohAUG8GygCACECAn8gBEEBIAhBA3Z0IgNxRQRAQagbIAMgBHI2AgAgAQwBCyABKAIICyEDIAEgAjYCCCADIAI2AgwgAiABNgIMIAIgAzYCCAsgAEEIaiEAQbwbIAc2AgBBsBsgBTYCAAwLC0GsGygCACILRQ0BIAtoQQJ0QdgdaigCACICKAIEQXhxIAZrIQMgAiEBA0ACQCABKAIQIgBFBEAgASgCFCIARQ0BCyAAKAIEQXhxIAZrIgEgAyABIANJIgEbIQMgACACIAEbIQIgACEBDAELCyACKAIYIQkgAiACKAIMIgBHBEAgAigCCCIBIAA2AgwgACABNgIIDAoLIAIoAhQiAQR/IAJBFGoFIAIoAhAiAUUNAyACQRBqCyEFA0AgBSEHIAEiAEEUaiEFIAAoAhQiAQ0AIABBEGohBSAAKAIQIgENAAsgB0EANgIADAkLQX8hBiAAQb9/Sw0AIABBC2oiAUF4cSEGQawbKAIAIgdFDQBBHyEIQQAgBmshAyAAQfT//wdNBEAgBkEmIAFBCHZnIgBrdkEBcSAAQQF0a0E+aiEICwJAAkACQCAIQQJ0QdgdaigCACIBRQRAQQAhAAwBC0EAIQAgBkEZIAhBAXZrQQAgCEEfRxt0IQIDQAJAIAEoAgRBeHEgBmsiBCADTw0AIAEhBSAEIgMNAEEAIQMgASEADAMLIAAgASgCFCIEIAQgASACQR12QQRxaigCECIBRhsgACAEGyEAIAJBAXQhAiABDQALCyAAIAVyRQRAQQAhBUECIAh0IgBBACAAa3IgB3EiAEUNAyAAaEECdEHYHWooAgAhAAsgAEUNAQsDQCAAKAIEQXhxIAZrIgIgA0khASACIAMgARshAyAAIAUgARshBSAAKAIQIgEEfyABBSAAKAIUCyIADQALCyAFRQ0AIANBsBsoAgAgBmtPDQAgBSgCGCEIIAUgBSgCDCIARwRAIAUoAggiASAANgIMIAAgATYCCAwICyAFKAIUIgEEfyAFQRRqBSAFKAIQIgFFDQMgBUEQagshAgNAIAIhBCABIgBBFGohAiAAKAIUIgENACAAQRBqIQIgACgCECIBDQALIARBADYCAAwHCyAGQbAbKAIAIgVNBEBBvBsoAgAhAAJAIAUgBmsiAUEQTwRAIAAgBmoiAiABQQFyNgIEIAAgBWogATYCACAAIAZBA3I2AgQMAQsgACAFQQNyNgIEIAAgBWoiASABKAIEQQFyNgIEQQAhAkEAIQELQbAbIAE2AgBBvBsgAjYCACAAQQhqIQAMCQsgBkG0GygCACICSQRAQbQbIAIgBmsiATYCAEHAG0HAGygCACIAIAZqIgI2AgAgAiABQQFyNgIEIAAgBkEDcjYCBCAAQQhqIQAMCQtBACEAIAZBL2oiAwJ/QYAfKAIABEBBiB8oAgAMAQtBjB9CfzcCAEGEH0KAoICAgIAENwIAQYAfIApBDGpBcHFB2KrVqgVzNgIAQZQfQQA2AgBB5B5BADYCAEGAIAsiAWoiBEEAIAFrIgdxIgEgBk0NCEHgHigCACIFBEBB2B4oAgAiCCABaiIJIAhNIAUgCUlyDQkLAkBB5B4tAABBBHFFBEACQAJAAkACQEHAGygCACIFBEBB6B4hAANAIAAoAgAiCCAFTQRAIAUgCCAAKAIEakkNAwsgACgCCCIADQALC0EAEAMiAkF/Rg0DIAEhBEGEHygCACIAQQFrIgUgAnEEQCABIAJrIAIgBWpBACAAa3FqIQQLIAQgBk0NA0HgHigCACIABEBB2B4oAgAiBSAEaiIHIAVNIAAgB0lyDQQLIAQQAyIAIAJHDQEMBQsgBCACayAHcSIEEAMiAiAAKAIAIAAoAgRqRg0BIAIhAAsgAEF/Rg0BIAZBMGogBE0EQCAAIQIMBAtBiB8oAgAiAiADIARrakEAIAJrcSICEANBf0YNASACIARqIQQgACECDAMLIAJBf0cNAgtB5B5B5B4oAgBBBHI2AgALIAEQAyICQX9GQQAQAyIAQX9GciAAIAJNcg0FIAAgAmsiBCAGQShqTQ0FC0HYHkHYHigCACAEaiIANgIAQdweKAIAIABJBEBB3B4gADYCAAsCQEHAGygCACIDBEBB6B4hAANAIAIgACgCACIBIAAoAgQiBWpGDQIgACgCCCIADQALDAQLQbgbKAIAIgBBACAAIAJNG0UEQEG4GyACNgIAC0EAIQBB7B4gBDYCAEHoHiACNgIAQcgbQX82AgBBzBtBgB8oAgA2AgBB9B5BADYCAANAIABBA3QiAUHYG2ogAUHQG2oiBTYCACABQdwbaiAFNgIAIABBAWoiAEEgRw0AC0G0GyAEQShrIgBBeCACa0EHcSIBayIFNgIAQcAbIAEgAmoiATYCACABIAVBAXI2AgQgACACakEoNgIEQcQbQZAfKAIANgIADAQLIAIgA00gASADS3INAiAAKAIMQQhxDQIgACAEIAVqNgIEQcAbIANBeCADa0EHcSIAaiIBNgIAQbQbQbQbKAIAIARqIgIgAGsiADYCACABIABBAXI2AgQgAiADakEoNgIEQcQbQZAfKAIANgIADAMLQQAhAAwGC0EAIQAMBAtBuBsoAgAgAksEQEG4GyACNgIACyACIARqIQVB6B4hAAJAA0AgBSAAKAIAIgFHBEAgACgCCCIADQEMAgsLIAAtAAxBCHFFDQMLQegeIQADQAJAIAAoAgAiASADTQRAIAMgASAAKAIEaiIFSQ0BCyAAKAIIIQAMAQsLQbQbIARBKGsiAEF4IAJrQQdxIgFrIgc2AgBBwBsgASACaiIBNgIAIAEgB0EBcjYCBCAAIAJqQSg2AgRBxBtBkB8oAgA2AgAgAyAFQScgBWtBB3FqQS9rIgAgACADQRBqSRsiAUEbNgIEIAFB8B4pAgA3AhAgAUHoHikCADcCCEHwHiABQQhqNgIAQeweIAQ2AgBB6B4gAjYCAEH0HkEANgIAIAFBGGohAANAIABBBzYCBCAAQQhqIQIgAEEEaiEAIAIgBUkNAAsgASADRg0AIAEgASgCBEF+cTYCBCADIAEgA2siAkEBcjYCBCABIAI2AgACfyACQf8BTQRAIAJBeHFB0BtqIQACf0GoGygCACIBQQEgAkEDdnQiAnFFBEBBqBsgASACcjYCACAADAELIAAoAggLIQEgACADNgIIIAEgAzYCDEEMIQJBCAwBC0EfIQAgAkH///8HTQRAIAJBJiACQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgAyAANgIcIANCADcCECAAQQJ0QdgdaiEBAkACQEGsGygCACIFQQEgAHQiBHFFBEBBrBsgBCAFcjYCACABIAM2AgAMAQsgAkEZIABBAXZrQQAgAEEfRxt0IQAgASgCACEFA0AgBSIBKAIEQXhxIAJGDQIgAEEddiEFIABBAXQhACABIAVBBHFqIgQoAhAiBQ0ACyAEIAM2AhALIAMgATYCGEEIIQIgAyIBIQBBDAwBCyABKAIIIgAgAzYCDCABIAM2AgggAyAANgIIQQAhAEEYIQJBDAsgA2ogATYCACACIANqIAA2AgALQbQbKAIAIgAgBk0NAEG0GyAAIAZrIgE2AgBBwBtBwBsoAgAiACAGaiICNgIAIAIgAUEBcjYCBCAAIAZBA3I2AgQgAEEIaiEADAQLQaQbQTA2AgBBACEADAMLIAAgAjYCACAAIAAoAgQgBGo2AgQgAkF4IAJrQQdxaiIIIAZBA3I2AgQgAUF4IAFrQQdxaiIEIAYgCGoiA2shBwJAQcAbKAIAIARGBEBBwBsgAzYCAEG0G0G0GygCACAHaiIANgIAIAMgAEEBcjYCBAwBC0G8GygCACAERgRAQbwbIAM2AgBBsBtBsBsoAgAgB2oiADYCACADIABBAXI2AgQgACADaiAANgIADAELIAQoAgQiAEEDcUEBRgRAIABBeHEhCSAEKAIMIQICQCAAQf8BTQRAIAQoAggiASACRgRAQagbQagbKAIAQX4gAEEDdndxNgIADAILIAEgAjYCDCACIAE2AggMAQsgBCgCGCEGAkAgAiAERwRAIAQoAggiACACNgIMIAIgADYCCAwBCwJAIAQoAhQiAAR/IARBFGoFIAQoAhAiAEUNASAEQRBqCyEBA0AgASEFIAAiAkEUaiEBIAAoAhQiAA0AIAJBEGohASACKAIQIgANAAsgBUEANgIADAELQQAhAgsgBkUNAAJAIAQoAhwiAEECdEHYHWoiASgCACAERgRAIAEgAjYCACACDQFBrBtBrBsoAgBBfiAAd3E2AgAMAgsCQCAEIAYoAhBGBEAgBiACNgIQDAELIAYgAjYCFAsgAkUNAQsgAiAGNgIYIAQoAhAiAARAIAIgADYCECAAIAI2AhgLIAQoAhQiAEUNACACIAA2AhQgACACNgIYCyAHIAlqIQcgBCAJaiIEKAIEIQALIAQgAEF+cTYCBCADIAdBAXI2AgQgAyAHaiAHNgIAIAdB/wFNBEAgB0F4cUHQG2ohAAJ/QagbKAIAIgFBASAHQQN2dCICcUUEQEGoGyABIAJyNgIAIAAMAQsgACgCCAshASAAIAM2AgggASADNgIMIAMgADYCDCADIAE2AggMAQtBHyECIAdB////B00EQCAHQSYgB0EIdmciAGt2QQFxIABBAXRrQT5qIQILIAMgAjYCHCADQgA3AhAgAkECdEHYHWohAAJAAkBBrBsoAgAiAUEBIAJ0IgVxRQRAQawbIAEgBXI2AgAgACADNgIADAELIAdBGSACQQF2a0EAIAJBH0cbdCECIAAoAgAhAQNAIAEiACgCBEF4cSAHRg0CIAJBHXYhASACQQF0IQIgACABQQRxaiIFKAIQIgENAAsgBSADNgIQCyADIAA2AhggAyADNgIMIAMgAzYCCAwBCyAAKAIIIgEgAzYCDCAAIAM2AgggA0EANgIYIAMgADYCDCADIAE2AggLIAhBCGohAAwCCwJAIAhFDQACQCAFKAIcIgFBAnRB2B1qIgIoAgAgBUYEQCACIAA2AgAgAA0BQawbIAdBfiABd3EiBzYCAAwCCwJAIAUgCCgCEEYEQCAIIAA2AhAMAQsgCCAANgIUCyAARQ0BCyAAIAg2AhggBSgCECIBBEAgACABNgIQIAEgADYCGAsgBSgCFCIBRQ0AIAAgATYCFCABIAA2AhgLAkAgA0EPTQRAIAUgAyAGaiIAQQNyNgIEIAAgBWoiACAAKAIEQQFyNgIEDAELIAUgBkEDcjYCBCAFIAZqIgQgA0EBcjYCBCADIARqIAM2AgAgA0H/AU0EQCADQXhxQdAbaiEAAn9BqBsoAgAiAUEBIANBA3Z0IgJxRQRAQagbIAEgAnI2AgAgAAwBCyAAKAIICyEBIAAgBDYCCCABIAQ2AgwgBCAANgIMIAQgATYCCAwBC0EfIQAgA0H///8HTQRAIANBJiADQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgBCAANgIcIARCADcCECAAQQJ0QdgdaiEBAkACQCAHQQEgAHQiAnFFBEBBrBsgAiAHcjYCACABIAQ2AgAgBCABNgIYDAELIANBGSAAQQF2a0EAIABBH0cbdCEAIAEoAgAhAQNAIAEiAigCBEF4cSADRg0CIABBHXYhASAAQQF0IQAgAiABQQRxaiIHKAIQIgENAAsgByAENgIQIAQgAjYCGAsgBCAENgIMIAQgBDYCCAwBCyACKAIIIgAgBDYCDCACIAQ2AgggBEEANgIYIAQgAjYCDCAEIAA2AggLIAVBCGohAAwBCwJAIAlFDQACQCACKAIcIgFBAnRB2B1qIgUoAgAgAkYEQCAFIAA2AgAgAA0BQawbIAtBfiABd3E2AgAMAgsCQCACIAkoAhBGBEAgCSAANgIQDAELIAkgADYCFAsgAEUNAQsgACAJNgIYIAIoAhAiAQRAIAAgATYCECABIAA2AhgLIAIoAhQiAUUNACAAIAE2AhQgASAANgIYCwJAIANBD00EQCACIAMgBmoiAEEDcjYCBCAAIAJqIgAgACgCBEEBcjYCBAwBCyACIAZBA3I2AgQgAiAGaiIFIANBAXI2AgQgAyAFaiADNgIAIAgEQCAIQXhxQdAbaiEAQbwbKAIAIQECf0EBIAhBA3Z0IgcgBHFFBEBBqBsgBCAHcjYCACAADAELIAAoAggLIQQgACABNgIIIAQgATYCDCABIAA2AgwgASAENgIIC0G8GyAFNgIAQbAbIAM2AgALIAJBCGohAAsgCkEQaiQAIAAL3AsBCH8CQCAARQ0AIABBCGsiAyAAQQRrKAIAIgJBeHEiAGohBQJAIAJBAXENACACQQJxRQ0BIAMgAygCACIEayIDQbgbKAIASQ0BIAAgBGohAAJAAkACQEG8GygCACADRwRAIAMoAgwhASAEQf8BTQRAIAEgAygCCCICRw0CQagbQagbKAIAQX4gBEEDdndxNgIADAULIAMoAhghByABIANHBEAgAygCCCICIAE2AgwgASACNgIIDAQLIAMoAhQiAgR/IANBFGoFIAMoAhAiAkUNAyADQRBqCyEEA0AgBCEGIAIiAUEUaiEEIAEoAhQiAg0AIAFBEGohBCABKAIQIgINAAsgBkEANgIADAMLIAUoAgQiAkEDcUEDRw0DQbAbIAA2AgAgBSACQX5xNgIEIAMgAEEBcjYCBCAFIAA2AgAPCyACIAE2AgwgASACNgIIDAILQQAhAQsgB0UNAAJAIAMoAhwiBEECdEHYHWoiAigCACADRgRAIAIgATYCACABDQFBrBtBrBsoAgBBfiAEd3E2AgAMAgsCQCADIAcoAhBGBEAgByABNgIQDAELIAcgATYCFAsgAUUNAQsgASAHNgIYIAMoAhAiAgRAIAEgAjYCECACIAE2AhgLIAMoAhQiAkUNACABIAI2AhQgAiABNgIYCyADIAVPDQAgBSgCBCIEQQFxRQ0AAkACQAJAAkAgBEECcUUEQEHAGygCACAFRgRAQcAbIAM2AgBBtBtBtBsoAgAgAGoiADYCACADIABBAXI2AgQgA0G8GygCAEcNBkGwG0EANgIAQbwbQQA2AgAPC0G8GygCACIHIAVGBEBBvBsgAzYCAEGwG0GwGygCACAAaiIANgIAIAMgAEEBcjYCBCAAIANqIAA2AgAPCyAEQXhxIABqIQAgBSgCDCEBIARB/wFNBEAgBSgCCCICIAFGBEBBqBtBqBsoAgBBfiAEQQN2d3E2AgAMBQsgAiABNgIMIAEgAjYCCAwECyAFKAIYIQggASAFRwRAIAUoAggiAiABNgIMIAEgAjYCCAwDCyAFKAIUIgIEfyAFQRRqBSAFKAIQIgJFDQIgBUEQagshBANAIAQhBiACIgFBFGohBCABKAIUIgINACABQRBqIQQgASgCECICDQALIAZBADYCAAwCCyAFIARBfnE2AgQgAyAAQQFyNgIEIAAgA2ogADYCAAwDC0EAIQELIAhFDQACQCAFKAIcIgRBAnRB2B1qIgIoAgAgBUYEQCACIAE2AgAgAQ0BQawbQawbKAIAQX4gBHdxNgIADAILAkAgBSAIKAIQRgRAIAggATYCEAwBCyAIIAE2AhQLIAFFDQELIAEgCDYCGCAFKAIQIgIEQCABIAI2AhAgAiABNgIYCyAFKAIUIgJFDQAgASACNgIUIAIgATYCGAsgAyAAQQFyNgIEIAAgA2ogADYCACADIAdHDQBBsBsgADYCAA8LIABB/wFNBEAgAEF4cUHQG2ohAgJ/QagbKAIAIgRBASAAQQN2dCIAcUUEQEGoGyAAIARyNgIAIAIMAQsgAigCCAshACACIAM2AgggACADNgIMIAMgAjYCDCADIAA2AggPC0EfIQEgAEH///8HTQRAIABBJiAAQQh2ZyICa3ZBAXEgAkEBdGtBPmohAQsgAyABNgIcIANCADcCECABQQJ0QdgdaiEEAn8CQAJ/QawbKAIAIgZBASABdCICcUUEQEGsGyACIAZyNgIAIAQgAzYCAEEYIQFBCAwBCyAAQRkgAUEBdmtBACABQR9HG3QhASAEKAIAIQQDQCAEIgIoAgRBeHEgAEYNAiABQR12IQQgAUEBdCEBIAIgBEEEcWoiBigCECIEDQALIAYgAzYCEEEYIQEgAiEEQQgLIQAgAyICDAELIAIoAggiBCADNgIMIAIgAzYCCEEYIQBBCCEBQQALIQYgASADaiAENgIAIAMgAjYCDCAAIANqIAY2AgBByBtByBsoAgBBAWsiAEF/IAAbNgIACwtsAQJ/QaAbKAIAIgEgAEEHakF4cSICaiEAAkAgAkEAIAAgAU0bRQRAIAA/AEEQdE0NASAAPwBBEHRrQf//A2pBEHZAAEF/RgR/QQAFQQAQAEEBCw0BC0GkG0EwNgIAQX8PC0GgGyAANgIAIAELBgAgACQACwQAIwALuQUBDH8jAEEQayIMJAACQCAEQQdNBEAgDEIANwMIIAQEQCAMQQhqIAMgBPwKAAALQWwgACABIAIgDEEIakEIEAYiACAAIARLGyAAIABBiX9JGyEFDAELIAEoAgBBAWoiDkEBdCIIBEAgAEEAIAj8CwALIAMoAAAiBUEPcSIHQQpLBEBBVCEFDAELIAIgB0EFajYCACADIARqIgJBBGshCCACQQdrIQ0gB0EGaiEPQQQhBiAFQQR2IQVBICAHdCIJQQFyIQpBACECQQEhByADIQQDQAJAIAdBAXFFBEADQCAFQX9zQYCAgIB4cmgiB0EYSUUEQCACQSRqIQIgBCANTQR/IARBA2oFIAQgDWtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLIAYgB0EecSILakECaiEGIAdBAXZBA2wgAmogBSALdkEDcWoiAiAOTw0BAn8gBCANSyAGQQN2IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAQgCGtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQULIAUgCUEBa3EiByAJQQF0QQFrIgsgCmsiEEkEfyAPQQFrBSAFIAtxIgUgEEEAIAUgCU4bayEHIA8LIQUgACACQQF0aiAHQQFrIgs7AQAgAkEBaiECIAUgBmohBiAJQQEgB2sgCyAHQQBKGyAKaiIKSgRAIApBAkgNAUEgIApnIgVrIQ9BASAFQR9zdCEJCyACIA5PDQAgC0EARyEHAn8gBCANSyAGQQN1IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAYgBCAIa0EDdGpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLQWwhBSAKQQFHDQAgAiAOSwRAQVAhBQwBCyAGQSBKDQAgASACQQFrNgIAIAQgBkEHakEDdWogA2shBQsgDEEQaiQAIAULrRkCEX8BfiMAQTBrIgckAEG4fyEIAkAgBUUNACAELAAAIglB/wFxIQ0CQAJAIAlBAEgEQCANQf4Aa0EBdiIGIAVPDQMgDUH/AGsiCEH/AUsNAiAEQQFqIQRBACEFA0AgBSAITwRAIAYhDQwDBSAAIAVqIg0gBCAFQQF2aiIJLQAAQQR2OgAAIA0gCS0AAEEPcToAASAFQQJqIQUMAQsACwALIAUgDU0NAiAHQf8BNgIEIAYgB0EEaiAHQQhqIARBAWoiCiANEAYiBEGIf0sEQCAEIQgMAwtBVCEIIAcoAggiC0EGSw0CIAcoAgQiBUEBdCIMQQJqrUIBIAuthiIYQQQgC3QiCUEIaq18fEILfEL8//////////8Ag0LoAlYNAkFSIQggBUH/AUsNAkHoAiAJa60gBUEBaiIQQQF0rSAYfEIIfFQNAiANIARrIRQgBCAKaiEVIAwgBkGABGoiDCAJakEEaiIWakECaiERIAZBhARqIRcgBkGGBGohE0GAgAIgC3RBEHYhCEEAIQVBASEOQQEgC3QiCkEBayISIQQDQCAFIBBGRQRAAkAgBiAFQQF0Ig9qLwEAIglB//8DRgRAIBMgBEECdGogBToAACAEQQFrIQRBASEJDAELIA5BACAIIAnBShshDgsgDyAWaiAJOwEAIAVBAWohBQwBCwsgBiAOOwGCBCAGIAs7AYAEAkAgBCASRgRAQgAhGEEAIQlBACEIA0AgCSAQRgRAIApBA3YgCkEBdmpBA2oiBkEBdCEJQQAhBEEAIQgDQCAIIApPDQQgCCARaiEQQQAhBQNAIAVBAkZFBEAgEyAFIAZsIARqIBJxQQJ0aiAFIBBqLQAAOgAAIAVBAWohBQwBCwsgCEECaiEIIAQgCWogEnEhBAwACwAFIAYgCUEBdGouAQAhBCAIIBFqIg8gGDcAAEEIIQUDQCAEIAVMRQRAIAUgD2ogGDcAACAFQQhqIQUMAQsLIBhCgYKEiJCgwIABfCEYIAlBAWohCSAEIAhqIQgMAQsACwALIApBA3YgCkEBdmpBA2ohEUEAIQhBACEFA0AgCCAQRkUEQEEAIQkgBiAIQQF0ai4BACIPQQAgD0EAShshDwNAIAkgD0ZFBEAgEyAFQQJ0aiAIOgAAA0AgBSARaiAScSIFIARLDQALIAlBAWohCQwBCwsgCEEBaiEIDAELC0F/IQggBQ0DCyALQR9rIQhBACEFA0AgBSAKRkUEQCAWIBcgBUECdGoiBC0AAkEBdGoiBiAGLwEAIgZBAWo7AQAgBCAIIAZnaiIJOgADIAQgBiAJdCAKazsBACAFQQFqIQUMAQsLAkACQCAOQf//A3EEQCAHQRxqIgQgFSAUEAgiCEGIf0sNAiAHQRRqIAQgDBAJIAdBDGogBCAMEAkgBygCICIIQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAhBA3ZrIgU2AiQgCEEHcQwBCyAEIAcoAigiBUYNASAHIAQgBCAFayAIQQN2IgYgBCAGayAFSRsiBGsiBTYCJCAIIARBA3RrCyIINgIgIAcgBSgAADYCHAtBACEFA0ACQAJAIAhBIU8EQCAHQbAaNgIkDAELIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBDYCJEEBIQkgCEEHcQwBCyAEIAcoAigiBkYNASAHIAQgCEEDdiIJIAQgBmsgBCAJayAGTyIJGyIGayIENgIkIAggBkEDdGsLNgIgIAcgBCgAADYCHCAJRSAFQfsBS3INACAAIAVqIgggB0EUaiAHQRxqIgQQCjoAACAIIAdBDGogBBAKOgABAkAgBygCICIGQSFPBEAgB0GwGjYCJAwBCyAHKAIkIgQgBygCLE8EQCAHIAZBB3E2AiAgByAEIAZBA3ZrIgQ2AiQgByAEKAAANgIcDAMLIAQgBygCKCIJRg0AIAcgBiAEIAlrIAZBA3YiBiAEIAZrIgYgCUkbIgpBA3RrNgIgIAcgBCAKayIENgIkIAcgBCgAADYCHCAGIAlPDQILIAVBAnIhBQsgAEEBaiEMAn8CQANAQbp/IQggBUH9AUsNByAAIAVqIgogB0EUaiAHQRxqEAo6AAAgBSAMaiELIAcoAiAiBkEgSw0BAkAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIENgIkIAZBB3EMAQsgBCAHKAIoIglGDQEgByAEIAQgCWsgBkEDdiIOIAQgDmsgCUkbIglrIgQ2AiQgBiAJQQN0aws2AiAgByAEKAAANgIcCyAFQf0BRg0HIAsgB0EMaiAHQRxqEAo6AAAgBUECaiEFIAcoAiAiBkEgTQRAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgBkEDdmsiCDYCJCAGQQdxDAELIAQgBygCKCIIRg0CIAcgBCAEIAhrIAZBA3YiCSAEIAlrIAhJGyIEayIINgIkIAYgBEEDdGsLNgIgIAcgCCgAADYCHAwBCwsgB0GwGjYCJCAAIAVqIAdBFGogB0EcahAKOgAAIApBA2oMAQsgB0GwGjYCJCALIAdBDGogB0EcahAKOgAAIApBAmoLIABrIQgMBAsgCCAHQRRqIAdBHGoiBBAKOgACIAggB0EMaiAEEAo6AAMgBUEEaiEFIAcoAiAhCAwACwALIAdBHGoiBCAVIBQQCCIIQYh/Sw0BIAdBFGogBCAMEAkgB0EMaiAEIAwQCSAHKAIgIghBIEsNAAJAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBTYCJCAIQQdxDAELIAQgBygCKCIFRg0BIAcgBCAEIAVrIAhBA3YiBiAEIAZrIAVJGyIEayIFNgIkIAggBEEDdGsLIgg2AiAgByAFKAAANgIcC0EAIQUDQAJAAkAgCEEhTwRAIAdBsBo2AiQMAQsgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAIQQN2ayIENgIkQQEhCSAIQQdxDAELIAQgBygCKCIGRg0BIAcgBCAIQQN2IgkgBCAGayAEIAlrIAZPIgkbIgZrIgQ2AiQgCCAGQQN0aws2AiAgByAEKAAANgIcIAlFIAVB+wFLcg0AIAAgBWoiCCAHQRRqIAdBHGoiBBALOgAAIAggB0EMaiAEEAs6AAECQCAHKAIgIgZBIU8EQCAHQbAaNgIkDAELIAcoAiQiBCAHKAIsTwRAIAcgBkEHcTYCICAHIAQgBkEDdmsiBDYCJCAHIAQoAAA2AhwMAwsgBCAHKAIoIglGDQAgByAGIAQgCWsgBkEDdiIGIAQgBmsiBiAJSRsiCkEDdGs2AiAgByAEIAprIgQ2AiQgByAEKAAANgIcIAYgCU8NAgsgBUECciEFCyAAQQFqIQwCfwJAA0BBun8hCCAFQf0BSw0GIAAgBWoiCiAHQRRqIAdBHGoQCzoAACAFIAxqIQsgBygCICIGQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAZBA3ZrIgQ2AiQgBkEHcQwBCyAEIAcoAigiCUYNASAHIAQgBCAJayAGQQN2Ig4gBCAOayAJSRsiCWsiBDYCJCAGIAlBA3RrCzYCICAHIAQoAAA2AhwLIAVB/QFGDQYgCyAHQQxqIAdBHGoQCzoAACAFQQJqIQUgBygCICIGQSBNBEAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIINgIkIAZBB3EMAQsgBCAHKAIoIghGDQIgByAEIAQgCGsgBkEDdiIJIAQgCWsgCEkbIgRrIgg2AiQgBiAEQQN0aws2AiAgByAIKAAANgIcDAELCyAHQbAaNgIkIAAgBWogB0EUaiAHQRxqEAs6AAAgCkEDagwBCyAHQbAaNgIkIAsgB0EMaiAHQRxqEAs6AAAgCkECagsgAGshCAwDCyAIIAdBFGogB0EcaiIEEAs6AAIgCCAHQQxqIAQQCzoAAyAFQQRqIQUgBygCICEIDAALAAtBbCEICyAIQYh/Sw0CC0EAIQUgAUEAQTT8CwAgCCEGQQAhBANAIAUgBkcEQCAAIAVqIggtAAAiCUEMSw0CIAEgCUECdGoiCSAJKAIAQQFqNgIAIAVBAWohBUEBIAgtAAB0QQF1IARqIQQMAQsLQWwhCCAERQ0BIARnIgVBHHNBC0sNASADQSAgBWsiAzYCAEGAgICAeEEBIAN0IARrIgNnIgR2IANHDQEgACAGakEgIARrIgA6AAAgASAAQQJ0aiIAIAAoAgBBAWo2AgAgASgCBCIAQQJJIABBAXFyDQEgAiAGQQFqNgIAIA1BAWohCAwBC0FsIQgLIAdBMGokACAIC/UBAQF/IAJFBEAgAEIANwIAIABBADYCECAAQgA3AghBuH8PCyAAIAE2AgwgACABQQRqNgIQIAJBBE8EQCAAIAEgAmoiAUEEayIDNgIIIAAgAygAADYCACABQQFrLQAAIgEEQCAAQQggAWdBH3NrNgIEIAIPCyAAQQA2AgRBfw8LIAAgATYCCCAAIAEtAAAiAzYCAAJAAkACQCACQQJrDgIBAAILIAAgAS0AAkEQdCADciIDNgIACyAAIAEtAAFBCHQgA2o2AgALIAEgAmpBAWstAAAiAUUEQCAAQQA2AgRBbA8LIAAgAWcgAkEDdGtBCWo2AgQgAguuAQEEfyABIAIvAQAiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQRqNgIEC0wBBH8gACgCBCAAKAIAQQJ0aiICLQACIQMgAi8BACEEIAEgASgCBCIFIAItAAMiAmo2AgQgACAEIAEoAgAgBXRBACACa3ZqNgIAIAMLVgEEfyAAKAIEIAAoAgBBAnRqIgItAAIhAyACLwEAIQQgASACLQADIgIgASgCBGoiBTYCBCAAIAQgAkECdEGwGWooAgAgASgCAEEAIAVrdnFqNgIAIAMLLwEBfyAAIAAoAgQiAUEHcTYCBCAAIAAoAgggAUEDdmsiATYCCCAAIAEoAAA2AgALxQkCDX8CfiMAQRBrIgskACALQQA2AgwgC0EANgIIAn8CQCADQdQJaiIFIAMgC0EIaiALQQxqIAEgAiADQegAahAHIhBBiH9LDQAgCygCCCEIQQogACgCACIJQf8BcSIHIAdBCk8bQQFqIgQgCygCDCIBTwRAAkAgASAETw0AIAQgAWshAkEAIQEDQCABIAhGBEAgBCEBA0AgASACTQRAA0AgAkUNBSADIAJBAnRqQQA2AgAgAkEBayECDAALAAUgAyABQQJ0aiADIAEgAmtBAnRqKAIANgIAIAFBAWshAQwBCwALAAUgASAFaiIKIAJBACAKLQAAIgobIApqOgAAIAFBAWohAQwBCwALAAsgBCEBC0FUIAEgB0EBaksNARogAEEEaiEKIAAgCUH/gYB4cSABQRB0QYCA/AdxcjYCACABQQFqIQ4gA0E0aiEEQQAhAUEAIQIDQCACIA5GRQRAIAMgAkECdCIAaigCACEHIAAgBGogATYCACACQQFqIQIgASAHaiEBDAELCyADQdQHaiEHIAhBA2shAUEAIQADQAJAQQAhAiAAIAFOBEADQCAAIAhODQIgBCAAIAVqLQAAQQJ0aiIBIAEoAgAiAUEBajYCACABIAdqIAA6AAAgAEEBaiEADAALAAUDQCACQQRGRQRAIAQgBSAAIAJyIglqLQAAQQJ0aiIMIAwoAgAiDEEBajYCACAHIAxqIAk6AAAgAkEBaiECDAELCyAAQQRqIQAMAgsACwsgAygCACEIQQAhAEEBIQkDQCAJIA5GDQEgDiAJayEEIAMgCUECdGooAgAhBQJAAkACQAJAAkACQEEBIAl0QQF1IgxBAWsOCAABBAIEBAQDBAtBACECIAVBACAFQQBKGyEGIAAhAQNAIAIgBkYNBSAKIAFBAXRqIg0gByACIAhqai0AADoAASANIAQ6AAAgAkEBaiECIAFBAWohAQwACwALQQAhAiAFQQAgBUEAShshDSAAIQEDQCACIA1GDQQgCiABQQF0aiIGIAcgAiAIamotAAAiDzoAAyAGIAQ6AAIgBiAPOgABIAYgBDoAACACQQFqIQIgAUECaiEBDAALAAtBACECIAVBACAFQQBKGyEGIARB/wFxrSERIAAhAQNAIAIgBkYNAyAKIAFBAXRqIAcgAiAIamoxAABCCIYgEYRCgYCEgJCAwAB+NwAAIAJBAWohAiABQQRqIQEMAAsAC0EAIQIgBUEAIAVBAEobIQYgBEH/AXGtIREgACEBA0AgAiAGRg0CIAogAUEBdGoiBCAHIAIgCGpqMQAAQgiGIBGEQoGAhICQgMAAfiISNwAIIAQgEjcAACACQQFqIQIgAUEIaiEBDAALAAtBACEBIAVBACAFQQBKGyENIARB/wFxrSESIAAhBANAIAEgDUYNASAKIARBAXRqIQ8gByABIAhqajEAAEIIhiAShEKBgISAkIDAAH4hEUEAIQIDQCACIAxORQRAIA8gAkEBdGoiBiARNwAYIAYgETcAECAGIBE3AAggBiARNwAAIAJBEGohAgwBCwsgAUEBaiEBIAQgDGohBAwACwALIAlBAWohCSAFIAhqIQggBSAMbCAAaiEADAALAAsgEAshAiALQRBqJAAgAgu1CAIdfwF+IwBBEGsiDCQAIAAoAgAhBSADQfAEaiIHQQBB8AD8CwBBVCEEAkAgBUH/AXEiDUEMSw0AIANB4AdqIg4gByAMQQhqIAxBDGogASACIANB4AlqEAciFUGIf00EQCAMKAIMIgYgDUsNASADQagFaiEIIANBpAVqIQ8gAEEEaiESIAVBgICAeHEhFiAGQQFqIhAhBCAGIQIDQCAEIgFBAWshBCACIglBAWshAiAHIAlBAnRqKAIARQ0AC0EBIAEgAUEBTRshCkEAIQJBASEEA0AgBCAKRkUEQCAHIARBAnQiAWooAgAhCyABIAhqIAI2AgAgBEEBaiEEIAIgC2ohAgwBCwsgAyACNgKoBSAIIAlBAWoiE0ECdGogAjYCACADQeAFaiELQQAhBCAMKAIIIQEDQCABIARGRQRAIAggBCAOai0AAEECdGoiAiACKAIAIgJBAWo2AgAgAiALaiAEOgAAIARBAWohBAwBCwtBACEBIAhBADYCAEELIA0gBUH/AXFBDEYbIA0gBkEMSRsiCCAGQX9zaiECQQEhBANAIAQgCkZFBEAgByAEQQJ0IgZqKAIAIQUgAyAGaiABNgIAIAUgAiAEanQgAWohASAEQQFqIQQMAQsLIAggECAJayICa0EBaiEGIAIhAQNAIAEgBk9FBEAgAyABQTRsaiEHQQEhBANAIAQgCkZFBEAgByAEQQJ0IgVqIAMgBWooAgAgAXY2AgAgBEEBaiEEDAELCyABQQFqIQEMAQsLIBAgCGshFyAJQQAgCUEAShtBAWohGEEBIQkDQCAJIBhHBEAgECAJayEEIAMgCUECdCIBaigCACEHIAEgD2ooAgAhBiAPIAlBAWoiCUECdGooAgAhDiACIAggBGsiBU0EQCATIAQgF2oiAUEBIAFBAUoiGRsiASABIBNIGyEaIAMgBEE0bGoiGyABQQJ0aiEcIAQgEGohHSAEQRB0QYCAgAhqIR5BASAFdCIfQQJrISADQCAGIA5GDQMgEiAHQQJ0aiEFIAYgC2otAAAhFCABIQQgGQRAIBQgHnKtQoGAgIAQfiEhIBwoAgAhEUEAIQQCQAJAAkACQCAgDgMBAgACCyAFICE3AQgLIAUgITcBAAwBCwNAIAQgEU4NASAFIARBAnRqIgogITcBGCAKICE3ARAgCiAhNwEIIAogITcBACAEQQhqIQQMAAsACyABIQQLA0AgBCAaRkUEQCAdIARrIQogBSAbIARBAnQiEWooAgBBAnRqIAsgDyARaigCAGogCyAPIARBAWoiBEECdGooAgBqIAogCCAUQQIQDwwBCwsgBkEBaiEGIAcgH2ohBwwACwAFIBIgB0ECdGogBiALaiALIA5qIAQgCEEAQQEQDwwCCwALCyAAIAhBEHQgFnIgDXJBgAJyNgIACyAVIQQLIAxBEGokACAEC58DAgF+AX8CQAJAAkACQAJAAkBBASAEIANrdCIIQQFrDggAAQQCBAQEAwQLIAZBGHQgA0EQdGohAwNAIAEgAkYNBSAAIAEtAAAiBCAEQQh0IAVyIAZBAUYbIANyNgEAIAFBAWohASAAQQRqIQAMAAsACyAGQRh0IANBEHRqIQMDQCABIAJGDQQgACABLQAAIgQgBEEIdCAFciAGQQFGGyADciIENgEEIAAgBDYBACABQQFqIQEgAEEIaiEADAALAAsDQCABIAJGDQMgACABLQAAIAMgBSAGEBAiBzcBCCAAIAc3AQAgAUEBaiEBIABBEGohAAwACwALA0AgASACRg0CIAAgAS0AACADIAUgBhAQIgc3ARggACAHNwEQIAAgBzcBCCAAIAc3AQAgAUEBaiEBIABBIGohAAwACwALA0AgASACRg0BIAAgCEECdGohBCABLQAAIAMgBSAGEBAhBwNAIAAgBEZFBEAgACAHNwEYIAAgBzcBECAAIAc3AQggACAHNwEAIABBIGohAAwBCwsgAUEBaiEBIAQhAAwACwALCyYAIANBGHQgAUEQdGogACAAQQh0IAJyIANBAUYbcq1CgYCAgBB+C7sGAQp/IwBBIGsiBSQAIAQvAQIhCyAFQQxqIAIgAxAIIgNBiH9NBEAgBEEEaiEIIAAgAWohCQJAAkACQCABQQRPBEAgCUEDayENQQAgC2tBH3EhDCAFKAIUIQMgBSgCGCEHIAUoAhwhDiAFKAIMIQYgBSgCECEEA0AgBEEgSwRAQbAaIQMMBAsCQCADIA5PBEAgBEEHcSECIARBA3YhBkEBIQQMAQsgAyAHRg0EIAQgBEEDdiICIAMgB2sgAyACayAHTyIEGyIGQQN0ayECCyADIAZrIgMoAAAhBiAERSAAIA1Pcg0CIAggBiACdCAMdkEBdGoiBC0AACEKIAAgBC0AAToAACAIIAYgAiAKaiICdCAMdkEBdGoiBC0AACEKIAAgBC0AAToAASACIApqIQQgAEECaiEADAALAAsgBSgCECIEQSFPBEAgBUGwGjYCFAwDCyAFKAIUIgMgBSgCHE8EQCAFIARBB3EiAjYCECAFIAMgBEEDdmsiAzYCFCAFIAMoAAA2AgwgAiEEDAMLIAMgBSgCGCICRg0CIAUgBCADIAJrIARBA3YiBCADIARrIAJJGyICQQN0ayIENgIQIAUgAyACayICNgIUIAUgAigAADYCDAwCCyACIQQLIAUgBDYCECAFIAM2AhQgBSAGNgIMC0EAIAtrQR9xIQcDQAJAIARBIU8EQCAFQbAaNgIUDAELIAUCfyAFKAIUIgIgBSgCHE8EQCAFIAIgBEEDdmsiAzYCFEEBIQYgBEEHcQwBCyACIAUoAhgiA0YNASAFIAIgBEEDdiIGIAIgA2sgAiAGayADTyIGGyICayIDNgIUIAQgAkEDdGsLIgQ2AhAgBSADKAAAIgI2AgwgBkUgACAJT3INACAIIAIgBHQgB3ZBAXRqIgItAAEhAyAFIAQgAi0AAGo2AhAgACADOgAAIABBAWohACAFKAIQIQQMAQsLA0AgACAJT0UEQCAIIAUoAgwgBSgCECICdCAHdkEBdGoiAy0AASEEIAUgAiADLQAAajYCECAAIAQ6AAAgAEEBaiEADAELC0FsQWwgASAFKAIQQSBHGyAFKAIUIAUoAhhHGyEDCyAFQSBqJAAgAwv9IQEZfyMAQdAAayIFJABBbCEGAkAgAUEGSSADQQpJcg0AAkAgAyACLwAEIgcgAi8AACIKIAIvAAIiCWpqQQZqIgtJDQAgACABQQNqQQJ2IgxqIgggDGoiDSAMaiIMIAAgAWoiEUsNACAELwECIQ4gBUE8aiACQQZqIgIgChAIIgZBiH9LDQEgBUEoaiACIApqIgIgCRAIIgZBiH9LDQEgBUEUaiACIAlqIgIgBxAIIgZBiH9LDQEgBSACIAdqIAMgC2sQCCIGQYh/Sw0BIARBBGohCiARQQNrIRICQCARIAxrQQRJBEAgDCEDIA0hAiAIIQQMAQtBACAOa0EfcSEGQQAhCSAMIQMgDSECIAghBANAIAlBAXEgAyAST3INASAAIAogBSgCPCIJIAUoAkAiC3QgBnZBAnRqIgcvAQA7AAAgBy0AAiEQIActAAMhDyAEIAogBSgCKCITIAUoAiwiFHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEVIActAAMhFiACIAogBSgCFCIXIAUoAhgiGHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEZIActAAMhGiADIAogBSgCACIbIAUoAgQiHHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEdIActAAMhByAAIA9qIg8gCiAJIAsgEGoiCXQgBnZBAnRqIgAvAQA7AAAgBSAJIAAtAAJqNgJAIAAtAAMhCSAEIBZqIgQgCiATIBQgFWoiC3QgBnZBAnRqIgAvAQA7AAAgBSALIAAtAAJqNgIsIAAtAAMhCyACIBpqIgIgCiAXIBggGWoiEHQgBnZBAnRqIgAvAQA7AAAgBSAQIAAtAAJqNgIYIAAtAAMhECADIAdqIgcgCiAbIBwgHWoiAHQgBnZBAnRqIgMvAQA7AAAgBSAAIAMtAAJqNgIEIAkgD2ohACAEIAtqIQQgAiAQaiECIAcgAy0AA2ohAyAFQTxqEBMgBUEoahATciAFQRRqEBNyIAUQE3JBAEchCQwACwALIAAgCEsgBCANS3INAEFsIQYgAiAMSw0BAkACQCAIIABrIglBBE8EQCAIQQNrIRBBACAOa0EfcSELIAUoAkAhBgNAIAZBIU8EQCAFQbAaNgJEDAMLIAUCfyAFKAJEIgcgBSgCTE8EQCAFIAcgBkEDdmsiCTYCREEBIQcgBkEHcQwBCyAHIAUoAkgiCUYNAyAFIAcgBkEDdiIPIAcgCWsgByAPayAJTyIHGyIPayIJNgJEIAYgD0EDdGsLIgY2AkAgBSAJKAAAIgk2AjwgB0UgACAQT3INAiAAIAogCSAGdCALdkECdGoiBi8BADsAACAFIAUoAkAgBi0AAmoiBzYCQCAAIAYtAANqIgkgCiAFKAI8IAd0IAt2QQJ0aiIALwEAOwAAIAUgBSgCQCAALQACaiIGNgJAIAkgAC0AA2ohAAwACwALIAUoAkAiBkEhTwRAIAVBsBo2AkQMAgsgBSgCRCILIAUoAkxPBEAgBSAGQQdxIgc2AkAgBSALIAZBA3ZrIgY2AkQgBSAGKAAANgI8IAchBgwCCyALIAUoAkgiB0YNASAFIAYgCyAHayAGQQN2IgYgCyAGayAHSRsiB0EDdGsiBjYCQCAFIAsgB2siBzYCRCAFIAcoAAA2AjwMAQsgCCAAayEJCwJAIAlBAkkNACAIQQJrIQtBACAOa0EfcSEQA0ACQCAGQSFPBEAgBUGwGjYCRAwBCyAFAn8gBSgCRCIHIAUoAkxPBEAgBSAHIAZBA3ZrIgk2AkRBASEHIAZBB3EMAQsgByAFKAJIIglGDQEgBSAHIAZBA3YiDyAHIAlrIAcgD2sgCU8iBxsiD2siCTYCRCAGIA9BA3RrCyIGNgJAIAUgCSgAACIJNgI8IAdFIAAgC0tyDQAgACAKIAkgBnQgEHZBAnRqIgcvAQA7AAAgBSAFKAJAIActAAJqIgY2AkAgACAHLQADaiEADAELCwNAIAAgC0sNASAAIAogBSgCPCAGdCAQdkECdGoiBy8BADsAACAFIAUoAkAgBy0AAmoiBjYCQCAAIActAANqIQAMAAsACwJAIAAgCE8NACAAIAogBSgCPCAGdEEAIA5rdkECdGoiAC0AADoAACAFAn8gAC0AA0EBRgRAIAUoAkAgAC0AAmoMAQsgBSgCQCIIQR9LDQFBICAIIAAtAAJqIgAgAEEgTxsLNgJACwJAAkAgDSAEayIGQQRPBEAgDUEDayEJQQAgDmtBH3EhByAFKAIsIQADQCAAQSFPBEAgBUGwGjYCMAwDCyAFAn8gBSgCMCIIIAUoAjhPBEAgBSAIIABBA3ZrIgY2AjBBASEIIABBB3EMAQsgCCAFKAI0IgZGDQMgBSAIIABBA3YiCyAIIAZrIAggC2sgBk8iCBsiC2siBjYCMCAAIAtBA3RrCyIANgIsIAUgBigAACIGNgIoIAhFIAQgCU9yDQIgBCAKIAYgAHQgB3ZBAnRqIgAvAQA7AAAgBSAFKAIsIAAtAAJqIgg2AiwgBCAALQADaiIGIAogBSgCKCAIdCAHdkECdGoiBC8BADsAACAFIAUoAiwgBC0AAmoiADYCLCAGIAQtAANqIQQMAAsACyAFKAIsIgBBIU8EQCAFQbAaNgIwDAILIAUoAjAiByAFKAI4TwRAIAUgAEEHcSIINgIsIAUgByAAQQN2ayIANgIwIAUgACgAADYCKCAIIQAMAgsgByAFKAI0IghGDQEgBSAAIAcgCGsgAEEDdiIAIAcgAGsgCEkbIghBA3RrIgA2AiwgBSAHIAhrIgg2AjAgBSAIKAAANgIoDAELIA0gBGshBgsCQCAGQQJJDQAgDUECayEJQQAgDmtBH3EhCwNAAkAgAEEhTwRAIAVBsBo2AjAMAQsgBQJ/IAUoAjAiCCAFKAI4TwRAIAUgCCAAQQN2ayIGNgIwQQEhByAAQQdxDAELIAggBSgCNCIGRg0BIAUgCCAAQQN2IgcgCCAGayAIIAdrIAZPIgcbIghrIgY2AjAgACAIQQN0awsiADYCLCAFIAYoAAAiCDYCKCAHRSAEIAlLcg0AIAQgCiAIIAB0IAt2QQJ0aiIILwEAOwAAIAUgBSgCLCAILQACaiIANgIsIAQgCC0AA2ohBAwBCwsDQCAEIAlLDQEgBCAKIAUoAiggAHQgC3ZBAnRqIggvAQA7AAAgBSAFKAIsIAgtAAJqIgA2AiwgBCAILQADaiEEDAALAAsCQCAEIA1PDQAgBCAKIAUoAiggAHRBACAOa3ZBAnRqIgAtAAA6AAAgBQJ/IAAtAANBAUYEQCAFKAIsIAAtAAJqDAELIAUoAiwiBEEfSw0BQSAgBCAALQACaiIAIABBIE8bCzYCLAsCQAJAIAwgAmsiBkEETwRAIAxBA2shB0EAIA5rQR9xIQggBSgCGCEAA0AgAEEhTwRAIAVBsBo2AhwMAwsgBQJ/IAUoAhwiBCAFKAIkTwRAIAUgBCAAQQN2ayIGNgIcQQEhCSAAQQdxDAELIAQgBSgCICINRg0DIAUgBCAAQQN2IgYgBCANayAEIAZrIA1PIgkbIgRrIgY2AhwgACAEQQN0awsiADYCGCAFIAYoAAAiBDYCFCAJRSACIAdPcg0CIAIgCiAEIAB0IAh2QQJ0aiIALwEAOwAAIAUgBSgCGCAALQACaiIENgIYIAIgAC0AA2oiDSAKIAUoAhQgBHQgCHZBAnRqIgIvAQA7AAAgBSAFKAIYIAItAAJqIgA2AhggDSACLQADaiECDAALAAsgBSgCGCIAQSFPBEAgBUGwGjYCHAwCCyAFKAIcIgggBSgCJE8EQCAFIABBB3EiBDYCGCAFIAggAEEDdmsiADYCHCAFIAAoAAA2AhQgBCEADAILIAggBSgCICIERg0BIAUgACAIIARrIABBA3YiACAIIABrIARJGyIEQQN0ayIANgIYIAUgCCAEayIENgIcIAUgBCgAADYCFAwBCyAMIAJrIQYLAkAgBkECSQ0AIAxBAmshDUEAIA5rQR9xIQcDQAJAIABBIU8EQCAFQbAaNgIcDAELIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBjYCHEEBIQggAEEHcQwBCyAEIAUoAiAiCEYNASAFIAQgAEEDdiIGIAQgCGsgBCAGayAITyIIGyIEayIGNgIcIAAgBEEDdGsLIgA2AhggBSAGKAAAIgQ2AhQgCEUgAiANS3INACACIAogBCAAdCAHdkECdGoiBC8BADsAACAFIAUoAhggBC0AAmoiADYCGCACIAQtAANqIQIMAQsLA0AgAiANSw0BIAIgCiAFKAIUIAB0IAd2QQJ0aiIELwEAOwAAIAUgBSgCGCAELQACaiIANgIYIAIgBC0AA2ohAgwACwALAkAgAiAMTw0AIAIgCiAFKAIUIAB0QQAgDmt2QQJ0aiIALQAAOgAAIAUCfyAALQADQQFGBEAgBSgCGCAALQACagwBCyAFKAIYIgJBH0sNAUEgIAIgAC0AAmoiACAAQSBPGws2AhgLAkAgESADa0EETwRAQQAgDmtBH3EhBCAFKAIEIQADQCAAQSFPBEAgBUGwGjYCCAwDCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgY2AghBASECIABBB3EMAQsgAiAFKAIMIgxGDQMgBSACIABBA3YiCCACIAxrIAIgCGsgDE8iAhsiDGsiBjYCCCAAIAxBA3RrCyIANgIEIAUgBigAACIMNgIAIAJFIAMgEk9yDQIgAyAKIAwgAHQgBHZBAnRqIgAvAQA7AAAgBSAFKAIEIAAtAAJqIgI2AgQgAyAALQADaiIDIAogBSgCACACdCAEdkECdGoiAi8BADsAACAFIAUoAgQgAi0AAmoiADYCBCADIAItAANqIQMMAAsACyAFKAIEIgBBIU8EQCAFQbAaNgIIDAELIAUoAggiBCAFKAIQTwRAIAUgAEEHcSICNgIEIAUgBCAAQQN2ayIANgIIIAUgACgAADYCACACIQAMAQsgBCAFKAIMIgJGDQAgBSAAIAQgAmsgAEEDdiIAIAQgAGsgAkkbIgJBA3RrIgA2AgQgBSAEIAJrIgI2AgggBSACKAAANgIACwJAIBEgA2tBAkkNACARQQJrIQRBACAOa0EfcSEMA0ACQCAAQSFPBEAgBUGwGjYCCAwBCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgY2AghBASEJIABBB3EMAQsgAiAFKAIMIghGDQEgBSACIABBA3YiDSACIAhrIAIgDWsgCE8iCRsiAmsiBjYCCCAAIAJBA3RrCyIANgIEIAUgBigAACICNgIAIAlFIAMgBEtyDQAgAyAKIAIgAHQgDHZBAnRqIgIvAQA7AAAgBSAFKAIEIAItAAJqIgA2AgQgAyACLQADaiEDDAELCwNAIAMgBEsNASADIAogBSgCACAAdCAMdkECdGoiAi8BADsAACAFIAUoAgQgAi0AAmoiADYCBCADIAItAANqIQMMAAsACwJAIAMgEU8NACADIAogBSgCACAAdEEAIA5rdkECdGoiAi0AADoAACACLQADQQFGBEAgBSgCBCACLQACaiEADAELIAUoAgQiAEEfSw0AQSAgACACLQACaiIAIABBIE8bIQALQWxBbEFsQWxBbEFsQWxBbCABIABBIEcbIAUoAgggBSgCDEcbIAUoAhhBIEcbIAUoAhwgBSgCIEcbIAUoAixBIEcbIAUoAjAgBSgCNEcbIAUoAkBBIEcbIAUoAkQgBSgCSEcbIQYMAQtBbCEGCyAFQdAAaiQAIAYLGQAgACgCCCAAKAIQSQRAQQMPCyAAEAxBAAvzHAEWfyMAQdAAayIFJABBbCEIAkAgAUEGSSADQQpJcg0AAkAgAyACLwAEIgYgAi8AACIKIAIvAAIiCWpqQQZqIhJJDQAgACABQQNqQQJ2IgtqIgcgC2oiDiALaiILIAAgAWoiD0sNACAELwECIQwgBUE8aiACQQZqIgIgChAIIghBiH9LDQEgBUEoaiACIApqIgIgCRAIIghBiH9LDQEgBUEUaiACIAlqIgIgBhAIIghBiH9LDQEgBSACIAZqIAMgEmsQCCIIQYh/Sw0BIARBBGohCiAPQQNrIRICQCAPIAtrQQRJBEAgCyEDIA4hAiAHIQQMAQtBACAMa0EfcSEIQQAhBiALIQMgDiECIAchBANAIAZBAXEgAyAST3INASAKIAUoAjwiBiAFKAJAIgl0IAh2QQF0aiINLQAAIRAgACANLQABOgAAIAogBSgCKCINIAUoAiwiEXQgCHZBAXRqIhMtAAAhFSAEIBMtAAE6AAAgCiAFKAIUIhMgBSgCGCIWdCAIdkEBdGoiFC0AACEXIAIgFC0AAToAACAKIAUoAgAiFCAFKAIEIhh0IAh2QQF0aiIZLQAAIRogAyAZLQABOgAAIAogBiAJIBBqIgZ0IAh2QQF0aiIJLQABIRAgBSAGIAktAABqNgJAIAAgEDoAASAKIA0gESAVaiIGdCAIdkEBdGoiCS0AASENIAUgBiAJLQAAajYCLCAEIA06AAEgCiATIBYgF2oiBnQgCHZBAXRqIgktAAEhDSAFIAYgCS0AAGo2AhggAiANOgABIAogFCAYIBpqIgZ0IAh2QQF0aiIJLQABIQ0gBSAGIAktAABqNgIEIAMgDToAASADQQJqIQMgAkECaiECIARBAmohBCAAQQJqIQAgBUE8ahATIAVBKGoQE3IgBUEUahATciAFEBNyQQBHIQYMAAsACyAAIAdLIAQgDktyDQBBbCEIIAIgC0sNAQJAIAcgAGtBBE4EQCAHQQNrIRBBACAMa0EfcSENA0AgBSgCQCIGQSFPBEAgBUGwGjYCRAwDCyAFAn8gBSgCRCIIIAUoAkxPBEAgBSAIIAZBA3ZrIgg2AkRBASEJIAZBB3EMAQsgCCAFKAJIIglGDQMgBSAIIAZBA3YiESAIIAlrIAggEWsgCU8iCRsiEWsiCDYCRCAGIBFBA3RrCyIGNgJAIAUgCCgAACIINgI8IAlFIAAgEE9yDQIgCiAIIAZ0IA12QQF0aiIILQABIQkgBSAGIAgtAABqNgJAIAAgCToAACAKIAUoAjwgBSgCQCIGdCANdkEBdGoiCC0AASEJIAUgBiAILQAAajYCQCAAIAk6AAEgAEECaiEADAALAAsgBSgCQCIGQSFPBEAgBUGwGjYCRAwBCyAFKAJEIgkgBSgCTE8EQCAFIAZBB3EiCDYCQCAFIAkgBkEDdmsiBjYCRCAFIAYoAAA2AjwgCCEGDAELIAkgBSgCSCIIRg0AIAUgBiAJIAhrIAZBA3YiBiAJIAZrIAhJGyIIQQN0ayIGNgJAIAUgCSAIayIINgJEIAUgCCgAADYCPAtBACAMa0EfcSEIA0ACQCAGQSFPBEAgBUGwGjYCRAwBCyAFAn8gBSgCRCIJIAUoAkxPBEAgBSAJIAZBA3ZrIgw2AkRBASEJIAZBB3EMAQsgCSAFKAJIIgxGDQEgBSAJIAZBA3YiDSAJIAxrIAkgDWsgDE8iCRsiDWsiDDYCRCAGIA1BA3RrCyIGNgJAIAUgDCgAACIMNgI8IAlFIAAgB09yDQAgCiAMIAZ0IAh2QQF0aiIJLQABIQwgBSAGIAktAABqNgJAIAAgDDoAACAAQQFqIQAgBSgCQCEGDAELCwNAIAAgB09FBEAgCiAFKAI8IAUoAkAiBnQgCHZBAXRqIgktAAEhDCAFIAYgCS0AAGo2AkAgACAMOgAAIABBAWohAAwBCwsCQCAOIARrQQROBEAgDkEDayEJA0AgBSgCLCIAQSFPBEAgBUGwGjYCMAwDCyAFAn8gBSgCMCIHIAUoAjhPBEAgBSAHIABBA3ZrIgY2AjBBASEHIABBB3EMAQsgByAFKAI0IgZGDQMgBSAHIABBA3YiDCAHIAZrIAcgDGsgBk8iBxsiDGsiBjYCMCAAIAxBA3RrCyIANgIsIAUgBigAACIGNgIoIAdFIAQgCU9yDQIgCiAGIAB0IAh2QQF0aiIHLQABIQYgBSAAIActAABqNgIsIAQgBjoAACAKIAUoAiggBSgCLCIAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAEgBEECaiEEDAALAAsgBSgCLCIAQSFPBEAgBUGwGjYCMAwBCyAFKAIwIgYgBSgCOE8EQCAFIABBB3EiBzYCLCAFIAYgAEEDdmsiADYCMCAFIAAoAAA2AiggByEADAELIAYgBSgCNCIHRg0AIAUgACAGIAdrIABBA3YiACAGIABrIAdJGyIHQQN0ayIANgIsIAUgBiAHayIHNgIwIAUgBygAADYCKAsDQAJAIABBIU8EQCAFQbAaNgIwDAELIAUCfyAFKAIwIgcgBSgCOE8EQCAFIAcgAEEDdmsiBjYCMEEBIQcgAEEHcQwBCyAHIAUoAjQiBkYNASAFIAcgAEEDdiIJIAcgBmsgByAJayAGTyIHGyIJayIGNgIwIAAgCUEDdGsLIgA2AiwgBSAGKAAAIgY2AiggB0UgBCAOT3INACAKIAYgAHQgCHZBAXRqIgctAAEhBiAFIAAgBy0AAGo2AiwgBCAGOgAAIARBAWohBCAFKAIsIQAMAQsLA0AgBCAOT0UEQCAKIAUoAiggBSgCLCIAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAAgBEEBaiEEDAELCwJAIAsgAmtBBE4EQCALQQNrIQ4DQCAFKAIYIgBBIU8EQCAFQbAaNgIcDAMLIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBDYCHEEBIQYgAEEHcQwBCyAEIAUoAiAiB0YNAyAFIAQgAEEDdiIGIAQgB2sgBCAGayAHTyIGGyIHayIENgIcIAAgB0EDdGsLIgA2AhggBSAEKAAAIgQ2AhQgBkUgAiAOT3INAiAKIAQgAHQgCHZBAXRqIgQtAAEhByAFIAAgBC0AAGo2AhggAiAHOgAAIAogBSgCFCAFKAIYIgB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAASACQQJqIQIMAAsACyAFKAIYIgBBIU8EQCAFQbAaNgIcDAELIAUoAhwiByAFKAIkTwRAIAUgAEEHcSIENgIYIAUgByAAQQN2ayIANgIcIAUgACgAADYCFCAEIQAMAQsgByAFKAIgIgRGDQAgBSAAIAcgBGsgAEEDdiIAIAcgAGsgBEkbIgRBA3RrIgA2AhggBSAHIARrIgQ2AhwgBSAEKAAANgIUCwNAAkAgAEEhTwRAIAVBsBo2AhwMAQsgBQJ/IAUoAhwiBCAFKAIkTwRAIAUgBCAAQQN2ayIENgIcQQEhBiAAQQdxDAELIAQgBSgCICIHRg0BIAUgBCAAQQN2Ig4gBCAHayAEIA5rIAdPIgYbIgdrIgQ2AhwgACAHQQN0awsiADYCGCAFIAQoAAAiBDYCFCAGRSACIAtPcg0AIAogBCAAdCAIdkEBdGoiBC0AASEHIAUgACAELQAAajYCGCACIAc6AAAgAkEBaiECIAUoAhghAAwBCwsDQCACIAtPRQRAIAogBSgCFCAFKAIYIgB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAACACQQFqIQIMAQsLAkAgDyADa0EETgRAA0AgBSgCBCIAQSFPBEAgBUGwGjYCCAwDCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgQ2AghBASECIABBB3EMAQsgAiAFKAIMIgRGDQMgBSACIABBA3YiCyACIARrIAIgC2sgBE8iAhsiC2siBDYCCCAAIAtBA3RrCyIANgIEIAUgBCgAACIENgIAIAJFIAMgEk9yDQIgCiAEIAB0IAh2QQF0aiICLQABIQQgBSAAIAItAABqNgIEIAMgBDoAACAKIAUoAgAgBSgCBCIAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAEgA0ECaiEDDAALAAsgBSgCBCIAQSFPBEAgBUGwGjYCCAwBCyAFKAIIIgQgBSgCEE8EQCAFIABBB3EiAjYCBCAFIAQgAEEDdmsiADYCCCAFIAAoAAA2AgAgAiEADAELIAQgBSgCDCICRg0AIAUgACAEIAJrIABBA3YiACAEIABrIAJJGyICQQN0ayIANgIEIAUgBCACayICNgIIIAUgAigAADYCAAsDQAJAIABBIU8EQCAFQbAaNgIIDAELIAUCfyAFKAIIIgIgBSgCEE8EQCAFIAIgAEEDdmsiBDYCCEEBIQIgAEEHcQwBCyACIAUoAgwiBEYNASAFIAIgAEEDdiILIAIgBGsgAiALayAETyICGyILayIENgIIIAAgC0EDdGsLIgA2AgQgBSAEKAAAIgQ2AgAgAkUgAyAPT3INACAKIAQgAHQgCHZBAXRqIgItAAEhBCAFIAAgAi0AAGo2AgQgAyAEOgAAIANBAWohAyAFKAIEIQAMAQsLA0AgAyAPT0UEQCAKIAUoAgAgBSgCBCIAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAAgA0EBaiEDDAELC0FsQWxBbEFsQWxBbEFsQWwgASAFKAIEQSBHGyAFKAIIIAUoAgxHGyAFKAIYQSBHGyAFKAIcIAUoAiBHGyAFKAIsQSBHGyAFKAIwIAUoAjRHGyAFKAJAQSBHGyAFKAJEIAUoAkhHGyEIDAELQWwhCAsgBUHQAGokACAICxoAIAAEQCABBEAgAiAAIAERBQAPCyAAEAILCyoBAn8jAEEQayIAJAAgAEEANgIIIABCADcDACAAEBchASAAQRBqJAAgAQvWAQECfwJAIAAoAgAiAUUgACgCBEVzDQBBwOwFIAEgACgCCBAYIgFFDQAgASAAKQIANwL86gEgAUGE6wFqIAAoAgg2AgAgAUEANgKc6wEgAUEANgKQ6wEgAUEANgLU6wEgAUEANgLE6wEgAUIANwKk6wEgAUEANgK46QEgAUEANgK87AUgAUIANwK86wEgAUEANgKs6wEgAUIBNwKU6wEgAUIANwPo6wEgAUGBgIDAADYCzOsBIAFCADcC7OoBIAFBADYCuOsBIAFCADcDsOsBIAEhAgsgAgsVACABBEAgAiAAIAERBwAPCyAAEAELrgEBBH8CQCAARQ0AIAAoApDrAQRAQUAPCyAAKAKE6wEhAiAAKAKA6wEhASAAEBogACgCwOsBIAEgAhAVIABBADYCwOsBIAAoAqzrASIDBEACQAJAAkACQCADKAIAIgQEQCABRQ0CIAIgBCABEQUADAELIAFFDQILIAIgAyABEQUADAILIAQQAgsgAxACCyAAQQA2AqzrAQsgAQRAIAIgACABEQUADAELIAAQAgtBAAtSAQN/AkAgACgCmOsBIgFFDQAgASgCACABKAK01QEiAiABKAK41QEiAxAVIAIEQCADIAEgAhEFAAwBCyABEAILIABBADYCqOsBIABCADcDmOsBC5QFAgR/An4jAEEQayIGJAACQCABIAJFckUEQEF/IQQMAQsCQEEBQQUgAxsiBCACSwRAIAJFIANBAUZyDQIgBkGo6r5pNgIMIAJFIgBFBEAgBkEMaiABIAL8CgAACyAGKAIMQajqvmlGDQIgBkHQ1LTCATYCDCAARQRAIAZBDGogASAC/AoAAAsgBigCDEFwcUHQ1LTCAUYNAgwBCyAAQQBBMPwLAEEBIQUCQCADQQFGDQAgAyEFIAEoAAAiA0Go6r5pRg0AIANBcHFB0NS0wgFHDQFBCCEEIAJBCEkNAiAAQQE2AhQgASgAACECIABBCDYCGCAAIAJB0NS0wgFrNgIcIAAgATUABDcDAEEAIQQMAgsgAiABIAIgBRAcIgJJBEAgAiEEDAILIAAgAjYCGCABIARqIgVBAWstAAAiAkEIcQRAQXIhBAwCCyACQSBxIgNFBEAgBS0AACIFQacBSwRAQXAhBAwDCyAFQQdxrUIBIAVBA3ZBCmqthiIIQgOIfiAIfCEJIARBAWohBAsgAkEGdiEFIAJBAnYhBwJAAkACQAJAIAJBA3EiAkEBaw4DAAECAwsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAdBAXEhBwJ+AkACQAJAAkAgBUEBaw4DAQIDAAtCfyADRQ0DGiABIARqMQAADAMLIAEgBGozAABCgAJ8DAILIAEgBGo1AAAMAQsgASAEaikAAAshCCAAIAc2AiAgACACNgIcIAAgCDcDAEEAIQQgAEEANgIUIAAgCCAJIAMbIgg3AwggAEKAgAggCCAIQoCACFobPgIQDAELQXYhBAsgBkEQaiQAIAQLXwEBf0G4fyEDIAFBAUEFIAIbIgFPBH8gACABakEBay0AACIAQQNxQQJ0QcAaaigCACABaiAAQQR2QQxxQdAaaigCAGogAEEgcSIBRWogAUEFdiAAQcAASXFqBUG4fwsLzQECA38CfiMAQTBrIgMkAAJAA0AgAUEFTwRAAkAgACgAAEFwcUHQ1LTCAUYEQEJ+IQUgAUEISQ0EIAAoAAQiBEF3Sw0EIARBCGoiAiABSw0EIARBgX9JDQEMBAsgAyAAIAFBABAbIQJCfiADKQMAQgAgAygCFEEBRxsgAhsiBUJ9Vg0DIAUgBnwiBiAFVCECQn4hBSACDQMgACABQQAQHiICQYh/Sw0DCyABIAJrIQEgACACaiEADAELC0J+IAYgARshBQsgA0EwaiQAIAUL4gEBAn8jAEFAaiIDJAACQAJAIAFBCEkgAnINACAAKAAAQXBxQdDUtMIBRw0AQXJBuH8gACgABCIAQQhqIgIgASACSRsgAEF3SxshAgwBCyADQRBqIAAgASACEBsiAkGIf0sNAAJAIAINACABIAMoAigiAmshASAAIAJqIQQDQCAEIAEgA0EEahAfIgJBiH9LDQIgASACQQNqIgJJDQEgASACayEBIAIgBGohBCADKAIIRQ0ACyADKAIwBH8gAUEESQ0BIARBBGoFIAQLIABrIQIMAQtBuH8hAgsgA0FAayQAIAILZAEBf0G4fyEDAkAgAUEDSQ0AIAAtAAIhASACIAAvAAAiAEEBcTYCBCACIABBAXZBA3EiAzYCACACIAAgAUEQdHJBA3YiADYCCAJAAkAgA0EBaw4DAgEAAQtBbA8LIAAhAwsgAwtNAQF/AkAgAkUNACABIAAoAqzpASICRg0AIAAgAjYCuOkBIAAgATYCrOkBIAAoArDpASEDIAAgATYCsOkBIAAgASADIAJrajYCtOkBCwsyAAJAAkACQCAAKAKo6wFBAWoOAwIAAQALIAAQGkEADwsgAEEANgKo6wELIAAoApzrAQv4CgIXfwF+IwBBgAFrIgkkAAJ/IAVFBEBBAAwBCyAFKAIIIQ0gBSgCBAsiD0EARyANQQBHcSEXIABBrNABaiEYIABBoDBqIRkgAEG40AFqIRAgAEGYIGohGiANQQhrIRsgAEGo0ABqIRwgD0EIaiERIA0gD2ohDiAAQRBqIRIgAEGQ6gFqIRMgASEMAkACQAJAA0BBAUEFIAAoAuzqASIKGyELAkADQCAEIAtJDQECQCAEQQRJIApyDQAgAygAAEFwcUHQ1LTCAUcNAEG4fyEIIARBCEkNBiADKAAEIgdBd0sEQEFyIQgMBwsgBCAHQQhqIgZJDQYgB0GAf0sEQCAGIQgMBwsgBCAGayEEIAMgBmohAwwBCwsCQCAFBEAgACAFECMMAQsgABAkIBdFDQAgDyEHAkAgDUEISQ0AIAcoAABBt8jC4X5HDQAgACAHKAAENgKg6wFBYiEIIA1BCEYNBiAcIBEgGyASEA4iBkGIf0sNBiAJQR82AnwgCSAJQfwAaiIVIAlB+ABqIhYgBiARaiIGIA4gBmsQBiIHQYh/Sw0GIAkoAnwiCkEfSw0GIAkoAngiC0EJTw0GIBogCSAKQYAKQYALIAsgEBAlIAlBNDYCfCAJIBUgFiAGIAdqIgYgDiAGaxAGIgdBiH9LDQYgCSgCfCIKQTRLDQYgCSgCeCILQQpPDQYgGSAJIApBoAtBgA0gCyAQECUgCUEjNgJ8IAkgFSAWIAYgB2oiBiAOIAZrEAYiB0GIf0sNBiAJKAJ8IgpBI0sNBiAJKAJ4IgtBCk8NBiASIAkgCkHADUHQDiALIBAQJSAGIAdqIgZBDGoiByAOSw0GIA4gB2shCkEAIQcDQCAHQQNHBEAgBigAACILQQFrIApPDQggGCAHQQJ0aiALNgIAIAdBAWohByAGQQRqIQYMAQsLIAYgD2siBkGIf0sNBiAAQoGAgIAQNwOI6gEgBiAPaiEHCyAAIAAoAqzpASIGNgK46QEgACgCsOkBIQggACAHNgKw6QEgACAONgKs6QEgACAHIAggBmtqNgK06QELIAAgDCACECBBuH8hCCAEQQVBCSAAKALs6gEiBhtJDQQgA0EBQQUgBhsgBhAcIgdBiH9LBEAgByEGDAQLIAQgB0EDakkNBCAAIAMgBxAmIgZBiH9LDQMgACgCuOsBIgYEQCAAIAAoAtDpASIIIAYgBiAISxs2AtDpAQsgAiAMaiEKIAQgB2shBCADIAdqIQMgDCEHA0AgAyAEIAkQHyIIQYh/SwRAIAghBgwFCyAIIARBA2siC0sEQEG4fyEGDAULIANBA2oiAyAKIAMgCkkbIAogAyAHTxshBEFsIQYCQAJAAkACQAJAAkACQAJAIAkoAgAOAwECAAwLIAAgByAEIAdrIAMgCEEAECchBgwECyAIIAogB2tLDQkgB0UEQCAIDQIMBQsgCCIGRQ0FIAcgAyAG/AoAAAwFCyAJKAIIIgYgBCAHa0sNCCAHDQEgBkUNAwtBtn8hBgwICyAGRQ0AIAcgAy0AACAG/AsACyAGQYh/Sw0GDAELQQAhBgsgACgC9OoBBEAgEyAHIAYQKAsgCyAIayEEIAMgCGohAyAGIAdqIQcgCSgCBEUNAAsgACkDwOkBIh1Cf1EgHSAHIAxrrFFyRQRAQWwhCAwFCyAAKALg6QEEQEFqIQggBEEESQ0FIAAoAvDqAUUEQCADKAAAIBMQKadHDQYLIARBBGshBCADQQRqIQMLIAcgDGsiBkGJf08NAyACIAZrIQIgBiAMaiEMQQEhFAwBCwsgBARAQbh/IQgMAwsgDCABayEIDAILQbp/IQYLQbh/IAYgBkF2RhsgBiAUGyEICyAJQYABaiQAIAgL4gEBAX8gAQRAIAAgACgCuOkBIAEoAgQgASgCCGpHNgKk6wEgABAkIAAgASgCqNUBNgKg6wEgACABKAIEIgI2ArTpASAAIAI2ArDpASAAIAIgASgCCGoiAjYCrOkBIAAgAjYCuOkBIAEoAqzVAQRAIABCgYCAgBA3A4jqASAAIAFBpNAAajYCDCAAIAFBlCBqNgIIIAAgAUGcMGo2AgQgACABQQxqNgIAIAAgASgCqNABNgKs0AEgACABKAKs0AE2ArDQASAAIAEoArDQATYCtNABDwsgAEIANwOI6gEPCyAAECQLuAEAIABCADcCrOkBIABCADcD8OkBIABBjICA4AA2AqhQIABBADYCoOsBIABCADcDiOoBIABBATYClOsBIABCAzcDgOoBIABBtOkBakIANwIAIABB+OkBakIANwMAIABB9A4pAgA3AqzQASAAQbTQAWpB/A4oAgA2AgAgACAAQRBqNgIAIAAgAEGgMGo2AgQgACAAQZggajYCCCAAIABBqNAAajYCDCAAQQFBBSAAKALs6gEbNgK86QELnAUCCX8BfiAAQQxqIQ8gAkEBaiENQYCAAiAFdEEQdiEMQQAhAkEBIQdBASAFdCIKQQFrIg4hCQNAIAIgDUZFBEACQCABIAJBAXQiC2ovAQAiCEH//wNGBEAgDyAJQQN0aiACNgIAIAlBAWshCUEBIQgMAQsgB0EAIAwgCMFKGyEHCyAGIAtqIAg7AQAgAkEBaiECDAELCyAAIAU2AgQgACAHNgIAAkAgCSAORgRAIAZB6gBqIQxBACEJQQAhBwNAIAkgDUYEQCAKQQN2IApBAXZqQQNqIgFBAXQhCUEAIQhBACEHA0AgByAKTw0EIAcgDGohDUEAIQIDQCACQQJGRQRAIA8gASACbCAIaiAOcUEDdGogAiANai0AADYCACACQQFqIQIMAQsLIAdBAmohByAIIAlqIA5xIQgMAAsABSABIAlBAXRqLgEAIQggByAMaiILIBA3AABBCCECA0AgAiAITkUEQCACIAtqIBA3AAAgAkEIaiECDAELCyAQQoGChIiQoMCAAXwhECAJQQFqIQkgByAIaiEHDAELAAsACyAKQQN2IApBAXZqQQNqIQxBACEHQQAhCANAIAcgDUYNAUEAIQIgASAHQQF0ai4BACILQQAgC0EAShshCwNAIAIgC0ZFBEAgDyAIQQN0aiAHNgIAA0AgCCAMaiAOcSIIIAlLDQALIAJBAWohAgwBCwsgB0EBaiEHDAALAAsgAEEIaiEHIAVBH2shBUEAIQgDQCAIIApGRQRAIAYgByAIQQN0aiIAKAIEIgFBAXRqIgIgAi8BACICQQFqOwEAIAAgBSACZ2oiCToAAyAAIAIgCXQgCms7AQAgACABIARqLQAAOgACIAAgAyABQQJ0aigCADYCBCAIQQFqIQgMAQsLC+sBACAAQcDpAWogASACIAAoAuzqARAbIgFBiH9NBH8gAQRAQbh/DwsCQCAAKAKw6wFBAUcNACAAKAKs6wFFDQAgABAqCwJAIAAoAtzpASIBRQ0AIAAoAqDrASABRg0AQWAPCwJAIAAoAuDpAQRAIAAgACgC8OoBIgFFNgL06gEgAQ0BIABBkOoBakEAQdgA/AsAIABC+erQ0OfJoeThADcDsOoBIABCz9bTvtLHq9lCNwOg6gEgAELW64Lu6v2J9eAANwOY6gEMAQsgAEEANgL06gELIAAgACkD8OkBIAKtfDcD8OkBQQAFIAELC8WoAQIofwF+IwBB0AJrIgYkAAJAAkAgACgClOsBIgcEfyAAKALQ6QEFQYCACAsgBEkNAAJAIARBAkkNACADLQAAIg5BA3EhESAHBH8gACgC0OkBBUGAgAgLIQwCQAJAAkACQAJAAkACQAJAAkACQCARQQFrDgMDAQACCyAAKAKI6gENAEFiIQgMCwsgBEEFSQ0IQQMhByADKAAAIQgCfwJ/AkACQAJAIA5BAnZBA3EiDkECaw4CAQIACyAIQQ52Qf8HcSEKIAhBBHZB/wdxIQkgDkEARwwDCyAIQRJ2IQogCEEEdkH//wBxIQlBBAwBCyADLQAEQQp0IAhBFnZyIQogCEEEdkH//w9xIQlBBQshB0EBCyELQbp/IQggAUEBIAkbRQ0KIAkgDEsNCCAJQQZJIAtxBEBBaCEIDAsLIAcgCmoiDyAESw0IIAwgAiACIAxLGyIOIAlJDQogACABIAIgCSAFIA5BABArAkAgACgCpOsBRSAJQYEGSXINAEEAIQgDQCAIQYOAAUsNASAIQUBrIQgMAAsACyARQQNGBEAgAyAHaiEOIAAoAgwiBS0AAUEIdCEHIAAoAvzrASEIIAtFBEAgBwRAIAZB4AFqIA4gChAIIgxBiH9LDQkgBUEEaiEOIAggCWohDSAFLwECIRIgCUEETwRAIA1BA2shFkEAIBJrQR9xIRMgBigC6AEhBSAGKALsASEHIAYoAvABIRAgBigC4AEhCyAGKALkASEMA0AgDEEgSwRAQbAaIQUMCgsCQCAFIBBPBEAgDEEHcSEKIAxBA3YhC0EBIQwMAQsgBSAHRg0KIAwgDEEDdiIKIAUgB2sgBSAKayAHTyIMGyILQQN0ayEKCyAFIAtrIgUoAAAhCyAMRSAIIBZPcg0IIAggDiALIAp0IBN2QQJ0aiIMLwEAOwAAIAggDC0AA2oiCCAOIAsgCiAMLQACaiIMdCATdkECdGoiCi8BADsAACAIIAotAANqIQggDCAKLQACaiEMDAALAAsgBigC5AEiDEEhTwRAIAZBsBo2AugBDAkLIAYoAugBIgcgBigC8AFPBEAgBiAMQQdxIgU2AuQBIAYgByAMQQN2ayIHNgLoASAGIAcoAAA2AuABIAUhDAwJCyAHIAYoAuwBIgVGDQggBiAMIAcgBWsgDEEDdiIKIAcgCmsgBUkbIgVBA3RrIgw2AuQBIAYgByAFayIFNgLoASAGIAUoAAA2AuABDAgLIAggCSAOIAogBRARIQwMCAsgBwRAIAggCSAOIAogBRASIQwMCAsgCCAJIA4gCiAFEBQhDAwHCyAAQazVAWohDiADIAdqIQUgAEGo0ABqIQggACgC/OsBIQcgC0UEQCAIIAUgCiAOEA0iDEGIf0sNByAKIAxNDQMgByAJIAUgDGogCiAMayAIEBEhDAwHCyAJRQRAQbp/IQwMBwsgCkUEQEFsIQwMBwtBDyELIAlBCHYiDCAJIApLBH8gCkEEdCAJbgVBDwtBBHQiDUGMCGooAgBsIA1BiAhqKAIAaiILQQV2IAtqIA1BgAhqKAIAIA1BhAhqKAIAIAxsakkEQCAIIAUgCiAOEA4iDEGIf0sNByAKIAxNDQMgByAJIAUgDGogCiAMayAIEBIhDAwHCyAIIAUgCiAOEA0iDEGIf0sNBiAKIAxNDQIgByAJIAUgDGogCiAMayAIEBQhDAwGC0ECIQkCfwJAAkACQCAOQQJ2QQNxQQFrDgMBAAIAC0EBIQkgDkEDdgwCCyADLwAAQQR2DAELIARBAkYNCEEDIQkgAy8AACADLQACQRB0ckEEdgshEEG6fyEIIAFBASAQG0UNCSAMIBBJDQcgAiAQSQ0JIAAgASACIBAgBSAMIAIgAiAMSxtBARArIAQgCSAQaiIPQSBqSQRAIAQgD0kNCCADIAlqIQUgACgC/OsBIQgCQCAAKAKE7AFBAkYEQCAQQYCABGsiDgRAIAggBSAO/AoAAAsgAEGI7AFqIAUgDmpBgIAE/AoAAAwBCyAQRQ0AIAggBSAQ/AoAAAsgACAQNgKI6wEgACAAKAL86wE2AvjqAQwHCyAAQQA2AoTsASAAIBA2AojrASAAIAMgCWoiBTYC+OoBIAAgBSAQajYCgOwBDAYLAn8CQAJAAkAgDkECdkEDcUEBaw4DAQACAAsgDkEDdiEQQQEMAgsgBEECRg0IIAMvAABBBHYhEEECDAELIARBBEkNByADLwAAIAMtAAJBEHRyQQR2IRBBAwshCUG6fyEIIAFBASAQG0UNCCAMIBBJDQYgAiAQSQ0IIAAgASACIBAgBSAMIAIgAiAMSxtBARArIAMgCWoiDi0AACEFIAAoAvzrASEIAkAgACgChOwBQQJGBEAgEEGAgARrIgcEQCAIIAUgB/wLAAsgAEGI7AFqIA4tAABBgIAE/AsADAELIBBFDQAgCCAFIBD8CwALIAAgEDYCiOsBIAAgACgC/OsBNgL46gEgCUEBaiEPDAULQbh/IQwMAwsgCiEMCyAGIAw2AuQBIAYgBTYC6AEgBiALNgLgAQsCQCANIAhrQQJJDQAgDUECayEHQQAgEmtBH3EhCgNAAkAgDEEhTwRAIAZBsBo2AugBDAELIAYCfyAGKALoASIFIAYoAvABTwRAIAYgBSAMQQN2ayIFNgLoAUEBIRkgDEEHcQwBCyAFIAYoAuwBIgtGDQEgBiAFIAxBA3YiEyAFIAtrIAUgE2sgC08iGRsiC2siBTYC6AEgDCALQQN0awsiDDYC5AEgBiAFKAAAIgU2AuABIBlFIAcgCElyDQAgCCAOIAUgDHQgCnZBAnRqIgUvAQA7AAAgBiAGKALkASAFLQACaiIMNgLkASAIIAUtAANqIQgMAQsLA0AgByAISQ0BIAggDiAGKALgASAMdCAKdkECdGoiBS8BADsAACAGIAYoAuQBIAUtAAJqIgw2AuQBIAggBS0AA2ohCAwACwALAkAgCCANTw0AIAggDiAGKALgASAMdEEAIBJrdkECdGoiBS0AADoAACAFLQADQQFGBEAgBigC5AEgBS0AAmohDAwBCyAGKALkASIMQR9LDQBBICAMIAUtAAJqIgUgBUEgTxshDAtBbEFsIAkgDEEgRxsgBigC6AEgBigC7AFHGyEMCyAAKAKE7AFBAkYEQCAAQYjsAWogACgCgOwBQYCABGtBgIAE/AoAACAJQYCABGsiBQRAIAAoAvzrASIIQeD/A2ogCCAF/AoAAAsgACAAKAL86wFB4P8DajYC/OsBIAAgACgCgOwBQSBrNgKA7AELIAxBiH9LDQEgACAJNgKI6wEgAEEBNgKI6gEgACAAKAL86wE2AvjqASARQQJGBEAgACAAQajQAGo2AgwLIA8iCEGIf0sNAwsgACgClOsBBH8gACgC0OkBBUGAgAgLIQUgBCAPRg0BIAQgD2shDiAAKAK06QEhCyADIARqIQkgACgCpOsBIQcCfwJAAn8gAyAPaiIELQAAIgzAIgNBAE4EQCAEQQFqDAELIANBf0YEQCAOQQNJDQUgBEEDaiEDIAQvAAFBgP4BaiEMDAILIA5BAUYNBCAELQABIAxBCHRyQYCAAmshDCAEQQJqCyEDIAwNAEFsIQggAyAJRw0EQQAhDCAODAELQbh/IQggA0EBaiIKIAlLDQMgAy0AACIDQQNxDQEgAEEQaiAAIANBBnZBI0EJIAogCSAKa0HADUHQDkGADyAAKAKM6gEgByAMIABBrNUBaiINECwiCEGIf0sNASAAQZggaiAAQQhqIANBBHZBA3FBH0EIIAggCmoiCiAJIAprQYAKQYALQZATIAAoAozqASAAKAKk6wEgDCANECwiEUGIf0sNAUFsIQggAEGgMGogAEEEaiADQQJ2QQNxQTRBCSAKIBFqIgMgCSADa0GgC0GADUGgFSAAKAKM6gEgACgCpOsBIAwgDRAsIglBiH9LDQMgAyAJaiAEawsiCEGIf0sNAgJAIAFBAEcgAkEAR3FFIAxBAEpxDQACQAJAIAEgAiAFIAIgBUkbIgNBACADQQBKG2ogC2siA0H8//8fTQRAIAcgA0GBgIAISXIgDEEJSHINAiAGQeABaiAAKAIIIAwQLQwBCyAGQeABaiAAKAIIIAwQLSAGKALkAUEZSyEbIAcNAQsgBigC4AFBE0shBwsgDiAIayEDIAQgCGohBSAAQQA2AqTrASAAKAKE7AEhBAJAIAcEQAJ/IARBAUYEQCAAKAL86wEMAQsgASACQQAgAkEAShtqCyEVIAYgACgC+OoBIgg2AswCIAAoAoDsASESIAxFBEAgASECDAILIAAoArjpASEUIAAoArTpASEXIAAoArDpASEOIABBATYCjOoBIABBrNABaiEkIAZB1AFqIRxBACEEA0AgBEEDRkUEQCAcIARBAnQiAmogAiAkaigCADYCACAEQQFqIQQMAQsLQWwhCCAGQagBaiICIAUgAxAIQYh/Sw0FIAZBvAFqIAIgACgCABAuIAZBxAFqIAIgACgCCBAuIAZBzAFqIAIgACgCBBAuQQggDCAMQQhOGyIlQQAgJUEAShshGSAMQQFrISYgASAOayEdIAYoArABIQQgBigC2AEhByAGKALUASEPIAYoAqwBIQMgBigCtAEhCyAGKAK4ASEYIAYoAsgBIScgBigC0AEhKCAGKALAASEpIAYoAqgBIQIgBigCxAEhEyAGKALMASEWIAYoArwBIR8gG0UhKkEAIRADQCAPIREgECAZRgRAIAYgFjYCzAEgBiAfNgK8ASAGIAQ2ArABIAYgEzYCxAEgBiACNgKoASAAQZjsAWohEyAAQYjsBWohFiAAQYjsAWohGCAVQSBrIRogG0UhHyABIQIDQCAMIBlHBEAgBigCwAEgBigCvAFBA3RqIgMtAAIhCiAGKALQASAGKALMAUEDdGoiBC0AAiERIAYoAsgBIAYoAsQBQQN0aiIFLQADIQ8gBC0AAyEbIAMtAAMhHiAFLwEAISEgBC8BACEiIAMvAQAhIyAFKAIEIQ0gAygCBCEQIAQoAgQhCQJAIAUtAAIiA0ECTwRAAkAgHyADQRlJckUEQCANIAYoAqgBIg0gBigCrAEiBHRBBSADa3ZBBXRqIQsCQCADIARqQQVrIgRBIU8EQCAGQbAaNgKwAQwBCyAGKAKwASIFIAYoArgBTwRAIAYgBEEHcSIDNgKsASAGIAUgBEEDdmsiBDYCsAEgBiAEKAAAIg02AqgBIAMhBAwBCyAFIAYoArQBIgNGDQAgBiAEIAUgA2sgBEEDdiIEIAUgBGsgA0kbIgNBA3RrIgQ2AqwBIAYgBSADayIDNgKwASAGIAMoAAAiDTYCqAELIAYgBEEFaiIHNgKsASALIA0gBHRBG3ZqIQsMAQsgBiAGKAKsASIEIANqIgc2AqwBIAYoAqgBIAR0QQAgA2t2IA1qIQsgB0EhTwRAIAZBsBo2ArABDAELIAYoArABIgQgBigCuAFPBEAgBiAHQQdxIgM2AqwBIAYgBCAHQQN2ayIENgKwASAGIAQoAAA2AqgBIAMhBwwBCyAEIAYoArQBIgNGDQAgBiAHIAQgA2sgB0EDdiIFIAQgBWsgA0kbIgNBA3RrIgc2AqwBIAYgBCADayIDNgKwASAGIAMoAAA2AqgBCyAGKQLUASEuIAYgCzYC1AEgBiAuNwLYAQwBCyAQRSEEIANFBEAgHCAQQQBHQQJ0aigCACEDIAYgHCAEQQJ0aigCACILNgLUASAGIAM2AtgBIAYoAqwBIQcMAQsgBiAGKAKsASIDQQFqIgc2AqwBAkACQCAEIA1qIAYoAqgBIAN0QR92aiIDQQNGBEAgBigC1AFBAWsiA0F/IAMbIQsMAQsgHCADQQJ0aigCACIEQX8gBBshCyADQQFGDQELIAYgBigC2AE2AtwBCyAGIAYoAtQBNgLYASAGIAs2AtQBCyAKIBFqIQMCQCARRQRAIAchBAwBCyAGIAcgEWoiBDYCrAEgBigCqAEgB3RBACARa3YgCWohCQsCQCADQRRJDQAgBEEhTwRAIAZBsBo2ArABDAELIAYoArABIgUgBigCuAFPBEAgBiAEQQdxIgM2AqwBIAYgBSAEQQN2ayIENgKwASAGIAQoAAA2AqgBIAMhBAwBCyAFIAYoArQBIgNGDQAgBiAEIAUgA2sgBEEDdiIEIAUgBGsgA0kbIgNBA3RrIgQ2AqwBIAYgBSADayIDNgKwASAGIAMoAAA2AqgBCwJAIApFBEAgBCEDDAELIAYgBCAKaiIDNgKsASAGKAKoASAEdEEAIAprdiAQaiEQCwJAIANBIU8EQEGwGiEEIAZBsBo2ArABDAELIAYoArABIgQgBigCuAFPBEAgBiADQQdxIgU2AqwBIAYgBCADQQN2ayIENgKwASAGIAQoAAA2AqgBIAUhAwwBCyAEIAYoArQBIgVGDQAgBiAEIAQgBWsgA0EDdiIHIAQgB2sgBUkbIgVrIgQ2ArABIAYgAyAFQQN0ayIDNgKsASAGIAQoAAA2AqgBCwJAIBkgJkYNACAGIB5BAnRBsBlqKAIAIAYoAqgBIgVBACADIB5qIgNrdnEgI2o2ArwBIAYgG0ECdEGwGWooAgAgBUEAIAMgG2oiA2t2cSAiajYCzAECQCADQSFPBEBBsBohBCAGQbAaNgKwAQwBCyAGKAK4ASAETQRAIAYgA0EHcSIHNgKsASAGIAQgA0EDdmsiBDYCsAEgBiAEKAAAIgU2AqgBIAchAwwBCyAEIAYoArQBIgdGDQAgBiAEIAQgB2sgA0EDdiIFIAQgBWsgB0kbIgVrIgQ2ArABIAYgAyAFQQN0ayIDNgKsASAGIAQoAAAiBTYCqAELIAYgAyAPaiIDNgKsASAGIA9BAnRBsBlqKAIAIAVBACADa3ZxICFqNgLEASADQSFPBEAgBkGwGjYCsAEMAQsgBigCuAEgBE0EQCAGIANBB3E2AqwBIAYgBCADQQN2ayIDNgKwASAGIAMoAAA2AqgBDAELIAQgBigCtAEiBUYNACAGIAMgBCAFayADQQN2IgMgBCADayAFSRsiA0EDdGs2AqwBIAYgBCADayIDNgKwASAGIAMoAAA2AqgBCwJAAkAgACgChOwBQQJGBEAgBigCzAIiBSAGQeABaiAZQQdxQQxsaiIKKAIAIgRqIg0gACgCgOwBIgNLBEAgAyAFRwRAIAMgBWsiAyAVIAJrSw0LIAIgBSADEC8gCiAEIANrIgQ2AgAgAiADaiECCyAGIBg2AswCIABBADYChOwBAkACQAJAIARBgIAESg0AIAIgCigCBCIPIARqIgdqIBpLDQAgB0EgaiAVIAJrTQ0BCyAGIAooAgg2AoABIAYgCikCADcDeCACIBUgBkH4AGogBkHMAmogFiAOIBcgFBAwIQcMAQsgBCAYaiERIAIgBGohAyAKKAIIIQUgGCkAACEuIAIgGCkACDcACCACIC43AAACQCAEQRFJDQAgEykAACEuIAIgEykACDcAGCACIC43ABAgBEEQa0ERSA0AIAJBIGohBCATIQ0DQCANKQAQIS4gBCANKQAYNwAIIAQgLjcAACANKQAgIS4gBCANKQAoNwAYIAQgLjcAECANQSBqIQ0gBEEgaiIEIANJDQALCyADIAVrIQQgBiARNgLMAiADIA5rIAVJBEAgBSADIBdrSw0PIBQgFCAEIA5rIgRqIg0gD2pPBEAgD0UNAiADIA0gD/wKAAAMAgtBACAEayIRBEAgAyANIBH8CgAACyAEIA9qIQ8gAyAEayEDIA4hBAsgBUEQTwRAIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIA9BEUgNASADIA9qIQUgA0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwBCwJAIAVBB00EQCADIAQtAAA6AAAgAyAELQABOgABIAMgBC0AAjoAAiADIAQtAAM6AAMgAyAEIAVBAnQiBUHgGmooAgBqIgQoAAA2AAQgBCAFQYAbaigCAGshBAwBCyADIAQpAAA3AAALIA9BCUkNACADIA9qIQ0gA0EIaiIFIARBCGoiBGtBD0wEQANAIAUgBCkAADcAACAEQQhqIQQgBUEIaiIFIA1JDQAMAgsACyAEKQAAIS4gBSAEKQAINwAIIAUgLjcAACAPQRlIDQAgA0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyANSQ0ACwsgB0GIf0sEQCAHIQgMDgsgCiALNgIIIAogCTYCBCAKIBA2AgAgECAdaiEEIBYhEgwDCyANQSBrIQMCQAJAIA0gEksNACACIAooAgQiESAEaiIHaiADSw0AIAdBIGogFSACa00NAQsgBiAKKAIINgKQASAGIAopAgA3A4gBIAIgFSADIAZBiAFqIAZBzAJqIBIgDiAXIBQQMSEHDAILIAIgBGohAyAKKAIIIQogBSkAACEuIAIgBSkACDcACCACIC43AAACQCAEQRFJDQAgBSkAECEuIAIgBSkAGDcAGCACIC43ABAgBEEQa0ERSA0AIAVBEGohBCACQSBqIQUDQCAEKQAQIS4gBSAEKQAYNwAIIAUgLjcAACAEKQAgIS4gBSAEKQAoNwAYIAUgLjcAECAEQSBqIQQgBUEgaiIFIANJDQALCyADIAprIQQgBiANNgLMAiADIA5rIApJBEAgCiADIBdrSw0NIBQgFCAEIA5rIgRqIgUgEWpPBEAgEUUNAyADIAUgEfwKAAAMAwtBACAEayINBEAgAyAFIA38CgAACyAEIBFqIREgAyAEayEDIA4hBAsgCkEQTwRAIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIBFBEUgNAiADIBFqIQUgA0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwCCwJAIApBB00EQCADIAQtAAA6AAAgAyAELQABOgABIAMgBC0AAjoAAiADIAQtAAM6AAMgAyAEIApBAnQiBUHgGmooAgBqIgQoAAA2AAQgBCAFQYAbaigCAGshBAwBCyADIAQpAAA3AAALIBFBCUkNASADIBFqIQogA0EIaiIFIARBCGoiBGtBD0wEQANAIAUgBCkAADcAACAEQQhqIQQgBUEIaiIFIApJDQAMAwsACyAEKQAAIS4gBSAEKQAINwAIIAUgLjcAACARQRlIDQEgA0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAKSQ0ACwwBCwJAAkAgBigCzAIiBCAGQeABaiAZQQdxQQxsaiIFKAIAIg1qIhEgEksNACACIAUoAgQiCiANaiIHaiAaSw0AIAdBIGogFSACa00NAQsgBiAFKAIINgKgASAGIAUpAgA3A5gBIAIgFSAGQZgBaiAGQcwCaiASIA4gFyAUEDAhBwwBCyACIA1qIQMgBSgCCCEFIAQpAAAhLiACIAQpAAg3AAggAiAuNwAAAkAgDUERSQ0AIAQpABAhLiACIAQpABg3ABggAiAuNwAQIA1BEGtBEUgNACAEQRBqIQQgAkEgaiEPA0AgBCkAECEuIA8gBCkAGDcACCAPIC43AAAgBCkAICEuIA8gBCkAKDcAGCAPIC43ABAgBEEgaiEEIA9BIGoiDyADSQ0ACwsgAyAFayEEIAYgETYCzAIgAyAOayAFSQRAIAUgAyAXa0sNDCAUIBQgBCAOayIEaiINIApqTwRAIApFDQIgAyANIAr8CgAADAILQQAgBGsiEQRAIAMgDSAR/AoAAAsgBCAKaiEKIAMgBGshAyAOIQQLIAVBEE8EQCAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACAKQRFIDQEgAyAKaiEFIANBEGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgBUkNAAsMAQsCQCAFQQdNBEAgAyAELQAAOgAAIAMgBC0AAToAASADIAQtAAI6AAIgAyAELQADOgADIAMgBCAFQQJ0IgVB4BpqKAIAaiIEKAAANgAEIAQgBUGAG2ooAgBrIQQMAQsgAyAEKQAANwAACyAKQQlJDQAgAyAKaiENIANBCGoiBSAEQQhqIgRrQQ9MBEADQCAFIAQpAAA3AAAgBEEIaiEEIAVBCGoiBSANSQ0ADAILAAsgBCkAACEuIAUgBCkACDcACCAFIC43AAAgCkEZSA0AIANBGGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgDUkNAAsLIAdBiH9LBEAgByEIDAsLIAZB4AFqIBlBB3FBDGxqIgMgCzYCCCADIAk2AgQgAyAQNgIAIBAgHWohBAsgAiAHaiECIBlBAWohGSAEIAlqIR0MAQsLIAYoArABIAYoArQBRw0HIAYoAqwBQSBHDQcgDCAlayEQA0ACQCAMIBBMBEBBACEEA0AgBEEDRg0CICQgBEECdCIDaiADIBxqKAIANgIAIARBAWohBAwACwALIAZB4AFqIBBBB3FBDGxqIQQCfwJAIAAoAoTsAUECRgRAIAYoAswCIgUgBCgCACIDaiINIAAoAoDsASIHSwRAIAUgB0cEQCAHIAVrIgcgFSACa0sNCyACIAUgBxAvIAQgAyAHayIDNgIAIAIgB2ohAgsgBiAYNgLMAiAAQQA2AoTsAQJAAkACQCADQYCABEoNACACIAQoAgQiCyADaiIHaiAaSw0AIAdBIGogFSACa00NAQsgBiAEKAIINgJQIAYgBCkCADcDSCACIBUgBkHIAGogBkHMAmogFiAOIBcgFBAwIQcMAQsgAyAYaiEKIAIgA2ohCSAEKAIIIQUgGCkAACEuIAIgGCkACDcACCACIC43AAACQCADQRFJDQAgEykAACEuIAIgEykACDcAGCACIC43ABAgA0EQa0ERSA0AIAJBIGohBCATIQMDQCADKQAQIS4gBCADKQAYNwAIIAQgLjcAACADKQAgIS4gBCADKQAoNwAYIAQgLjcAECADQSBqIQMgBEEgaiIEIAlJDQALCyAJIAVrIQQgBiAKNgLMAiAJIA5rIAVJBEAgBSAJIBdrSw0PIBQgFCAEIA5rIgNqIgQgC2pPBEAgC0UNAiAJIAQgC/wKAAAMAgtBACADayIKBEAgCSAEIAr8CgAACyADIAtqIQsgCSADayEJIA4hBAsgBUEQTwRAIAQpAAAhLiAJIAQpAAg3AAggCSAuNwAAIAtBEUgNASAJIAtqIQUgCUEQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwBCwJAIAVBB00EQCAJIAQtAAA6AAAgCSAELQABOgABIAkgBC0AAjoAAiAJIAQtAAM6AAMgCSAEIAVBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyAJIAQpAAA3AAALIAtBCUkNACAJIAtqIQUgCUEIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAVJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACALQRlIDQAgCUEYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwsgB0GJf08EQCAHIQgMDgsgFiESIAIgB2oMAwsgDUEgayEHAkACQCANIBJLDQAgAiAEKAIEIg8gA2oiCWogB0sNACAJQSBqIBUgAmtNDQELIAYgBCgCCDYCYCAGIAQpAgA3A1ggAiAVIAcgBkHYAGogBkHMAmogEiAOIBcgFBAxIQkMAgsgAiADaiEHIAQoAgghCiAFKQAAIS4gAiAFKQAINwAIIAIgLjcAAAJAIANBEUkNACAFKQAQIS4gAiAFKQAYNwAYIAIgLjcAECADQRBrQRFIDQAgBUEQaiEEIAJBIGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAcgCmshBCAGIA02AswCIAcgDmsgCkkEQCAKIAcgF2tLDQ0gFCAUIAQgDmsiA2oiBCAPak8EQCAPRQ0DIAcgBCAP/AoAAAwDC0EAIANrIgUEQCAHIAQgBfwKAAALIAMgD2ohDyAHIANrIQcgDiEECyAKQRBPBEAgBCkAACEuIAcgBCkACDcACCAHIC43AAAgD0ERSA0CIAcgD2ohBSAHQRBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAVJDQALDAILAkAgCkEHTQRAIAcgBC0AADoAACAHIAQtAAE6AAEgByAELQACOgACIAcgBC0AAzoAAyAHIAQgCkECdCIDQeAaaigCAGoiBCgAADYABCAEIANBgBtqKAIAayEEDAELIAcgBCkAADcAAAsgD0EJSQ0BIAcgD2ohBSAHQQhqIgMgBEEIaiIEa0EPTARAA0AgAyAEKQAANwAAIARBCGohBCADQQhqIgMgBUkNAAwDCwALIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIA9BGUgNASAHQRhqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAVJDQALDAELAkACQCAGKALMAiIHIAQoAgAiCmoiDSASSw0AIAIgBCgCBCILIApqIglqIBpLDQAgCUEgaiAVIAJrTQ0BCyAGIAQoAgg2AnAgBiAEKQIANwNoIAIgFSAGQegAaiAGQcwCaiASIA4gFyAUEDAhCQwBCyACIApqIQMgBCgCCCEFIAcpAAAhLiACIAcpAAg3AAggAiAuNwAAAkAgCkERSQ0AIAcpABAhLiACIAcpABg3ABggAiAuNwAQIApBEGtBEUgNACAHQRBqIQQgAkEgaiEHA0AgBCkAECEuIAcgBCkAGDcACCAHIC43AAAgBCkAICEuIAcgBCkAKDcAGCAHIC43ABAgBEEgaiEEIAdBIGoiByADSQ0ACwsgAyAFayEEIAYgDTYCzAIgAyAOayAFSQRAIAUgAyAXa0sNDCAUIBQgBCAOayIEaiIHIAtqTwRAIAtFDQIgAyAHIAv8CgAADAILQQAgBGsiCgRAIAMgByAK/AoAAAsgBCALaiELIAMgBGshAyAOIQQLIAVBEE8EQCAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACALQRFIDQEgAyALaiEFIANBEGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgBUkNAAsMAQsCQCAFQQdNBEAgAyAELQAAOgAAIAMgBC0AAToAASADIAQtAAI6AAIgAyAELQADOgADIAMgBCAFQQJ0IgVB4BpqKAIAaiIEKAAANgAEIAQgBUGAG2ooAgBrIQQMAQsgAyAEKQAANwAACyALQQlJDQAgAyALaiEHIANBCGoiBSAEQQhqIgRrQQ9MBEADQCAFIAQpAAA3AAAgBEEIaiEEIAVBCGoiBSAHSQ0ADAILAAsgBCkAACEuIAUgBCkACDcACCAFIC43AAAgC0EZSA0AIANBGGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAlBiH9LBEAgCSEIDAsLIAIgCWoLIQIgEEEBaiEQDAELCyAAKAKE7AEhBCAGKALMAiEIDAMFICkgH0EDdGoiBS0AAiEaICggFkEDdGoiCS0AAiEeICcgE0EDdGoiDS0AAyEhIAktAAMhIiAFLQADISMgDS8BACErIAkvAQAhLCAFLwEAIS0gDSgCBCEPIAUoAgQhBSAJKAIEIQoCQAJAIA0tAAIiCUECTwRAIAIgA3QhICAqIAlBGUlyRQRAICBBBSAJa3ZBBXQgD2ohDwJAIAMgCWpBBWsiA0EgSwRAQbAaIQQMAQsgBCAYTwRAIAYgA0EHcSIJNgKsASAEIANBA3ZrIgQoAAAhAiAJIQMMAQsgBCALRg0AIAYgAyAEIAtrIANBA3YiAiAEIAJrIAtJGyICQQN0ayIDNgKsASAEIAJrIgQoAAAhAgsgBiADQQVqIg02AqwBIA8gAiADdEEbdmohDwwCCyAGIAMgCWoiDTYCrAEgIEEAIAlrdiAPaiEPIA1BIEsEQEGwGiEEDAILIAQgGE8EQCAGIA1BB3EiAzYCrAEgBCANQQN2ayIEKAAAIQIgAyENDAILIAQgC0YNASAGIA0gBCALayANQQN2IgIgBCACayALSRsiAkEDdGsiDTYCrAEgBCACayIEKAAAIQIMAQsgBUUhICAJRQRAIBwgIEECdGooAgAhDyAcIAVBAEdBAnRqKAIAIREgAyENDAILIAYgA0EBaiINNgKsASAPIAIgA3RBH3ZqICBqIgNBA0YEQCARQQFrIgNBfyADGyEPDAELIBwgA0ECdGooAgAiCUF/IAkbIQ8gA0EBRg0BCyAGIAc2AtwBCyAaIB5qIQMgBiAPNgLUASAGIBE2AtgBAkAgHkUEQCANIQkMAQsgBiANIB5qIgk2AqwBIAIgDXRBACAea3YgCmohCgsCQCADQRRJDQAgCUEgSwRAQbAaIQQMAQsgBCAYTwRAIAYgCUEHcSIDNgKsASAEIAlBA3ZrIgQoAAAhAiADIQkMAQsgBCALRg0AIAYgCSAEIAtrIAlBA3YiAiAEIAJrIAtJGyICQQN0ayIJNgKsASAEIAJrIgQoAAAhAgsCQCAaRQRAIAkhAwwBCyAGIAkgGmoiAzYCrAEgAiAJdEEAIBprdiAFaiEFCwJAIANBIEsEQEGwGiEEDAELIAQgGE8EQCAGIANBB3EiBzYCrAEgBCADQQN2ayIEKAAAIQIgByEDDAELIAQgC0YNACAGIAMgBCALayADQQN2IgIgBCACayALSRsiAkEDdGsiAzYCrAEgBCACayIEKAAAIQILAkAgECAmRg0AICNBAnRBsBlqKAIAIAJBACADICNqIgNrdnEhByAiQQJ0QbAZaigCACACQQAgAyAiaiIDa3ZxIQ0CQAJ/AkACQCADQSBLBEBBsBohBAwBCyAEIBhPBEAgBiADQQdxIgk2AqwBIAQgA0EDdmsMAwsgBCALRw0BCyADIQkMAgsgBiADIAQgC2sgA0EDdiICIAQgAmsgC0kbIgJBA3RrIgk2AqwBIAQgAmsLIgQoAAAhAgsgByAtaiEfIA0gLGohFiAGIAkgIWoiBzYCrAEgIUECdEGwGWooAgAgAkEAIAdrdnEgK2ohEwJ/AkACQCAHQSBLBEBBsBohBAwBCyAEIBhPBEAgBiAHQQdxIgM2AqwBIAQgB0EDdmsMAwsgBCALRw0BCyAHIQMMAgsgBiAHIAQgC2sgB0EDdiICIAQgAmsgC0kbIgJBA3RrIgM2AqwBIAQgAmsLIgQoAAAhAgsgBkHgAWogEEEMbGoiByAPNgIIIAcgCjYCBCAHIAU2AgAgEEEBaiEQIAUgHWogCmohHSARIQcMAQsACwALAn8CQAJAAkAgBA4DAQIAAgsgBiAAKAL46gEiCDYCzAJBACEEIAEgAkEAIAJBAEobaiENIAAoAoDsASERAn8CQCAMRQRAIAEhBQwBCyAAKAK46QEhDyAAKAK06QEhECAAKAKw6QEhDiAAQQE2AozqASAAQazQAWohFSAGQYwCaiESA0AgBEEDRkUEQCASIARBAnQiAmogAiAVaigCADYCACAEQQFqIQQMAQsLIAZB4AFqIgIgBSADEAhBiH9LDQcgBkH0AWogAiAAKAIAEC4gBkH8AWogAiAAKAIIEC4gBkGEAmogAiAAKAIEEC4gG0UhHCABIQUCQANAIAxFDQEgBigC+AEgBigC9AFBA3RqIgItAAIhCSAGKAKIAiAGKAKEAkEDdGoiBC0AAiEWIAYoAoACIAYoAvwBQQN0aiIILQADIRQgBC0AAyEXIAItAAMhGSAILwEAIRggBC8BACEdIAIvAQAhGiAIKAIEIQcgAigCBCEDIAQoAgQhAgJAIAgtAAIiBEECTwRAAkAgHCAEQRlJckUEQCAGKALgASITIAYoAuQBIgh0QQUgBGt2QQV0IAdqIQsCQCAEIAhqQQVrIgRBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIHIAYoAvABTwRAIAYgBEEHcSIINgLkASAGIAcgBEEDdmsiBDYC6AEgBiAEKAAAIhM2AuABIAghBAwBCyAHIAYoAuwBIghGDQAgBiAEIAcgCGsgBEEDdiIEIAcgBGsgCEkbIghBA3RrIgQ2AuQBIAYgByAIayIINgLoASAGIAgoAAAiEzYC4AELIAYgBEEFaiIKNgLkASALIBMgBHRBG3ZqIQsMAQsgBiAGKALkASIIIARqIgo2AuQBIAYoAuABIAh0QQAgBGt2IAdqIQsgCkEhTwRAIAZBsBo2AugBDAELIAYoAugBIgggBigC8AFPBEAgBiAKQQdxIgQ2AuQBIAYgCCAKQQN2ayIINgLoASAGIAgoAAA2AuABIAQhCgwBCyAIIAYoAuwBIgRGDQAgBiAKIAggBGsgCkEDdiIHIAggB2sgBEkbIgRBA3RrIgo2AuQBIAYgCCAEayIENgLoASAGIAQoAAA2AuABCyAGKQKMAiEuIAYgCzYCjAIgBiAuNwKQAgwBCyADRSEIIARFBEAgEiADQQBHQQJ0aigCACEEIAYgEiAIQQJ0aigCACILNgKMAiAGIAQ2ApACIAYoAuQBIQoMAQsgBiAGKALkASIEQQFqIgo2AuQBAkACQCAHIAhqIAYoAuABIAR0QR92aiIEQQNGBEAgBigCjAJBAWsiBEF/IAQbIQsMAQsgEiAEQQJ0aigCACIIQX8gCBshCyAEQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIAs2AowCCyAJIBZqIQgCQCAWRQRAIAohBAwBCyAGIAogFmoiBDYC5AEgBigC4AEgCnRBACAWa3YgAmohAgsCQCAIQRRJDQAgBEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgcgBigC8AFPBEAgBiAEQQdxIgg2AuQBIAYgByAEQQN2ayIENgLoASAGIAQoAAA2AuABIAghBAwBCyAHIAYoAuwBIghGDQAgBiAEIAcgCGsgBEEDdiIEIAcgBGsgCEkbIghBA3RrIgQ2AuQBIAYgByAIayIINgLoASAGIAgoAAA2AuABCwJAIAlFBEAgBCEIDAELIAYgBCAJaiIINgLkASAGKALgASAEdEEAIAlrdiADaiEDCwJAIAhBIU8EQEGwGiEEIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiAIQQdxIgc2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABIAchCAwBCyAEIAYoAuwBIgdGDQAgBiAEIAQgB2sgCEEDdiIJIAQgCWsgB0kbIgdrIgQ2AugBIAYgCCAHQQN0ayIINgLkASAGIAQoAAA2AuABCwJAIAxBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgdBACAIIBlqIghrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgB0EAIAggF2oiCGt2cSAdajYChAICQCAIQSFPBEBBsBohBCAGQbAaNgLoAQwBCyAGKALwASAETQRAIAYgCEEHcSIJNgLkASAGIAQgCEEDdmsiBDYC6AEgBiAEKAAAIgc2AuABIAkhCAwBCyAEIAYoAuwBIglGDQAgBiAEIAQgCWsgCEEDdiIHIAQgB2sgCUkbIgdrIgQ2AugBIAYgCCAHQQN0ayIINgLkASAGIAQoAAAiBzYC4AELIAYgCCAUaiIINgLkASAGIBRBAnRBsBlqKAIAIAdBACAIa3ZxIBhqNgL8ASAIQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgBE0EQCAGIAhBB3E2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABDAELIAQgBigC7AEiB0YNACAGIAggBCAHayAIQQN2IgggBCAIayAHSRsiCEEDdGs2AuQBIAYgBCAIayIENgLoASAGIAQoAAA2AuABCyAGKALMAiIEIANqIgkgACgCgOwBIgdNBEAgCUEgayEHIAYgAzYCqAEgBiACNgKsASAGIAs2ArABAkACQAJAIAkgEUsNACAFIAIgA2oiCGogB0sNACAIQSBqIA0gBWtNDQELIAZBQGsgBigCsAE2AgAgBiAGKQOoATcDOCAFIA0gByAGQThqIAZBzAJqIBEgDiAQIA8QMSEIDAELIAMgBWohByAEKQAAIS4gBSAEKQAINwAIIAUgLjcAAAJAIANBEUkNACAEKQAQIS4gBSAEKQAYNwAYIAUgLjcAECADQRBrQRFIDQAgBEEQaiEEIAVBIGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAcgC2shBCAGIAk2AswCIAcgDmsgC0kEQCALIAcgEGtLDQwgDyAPIAQgDmsiA2oiBCACak8EQCACRQ0CIAcgBCAC/AoAAAwCC0EAIANrIgkEQCAHIAQgCfwKAAALIAYgAiADaiICNgKsASAHIANrIQcgDiEECyALQRBPBEAgBCkAACEuIAcgBCkACDcACCAHIC43AAAgAkERSA0BIAIgB2ohAiAHQRBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAJJDQALDAELAkAgC0EHTQRAIAcgBC0AADoAACAHIAQtAAE6AAEgByAELQACOgACIAcgBC0AAzoAAyAHIAQgC0ECdCIDQeAaaigCAGoiBCgAADYABCAEIANBgBtqKAIAayEEDAELIAcgBCkAADcAAAsgAkEJSQ0AIAIgB2ohCSAHQQhqIgMgBEEIaiIEa0EPTARAA0AgAyAEKQAANwAAIARBCGohBCADQQhqIgMgCUkNAAwCCwALIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIAJBGUgNACAHQRhqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAlJDQALCyAIQYh/Sw0MIAxBAWshDCAFIAhqIQUMAQsLIAxBAEwNCCAEIAdHBEBBun8hCCAHIARrIgcgDSAFa0sNCyAFIAQgBxAvIAUgB2ohBSADIAdrIQMLIAYgAEGI7AFqIgQ2AswCIABBADYChOwBIABBiOwFaiERIAYgAzYCqAEgBiACNgKsASAGIAs2ArABAkACQAJAIANBgIAESg0AIAUgAiADaiIIaiANQSBrSw0AIAhBIGogDSAFa00NAQsgBiAGKAKwATYCMCAGIAYpA6gBNwMoIAUgDSAGQShqIAZBzAJqIBEgDiAQIA8QMCEIDAELIAMgBGohCSADIAVqIQcgBCkAACEuIAUgBCkACDcACCAFIC43AAACQCADQRFJDQAgACkAmOwBIS4gBSAAQaDsAWopAAA3ABggBSAuNwAQIANBEGtBEUgNACAAQZjsAWohBCAFQSBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAdJDQALCyAHIAtrIQQgBiAJNgLMAiAHIA5rIAtJBEAgCyAHIBBrSw0KIA8gDyAEIA5rIgNqIgQgAmpPBEAgAkUNAiAHIAQgAvwKAAAMAgtBACADayIJBEAgByAEIAn8CgAACyAGIAIgA2oiAjYCrAEgByADayEHIA4hBAsgC0EQTwRAIAQpAAAhLiAHIAQpAAg3AAggByAuNwAAIAJBEUgNASACIAdqIQIgB0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyACSQ0ACwwBCwJAIAtBB00EQCAHIAQtAAA6AAAgByAELQABOgABIAcgBC0AAjoAAiAHIAQtAAM6AAMgByAEIAtBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyAHIAQpAAA3AAALIAJBCUkNACACIAdqIQkgB0EIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAlJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACACQRlIDQAgB0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAJSQ0ACwsgCEGIf0sNCiAFIAhqIQUgDEEBayIKRQ0AIA1BIGshHCAbRSEYA0AgBigC+AEgBigC9AFBA3RqIgItAAIhCSAGKAKIAiAGKAKEAkEDdGoiBC0AAiETIAYoAoACIAYoAvwBQQN0aiIILQADIRQgBC0AAyEXIAItAAMhGSAILwEAIRsgBC8BACEdIAIvAQAhGiAIKAIEIQcgAigCBCEDIAQoAgQhDAJAIAgtAAIiAkECTwRAAkAgGCACQRlJckUEQCAGKALgASIWIAYoAuQBIgR0QQUgAmt2QQV0IAdqIQcCQCACIARqQQVrIgRBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIIIAYoAvABTwRAIAYgBEEHcSICNgLkASAGIAggBEEDdmsiBDYC6AEgBiAEKAAAIhY2AuABIAIhBAwBCyAIIAYoAuwBIgJGDQAgBiAEIAggAmsgBEEDdiIEIAggBGsgAkkbIgJBA3RrIgQ2AuQBIAYgCCACayICNgLoASAGIAIoAAAiFjYC4AELIAYgBEEFaiILNgLkASAHIBYgBHRBG3ZqIQcMAQsgBiAGKALkASIEIAJqIgs2AuQBIAYoAuABIAR0QQAgAmt2IAdqIQcgC0EhTwRAIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiALQQdxIgI2AuQBIAYgBCALQQN2ayIENgLoASAGIAQoAAA2AuABIAIhCwwBCyAEIAYoAuwBIgJGDQAgBiALIAQgAmsgC0EDdiIIIAQgCGsgAkkbIgJBA3RrIgs2AuQBIAYgBCACayICNgLoASAGIAIoAAA2AuABCyAGKQKMAiEuIAYgBzYCjAIgBiAuNwKQAgwBCyADRSEEIAJFBEAgEiADQQBHQQJ0aigCACECIAYgEiAEQQJ0aigCACIHNgKMAiAGIAI2ApACIAYoAuQBIQsMAQsgBiAGKALkASICQQFqIgs2AuQBAkACQCAEIAdqIAYoAuABIAJ0QR92aiICQQNGBEAgBigCjAJBAWsiAkF/IAIbIQcMAQsgEiACQQJ0aigCACIEQX8gBBshByACQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIAc2AowCCyAJIBNqIQICQCATRQRAIAshBAwBCyAGIAsgE2oiBDYC5AEgBigC4AEgC3RBACATa3YgDGohDAsCQCACQRRJDQAgBEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgggBigC8AFPBEAgBiAEQQdxIgI2AuQBIAYgCCAEQQN2ayIENgLoASAGIAQoAAA2AuABIAIhBAwBCyAIIAYoAuwBIgJGDQAgBiAEIAggAmsgBEEDdiIEIAggBGsgAkkbIgJBA3RrIgQ2AuQBIAYgCCACayICNgLoASAGIAIoAAA2AuABCwJAIAlFBEAgBCEIDAELIAYgBCAJaiIINgLkASAGKALgASAEdEEAIAlrdiADaiEDCwJAIAhBIU8EQEGwGiEEIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiAIQQdxIgI2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABIAIhCAwBCyAEIAYoAuwBIgJGDQAgBiAEIAQgAmsgCEEDdiIJIAQgCWsgAkkbIgJrIgQ2AugBIAYgCCACQQN0ayIINgLkASAGIAQoAAA2AuABCwJAIApBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgJBACAIIBlqIghrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgAkEAIAggF2oiCGt2cSAdajYChAICQCAIQSFPBEBBsBohBCAGQbAaNgLoAQwBCyAGKALwASAETQRAIAYgCEEHcSIJNgLkASAGIAQgCEEDdmsiBDYC6AEgBiAEKAAAIgI2AuABIAkhCAwBCyAEIAYoAuwBIglGDQAgBiAEIAQgCWsgCEEDdiICIAQgAmsgCUkbIgJrIgQ2AugBIAYgCCACQQN0ayIINgLkASAGIAQoAAAiAjYC4AELIAYgCCAUaiIINgLkASAGIBRBAnRBsBlqKAIAIAJBACAIa3ZxIBtqNgL8ASAIQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgBE0EQCAGIAhBB3E2AuQBIAYgBCAIQQN2ayICNgLoASAGIAIoAAA2AuABDAELIAQgBigC7AEiAkYNACAGIAggBCACayAIQQN2IgggBCAIayACSRsiAkEDdGs2AuQBIAYgBCACayICNgLoASAGIAIoAAA2AuABCyAGIAM2AqgBIAYgDDYCrAEgBiAHNgKwAQJAAkACQCAGKALMAiIEIANqIgkgEUsNACAFIAMgDGoiCGogHEsNACAIQSBqIA0gBWtNDQELIAYgBigCsAE2AiAgBiAGKQOoATcDGCAFIA0gBkEYaiAGQcwCaiARIA4gECAPEDAhCAwBCyADIAVqIQIgBCkAACEuIAUgBCkACDcACCAFIC43AAACQCADQRFJDQAgBCkAECEuIAUgBCkAGDcAGCAFIC43ABAgA0EQa0ERSA0AIARBEGohBCAFQSBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAJJDQALCyACIAdrIQQgBiAJNgLMAiACIA5rIAdJBEAgByACIBBrSw0LIA8gDyAEIA5rIgNqIgQgDGpPBEAgDEUNAiACIAQgDPwKAAAMAgtBACADayIJBEAgAiAEIAn8CgAACyAGIAMgDGoiDDYCrAEgDiEEIAIgA2shAgsgB0EQTwRAIAQpAAAhLiACIAQpAAg3AAggAiAuNwAAIAxBEUgNASACIAxqIQcgAkEQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAHSQ0ACwwBCwJAIAdBB00EQCACIAQtAAA6AAAgAiAELQABOgABIAIgBC0AAjoAAiACIAQtAAM6AAMgAiAEIAdBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyACIAQpAAA3AAALIAxBCUkNACACIAxqIQcgAkEIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAdJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACAMQRlIDQAgAkEYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAHSQ0ACwsgCEGIf0sNCyAFIAhqIQUgCkEBayIKDQALCyAGKALoASAGKALsAUcNB0FsIQggBigC5AFBIEcNCUEAIQQDQCAEQQNGRQRAIBUgBEECdCICaiACIBJqKAIANgIAIARBAWohBAwBCwsgBigCzAIiCCAAKAKE7AFBAkcNARoLIBEgCGsiAiANIAVrSw0FQQAhAyAFBEAgAgRAIAUgCCAC/AoAAAsgAiAFaiEDCyAAQQA2AoTsASAAQYjsBWohESADIQUgAEGI7AFqCyEIIBEgCGsiACANIAVrSw0EIAUEfyAABEAgBSAIIAD8CgAACyAAIAVqBUEACyABayEIDAcLIAEgAkEAIAJBAEobagwBCyAAKAL86wELIQkgBiAAKAL46gEiBDYCzAIgBCAAKAKI6wFqIQ8CQCAMRQRAIAEhAgwBCyAAKAK46QEhEiAAKAK06QEhFiAAKAKw6QEhDiAAQQE2AozqASAAQazQAWohFSAGQYwCaiENQQAhBANAIARBA0ZFBEAgDSAEQQJ0IgJqIAIgFWooAgA2AgAgBEEBaiEEDAELC0FsIQggBkHgAWoiAiAFIAMQCEGIf0sNBSAGQfQBaiACIAAoAgAQLiAGQfwBaiACIAAoAggQLiAGQYQCaiACIAAoAgQQLiAJQSBrIRwgG0UhGCABIQIDQCAMBEAgBigC+AEgBigC9AFBA3RqIgAtAAIhCyAGKAKIAiAGKAKEAkEDdGoiAy0AAiERIAYoAoACIAYoAvwBQQN0aiIFLQADIRQgAy0AAyEXIAAtAAMhGSAFLwEAIRsgAy8BACEdIAAvAQAhGiAFKAIEIQcgACgCBCEEIAMoAgQhAwJAIAUtAAIiAEECTwRAAkAgGCAAQRlJckUEQCAGKALgASITIAYoAuQBIgV0QQUgAGt2QQV0IAdqIRACQCAAIAVqQQVrIgBBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIHIAYoAvABTwRAIAYgAEEHcSIFNgLkASAGIAcgAEEDdmsiADYC6AEgBiAAKAAAIhM2AuABIAUhAAwBCyAHIAYoAuwBIgVGDQAgBiAAIAcgBWsgAEEDdiIAIAcgAGsgBUkbIgVBA3RrIgA2AuQBIAYgByAFayIFNgLoASAGIAUoAAAiEzYC4AELIAYgAEEFaiIKNgLkASAQIBMgAHRBG3ZqIRAMAQsgBiAGKALkASIFIABqIgo2AuQBIAYoAuABIAV0QQAgAGt2IAdqIRAgCkEhTwRAIAZBsBo2AugBDAELIAYoAugBIgUgBigC8AFPBEAgBiAKQQdxIgA2AuQBIAYgBSAKQQN2ayIFNgLoASAGIAUoAAA2AuABIAAhCgwBCyAFIAYoAuwBIgBGDQAgBiAKIAUgAGsgCkEDdiIHIAUgB2sgAEkbIgBBA3RrIgo2AuQBIAYgBSAAayIANgLoASAGIAAoAAA2AuABCyAGKQKMAiEuIAYgEDYCjAIgBiAuNwKQAgwBCyAERSEFIABFBEAgDSAEQQBHQQJ0aigCACEAIAYgDSAFQQJ0aigCACIQNgKMAiAGIAA2ApACIAYoAuQBIQoMAQsgBiAGKALkASIAQQFqIgo2AuQBAkACQCAFIAdqIAYoAuABIAB0QR92aiIAQQNGBEAgBigCjAJBAWsiAEF/IAAbIRAMAQsgDSAAQQJ0aigCACIFQX8gBRshECAAQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIBA2AowCCyALIBFqIQUCQCARRQRAIAohAAwBCyAGIAogEWoiADYC5AEgBigC4AEgCnRBACARa3YgA2ohAwsCQCAFQRRJDQAgAEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgcgBigC8AFPBEAgBiAAQQdxIgU2AuQBIAYgByAAQQN2ayIANgLoASAGIAAoAAA2AuABIAUhAAwBCyAHIAYoAuwBIgVGDQAgBiAAIAcgBWsgAEEDdiIAIAcgAGsgBUkbIgVBA3RrIgA2AuQBIAYgByAFayIFNgLoASAGIAUoAAA2AuABCwJAIAtFBEAgACEFDAELIAYgACALaiIFNgLkASAGKALgASAAdEEAIAtrdiAEaiEECwJAIAVBIU8EQEGwGiEAIAZBsBo2AugBDAELIAYoAugBIgAgBigC8AFPBEAgBiAFQQdxIgc2AuQBIAYgACAFQQN2ayIANgLoASAGIAAoAAA2AuABIAchBQwBCyAAIAYoAuwBIgdGDQAgBiAAIAAgB2sgBUEDdiIKIAAgCmsgB0kbIgdrIgA2AugBIAYgBSAHQQN0ayIFNgLkASAGIAAoAAA2AuABCwJAIAxBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgtBACAFIBlqIgVrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgC0EAIAUgF2oiBWt2cSAdajYChAICQCAFQSFPBEBBsBohACAGQbAaNgLoAQwBCyAGKALwASAATQRAIAYgBUEHcSIHNgLkASAGIAAgBUEDdmsiADYC6AEgBiAAKAAAIgs2AuABIAchBQwBCyAAIAYoAuwBIgdGDQAgBiAAIAAgB2sgBUEDdiIKIAAgCmsgB0kbIgdrIgA2AugBIAYgBSAHQQN0ayIFNgLkASAGIAAoAAAiCzYC4AELIAYgBSAUaiIFNgLkASAGIBRBAnRBsBlqKAIAIAtBACAFa3ZxIBtqNgL8ASAFQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgAE0EQCAGIAVBB3E2AuQBIAYgACAFQQN2ayIANgLoASAGIAAoAAA2AuABDAELIAAgBigC7AEiB0YNACAGIAUgACAHayAFQQN2IgUgACAFayAHSRsiBUEDdGs2AuQBIAYgACAFayIANgLoASAGIAAoAAA2AuABCyAGIAQ2AqgBIAYgAzYCrAEgBiAQNgKwAQJAAkACQCAGKALMAiIAIARqIgcgD0sNACACIAMgBGoiC2ogHEsNACALQSBqIAkgAmtNDQELIAYgBigCsAE2AhAgBiAGKQOoATcDCCACIAkgBkEIaiAGQcwCaiAPIA4gFiASEDAhCwwBCyACIARqIQUgACkAACEuIAIgACkACDcACCACIC43AAACQCAEQRFJDQAgACkAECEuIAIgACkAGDcAGCACIC43ABAgBEEQa0ERSA0AIABBEGohACACQSBqIQQDQCAAKQAQIS4gBCAAKQAYNwAIIAQgLjcAACAAKQAgIS4gBCAAKQAoNwAYIAQgLjcAECAAQSBqIQAgBEEgaiIEIAVJDQALCyAFIBBrIQAgBiAHNgLMAiAFIA5rIBBJBEAgECAFIBZrSw0JIBIgEiAAIA5rIgBqIgQgA2pPBEAgA0UNAiAFIAQgA/wKAAAMAgtBACAAayIHBEAgBSAEIAf8CgAACyAGIAAgA2oiAzYCrAEgBSAAayEFIA4hAAsgEEEQTwRAIAApAAAhLiAFIAApAAg3AAggBSAuNwAAIANBEUgNASADIAVqIQMgBUEQaiEEA0AgACkAECEuIAQgACkAGDcACCAEIC43AAAgACkAICEuIAQgACkAKDcAGCAEIC43ABAgAEEgaiEAIARBIGoiBCADSQ0ACwwBCwJAIBBBB00EQCAFIAAtAAA6AAAgBSAALQABOgABIAUgAC0AAjoAAiAFIAAtAAM6AAMgBSAAIBBBAnQiBEHgGmooAgBqIgAoAAA2AAQgACAEQYAbaigCAGshAAwBCyAFIAApAAA3AAALIANBCUkNACADIAVqIQcgBUEIaiIEIABBCGoiAGtBD0wEQANAIAQgACkAADcAACAAQQhqIQAgBEEIaiIEIAdJDQAMAgsACyAAKQAAIS4gBCAAKQAINwAIIAQgLjcAACADQRlIDQAgBUEYaiEEA0AgACkAECEuIAQgACkAGDcACCAEIC43AAAgACkAICEuIAQgACkAKDcAGCAEIC43ABAgAEEgaiEAIARBIGoiBCAHSQ0ACwsgC0GIf0sEQCALIQgMCAUgDEEBayEMIAIgC2ohAgwCCwALCyAGKALoASAGKALsAUcNBSAGKALkAUEgRw0FQQAhAANAIABBA0ZFBEAgFSAAQQJ0IgNqIAMgDWooAgA2AgAgAEEBaiEADAELCyAGKALMAiEEC0G6fyEIIA8gBGsiACAJIAJrSw0EIAIEfyAABEAgAiAEIAD8CgAACyAAIAJqBUEACyABayEIDAQLIARBAkYEQCASIAhrIgMgFSACa0sNASACBH8gAwRAIAIgCCAD/AoAAAsgAiADagVBAAshAiAAQYjsBWohEiAAQYjsAWohCAsgEiAIayIAIBUgAmtLDQAgAgR/IAAEQCACIAggAPwKAAALIAAgAmoFQQALIAFrIQgMAwtBun8hCAwCC0FsIQgMAQtBuH8hCAsgBkHQAmokACAIC7sEAgJ/BH4CQCABRQ0AIAAgACkDACACrXw3AwAgACgCSCIDIAJqQR9NBEAgAgRAIAAgA2pBKGogASAC/AoAAAsgACAAKAJIIAJqNgJIDwsgASACaiECIAMEQEEgIANrIgQEQCAAQShqIANqIAEgBPwKAAALIAAoAkghAyAAQQA2AkggACAAKQMIIAApAChCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AwggACAAKQMQIAApADBCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AxAgACAAKQMYIAApADhCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AxggACAAKQMgIAApAEBCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AyAgASADa0EgaiEBCyACIAFBIGpPBEAgAkEgayEDIAApAyAhBSAAKQMYIQYgACkDECEHIAApAwghCANAIAAgASkAAELP1tO+0ser2UJ+IAh8Qh+JQoeVr6+Ytt6bnn9+Igg3AwggACABKQAIQs/W077Sx6vZQn4gB3xCH4lCh5Wvr5i23puef34iBzcDECAAIAEpABBCz9bTvtLHq9lCfiAGfEIfiUKHla+vmLbem55/fiIGNwMYIAAgASkAGELP1tO+0ser2UJ+IAV8Qh+JQoeVr6+Ytt6bnn9+IgU3AyAgAUEgaiIBIANNDQALCyABIAJPDQAgAiABayICBEAgAEEoaiABIAL8CgAACyAAIAI2AkgLC7YCAQV+An4gACkDACICQiBaBEAgACkDECIBQgeJIAApAwgiA0IBiXwgACkDGCIEQgyJfCAAKQMgIgVCEol8IANCz9bTvtLHq9lCfkIfiUKHla+vmLbem55/foVCh5Wvr5i23puef35CnaO16oOxjYr6AH0gAULP1tO+0ser2UJ+Qh+JQoeVr6+Ytt6bnn9+hUKHla+vmLbem55/fkKdo7Xqg7GNivoAfSAEQs/W077Sx6vZQn5CH4lCh5Wvr5i23puef36FQoeVr6+Ytt6bnn9+Qp2jteqDsY2K+gB9IAVCz9bTvtLHq9lCfkIfiUKHla+vmLbem55/foVCh5Wvr5i23puef35CnaO16oOxjYr6AH0MAQsgACkDGELFz9my8eW66id8CyEBIAEgAnwgAEEoaiACpxAyC74BAQd/IwBBEGsiAyQAAkAgACgCnOsBRQ0AIAAoAqzrASIBKAIEIQIgAyAAKALc6QEiBDYCDCACQQFrIgVCyc/ZsvHluuonIANBDGpBBBAyp3EhAiABKAIAIQYDQCAEIAYgAkECdGooAgAiAQR/IAEoAqjVAQVBAAsiB0cEQCACIAVxQQFqIQIgBw0BCwsgAUUNACAAEBogAEF/NgKo6wEgACABNgKc6wEgACAAKALc6QE2AqDrAQsgA0EQaiQAC7IBAQF/IAACfyAEIAIgACgClOsBBH8gACgC0OkBBUGAgAgLIgcgA2pBQGtNckUEQCAAIAEgB2pBIGoiATYC/OsBIAEgA2ohA0EBDAELIANBgIAETQRAIAAgAEGI7AFqIgE2AvzrASABIANqIQNBAAwBCyAAIAEgBWoiASADayICQeD/A2oiBCACIAYbNgL86wEgAyAEakGAgARrIAEgBhshA0ECCzYChOwBIAAgAzYCgOwBC68CAQF/IwBBgAFrIg4kACAOIAM2AnwCQAJAAkACQAJAAkAgAkEBaw4DAAMCAQsgBkUEQEG4fyEKDAULIAMgBS0AACICSQ0DIAIgCGotAAAhAyAHIAJBAnRqKAIAIQIgAEEAOgALIABCADcCACAAIAI2AgwgACADOgAKIABBADsBCCABIAA2AgBBASEKDAQLIAEgCTYCAEEAIQoMAwsgCkUNAUEAIQogC0UgDEEZSXINAkEIIAR0QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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"});var nu,su,Ny,ru=ce(()=>{Mi();nu="display-p3",su="display-p3-linear",Ny={...Yt.spaces[be],outputColorSpaceConfig:{drawingBufferColorSpace:be,toneMappingMode:"extended"}}});async function BI(n){let{vkFormat:t}=n;if(Dc[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);Es[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;n.supercompressionScheme===2&&(Rc||(Rc=new Promise((a,o)=>{let l=new eu;l.init().then(()=>a(l),o)})),e=await Rc);let i=[];for(let a=0;a<n.levels.length;a++){let o=Math.max(1,n.pixelWidth>>a),l=Math.max(1,n.pixelHeight>>a),c=n.pixelDepth?Math.max(1,n.pixelDepth>>a):0,h=n.levels[a],A;if(n.supercompressionScheme===0)A=h.levelData;else if(n.supercompressionScheme===2)A=e.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;Es[t]===Fe?d=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Es[t]===fe||Es[t]===fn?d=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):Es[t]===Zs||Es[t]===js?d=new Uint32Array(A.buffer,A.byteOffset,A.byteLength/Uint32Array.BYTES_PER_ELEMENT):d=A,i.push({data:d,width:o,height:l,depth:c})}let s=n.levelCount===0||i.length>1,r;if(vI.has(Dc[t]))r=n.pixelDepth===0?new yi(i[0].data,n.pixelWidth,n.pixelHeight):new bn(i[0].data,n.pixelWidth,n.pixelHeight,n.pixelDepth),r.mipmaps=i,r.minFilter=s?Xs:jt,r.magFilter=jt,r.generateMipmaps=n.levelCount===0,r.normalized=xI.has(t);else{if(n.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(n.faceCount===6){let a=[];for(let o=0;o<6;o++){let l=[];for(let c of i){let h=c.data.length/6;l.push({data:c.data.subarray(o*h,(o+1)*h),width:c.width,height:c.height})}a.push({mipmaps:l,width:n.pixelWidth,height:n.pixelHeight})}r=new Ks(a)}else r=new Dn(i,n.pixelWidth,n.pixelHeight);r.minFilter=s?Te:$t,r.magFilter=$t}return r.type=Es[t],r.format=Dc[t],r.colorSpace=Ju(n),r.needsUpdate=!0,r}function Ju(n){let t=n.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?be:An:t.colorPrimaries===10?t.transferFunction===2?nu:su:t.colorPrimaries===0?ti:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),ti)}var _I,yI,bc,Tc,Rc,En,vI,xI,Dc,Es,Xu=ce(()=>{Mi();XA();$A();iu();ru();_I=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),yI=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),bc=new WeakMap,Tc=0,En=class n extends is{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Uo,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new ns(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new ns(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let i,s;this.transcoderPath===""?(i=t.loadAsync(yI),s=e.loadAsync(_I)):(t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([i,s]).then(([r,a])=>{let o=n.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(n.EngineFormat),"let _EngineType = "+JSON.stringify(n.EngineType),"let _TranscoderFormat = "+JSON.stringify(n.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(n.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let c=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),c})}),Tc>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Tc++}return this.transcoderPending}load(t,e,i,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new ns(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,a=>{this.parse(a,e,s)},i,s)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(bc.has(t))return bc.get(t).promise.then(e).catch(i);this._createTexture(t).then(s=>e?e(s):null).catch(i)}_createTextureFrom(t,e){let{type:i,error:s,data:{faces:r,width:a,height:o,format:l,type:c,dfdFlags:h}}=t;if(i==="error")return Promise.reject(s);let A;if(e.faceCount===6)A=new Ks(r,l,c);else{let d=r[0].mipmaps;A=e.layerCount>1?new br(d,a,o,e.layerCount,l,c):new Dn(d,a,o,l,c)}return A.minFilter=r[0].mipmaps.length===1?$t:Te,A.magFilter=$t,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Ju(e),A.premultiplyAlpha=!!(h&1),A}async _createTexture(t,e={}){let i=jA(new Uint8Array(t)),s=i.vkFormat===1000066e3&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return BI(i);let a=e,o=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(l=>this._createTextureFrom(l.data,i));return bc.set(t,{promise:o}),o}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Tc--}};En.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};En.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};En.EngineFormat={RGBAFormat:xe,RGBA_ASTC_4x4_Format:mn,RGB_BPTC_UNSIGNED_Format:sr,RGBA_BPTC_Format:Hn,RGBA_ETC2_EAC_Format:As,RGBA_PVRTC_4BPPV1_Format:kn,RGBA_S3TC_DXT5_Format:gn,RGB_ETC1_Format:tr,RGB_ETC2_Format:hs,RGB_PVRTC_4BPPV1_Format:$s,RGBA_S3TC_DXT1_Format:pn};En.EngineType={UnsignedByteType:Lt,HalfFloatType:fe,FloatType:Fe};En.BasisWorker=function(){let n,t,e,i=_EngineFormat,s=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(m){let g=m.data;switch(g.type){case"init":n=g.config,o(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:u,buffers:p,width:E,height:y,hasAlpha:_,format:v,type:C,dfdFlags:I}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:u,width:E,height:y,hasAlpha:_,format:v,type:C,dfdFlags:I}},p)}catch(u){console.error(u),self.postMessage({type:"error",id:g.id,error:u.message})}});break}});function o(m){t=new Promise(g=>{e={wasmBinary:m,onRuntimeInitialized:g},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(m){let g=new e.KTX2File(new Uint8Array(m));function u(){g.close(),g.delete()}if(!g.isValid())throw u(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let p;if(g.isUASTC())p=a.UASTC;else if(g.isETC1S())p=a.ETC1S;else if(g.isHDR())p=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let E=g.getWidth(),y=g.getHeight(),_=g.getLayers()||1,v=g.getLevels(),C=g.getFaces(),I=g.getHasAlpha(),x=g.getDFDFlags(),{transcoderFormat:D,engineFormat:S,engineType:R}=A(p,E,y,I);if(!E||!y||!v)throw u(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw u(),new Error("THREE.KTX2Loader: .startTranscoding failed");let w=[],b=[];for(let Q=0;Q<C;Q++){let F=[];for(let H=0;H<v;H++){let U=[],z,G;for(let X=0;X<_;X++){let rt=g.getImageLevelInfo(H,X,Q);Q===0&&H===0&&X===0&&(rt.origWidth%4!==0||rt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),v>1?(z=rt.origWidth,G=rt.origHeight):(z=rt.width,G=rt.height);let Bt=new Uint8Array(g.getImageTranscodedSizeInBytes(H,X,0,D)),J=g.transcodeImage(Bt,H,X,Q,D,0,-1,-1);if(R===s.HalfFloatType&&(Bt=new Uint16Array(Bt.buffer,Bt.byteOffset,Bt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!J)throw u(),new Error("THREE.KTX2Loader: .transcodeImage failed.");U.push(Bt)}let Y=f(U);F.push({data:Y,width:z,height:G}),b.push(Y.buffer)}w.push({mipmaps:F,width:E,height:y,format:S,type:R})}return u(),{faces:w,buffers:b,width:E,height:y,hasAlpha:I,dfdFlags:x,format:S,type:R}}let c=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[a.ETC1S]:c.filter(m=>m.basisFormat.includes(a.ETC1S)).sort((m,g)=>m.priorityETC1S-g.priorityETC1S),[a.UASTC]:c.filter(m=>m.basisFormat.includes(a.UASTC)).sort((m,g)=>m.priorityUASTC-g.priorityUASTC),[a.UASTC_HDR]:c.filter(m=>m.basisFormat.includes(a.UASTC_HDR)).sort((m,g)=>m.priorityHDR-g.priorityHDR)};function A(m,g,u,p){let E=h[m];for(let y=0;y<E.length;y++){let _=E[y];if(_.if&&!n[_.if]||!_.basisFormat.includes(m)||p&&_.transcoderFormat.length<2||_.needsPowerOfTwo&&!(d(g)&&d(u)))continue;let v=_.transcoderFormat[p?1:0],C=_.engineFormat[p?1:0],I=_.engineType[0];return{transcoderFormat:v,engineFormat:C,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function d(m){return m<=2?!0:(m&m-1)===0&&m!==0}function f(m){if(m.length===1)return m[0];let g=0;for(let E=0;E<m.length;E++){let y=m[E];g+=y.byteLength}let u=new Uint8Array(g),p=0;for(let E=0;E<m.length;E++){let y=m[E];u.set(y,p),p+=y.byteLength}return u}};vI=new Set([xe,ls,oi,Oi]),xI=new Set([91]),Dc={109:xe,103:oi,100:Oi,97:xe,83:oi,76:Oi,91:xe,43:xe,37:xe,22:oi,16:oi,15:Oi,9:Oi,123:ls,122:ls,152:As,148:hs,153:er,154:ir,155:us,156:nr,1000066e3:mn,158:mn,157:mn,1000066004:Gn,166:Gn,165:Gn,134:pn,133:pn,132:On,131:On,138:gn,137:gn,140:ar,139:rr,142:or,141:ds,146:Hn,145:Hn,1000054005:kn,1000054001:kn,1000054004:cs,1000054e3:cs},Es={109:Fe,103:Fe,100:Fe,97:fe,83:fe,76:fe,91:fn,43:Lt,37:Lt,22:Lt,16:Lt,15:Lt,9:Lt,123:Zs,122:js,152:Lt,148:Lt,153:Lt,154:Lt,155:Lt,156:Lt,1000066e3:fe,158:Lt,157:Lt,1000066004:fe,166:Lt,165:Lt,134:Lt,133:Lt,132:Lt,131:Lt,138:Lt,137:Lt,140:Lt,139:Lt,142:Lt,141:Lt,146:Lt,145:Lt,1000054005:Lt,1000054001:Lt,1000054004:Lt,1000054e3:Lt}});var Re,Po,Oo,Zu,ju,Nc,$u,td,ed,id,nd,zn=ce(()=>{Re=`
precision highp float; precision highp sampler3D; precision highp sampler2DArray;
uniform vec3 uCam; uniform float uTime;
uniform sampler3D uV0, uV1; uniform vec3 uVO, uVS, uVN;
uniform sampler2DArray uEnv; uniform float uEnvOn;
uniform sampler2D uNoise, uHgt; uniform vec4 uHR;          // \uBE44 \uAC00\uB9BC \uB192\uC774 \uC9C0\uB3C4: \uC6D0\uC810 xz, \uD06C\uAE30 \uC5ED\uC218
uniform vec4 uDL[8]; uniform vec4 uDC[8]; uniform int uDN;
uniform vec3 uAlarm;
#define PI 3.14159265
float sat(float x){ return clamp(x, 0., 1.); }
float hash1(float n){ return fract(sin(n) * 43758.5453); }
float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void vol(vec3 p, out vec3 L0, out vec3 D){ vec3 q = ((p - uVO) / uVS + .5) / uVN; q = clamp(q, .5 / uVN, 1. - .5 / uVN); vec3 a = texture(uV0, q).rgb; L0 = a * a * 6.; D = (texture(uV1, q).rgb * 2. - 1.) * 1.; }
vec3 irr(vec3 p, vec3 n){ vec3 L, D; vol(p + n * .55, L, D); return L * max(.12, 1. + dot(D, n) * 1.6); }
vec2 octE(vec3 d){ d /= abs(d.x) + abs(d.y) + abs(d.z); vec2 e = d.y >= 0. ? d.xz : (1. - abs(d.zx)) * vec2(d.x >= 0. ? 1. : -1., d.z >= 0. ? 1. : -1.); return e * .5 + .5; }
vec3 octD(vec2 e){ e = e * 2. - 1.; vec3 d = vec3(e.x, 1. - abs(e.x) - abs(e.y), e.y); if (d.y < 0.) d.xz = (1. - abs(d.zx)) * vec2(d.x >= 0. ? 1. : -1., d.z >= 0. ? 1. : -1.); return normalize(d); }
vec3 env(vec3 d, float rough, float idx){ vec2 e = octE(d); float l = clamp(sqrt(rough) * 1.25, 0., 1.) * 5.; float b = exp2(l) / 256.; e = clamp(e, b * .5 + .002, 1. - b * .5 - .002); return textureLod(uEnv, vec3(e, idx), l).rgb * uEnvOn; }
vec2 envBRDF(float r, float nv){ vec4 c0 = vec4(-1., -.0275, -.572, .022), c1 = vec4(1., .0425, 1.04, -.04); vec4 q = r * c0 + c1; float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
float ggx(float nh, float a){ float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d); }
void lit(vec3 P, vec3 N, vec3 V, float rough, vec3 F0, vec3 lp, vec3 lc, float range, inout vec3 dif, inout vec3 spc){
  vec3 L = lp - P; float d2 = dot(L, L); float w = sat(1. - d2 * d2 / (range * range * range * range)); if (w <= 0.) return; L /= sqrt(d2); float at = w * w / (d2 + .05), nl = sat(dot(N, L)); if (nl <= 0.) return;
  vec3 H = normalize(L + V); float a = max(rough * rough, .012), k = a * .5 + .0001, nv = abs(dot(N, V)) + .01; float vis = .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)); vec3 F = F0 + (1. - F0) * pow(1. - sat(dot(V, H)), 5.);
  dif += lc * at * nl; spc += min(vec3(14.), lc * at * nl * ggx(sat(dot(N, H)), a) * vis * F * PI);
}
void dynLights(vec3 P, vec3 N, vec3 V, float rough, vec3 F0, inout vec3 dif, inout vec3 spc){ for (int i = 0; i < 8; i++) { if (i >= uDN) break; lit(P, N, V, rough, F0, uDL[i].xyz, uDC[i].rgb, uDL[i].w, dif, spc); } }
float openSky(vec3 p){ vec2 q = (p.xz - uHR.xy) * uHR.zw; if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) return 1.; vec2 e = uHR.zw * .22; float y = p.y + .35, s = 0.; s += step(texture(uHgt, q + e * vec2(1., .4)).r, y); s += step(texture(uHgt, q + e * vec2(-.4, 1.)).r, y); s += step(texture(uHgt, q + e * vec2(-1., -.4)).r, y); s += step(texture(uHgt, q + e * vec2(.4, -1.)).r, y); return s * .25; }
vec3 ripple(vec2 p, float t){ vec2 o = vec2(0.); for (int i = 0; i < 2; i++) { vec2 c = floor(p), f = fract(p) - .5; float h = hash2(c + float(i) * 17.), ph = fract(t * (.9 + .4 * h) + h * 7.); vec2 q = f - (vec2(hash2(c + 3.1), hash2(c + 9.7)) - .5) * .5; float d = length(q), r = ph * .42; float w = sin((d - r) * 60.) * smoothstep(.07, .0, abs(d - r)) * (1. - ph) * (1. - ph); o += q / (d + .001) * w; p = p * 1.37 + 5.3; } return vec3(o, 0.); }
`,Po=`
in vec4 nrm; in vec4 mt;
#ifdef LM
in vec2 lmuv; out vec2 vLm;
#endif
in vec2 tuv;
#ifdef PROP
in float lay; in vec4 iP; in vec4 iR; in float iE;             // \uC704\uCE58, \uD06C\uAE30 / \uD68C\uC804, \uC0C9 / \uD504\uB85C\uBE0C
flat out float vEnv;
#else
uniform float uChEnv; flat out float vEnv;
#endif
uniform float uScale; out vec3 vP, vN; out vec2 vUv; flat out vec4 vMt;
void main(){
  #ifdef PROP
    vec3 p = position / 4000. * iP.w; float c = cos(iR.x), s = sin(iR.x); mat2 m = mat2(c, -s, s, c); p.xz = m * p.xz; vec3 n = nrm.xyz / 127.; n.xz = m * n.xz; vP = p + iP.xyz; vN = n; vUv = tuv / 8000.; vMt = vec4(iR.yzw, lay); vEnv = iE;
  #else
    vP = position * uScale; vN = nrm.xyz / 127.; vUv = tuv / 700.; vec3 t = mt.xyz / 255.; vMt = vec4(t * t * 2., mt.w); vEnv = uChEnv;
  #endif
  #ifdef LM
    vLm = lmuv / 65535.;
  #endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
}`,Oo=Re+`
uniform sampler2DArray uTA, uTN; uniform sampler2D uLm, uLmd, uRefl; uniform mat4 uRVP; uniform float uReflOn, uWet, uReflY; uniform float uMet[32]; uniform vec4 uOc[14]; uniform vec4 uOd[14]; uniform int uON;
in vec3 vP, vN; in vec2 vUv; flat in vec4 vMt; flat in float vEnv;
#ifdef LM
in vec2 vLm;
#endif
layout(location=0) out vec4 o;
void main(){
  #ifdef CLIP
    if (vP.y < uReflY + .02) discard;
  #endif
  vec3 N = normalize(vN), V = uCam - vP; float dist = length(V); V /= dist;
  #ifndef LM
    if (dot(N, V) < 0. && !gl_FrontFacing) N = -N;
  #endif
  vec3 alb = texture(uTA, vec3(vUv, vMt.w)).rgb * vMt.rgb; vec3 tn = texture(uTN, vec3(vUv, vMt.w)).rgb; float rough = tn.b; vec3 nt = vec3(tn.xy * 2. - 1., 0.);
  vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vUv), uy = dFdy(vUv); float det = ux.x * uy.y - ux.y * uy.x; vec3 T = det == 0. ? vec3(1., 0., 0.) : (dx * uy.y - dy * ux.y) * sign(det); T = normalize(T - N * dot(N, T) + 1e-6); vec3 B = det == 0. ? cross(N, T) : normalize((dy * ux.x - dx * uy.x) * sign(det));
  #ifdef REFL
    nt = vec3(0., 0., 1.);
  #else
    nt.xy *= 1.15; nt.z = sqrt(max(.05, 1. - dot(nt.xy, nt.xy)));
  #endif
  float flatG = smoothstep(.85, .97, N.y), pud = 0., wet = 0., pudM = 0.;
  #if !defined(REFL)
    float sky = openSky(vP); wet = sky * uWet;
    #ifdef LM
    if (flatG > 0. && vP.y < uReflY + .3) { vec3 nz = texture(uNoise, vP.xz * .043).rgb; float h = nz.r * .55 + nz.g * .3 + texture(uNoise, vP.xz * .31).b * .22; float lo = 1. - smoothstep(.0, .75, length(alb) * 1.4); pud = smoothstep(.50, .60, h + lo * .05) * flatG * smoothstep(.2, .8, wet); wet = max(wet, uWet * .55 * step(.0, vP.y + .2) * smoothstep(3., 0., uCam.y - vP.y > 0. ? 0. : 1.)); }
    #endif
    vec2 rp = vec2(0.); if (sky > .3 && dist < 22. && flatG > 0.) rp = ripple(vP.xz * 2.6, uTime * 1.5).xy * smoothstep(22., 8., dist);
    nt = normalize(mix(nt, vec3(0., 0., 1.), pud * .96)); alb *= mix(1., .55, wet * .85 + pud * .15); rough = mix(rough, rough * .42 + .06, wet); rough = mix(rough, .035, pud); pudM = pud;
  #endif
  vec3 Nw = normalize(T * nt.x + B * nt.y + N * nt.z);
  #if !defined(REFL)
    Nw = normalize(Nw + vec3(rp.x, 0., rp.y) * (.10 + pud * .30) * flatG);
  #endif
  vec3 E;
  #ifdef LM
    vec3 l = texture(uLm, vLm).rgb; E = l * l * 8.;
    #ifndef REFL
    vec3 r = texture(uLmd, vLm).rgb * 3.; vec3 w = vec3(dot(nt, vec3(-.40825, -.70711, .57735)), dot(nt, vec3(-.40825, .70711, .57735)), dot(nt, vec3(.81650, 0., .57735))); w = max(w, 0.); w *= w; E *= dot(w, r);
    #endif
  #else
    E = irr(vP, Nw);
  #endif
  E += uAlarm * (.35 + .65 * sat(N.y * .5 + .5)) ;
  float occ = 1.;
  if (N.y > .4) for (int i = 0; i < 14; i++) { if (i >= uON) break; vec4 c = uOc[i]; vec3 d = vP - c.xyz; if (abs(d.y) > .8) continue; float a = length(d.xz) / c.w; occ *= 1. - .72 * exp(-a * a * 1.6); vec4 s = uOd[i]; float t = clamp(dot(d.xz, s.xy) / max(s.z * s.z, .01), 0., 1.); float q = length(d.xz - s.xy * t); float ww = c.w * (.55 + t * .7); occ *= 1. - s.w * (1. - t * .75) * smoothstep(ww, ww * .25, q); }
  E *= occ;
  vec3 dif = E, spc = vec3(0.); float met = 0.;
  #ifndef PROP
    met = uMet[int(vMt.w + .5)] * (1. - pudM);
  #endif
  vec3 F0 = mix(vec3(mix(.04, .028, wet)), alb * 1.2 + .05, met); alb *= 1. - met * .85;
  #ifndef REFL
    dynLights(vP, Nw, V, max(rough, .08), F0, dif, spc);
    float nv = sat(dot(Nw, V)); vec2 ab = envBRDF(rough, nv); vec3 R = reflect(-V, Nw); vec3 rc = env(R, rough, vEnv);
    #ifdef LM
    if (flatG > .5 && uReflOn > .5 && abs(vP.y - uReflY) < .3) {
      vec4 q = uRVP * vec4(vP + vec3(Nw.x, 0., Nw.z) * mix(1.6, .55, pud), 1.); vec2 s = q.xy / q.w * .5 + .5; float lod = mix(1., 4.2, sat(rough * 2.6)) * (1. - pud), sp = rough * .16 * (1. - pud * .8); vec3 a = vec3(0.); float ws = 0.; float jt = hash2(gl_FragCoord.xy) - .5;
      for (int i = -2; i <= 2; i++) { float k = float(i) + jt; float w = exp(-k * k * .3); a += min(textureLod(uRefl, clamp(s + vec2(0., k * sp * .5), .002, .998), lod).rgb, vec3(9.)) * w; ws += w; } rc = a / ws;
    }
    #endif
    spc += rc * (F0 * ab.x + ab.y) * mix(.55, 1., wet) * mix(1., occ, .5);
  #endif
  o = vec4(alb * dif + spc, 1.);
}`,Zu=`
in vec4 nrm; in vec2 wh; in vec4 st; in vec4 st2; uniform float uScale, uChEnv; out vec3 vP, vN; out vec2 vL; flat out vec2 vWh; flat out vec4 vSt; flat out vec3 vC; flat out float vEnv;
void main(){ vP = position * uScale; vN = nrm.xyz / 127.; int k = gl_VertexID & 3; vWh = wh / 100.; vL = vec2(k == 1 || k == 2 ? 1. : 0., k >= 2 ? 1. : 0.) * vWh; vSt = vec4(st.x, st.yz / 255., 0.); vC = st2.xyz / 255.; vEnv = uChEnv; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,ju=Re+`
in vec3 vP, vN; in vec2 vL; flat in vec2 vWh; flat in vec4 vSt; flat in vec3 vC; flat in float vEnv; uniform float uReflY; layout(location=0) out vec4 o;
float bx(vec2 p, vec2 c, vec2 h){ vec2 d = abs(p - c) - h; return step(max(d.x, d.y), 0.); }
void main(){
  #ifdef CLIP
    if (vP.y < uReflY) discard;
  #endif
  vec3 N = normalize(vN), V = normalize(uCam - vP), T = vec3(-N.z, 0., N.x) * -1.; vec3 d = -V; vec3 r = vec3(dot(d, T), d.y, -dot(d, N)); float kind = vSt.x, litv = vSt.y, sd = vSt.z; vec3 col = vec3(0.); vec2 L = vL; float W = vWh.x, H = vWh.y; float refl = 1.;
  if (kind > 1.5 && kind < 2.5) {                           // \uCC3D\uD638\uC9C0
    float n = texture(uNoise, L * .35 + sd).r; col = vC * litv * (1.0 + .5 * n) * (1.25 - .55 * abs(L.y / H - .55)); refl = .12;
  } else if (kind > 2.5) { col = vC * litv * .8 * (.7 + .6 * L.y / H); refl = .6; }
  else {
    bool shop = kind > .5; float DZ = shop ? 2.6 : 3.4, rw = shop ? W : W + 1.6, rh = shop ? H + .4 : 2.7; vec2 o0 = vec2(shop ? 0. : .8, shop ? 0. : .85);
    vec3 p = vec3(L + o0, 0.), t3 = vec3((r.x > 0. ? rw - p.x : -p.x) / (abs(r.x) < 1e-4 ? 1e-4 : r.x), (r.y > 0. ? rh - p.y : -p.y) / (abs(r.y) < 1e-4 ? 1e-4 : r.y), DZ / max(r.z, 1e-3)); float t = min(t3.x, min(t3.y, t3.z)); vec3 q = p + r * t;
    vec3 wall = mix(vec3(.52, .47, .40), vec3(.36, .42, .44), hash1(sd * 91.)); vec3 a = wall; float li = 1.;
    if (t == t3.z) {
      float s = hash1(sd * 13.7);
      if (shop) { vec2 g = vec2(q.x / .34, q.y / .42); vec2 c = floor(g), f = fract(g); float h = hash2(c + sd * 50.); a = mix(vec3(.12, .10, .09), .25 + .75 * vec3(hash1(h * 7.), hash1(h * 11.), hash1(h * 17.)), step(.12, f.y) * step(.08, f.x) * step(f.x, .3 + .65 * h) * step(f.y, .45 + .5 * hash1(h * 3.))); }
      else { a *= 1. - .75 * bx(q.xy, vec2(rw * (.25 + .5 * s), .55), vec2(.6 + .4 * s, .55)); a = mix(a, vec3(.5, .2, .12) * (.5 + hash1(sd * 7.)), bx(q.xy, vec2(rw * (1. - .6 * s), 1.65), vec2(.28, .36))); a *= 1. - .85 * bx(q.xy, vec2(rw * (.8 - .5 * s), 1.05), vec2(.16, 1.05)) * step(.55, s); }
    } else if (t == t3.y) { a = r.y > 0. ? vec3(.62) : vec3(.20, .14, .10); if (r.y > 0.) { float g = bx(q.xz, vec2(rw * .5, DZ * .5), shop ? vec2(rw * .4, .12) : vec2(.32, .32)); li += g * 14.; } } else a *= .85;
    vec3 lp = vec3(rw * .5, rh - .15, DZ * .5), dl = q - lp; float at = 1.35 / (.55 + dot(dl, dl) * .55); col = a * at * li * vC * litv * (shop ? 1.5 : 1.15);
    float cs = hash1(sd * 29.); if (!shop && cs < .62) { float w = cs < .3 ? step(L.x, W * (.18 + cs)) + step(W * (1. - .15 - cs * .7), L.x) : step(H * (.25 + cs), L.y); w = sat(w); float fo = cs < .3 ? .75 + .25 * sin(L.x * 46. + sd * 40.) : .8 + .2 * step(.5, fract(L.y * 14.)); col = mix(col, mix(vec3(.62, .55, .44), vec3(.5, .22, .16), step(.45, hash1(sd * 5.))) * vC * (litv * .42 * fo) , w * .93); }
    col += vC * litv * .02;
  }
  float nv = sat(dot(N, V)), F = .04 + .96 * pow(1. - nv, 5.); vec3 nn = normalize(N + (texture(uNoise, vP.xz * .12 + vP.y * .09).rgb - .5) * .035); 
  #ifndef REFL
    vec3 rf = env(reflect(-V, nn), .06, vEnv); vec3 df = vec3(0.), sp = vec3(0.); dynLights(vP, N, V, .12, vec3(.04), df, sp); col += rf * F * refl + sp;
    float streak = texture(uNoise, vec2(dot(vP, T) * 2.2, vP.y * .07 + floor(dot(vP, T) * 9.) * .13 + uTime * .02)).g; col *= 1. - .12 * smoothstep(.55, .7, streak) * refl;
  #endif
  o = vec4(col, 1.);
}`,Nc=`
in vec4 nrm; in vec2 suv; in vec4 sp; uniform float uScale; out vec3 vP; out vec2 vUv; flat out vec4 vS; flat out vec3 vN; void main(){ vP = position * uScale; vUv = suv / 65535.; vS = sp; vN = nrm.xyz / 127.; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,$u=`
float flick(float f, float ph, float t){ if (f < .5) return 1.; if (f < 2.5) return step(.5, fract(t * .7 + ph)); if (f < 3.5) return .82 + .18 * sin(t * 9. + ph * 40.) * sin(t * 5.3 + ph * 17.); float a = fract(sin(floor(t * 11. + ph * 50.) * 12.9898) * 43758.5); float g = step(.86, fract(t * .11 + ph)); return mix(1., .25 + .75 * step(.45, a), g); }`,td=Re+$u+`
uniform sampler2D uSign; uniform float uReflY; in vec3 vP; in vec2 vUv; flat in vec4 vS; flat in vec3 vN; layout(location=0) out vec4 o;
void main(){
  #ifdef CLIP
    if (vP.y < uReflY) discard;
  #endif
  vec4 t = texture(uSign, vUv); float k = flick(vS.y, vS.z / 255., uTime); vec3 c = t.rgb * vS.x / 20. * k * .62; if (vS.x < 1.) { c = t.rgb * irr(vP, vN) * .8; } o = vec4(c, 1.); }`,ed=`
in vec4 ecol; in vec2 efl; uniform float uScale; out vec3 vC; out vec3 vP; flat out vec2 vF; void main(){ vP = position * uScale; vC = ecol.rgb / 255. * ecol.a / 6.; vF = efl; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,id=Re+$u+`
in vec3 vC, vP; flat in vec2 vF; uniform float uReflY; layout(location=0) out vec4 o; void main(){
  #ifdef CLIP
    if (vP.y < uReflY) discard;
  #endif
  vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); float f = abs(dot(n, normalize(uCam - vP))); o = vec4(vC * flick(vF.x, vF.y / 255., uTime) * .62 * mix(.42, 1.12, f * f), 1.); }`,nd=Re+`
uniform sampler2D uSign; in vec3 vP; in vec2 vUv; flat in vec4 vS; flat in vec3 vN; layout(location=0) out vec4 o;
void main(){ vec4 t = texture(uSign, vUv); vec3 V = normalize(uCam - vP); vec3 L = irr(vP, vN); vec3 df = L, sp = vec3(0.); dynLights(vP, vN, V, .4, vec3(.04), df, sp); o = vec4(t.rgb * df * .7 + sp, t.a * vS.x / 255. * .85); }`});async function Cn(n,t){if(ko[n]){let o=ko[n];return delete ko[n],o}let e=await fetch(n);if(!e.ok)throw new Error(`${n} \uC744(\uB97C) \uBC1B\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4 (${e.status})`);if(!e.body||!t){let o=await e.arrayBuffer();return t&&t(o.byteLength),o}let i=e.body.getReader(),s=[],r=0;for(;;){let{done:o,value:l}=await i.read();if(o)break;s.push(l),r+=l.length,t(l.length)}let a=new Uint8Array(r);r=0;for(let o of s)a.set(o,r),r+=o.length;return a.buffer}async function Go(n){let t=new Uint8Array(n);return t[0]!==31||t[1]!==139?n:new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function ur(n,t,e){let i=0,s=1e9;for(let r=0;r<Yr.length;r++){let a=Yr[r],o=(a[0]-n)**2*(r===23||r===16?2:1)+(a[2]-e)**2*(r===23||r===16?2:1);o<s&&(s=o,i=r)}return i}async function rd(n,t,e){let i=new En().setTranscoderPath(t+"lib/basis/").setWorkerLimit(Math.min(4,Math.max(2,(navigator.hardwareConcurrency||4)>>1))).detectSupport(n),s=async(_,v={})=>{let C=await Cn(t+"assets/tex/"+_,e),I=await new Promise((x,D)=>i.parse(C,x,D));return I.wrapS=I.wrapT=v.clamp?ui:Ki,I.minFilter=v.mip===!1?$t:Te,I.magFilter=$t,I.anisotropy=v.an||1,I.colorSpace=v.srgb?be:ti,I.needsUpdate=!0,I},[r,a,o,l,c,h,A,d,f,m]=await Promise.all([Cn(t+"assets/city.json",e).then(_=>JSON.parse(new TextDecoder().decode(_))),Cn(t+"assets/city.bin",e).then(Go),Cn(t+"assets/vol.bin",e).then(Go),s("city_a.ktx2",{srgb:1,an:8}),s("city_n.ktx2",{an:4}),s("prop_a.ktx2",{srgb:1,an:4}),s("prop_n.ktx2",{an:2}),s("signs.ktx2",{srgb:1,an:4,clamp:1}),s("lm.ktx2",{clamp:1,mip:!1}),s("lmd.ktx2",{clamp:1,mip:!1})]),[g,u,p]=r.vol.n,E=g*u*p*4,y=_=>{let v=new bn(new Uint8Array(o,_,E),g,u,p);return v.minFilter=v.magFilter=$t,v.format=xe,v.needsUpdate=!0,v};return{J:r,raw:a,kt:i,tex:{ta:l,tn:c,pa:h,pn:A,sg:d,lm:f,lmd:m,v0:y(0),v1:y(E)}}}function ad(n,t){let{J:e,raw:i}=n,s=w=>{let b=e.arr[w];return new MI[b.t](i,b.o,b.n)},r=(w,b,Q=!1)=>new ne(s(w),b,Q),a=new Float32Array(32);e.mats.forEach((w,b)=>{a[b]={plate:.8,tread:.85,grate:.85,corr:.55,rust:.45,rib:.45}[w]||0});let o=w=>{for(let b in w)t[b]?t[b].value=w[b].value:t[b]=w[b]};o({uMet:{value:a}}),o({uTA:{value:n.tex.ta},uTN:{value:n.tex.tn},uLm:{value:n.tex.lm},uLmd:{value:n.tex.lmd},uSign:{value:n.tex.sg},uV0:{value:n.tex.v0},uV1:{value:n.tex.v1},uVO:{value:new k(...e.vol.o)},uVS:{value:new k(...e.vol.s)},uVN:{value:new k(...e.vol.n)},uScale:{value:1/e.scale}});let l=(w,b,Q,F={},H={})=>new re({glslVersion:Oe,vertexShader:w,fragmentShader:b,defines:Q,uniforms:{...t,...H},...F}),c={main:{},refl:{REFL:1,CLIP:1},probe:{REFL:1}},h=(w,b,Q,F,H)=>Object.fromEntries(Object.entries(c).map(([U,z])=>[U,l(w,b,{...Q,...z},F,H)])),A={uTA:{value:n.tex.pa},uTN:{value:n.tex.pn}},d={A:h(Po,Oo,{LM:1}),B:h(Po,Oo,{}),W:h(Zu,ju,{}),S:h(Nc,td,{}),E:h(ed,id,{},{side:ve}),P:h(Po,Oo,{PROP:1},{side:ve},A)},f=new Fi,m=[],g=Math.max(...["A","B","W","E","S","D"].map(w=>e.arr[w+".pos"].n/16)),u=new Uint32Array(g*6);for(let w=0;w<g;w++)u.set([w*4,w*4+1,w*4+2,w*4,w*4+2,w*4+3],w*6);let p=new ne(u,1),E=(w,b,Q,F)=>{let H=b();for(let U of Q){let z=new Me;for(let Ct in H)z.setAttribute(Ct,H[Ct]);z.setIndex(p),z.setDrawRange(U[0]*6,U[1]*6);let G=new k(U[2],U[3],U[4]),Y=new k(U[5],U[6],U[7]);z.boundingSphere=new Rn(G.clone().add(Y).multiplyScalar(.5),G.distanceTo(Y)*.5+.1);let X=(G.x+Y.x)/2,rt=(G.z+Y.z)/2,Bt=ur(X,2,rt),J=new Xt(z,d[w].main);J.matrixAutoUpdate=!1;let lt=z.boundingSphere.clone();z.boundingSphere.center.set(0,0,0),J.matrix.setPosition(lt.center),J.userData={key:w,M:d[w],pr:Bt,far:F,sph:lt,tris:U[1]*2},J.onBeforeRender=function(Ct,wt,mt,Pt,Be){Be.uniforms.uChEnv.value=this.userData.pr,Be.uniformsNeedUpdate=!0},f.add(J),m.push(J)}};for(let w of["A","B","W","S","E"])for(let b in d[w])d[w][b].uniforms.uChEnv={value:0};E("A",()=>({position:r("A.pos",4),nrm:r("A.nrm",4),tuv:r("A.uv",2),mt:r("A.mt",4),lmuv:r("A.lm",2)}),e.meshes.A,400),E("B",()=>({position:r("B.pos",4),nrm:r("B.nrm",4),tuv:r("B.uv",2),mt:r("B.mt",4)}),e.meshes.B,130),E("W",()=>{let w=new wr(s("W.st"),8);return{position:r("W.pos",4),nrm:r("W.nrm",4),wh:r("W.wh",2),st:new Vs(w,4,0),st2:new Vs(w,4,4)}},e.meshes.W,400),E("E",()=>({position:r("E.pos",4),ecol:r("E.col",4),efl:r("E.fl",2)}),e.meshes.E,400);let y=e.arr["S.pos"].n/16;{let w=new Me;w.setAttribute("position",r("S.pos",4)),w.setAttribute("nrm",r("S.nrm",4)),w.setAttribute("suv",r("S.uv",2)),w.setAttribute("sp",r("S.p",4)),w.setIndex(p),w.setDrawRange(0,y*6);let b=new Xt(w,d.S.main);b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.userData={key:"S",M:d.S,far:1e9,tris:y*2},f.add(b),m.push(b)}let _=e.arr["D.pos"].n/16,v=new Me;{let w=s("D.op"),b=new Uint8Array(w.length*4);w.forEach((Q,F)=>b[F*4]=Q),v.setAttribute("position",r("D.pos",4)),v.setAttribute("nrm",r("D.nrm",4)),v.setAttribute("suv",r("D.uv",2)),v.setAttribute("sp",new ne(b,4)),v.setIndex(p),v.setDrawRange(0,_*6)}let C=new Xt(v,l(Nc,nd,{},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));C.frustumCulled=!1,C.renderOrder=1,C.userData={key:"D",noRefl:1},f.add(C),m.push(C);let I={position:r("P.pos",4),nrm:r("P.nrm",4),tuv:r("P.uv",2),lay:r("P.lay",1)},x=s("P.idx"),D={};for(let w of e.place)(D[w[0]]||=[]).push(w);let S=[];for(let w in D){let b=D[w],Q=e.meshes.props[w],F=new vi;for(let X in I){let rt=I[X],Bt=rt.array.constructor,J=rt.itemSize;F.setAttribute(X,new ne(new Bt(rt.array.buffer,rt.array.byteOffset+Q.v*J*rt.array.BYTES_PER_ELEMENT,Q.nv*J),J))}F.setIndex(new ne(x.subarray(Q.i,Q.i+Q.ni),1));let H=new $e(new Float32Array(b.length*4),4),U=new $e(new Float32Array(b.length*4),4),z=new $e(new Float32Array(b.length),1);for(let X of[H,U,z])X.setUsage(fs);F.setAttribute("iP",H),F.setAttribute("iR",U),F.setAttribute("iE",z),F.instanceCount=0;let G=Math.hypot(...[0,1,2].map(X=>Math.max(Math.abs(Q.lo[X]),Math.abs(Q.hi[X])))),Y=new Xt(F,d.P.main);Y.frustumCulled=!1,Y.matrixAutoUpdate=!1,Y.userData={key:"P",M:d.P,far:1e9},f.add(Y),m.push(Y),S.push({m:Y,g:F,iP:H,iR:U,iE:z,rad:G,L:b.map(X=>({x:X[1],y:X[2],z:X[3],r:X[4],s:X[5],t:[X[6],X[7],X[8]],e:ur(X[1],X[2],X[3]),rad:G*X[5],hide:0,n:w}))})}return{group:f,list:m,M:d,props:S,cullProps:(w,b,Q,F,H,U)=>{for(let z of S){let G=0;for(let Y of z.L){if(Y.hide)continue;let X=Y.x-w,rt=Y.y-b,Bt=Y.z-Q,J=X*X+rt*rt+Bt*Bt,lt=(16+Y.rad*42)*U;J>lt*lt||X*F+Bt*H<-Y.rad-1&&J>16||(z.iP.array.set([Y.x,Y.y,Y.z,Y.s],G*4),z.iR.array[G*4]=Y.r,z.iR.array[G*4+1]=Y.t[0],z.iR.array[G*4+2]=Y.t[1],z.iR.array[G*4+3]=Y.t[2],z.iE.array[G]=Y.e,G++)}if(z.g.instanceCount=G,z.m.visible=G>0,G)for(let Y of[z.iP,z.iR,z.iE])Y.clearUpdateRanges(),Y.addUpdateRange(0,G*Y.itemSize),Y.needsUpdate=!0}},J:e,U:t}}var ko,sd,MI,Yr,Wr=ce(()=>{Mi();Xu();zn();ko={},sd=(n,t)=>{(ko[n]=Cn(n,t)).catch(()=>{})};MI={i16:Int16Array,u16:Uint16Array,i8:Int8Array,u8:Uint8Array,f32:Float32Array,u32:Uint32Array},Yr=[[0,2.2,-184],[0,2.2,-146],[0,2.2,-108],[0,2.2,-76],[2,2.2,-44],[-17,2.2,-44],[18,2.2,-44],[-16.5,2.2,-17],[-16.5,2.2,3],[-16.5,2.2,22],[-14,2.2,40],[-14.2,2.2,54],[-30,2.2,56],[10,2.2,53],[10,2.2,77],[10,2.2,94],[11,2.2,110],[31,2.2,108],[31,2.2,80],[31,2.2,52],[31,2.2,24],[31,2.2,-4],[31,2.2,-34],[-25,1.7,7]]});function od(n){let t=new Fi,e=(C,I,x={},D={})=>new re({glslVersion:Oe,vertexShader:C,fragmentShader:Re+SI+I,uniforms:{...n,...D},...x}),i=new Xt(new Pi(2,2,2),e("out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position * 10., 1.); gl_Position = p.xyww; }","in vec3 vD; layout(location=0) out vec4 o; void main(){ o = vec4(skyCol(normalize(vD), uNoise, uTime), 1.); }",{side:We,depthWrite:!1}));i.frustumCulled=!1,i.renderOrder=-10,t.add(i);let s=7,r=()=>(s=s*16807%2147483647,s/2147483647),a=[],o=(C,I)=>C>-95&&C<95&&I>-80&&I<175,l=C=>C<-72&&C>-192;for(let C=0;C<560;C++){let I=r()*Math.PI*2,x=85+Math.pow(r(),.8)*520,D=Math.cos(I)*x,S=-40+Math.sin(I)*x;if(o(D,S)||l(S)||S<-186&&Math.abs(D)<30+(-186-S)*.28)continue;let R=Math.min(1,x/260),w=26+Math.pow(r(),2.1)*(70+190*R),b=14+r()*22,Q=14+r()*22;a.push([D,S,b,w,Q,r()]),r()<.4&&a.push([D+(r()-.5)*6,S+(r()-.5)*6,b*(.35+r()*.3),w*(1.12+r()*.3),Q*(.35+r()*.3),r()])}for(let C of[-1,1])for(let I=0;I<26;I++){let x=C*(40+I*17+r()*8);a.push([x,-208-r()*10,13+r()*9,12+r()*30,14,r()]),Math.abs(x)>44&&a.push([x,-64+r()*6,13+r()*9,16+r()*40,14,r()])}let c=a.length,h=new Float32Array(c*4),A=new Float32Array(c*2);a.forEach((C,I)=>{h.set([C[0],C[1],C[2],C[3]],I*4),A.set([C[4],C[5]],I*2)});let d=new vi,f=new Pi(1,1,1);d.setAttribute("position",f.attributes.position),d.setAttribute("normal",f.attributes.normal),d.setIndex(f.index),d.setAttribute("iA",new $e(h,4)),d.setAttribute("iB",new $e(A,2)),d.instanceCount=c;let m=new Xt(d,e("in vec4 iA; in vec2 iB; out vec3 vP, vN, vL; flat out vec3 vS; flat out float vR; void main(){ vec3 s = vec3(iA.z, iA.w + 16., iB.x); vec3 p = position * s; p.y += s.y * .5 - 16.; vP = p + vec3(iA.x, 0., iA.y); vN = normal; vL = p; vS = s; vR = iB.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",`
in vec3 vP, vN, vL; flat in vec3 vS; flat in float vR; layout(location=0) out vec4 o; uniform float uReflY;
void main(){
  #ifdef CLIP
    if (vP.y < uReflY) discard;
  #endif
  vec3 V = uCam - vP; float d = length(V); V /= d; vec3 c = vec3(.010, .011, .016) * (1. + .8 * vN.x); float u = abs(vN.x) > .5 ? vL.z : vL.x, wd = abs(vN.x) > .5 ? vS.z : vS.x;
  if (abs(vN.y) < .5) {
    float fh = 3.2 + floor(vR * 3.) * .5, fw = 2.2 + floor(fract(vR * 7.) * 4.) * .9; vec2 g = vec2(u / fw + vR * 31., vL.y / fh); vec2 id = floor(g), f = fract(g); vec2 fwd = fwidth(g); float lod = sat(max(fwd.x, fwd.y) * 1.4 - .35);
    float h = hash2(id + vR * 91. + vN.xz * 13.), on = step(.80 - .22 * hash1(id.y + vR * 9.), h); float m = smoothstep(.10, .10 + fwd.x, f.x) * smoothstep(.90, .90 - fwd.x, f.x) * smoothstep(.22, .22 + fwd.y, f.y) * smoothstep(.82, .82 - fwd.y, f.y);
    vec3 wc = mix(mix(vec3(1., .72, .42), vec3(.62, .84, 1.), step(.62, hash1(h * 77.))), vec3(1., .4, .62), step(.93, hash1(h * 33.))); float av = .075; c += wc * mix(on * m * (.35 + .9 * hash1(h * 5.)), av, lod) * .55;
    float ed = wd * .5 - abs(u); vec3 nc = mix(vec3(1., .16, .10), mix(vec3(.1, .9, .72), vec3(.95, .2, .62), step(.6, fract(vR * 13.))), step(.4, fract(vR * 5.))); float px = d * .0016; if (fract(vR * 17.) < .32) c += nc * smoothstep(.22 + px, .0, ed) * 3.2 * min(1., .22 / px + .3); float ty = vS.y - 16. - vL.y; if (fract(vR * 23.) < .45) c += nc * smoothstep(.35 + px, 0., abs(ty - .6)) * 2.6;
    if (fract(vR * 29.) < .26) { vec2 q = vec2(u / wd + .5, (vL.y) / vS.y); vec2 b = abs(q - vec2(.5, .58)) - vec2(.33, .2); if (max(b.x, b.y) < 0.) { vec2 s = (q - vec2(.17, .38)) / vec2(.66, .4); float t2 = uTime * .05 + vR * 9.; vec3 p1 = .5 + .5 * cos(6.283 * (vec3(0., .33, .6) + vR * 5. + s.y * .4 + floor(t2) * .37)); float w = texture(uNoise, s * vec2(.25, .4) + floor(t2) * .31).r, bars = step(.5, fract(s.y * 7. + step(.5, w) * .5)); c = mix(p1 * (.25 + .9 * smoothstep(.35, .65, w)), vec3(1.), .55 * bars * step(.55, w) * step(.2, s.x) * step(s.x, .8)) * (.8 + .2 * step(.5, fract(vL.y * 2.))) * 1.15; } }
  } else c += vec3(.02);
  float fg = 1. - exp(-d * .0021); vec3 fc = skyCol(normalize(vec3(-V.x, .03, -V.z)), uNoise, uTime) * 1.15; float low = exp(-max(vP.y, 0.) * .02); c = mix(c, fc, sat(fg * (.55 + .5 * low))); o = vec4(c, 1.); }`));m.frustumCulled=!1,t.add(m);let g=new Xt(new Xi(1400,150).rotateX(-Math.PI/2).translate(0,-13,-132),e("out vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }","in vec3 vP; layout(location=0) out vec4 o; void main(){ vec3 V = uCam - vP; float d = length(V); V /= d; vec2 p = vP.xz; vec3 n = vec3(0., 1., 0.); vec2 q = (texture(uNoise, p * .021 + uTime * .006).rg - .5) * .5 + (texture(uNoise, p * .083 - uTime * .011).gb - .5) * .35 + (texture(uNoise, p * .31 + uTime * .02).rb - .5) * .16 * exp(-d * .02); n = normalize(vec3(q.x * .55, 1., q.y * .55)); vec3 r = reflect(-V, n); r.y = abs(r.y); float F = .03 + .97 * pow(1. - sat(dot(V, n)), 5.); vec3 s = env(normalize(vec3(r.x, r.y * .8 + .02, r.z)), .10, 1.) * 1.1; float fg = 1. - exp(-d * .0025); vec3 c = vec3(.004, .007, .010) + s * F; o = vec4(mix(c, skyCol(normalize(vec3(-V.x, .02, -V.z)), uNoise, uTime), fg), 1.); }"));g.frustumCulled=!1,t.add(g);let u=150,p=new Float32Array(u*4),E=new Float32Array(u*2),y=new vi;y.setAttribute("position",new ne(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),y.setIndex([0,1,2,0,2,3]);let _=[[-1,-118,34,1],[-1,-128,46,-1],[-1,-300,80,1],[58,0,62,1],[-70,0,74,-1],[140,0,90,1]];for(let C=0;C<u;C++){let I=_[C%_.length];p.set([I[0],I[1],I[2]+(r()-.5)*5,I[3]*(18+r()*9)],C*4),E.set([r()*700,I[0]===-1?0:1],C*2)}y.setAttribute("fa",new $e(p,4)),y.setAttribute("fb",new $e(E,2)),y.instanceCount=u;let v=new Xt(y,e("in vec4 fa; in vec2 fb; out vec2 vQ; flat out vec3 vC; uniform float uTime; uniform vec3 uCam; void main(){ float s = mod(fb.x + uTime * fa.w, 700.) - 350.; vec3 c = fb.y < .5 ? vec3(s, fa.z, fa.y) : vec3(fa.x, fa.z, s - 40.); vec3 ax = fb.y < .5 ? vec3(1., 0., 0.) : vec3(0., 0., 1.); vec3 v = uCam - c; float d = length(v); vec3 sd = normalize(cross(v, ax)); float w = max(.32, d * .0021); vec3 p = c + ax * position.x * (1.6 + w) + sd * position.y * w; vQ = position.xy; float tow = dot(v, ax) * sign(fa.w); vC = tow > 0. ? vec3(1., .92, .78) * 3.4 : vec3(1., .10, .06) * 2.6; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }","in vec2 vQ; flat in vec3 vC; layout(location=0) out vec4 o; void main(){ float a = (1. - smoothstep(.2, 1., length(vQ * vec2(.9, 1.)))); o = vec4(vC * a * a, 0.); }",{transparent:!0,depthWrite:!1,blending:xi,blendSrc:si,blendDst:si,blendEquation:dn,side:ve}));return v.frustumCulled=!1,v.renderOrder=2,t.add(v),{group:t,dome:i,city:m,river:g,cars:v}}var SI,ld=ce(()=>{Mi();zn();SI=`
vec3 skyCol(vec3 d, sampler2D nz, float t){ float h = max(d.y, -.05); vec3 c = mix(vec3(.105, .060, .088), vec3(.012, .015, .030), sat(pow(h * 1.35 + .04, .55))); c += vec3(.12, .045, .030) * exp(-abs(h - .02) * 9.) ; vec2 p = d.xz / (h + .16) * .13; float n = texture(nz, p + t * .0012).r * .6 + texture(nz, p * 2.7 - t * .002).g * .4; c *= .62 + .85 * smoothstep(.3, .8, n); return c * .62; }`});var wI,Ho,Fc,zo,cd=ce(()=>{Mi();zn();wI="out vec2 vT; void main(){ vT = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Ho=class{constructor(){this.g=new Me,this.g.setAttribute("position",new ne(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new Xt(this.g),this.m.frustumCulled=!1,this.s=new un,this.s.add(this.m),this.s.matrixWorldAutoUpdate=!1,this.c=new ss}mat(t,e,i={}){return new re({glslVersion:Oe,vertexShader:wI,fragmentShader:`precision highp float; in vec2 vT; layout(location=0) out vec4 o;
`+t,uniforms:e,depthTest:!1,depthWrite:!1,...i})}draw(t,e,i,s=0,r=0){this.m.material=e,t.setRenderTarget(i,s,r),t.render(this.s,this.c)}},Fc="uniform vec2 uNF; float lz(float d){ return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }",zo=class{constructor(t,e,i){this.gl=t,this.q=e;let s=a=>({value:a});this.nf=s(new Ot(.05,1200)),this.ipv=s(new se),this.tx=s(new Ot),this.src=s(null),this.dep=s(null),this.jit=s(0),this.fogD=s(1),this.fogK=s(new k(.9,1,1)),this.steps=s(14),this.fog=e.mat(Re+Fc+`uniform sampler2D uDep; uniform mat4 uIPV; uniform float uJit, uFogD, uSteps; uniform vec3 uFwd;
      void main(){ float d = texture(uDep, vT).r; vec4 q = uIPV * vec4(vT * 2. - 1., d * 2. - 1., 1.); vec3 P = q.xyz / q.w, D = P - uCam; float L = length(D); D /= L; float mx = min(L, 60.); float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uJit * 5.588, vec2(.06711056, .00583715)))); vec3 s = vec3(0.); float T = 1.; float pr = 0.;
        for (float i = 0.; i < uSteps; i++) { float a = (i + j) / uSteps; float t = a * a * mx, dt = 2. * a * mx / uSteps; vec3 p = uCam + D * t; vec3 l, dd; vol(p, l, dd); float nz = .65 + .7 * texture(uNoise, p.xz * .031 + vec2(uTime * .012, p.y * .06)).r; float den = uFogD * .0065 * nz * (exp(-max(p.y, 0.) * .11) + .25); float ph = 1. + .9 * dot(dd, -D); vec3 add = l * ph; for (int k = 0; k < 4; k++) { if (k >= uDN) break; vec3 e = uDL[k].xyz - p; float d2 = dot(e, e), r = uDL[k].w; add += uDC[k].rgb * sat(1. - d2 / (r * r)) / (d2 + .4) * .3; } s += T * den * dt * add * 1.6; T *= exp(-den * dt * .55); }
        o = vec4(s, T); }`,{...i,uDep:this.dep,uIPV:this.ipv,uJit:this.jit,uFogD:this.fogD,uSteps:this.steps,uNF:this.nf}),this.dir=s(new Ot),this.blur=e.mat(Fc+"uniform sampler2D uSrc, uDep; uniform vec2 uDir; void main(){ float z0 = lz(texture(uDep, vT).r); vec4 a = vec4(0.); float w = 0.; for (int i = -3; i <= 3; i++) { vec2 t = vT + uDir * float(i); float z = lz(texture(uDep, t).r); float k = exp(-float(i * i) * .14) / (.02 + abs(z - z0) / (z0 * .06 + .02)); a += texture(uSrc, t) * k; w += k; } o = a / w; }",{uSrc:this.src,uDep:this.dep,uDir:this.dir,uNF:this.nf}),this.fogT=s(null);let r=Fc+"uniform sampler2D uFog, uDep; uniform vec2 uFT; vec4 fogAt(vec2 t){ float z0 = lz(texture(uDep, t).r); vec2 b = (floor(t / uFT - .5) + .5) * uFT, f = fract(t / uFT - .5); vec4 a = vec4(0.); float w = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec2 q = b + vec2(x, y) * uFT; float z = lz(texture(uDep, q).r); float k = (x == 0 ? 1. - f.x : f.x) * (y == 0 ? 1. - f.y : f.y) / (.01 + abs(z - z0) / z0); a += texture(uFog, q) * k; w += k; } return a / max(w, 1e-5); }";this.fT=s(new Ot),this.pre=e.mat(r+"uniform sampler2D uSrc; uniform vec2 uTx; vec3 g(vec2 t){ vec3 c = min(texture(uSrc, t).rgb, vec3(40.)); return c / (1. + max(c.r, max(c.g, c.b)) * .25); } void main(){ vec3 c = (g(vT + uTx * vec2(-1., -1.)) + g(vT + uTx * vec2(1., -1.)) + g(vT + uTx * vec2(-1., 1.)) + g(vT + uTx * vec2(1., 1.))) * .25; c = c / max(1e-4, 1. - max(c.r, max(c.g, c.b)) * .25); vec4 f = fogAt(vT); o = vec4(c * f.a + f.rgb, 1.); }",{uSrc:this.src,uTx:this.tx,uFog:this.fogT,uDep:this.dep,uFT:this.fT,uNF:this.nf}),this.down=e.mat("uniform sampler2D uSrc; uniform vec2 uTx; void main(){ vec3 a = texture(uSrc, vT).rgb * .25; a += (texture(uSrc, vT + uTx * vec2(-1., -1.)).rgb + texture(uSrc, vT + uTx * vec2(1., -1.)).rgb + texture(uSrc, vT + uTx * vec2(-1., 1.)).rgb + texture(uSrc, vT + uTx).rgb) * .125; a += (texture(uSrc, vT + uTx * vec2(-2., 0.)).rgb + texture(uSrc, vT + uTx * vec2(2., 0.)).rgb + texture(uSrc, vT + uTx * vec2(0., 2.)).rgb + texture(uSrc, vT + uTx * vec2(0., -2.)).rgb) * .0625; o = vec4(a, 1.); }",{uSrc:this.src,uTx:this.tx}),this.amt=s(.7),this.up=e.mat("uniform sampler2D uSrc; uniform vec2 uTx; uniform float uAmt; void main(){ vec3 a = texture(uSrc, vT).rgb * .25; vec4 k = vec4(uTx, -uTx.x, 0.); a += (texture(uSrc, vT + k.xw).rgb + texture(uSrc, vT - k.xw).rgb + texture(uSrc, vT + k.wy).rgb + texture(uSrc, vT - k.wy).rgb) * .125 + (texture(uSrc, vT + k.xy).rgb + texture(uSrc, vT - k.xy).rgb + texture(uSrc, vT + k.zy).rgb + texture(uSrc, vT - k.zy).rgb) * .0625; o = vec4(a * uAmt, 1.); }",{uSrc:this.src,uTx:this.tx,uAmt:this.amt},{transparent:!0,blending:xi,blendSrc:si,blendDst:si}),this.fx={exp:s(1),hurt:s(0),slow:s(0),fade:s(0),glitch:s(0),sat:s(1),dof:s(0),vig:s(1)},this.blm=s(null),this.asp=s(1.78),this.fin=e.mat(r+`uniform sampler2D uSrc, uBlm; uniform float uExp, uHurt, uSlow, uFade, uGlitch, uTime, uAsp, uSat, uVig; uniform vec2 uTx;
      vec3 agx(vec3 c){ const mat3 I = mat3(vec3(.856627153315983, .137318972929847, .11189821299995), vec3(.0951212405381588, .761241990602591, .0767994186031903), vec3(.0482516061458583, .101439036467562, .811302368396859)); const mat3 O = mat3(vec3(1.1271005818144368, -.1413297634984383, -.14132976349843826), vec3(-.11060664309660323, 1.157823702216272, -.11060664309660294), vec3(-.016493938717834573, -.016493938717834257, 1.2519364065950405));
        const mat3 R = mat3(vec3(.6274, .0691, .0164), vec3(.3293, .9195, .0880), vec3(.0433, .0113, .8956)); const mat3 S = mat3(vec3(1.6605, -.1246, -.0182), vec3(-.5876, 1.1329, -.1006), vec3(-.0728, -.0083, 1.1187)); c = I * (R * c); c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0., 1.); vec3 x2 = c * c, x4 = x2 * x2; c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + .4298 * x2 + .1191 * c - .00232;
        float l = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, 0.), vec3(1.22)) * 1.06; l = dot(c, vec3(.2126, .7152, .0722)); c = l + 1.28 * (c - l); c = O * c; c = pow(max(c, 0.), vec3(2.2)); return clamp(S * c, 0., 1.); }
      float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      
      void main(){ vec2 t = vT, c = t - .5; float r2 = dot(c, c); if (uGlitch > .001) { float b = floor(t.y * 38.) + floor(uTime * 22.); float h = h2(vec2(b, 3.)); t.x += (h - .5) * step(1. - uGlitch * .5, h2(vec2(b, 7.))) * .09 * uGlitch; }
        float ca = (.0009 + uHurt * .006 + uGlitch * .012 + uSlow * .0025) * r2 * 4.; vec4 f = fogAt(t); vec3 s = texture(uSrc, t).rgb; s.r = mix(s.r, texture(uSrc, t + c * ca).r, .9); s.b = mix(s.b, texture(uSrc, t - c * ca).b, .9); s = s * f.a + f.rgb; vec3 b = texture(uBlm, t).rgb; s = mix(s, b, .085) + b * .03; s *= uExp * mix(1., 1. - r2 * 1.05, uVig);
        s = agx(s); float l = dot(s, vec3(.2126, .7152, .0722)); s = mix(vec3(l), s, uSat * (1. - uHurt * .55)); s = mix(s, s * vec3(.72, 1.02, .98) + vec3(0., .010, .010), uSlow * .8); s += vec3(.42, .015, .02) * uHurt * smoothstep(.10, .55, r2); s = mix(s, vec3(0.), uFade);
        s = mix(s * 12.92, 1.055 * pow(max(s, 0.), vec3(1. / 2.4)) - .055, step(.0031308, s)); float g = h2(gl_FragCoord.xy + fract(uTime) * 311.) - .5; s += g * .020 * (1. - l * .6); o = vec4(s, dot(s, vec3(.299, .587, .114))); }`,{uSrc:this.src,uBlm:this.blm,uTx:this.tx,uFog:this.fogT,uDep:this.dep,uFT:this.fT,uNF:this.nf,uExp:this.fx.exp,uHurt:this.fx.hurt,uSlow:this.fx.slow,uFade:this.fx.fade,uGlitch:this.fx.glitch,uSat:this.fx.sat,uVig:this.fx.vig,uTime:i.uTime,uAsp:this.asp}),this.fxaa=e.mat(`uniform sampler2D uSrc; uniform vec2 uTx; uniform float uSharp; void main(){ vec4 m = texture(uSrc, vT); float nw = textureOffset(uSrc, vT, ivec2(-1, 1)).a, ne = textureOffset(uSrc, vT, ivec2(1, 1)).a, sw = textureOffset(uSrc, vT, ivec2(-1, -1)).a, se = textureOffset(uSrc, vT, ivec2(1, -1)).a; float lo = min(m.a, min(min(nw, ne), min(sw, se))), hi = max(m.a, max(max(nw, ne), max(sw, se))); if (hi - lo < max(.035, hi * .125)) { vec3 b = (textureOffset(uSrc, vT, ivec2(1, 0)).rgb + textureOffset(uSrc, vT, ivec2(-1, 0)).rgb + textureOffset(uSrc, vT, ivec2(0, 1)).rgb + textureOffset(uSrc, vT, ivec2(0, -1)).rgb) * .25; o = vec4(clamp(m.rgb + (m.rgb - b) * uSharp, 0., 1.), 1.); return; }
      vec2 d = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se)); float rd = max((nw + ne + sw + se) * .03125, .0078125), rc = 1. / (min(abs(d.x), abs(d.y)) + rd); d = clamp(d * rc, -8., 8.) * uTx; vec4 a = .5 * (texture(uSrc, vT + d * (1. / 3. - .5)) + texture(uSrc, vT + d * (2. / 3. - .5))), b = a * .5 + .25 * (texture(uSrc, vT + d * -.5) + texture(uSrc, vT + d * .5)); o = vec4((b.a < lo || b.a > hi) ? a.rgb : b.rgb, 1.); }`,{uSrc:this.src,uTx:this.tx,uSharp:s(.22)}),this.rt={}}size(t,e,i){let s=fe,r=(h,A,d={})=>new Ne(Math.max(1,h|0),Math.max(1,A|0),{type:s,minFilter:$t,magFilter:$t,depthBuffer:!1,...d});for(let h in this.rt){let A=this.rt[h];Array.isArray(A)?A.forEach(d=>d.dispose()):A.dispose()}let a=new Ui(t,e,fi);a.minFilter=a.magFilter=jt,this.w=t,this.h=e;let o=this.rt={main:r(t,e,{depthBuffer:!0,depthTexture:a,samples:i}),fa:r(t/4,e/4),fb:r(t/4,e/4),ldr:r(t,e,{type:Lt}),b:[]},l=t>>1,c=e>>1;for(let h=0;h<6&&c>6;h++)o.b.push(r(l,c)),l>>=1,c>>=1;this.asp.value=t/e}run(t,e,i,s){let{gl:r,q:a,rt:o}=this,l=this.w,c=this.h;this.nf.value.set(t.near,t.far),this.ipv.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).invert(),this.dep.value=o.main.depthTexture,this.jit.value=i%32,this.steps.value=s,a.draw(r,this.fog,o.fa),this.src.value=o.fa.texture,this.dir.value.set(1/o.fa.width,0),a.draw(r,this.blur,o.fb),this.src.value=o.fb.texture,this.dir.value.set(0,1/o.fa.height),a.draw(r,this.blur,o.fa),this.fogT.value=o.fa.texture,this.fT.value.set(1/o.fa.width,1/o.fa.height),this.src.value=o.main.texture,this.tx.value.set(1/l,1/c),a.draw(r,this.pre,o.b[0]);for(let h=1;h<o.b.length;h++)this.src.value=o.b[h-1].texture,this.tx.value.set(1/o.b[h-1].width,1/o.b[h-1].height),a.draw(r,this.down,o.b[h]);r.autoClear=!1;for(let h=o.b.length-1;h>0;h--)this.src.value=o.b[h].texture,this.tx.value.set(1/o.b[h].width,1/o.b[h].height),this.amt.value=.82,a.draw(r,this.up,o.b[h-1]);this.blm.value=o.b[0].texture,this.src.value=o.main.texture,this.tx.value.set(1/l,1/c),a.draw(r,this.fin,o.ldr),this.src.value=o.ldr.texture,a.draw(r,this.fxaa,e||null)}}});function hd(n){let e=new vi;e.setAttribute("position",new ne(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=new Float32Array(6e3*4),s=5,r=()=>(s=s*16807%2147483647,s/2147483647);for(let c=0;c<i.length;c++)i[c]=r();e.setAttribute("sd",new $e(i,4)),e.instanceCount=6e3;let a={value:1},o=new re({glslVersion:Oe,uniforms:{...n,uAmt:a},transparent:!0,depthWrite:!1,side:ve,blending:xi,blendSrc:si,blendDst:as,vertexShader:Re+"in vec4 sd; uniform float uAmt; out vec2 vQ; flat out vec4 vC; void main(){ vec3 bx = vec3(22., 13., 22.); float sp = 9. + sd.w * 3.; vec3 w = vec3(.9, -sp, .35); vec3 p = sd.xyz * bx; p += vec3(w.x, w.y, w.z) * uTime; vec3 lo = uCam - bx * vec3(.5, .42, .5); p = lo + mod(p - lo, bx); vec3 d = p - uCam; float L = length(d); vec3 ax = normalize(w), sd2 = normalize(cross(ax, d)); float len = .30 + sd.w * .16, wd = max(.0016, L * .00055); vec3 q = p + ax * position.y * -len + sd2 * position.x * wd; vec3 l, dd; vol(p, l, dd); vec3 c = l * 1.25 + .012; for (int i = 0; i < 3; i++) { if (i >= uDN) break; vec3 e = uDL[i].xyz - p; float d2 = dot(e, e), r = uDL[i].w; c += uDC[i].rgb * sat(1. - d2 / (r * r)) / (d2 + .3) * .4; } float vis = openSky(p - vec3(0., .35, 0.)) * smoothstep(11., 6., L) * smoothstep(.35, 1.1, L) * uAmt; vQ = position.xy; vC = vec4(c * vis, vis); gl_Position = vis < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(q, 1.); }",fragmentShader:"precision highp float; in vec2 vQ; flat in vec4 vC; layout(location=0) out vec4 o; void main(){ vec2 q = clamp(vQ, vec2(-.7, 0.), vec2(.7, 1.)); float a = (1. - q.x * q.x) * smoothstep(0., .25, q.y) * (1. - smoothstep(.6, 1., q.y)) * .62; o = vec4(vC.rgb * a, vC.a * a * .10); }"}),l=new Xt(e,o);return l.frustumCulled=!1,l.renderOrder=5,{mesh:l,amt:a,count:c=>e.instanceCount=Math.min(6e3,c)}}var Ad=ce(()=>{Mi();zn()});var bI,TI,Vo,ud=ce(()=>{Mi();Wr();ld();cd();Ad();zn();bI={low:{scale:.62,msaa:0,refl:.3,reflB:0,reflD:38,reflC:9,fog:7,rain:900,dl:3,far:.62},mid:{scale:.82,msaa:2,refl:.42,reflB:1,reflD:70,reflC:16,fog:10,rain:2400,dl:5,far:.85},high:{scale:1,msaa:4,refl:.5,reflB:1,reflD:1e9,reflC:40,fog:16,rain:4200,dl:8,far:1.15}},TI=()=>{let t=new Uint8Array(262144),e=99,i=()=>(e=e*16807%2147483647,e/2147483647);for(let r=0;r<4;r++){let a=new Float32Array(65536),o=1,l=0;for(let c=0;c<6;c++){let h=4<<c,A=Float32Array.from({length:h*h},i);for(let d=0;d<256;d++)for(let f=0;f<256;f++){let m=f/256*h,g=d/256*h,u=m|0,p=g|0,E=m-u,y=g-p;E=E*E*(3-2*E),y=y*y*(3-2*y);let _=(u+1)%h,v=(p+1)%h;a[d*256+f]+=o*((A[p*h+u]*(1-E)+A[p*h+_]*E)*(1-y)+(A[v*h+u]*(1-E)+A[v*h+_]*E)*y)}l+=o,o*=.55}for(let c=0;c<256*256;c++)t[c*4+r]=Math.max(0,Math.min(255,(a[c]/l-.5)*1.7*255+128))}let s=new yi(t,256,256);return s.wrapS=s.wrapT=Ki,s.minFilter=Te,s.magFilter=$t,s.generateMipmaps=!0,s.needsUpdate=!0,s},Vo=class{constructor(t){let e=this.gl=new Lo({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});e.toneMapping=Bi,e.outputColorSpace=An,e.setPixelRatio(1),e.info.autoReset=!1,e.autoClear=!1,e.sortObjects=!0,e.setOpaqueSort((s,r)=>s.renderOrder-r.renderOrder||(s.z/9|0)-(r.z/9|0)||s.material.id-r.material.id||s.z-r.z||s.id-r.id);let i=s=>({value:s});this.U={uCam:i(new k),uTime:i(0),uNoise:i(TI()),uHgt:i(null),uHR:i(new zt(-48,-206,1/96,1/336)),uEnv:i(null),uEnvOn:i(0),uRefl:i(null),uRVP:i(new se),uReflOn:i(0),uReflY:i(0),uWet:i(1),uDL:i(Array.from({length:8},()=>new zt)),uDC:i(Array.from({length:8},()=>new zt)),uDN:i(0),uOc:i(Array.from({length:14},()=>new zt)),uOd:i(Array.from({length:14},()=>new zt)),uON:i(0),uAlarm:i(new k),uV0:i(null),uV1:i(null),uVO:i(new k),uVS:i(new k(1,1,1)),uVN:i(new k(1,1,1))},this.scene=new un,this.scene.matrixWorldAutoUpdate=!0,this.cam=new Ye(66,16/9,.05,1200),this.rcam=new Ye,this.view=new un,this.vcam=new Ye(54,16/9,.01,10),this.q=new Ho,this.post=new zo(e,this.q,this.U),this.swap=[],this.lights=[],this.occ=[],this.frame=0,this.setQ("high")}setQ(t){this.qn=t,this.Q={...bI[t]},this.w&&this.resize(this.w,this.h),this.rain&&this.rain.count(this.Q.rain)}resize(t,e){this.w=t,this.h=e,this.gl.setSize(t,e,!1);let i=this.Q.scale*(this.dyn||1),s=Math.max(320,Math.round(t*i)),r=Math.max(180,Math.round(e*i));this.post.size(s,r,this.Q.msaa),this.rw=s,this.rh=r,this.rt?.dispose(),this.rt=new Ne(Math.round(s*this.Q.refl),Math.round(r*this.Q.refl),{type:fe,generateMipmaps:!0,minFilter:Te,magFilter:$t,depthBuffer:!0}),this.cam.aspect=this.vcam.aspect=t/e,this.cam.updateProjectionMatrix(),this.vcam.updateProjectionMatrix(),this.U.uRefl.value=this.rt.texture}build(t){this.city=ad(t,this.U),this.scene.add(this.city.group);for(let e of this.city.list)this.swap.push(e);this.sky=od(this.U),this.scene.add(this.sky.group),this.rain=hd(this.U),this.scene.add(this.rain.mesh),this.rain.count(this.Q.rain),this.heightMap()}precompile(){let t=[];for(let e of["refl","main"])this.setMat(e),t.push(this.gl.compileAsync(this.scene,this.cam).catch(()=>{}));return t.push(this.gl.compileAsync(this.view,this.vcam).catch(()=>{})),Promise.all(t)}heightMap(){let t=this.gl,e=512,i=1792,s={type:fe,format:Oi,minFilter:jt,magFilter:jt},r=new Ne(e,i,s),a=new Ne(e,i,{...s,depthBuffer:!1}),o=new Ws(-48,48,168,-168,1,400);o.position.set(0,200,-38),o.up.set(0,0,-1),o.lookAt(0,0,-38),o.updateMatrixWorld();let l=new re({glslVersion:Oe,side:ve,uniforms:{s:{value:this.U.uScale.value}},vertexShader:"uniform float s; out float y; void main(){ vec3 p = position * s; y = p.y; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:"precision highp float; in float y; layout(location=0) out vec4 o; void main(){ o = vec4(y, 0., 0., 1.); }"}),c=new un;for(let A of this.city.list)if(A.userData.key==="A"||A.userData.key==="B"){let d=new Xt(A.geometry,l);d.frustumCulled=!1,c.add(d)}t.setClearColor(0,1),t.setRenderTarget(r),t.clear(),t.render(c,o);let h=this.q.mat(`uniform sampler2D t; void main(){ ivec2 p = ivec2(gl_FragCoord.xy); p.y = ${i-1} - p.y; float m = 1e3; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) m = min(m, texelFetch(t, clamp(p + ivec2(x, y), ivec2(0), ivec2(${e-1}, ${i-1})), 0).r); o = vec4(m, 0., 0., 1.); }`,{t:{value:r.texture}});this.q.draw(t,h,a),r.dispose(),this.U.uHgt.value=a.texture,this.hRT=a,t.setRenderTarget(null)}*probes(){let t=this.gl,e=128,i=Yr.length,s=new ms(e,{type:fe,generateMipmaps:!0,minFilter:Te}),r=new Fn(.1,900,s),a=6,o=256,l=new vr(o,o,i,{type:fe,minFilter:Te,magFilter:$t,depthBuffer:!1});for(let d=0;d<a;d++)l.texture.mipmaps.push({width:o>>d,height:o>>d,depth:i});l.texture.generateMipmaps=!1,this.er=l;let c={value:0},h={value:0},A=this.q.mat(Re+"uniform samplerCube c; uniform float lv; void main(){ vec3 N = octD(vT); float r = pow(lv / 5. / 1.25, 2.); if (lv < .5) { o = vec4(min(textureLod(c, N, 0.).rgb, vec3(24.)), 1.); return; } float a = max(r * r, .002); vec3 u = abs(N.y) < .99 ? vec3(0., 1., 0.) : vec3(1., 0., 0.), T = normalize(cross(u, N)), B = cross(N, T); vec3 s = vec3(0.); float w = 0.; for (int i = 0; i < 48; i++) { float e = (float(i) + .5) / 48., ph = float(i) * 2.39996, ct = sqrt((1. - e) / (1. + (a * a - 1.) * e)), st = sqrt(1. - ct * ct); vec3 h = vec3(cos(ph) * st, sin(ph) * st, ct), l = 2. * h.z * h - vec3(0., 0., 1.); if (l.z <= 0.) continue; float d = ggx(ct, a) * .25, sa = 1. / (48. * d + 1e-4), tx = 4. * PI / (6. * 16384.); float m = max(0., .5 * log2(sa / tx) + 1.); s += min(textureLod(c, T * l.x + B * l.y + N * l.z, m).rgb, vec3(24.)) * l.z; w += l.z; } o = vec4(s / w, 1.); }",{...this.U,c:{value:s.texture},lv:h});this.setMat("probe"),this.rain.mesh.visible=!1;for(let d of this.scene.children)d.userData.dyn&&(d.visible=!1);for(let d=0;d<i;d++){let f=Yr[d];this.U.uCam.value.set(...f),this.city.cullProps(...f,0,0,.7);for(let m of this.city.list)m.userData.noRefl&&(m.visible=!1);r.position.set(...f),r.updateMatrixWorld(),t.autoClear=!0,r.update(t,this.scene),t.autoClear=!1;for(let m=0;m<a;m++)h.value=m,this.q.draw(t,A,l,d,m);yield d/i}this.setMat("main"),this.rain.mesh.visible=!0;for(let d of this.scene.children)d.userData.dyn&&(d.visible=!0);for(let d of this.city.list)d.visible=!0;this.U.uEnv.value=l.texture,this.U.uEnvOn.value=1,s.dispose(),t.setRenderTarget(null)}setMat(t){for(let e of this.swap){let i=e.userData.M;i&&(e.material=i[t])}}render(t){let{gl:e,cam:i,U:s,Q:r}=this,a=i.position;this.frame++,s.uTime.value=(s.uTime.value+t)%3600,i.updateMatrixWorld(),s.uCam.value.setFromMatrixPosition(i.matrixWorld);let o=new k(0,0,-1).applyQuaternion(i.quaternion),l=Math.hypot(o.x,o.z)||1;e.info.reset();let c=this.lights.filter(g=>g.i>.001).sort((g,u)=>((g.p.x-a.x)**2+(g.p.z-a.z)**2)/(g.r*g.i)-((u.p.x-a.x)**2+(u.p.z-a.z)**2)/(u.r*u.i)),h=s.uDN.value=Math.min(c.length,r.dl);for(let g=0;g<h;g++)s.uDL.value[g].set(c[g].p.x,c[g].p.y,c[g].p.z,c[g].r),s.uDC.value[g].set(c[g].c[0]*c[g].i,c[g].c[1]*c[g].i,c[g].c[2]*c[g].i,1);let A=this.occ,d=s.uON.value=Math.min(14,A.length);for(let g=0;g<d;g++)s.uOc.value[g].copy(A[g].a),s.uOd.value[g].copy(A[g].b);this.city.cullProps(a.x,a.y,a.z,o.x/l,o.z/l,r.far);for(let g of this.city.list){let u=g.userData;if(u.far<1e8){let p=u.sph;u.d=Math.hypot(p.center.x-a.x,p.center.z-a.z)-p.radius,g.visible=u.d<u.far*(u.key==="B"?r.far:1)}}let f=a.y>s.uReflY.value-.1&&a.y<s.uReflY.value+14;if(s.uReflOn.value=0,r.refl&&f){let g=this.rcam,u=s.uReflY.value,p=new k(a.x,2*u-a.y,a.z),E=new k(0,1,0).applyQuaternion(i.quaternion);E.y*=-1;let y=o.clone();y.y*=-1,g.position.copy(p),g.up.copy(E),g.lookAt(p.clone().add(y)),g.near=i.near,g.far=700,g.projectionMatrix.copy(i.projectionMatrix),g.projectionMatrixInverse.copy(i.projectionMatrixInverse),g.updateMatrixWorld(),s.uRVP.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),this.setMat("refl");let _=[];for(let C of this.city.list){let I=C.userData;C.visible&&(I.noRefl||I.key==="B"&&(I.d>34||!r.reflB)||I.key==="P"&&!r.reflB||I.d>r.reflD)&&(C.visible=!1,_.push(C))}for(let C of this.scene.children)if(C.visible&&C.userData.char){let I=C.matrixWorld.elements;Math.hypot(I[12]-a.x,I[14]-a.z)>r.reflC&&(C.visible=!1,_.push(C))}let v=this.rain.mesh.visible;this.rain.mesh.visible=!1,this.sky.river.visible=!1;for(let C of this.noRefl||[])C.visible&&(C.visible=!1,_.push(C));e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,g);for(let C of _)C.visible=!0;this.rain.mesh.visible=v,this.sky.river.visible=!0,this.setMat("main"),s.uReflOn.value=1}let m=this.post.rt.main;if(e.setRenderTarget(m),e.setClearColor(0,1),e.clear(),e.render(this.scene,i),this.view.children.length){let g=this.vcam,u=e.getContext();g.position.copy(i.position),g.quaternion.copy(i.quaternion),g.updateMatrixWorld(),u.depthRange(0,.04),e.render(this.view,g),u.depthRange(0,1)}this.post.run(i,null,this.frame,r.fog),this.stats={draws:e.info.render.calls,tris:e.info.render.triangles}}}});async function gd(n,t,e,i){let s=f=>Cn(e+"assets/"+f,i).then(m=>JSON.parse(new TextDecoder().decode(m))),r=f=>Cn(e+"assets/"+f,i).then(Go),a=async(f,m,g)=>{let u=await Cn(e+"assets/tex/"+f,i),p=await new Promise((E,y)=>t.kt.parse(u,E,y));return p.wrapS=p.wrapT=Ki,p.minFilter=Te,p.magFilter=$t,p.anisotropy=g,p.colorSpace=m?be:ti,p.needsUpdate=!0,p},[o,l,c,h,A,d]=await Promise.all([s("chars.json"),r("chars.bin"),s("anim.json"),r("anim.bin"),a("char_a.ktx2",1,4),a("char_n.ktx2",0,2)]);return new Pc(n,o,l,c,new Int16Array(h),A,d)}var li,Ko,Uc,et,L,dd,RI,DI,fd,Pc,Yo,pd,Wo,Cs=ce(()=>{Mi();Wr();zn();li=54,Ko=96,Uc=li*3,et={mul(n,t,e){let[i,s,r,a]=t,[o,l,c,h]=e;return n[0]=a*o+i*h+s*c-r*l,n[1]=a*l-i*c+s*h+r*o,n[2]=a*c+i*l-s*o+r*h,n[3]=a*h-i*o-s*l-r*c,n},inv(n){return[-n[0],-n[1],-n[2],n[3]]},axis(n,t,e,i){let s=Math.sin(i/2),r=Math.hypot(n,t,e)||1;return[n/r*s,t/r*s,e/r*s,Math.cos(i/2)]},rot(n,t){let[e,i,s,r]=n,[a,o,l]=t,c=2*(i*l-s*o),h=2*(s*a-e*l),A=2*(e*o-i*a);return[a+r*c+i*A-s*h,o+r*h+s*c-e*A,l+r*A+e*h-i*c]},slerp(n,t,e){let s=n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3]*t[3]<0?-1:1,r=[0,1,2,3].map(o=>n[o]*(1-e)+t[o]*s*e),a=Math.hypot(...r)||1;return r.map(o=>o/a)},from(n,t){let e=Math.hypot(...n)||1,i=Math.hypot(...t)||1,s=(n[0]*t[0]+n[1]*t[1]+n[2]*t[2])/e/i;if(s<-.99999)return Math.abs(n[0])<.9*e?et.axis(0,-n[2],n[1],Math.PI):et.axis(n[2],0,-n[0],Math.PI);let r=[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],a=1+s,o=Math.hypot(r[0]/e/i,r[1]/e/i,r[2]/e/i,a);return[r[0]/e/i/o,r[1]/e/i/o,r[2]/e/i/o,a/o]},basis(n,t,e){let i=new se().makeBasis(new k(...n),new k(...t),new k(...e)),s=new ai().setFromRotationMatrix(i);return[s.x,s.y,s.z,s.w]}},L={sub:(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],add:(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],mul:(n,t)=>[n[0]*t,n[1]*t,n[2]*t],dot:(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],cross:(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],len:n=>Math.hypot(...n),norm:n=>{let t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]},lerp:(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]},dd=`
in vec4 nrm; in vec2 tuv; in vec4 bi, bw, mt, ti; uniform sampler2D uBones; uniform float uRow; uniform sampler2D uMd; uniform vec4 uMi[2]; uniform vec4 uMw[2]; uniform float uMs, uPuff;
out vec3 vP, vN, vL; out vec2 vUv; out float vAo, vHv; out vec3 vT; flat out vec4 vM;
void main(){ vec3 p = position.xyz / 8000.; int f = int(pos4.w + .5); if (uMs > 0. && f > 0) for (int k = 0; k < 2; k++) for (int j = 0; j < 4; j++) if (uMw[k][j] != 0.) p += texelFetch(uMd, ivec2(f, int(uMi[k][j])), 0).xyz * uMs * uMw[k][j]; vec3 n = nrm.xyz / 127.; vL = p; int r = int(uRow); mat3x4 m = mat3x4(0.); for (int j = 0; j < 4; j++) { float w = bw[j] / 255.; if (w <= 0.) continue; int b = int(bi[j]) * 3; m[0] += texelFetch(uBones, ivec2(b, r), 0) * w; m[1] += texelFetch(uBones, ivec2(b + 1, r), 0) * w; m[2] += texelFetch(uBones, ivec2(b + 2, r), 0) * w; }
  p += n * uPuff; vec4 q = vec4(p, 1.); vP = vec3(dot(m[0], q), dot(m[1], q), dot(m[2], q)); vN = vec3(dot(m[0].xyz, n), dot(m[1].xyz, n), dot(m[2].xyz, n)); vUv = tuv / 1000.; vAo = nrm.w / 127.; vM = mt; vec3 t = ti.rgb / 255.; vT = t * t * 2.; vHv = ti.a / 255.; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,RI=Re+`
uniform sampler2DArray uCA, uCN; uniform float uTy[80]; uniform float uGen, uChEnv, uReflY; uniform vec4 uFx; uniform vec3 uHiC; uniform vec4 uKL[3]; uniform vec4 uKC[3]; uniform vec3 uTintB; uniform float uGlow;
in vec3 vP, vN, vL; in vec2 vUv; in float vAo, vHv; in vec3 vT; flat in vec4 vM; layout(location=0) out vec4 o;
void main(){
  #ifdef CLIP
    if (vP.y < uReflY + .01) discard;
  #endif
  int L = int(vM.x + .5); float ty = uTy[L], gen = step(vM.x, uGen - .5), metal = vM.y / 255., em = vM.z / 255.; vec3 N = vN / (length(vN) + 1e-9), V = uCam - vP; float dist = length(V); V /= dist; if (dot(N, V) < 0.) N = -N;
  if (uFx.z > 0.) { float d = texture(uNoise, vL.xy * 1.7 + vL.z).r * .6 + texture(uNoise, vL.zy * 5.).g * .4; if (d < uFx.z) discard; em = max(em, 0.); if (d < uFx.z + .035) { o = vec4(vec3(2.5, .5, .15), 1.); return; } }
  vec3 c = texture(uCA, vec3(vUv, vM.x)).rgb; vec4 nr = texture(uCN, vec3(vUv, vM.x)); float rough = nr.b;
  if (ty > 1.5 && ty < 2.5 && vHv <= 0.) { float a = (nr.b - .5) / max(fwidth(nr.b), .02) + .5; if (a < .35) discard; rough = .55; }
  if (vHv > .84) { float s = texture(uNoise, vec2(vUv.x * 7., vUv.y * .3)).r; c = vec3(.55 + .9 * s); rough = .40; }
  else if (vHv > 0.) { float h = (vHv * 255. - 1.) / 200.; float s = texture(uNoise, vUv * vec2(1.3, .10)).r * .5 + texture(uNoise, vUv * vec2(3.1, .22)).g * .5; if (s < .40 + h * .30) discard; c = vec3(1.2) * (.25 + 1.5 * h * s); rough = .5; }
  vec3 alb = c * vT; if (gen > .5) alb = c * vT * (vHv > 0. ? 1. : 1.75); else alb *= uTintB;
  vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vUv), uy = dFdy(vUv); float det = ux.x * uy.y - ux.y * uy.x; vec3 Nw = N;
  #ifndef REFL
  if (abs(det) > 1e-12 && vHv <= 0.) { vec3 T = (dx * uy.y - dy * ux.y) * sign(det); T /= length(T) + 1e-12; T -= N * dot(N, T); T /= length(T) + 1e-9; vec3 B = (dy * ux.x - dx * uy.x) * sign(det); B /= length(B) + 1e-12; vec2 nn = nr.xy * 2. - 1.; nn *= ty > 1.5 && ty < 2.5 ? .4 : 1.; Nw = normalize(T * nn.x + B * nn.y + N * sqrt(max(.1, 1. - dot(nn, nn)))); }
  #endif
  float wet = openSky(vP + vec3(0., .4, 0.)) * uWetC; if (ty < .5) { rough = mix(rough, rough * .55 + .04, wet); alb *= 1. - .25 * wet * (1. - metal); } if (ty > 2.5) rough = .12; rough = clamp(rough, .08, 1.);
  float skin = ty > .5 && ty < 1.5 ? 1. : 0.; vec3 F0 = mix(vec3(skin > .5 ? .028 : .04), alb * 1.15 + .04, metal); float ao = vAo;
  vec3 E = irr(vP, Nw) * ao * 1.08; if (skin > .5) { vec3 e2 = irr(vP, N); E = mix(E, e2 * vec3(1.12, .92, .86) * ao, .45); } vec3 dif = E + uAlarm * .5 * ao, spc = vec3(0.);
  #ifndef REFL
    for (int i = 0; i < 3; i++) { vec3 l = uKL[i].xyz - vP; float d2 = dot(l, l); l /= sqrt(d2); float at = uKL[i].w / (d2 + .6), nl = dot(Nw, l); float w = skin > .5 ? .35 : ty > 1.5 ? .3 : .08; vec3 dl = vec3(sat((nl + w) / (1. + w))); if (skin > .5) dl = mix(dl, pow(dl, vec3(.75, 1.08, 1.18)), .9); float so = mix(ao, 1., .35); dif += uKC[i].rgb * at * dl * so * .75; vec3 H = normalize(l + V); float a = max(rough * rough, .02), nh = sat(dot(Nw, H)), nv = abs(dot(Nw, V)) + .02, k = a * .5; float vis = .25 / ((sat(nl) * (1. - k) + k) * (nv * (1. - k) + k)); spc += min(vec3(10.), uKC[i].rgb * at * sat(nl) * ggx(nh, a) * vis * PI * (F0 + (1. - F0) * pow(1. - sat(dot(V, H)), 5.)) * (skin > .5 ? 1.2 : 1.)) * so; }
    dynLights(vP, Nw, V, rough, F0, dif, spc); float nv = sat(dot(Nw, V)); vec2 ab = envBRDF(rough, nv); float so = sat(pow(nv + ao, 1.6) - 1. + ao); vec3 R = reflect(-V, Nw); vec3 lv, dd; vol(vP, lv, dd); vec3 ev = env(R, rough, uChEnv); float lr = dot(lv, vec3(.33)); ev *= mix(1., clamp(lr * 6., .35, 1.6), .5); spc += ev * (F0 * ab.x + ab.y) * so;
    if (skin > .5 || ty > 1.5 && ty < 2.5) spc += lv * pow(1. - nv, 4.) * .35 * ao;
  #endif
  vec3 r = alb * (1. - metal * .9) * dif + spc; r += vT * em * (gen > .5 ? 3.2 : 1.6) * uGlow; if (ty > 2.5) r += vT * vec3(1.6, .16, .06) * uGlow * em * .8;
  r += uFx.x * vec3(1.2, .9, .8) * .35 + uHiC * (.10 + .9 * pow(1. - sat(dot(N, V)), 2.2));
  if (uFx.y > 0.) { float sl = .55 + .45 * sin(vP.y * 420. - uTime * 9.), gl = step(.985, hash2(vec2(floor(vP.y * 60.), floor(uTime * 14.)))); float lum = dot(alb * (dif * .25 + .8) + spc * .3 + vT * em, vec3(.35, .5, .15)); r = vec3(1., .13, .07) * (lum * 1.5 + pow(1. - sat(dot(N, V)), 2.) * .9 + .03) * sl * uFx.y + gl * vec3(.8, .2, .1) * uFx.y; }
  o = vec4(clamp(r, 0., 80.), 1.); }`,DI=Re+"uniform vec3 uHiC; in vec3 vP, vN, vL; in vec2 vUv; in float vAo, vHv; in vec3 vT; flat in vec4 vM; layout(location=0) out vec4 o; void main(){ vec3 V = normalize(uCam - vP); float f = pow(1. - abs(dot(normalize(vN), V)), 1.6); float s = .7 + .3 * sin(vP.y * 160. - uTime * 6.); o = vec4(uHiC * (.12 + f * .9) * s, 0.); }",fd=n=>dd.replace("void main(){ vec3 p = position.xyz / 8000.; int f = int(pos4.w + .5);","in vec4 pos4; void main(){ vec3 p = pos4.xyz / 8000.; int f = int(pos4.w + .5);");Pc=class{constructor(t,e,i,s,r,a,o){this.E=t,this.J=e,this.par=s.par,this.bones=s.bones,this.bi=Object.fromEntries(s.bones.map((h,A)=>[h,A])),this.clips={};for(let h of s.clips)this.clips[h.n]={...h,d:r,len:(h.f-1)/h.r,st:4+li*4};this.restQ=s.rest.q,this.T={},this.rows=[],this.free=Array.from({length:Ko},(h,A)=>Ko-1-A),this.data=new Float32Array(Uc*Ko*4),this.tex=new yi(this.data,Uc,Ko,xe,Fe),this.tex.needsUpdate=!0;let l=new Float32Array(80);e.types.forEach((h,A)=>l[A]=h),this.U={...t.U,uBones:{value:this.tex},uCA:{value:a},uCN:{value:o},uTy:{value:l},uGen:{value:e.gen},uWetC:{value:1}};let c=new yi(new Uint8Array(4),1,1);c.needsUpdate=!0,this.nomd=c,this.rigs=new Set;for(let h in e.ch){let A=e.ch[h],d=new Me,f=(u,p,E)=>new ne(new u(i,p,A.nv*E),E);d.setAttribute("pos4",f(Int16Array,A.pos,4)),d.setAttribute("position",d.attributes.pos4),d.setAttribute("nrm",f(Int8Array,A.nrm,4)),d.setAttribute("tuv",f(Int16Array,A.uv,2)),d.setAttribute("bi",f(Uint8Array,A.bi,4)),d.setAttribute("bw",f(Uint8Array,A.bw,4)),d.setAttribute("mt",f(Uint8Array,A.m,4)),d.setAttribute("ti",f(Uint8Array,A.t,4)),d.setIndex(new ne(new Uint16Array(i,A.idx,A.ni),1));let m=null;A.mn&&(m=new yi(new Int8Array(i,A.md,A.mn*A.mk*4),A.mn,A.mk,xe,Gr),m.internalFormat="RGBA8_SNORM",m.minFilter=m.magFilter=jt,m.needsUpdate=!0);let g=this.T[h]={n:h,g:d,md:m,ms:(A.ms||0)*1,c:A};if(A.p){g.p=A.p,g.r=A.r,g.off=A.p.map((u,p)=>this.par[p]<0?u:et.rot(et.inv(A.r[this.par[p]]),L.sub(u,A.p[this.par[p]]))),g.grip={};for(let u of"LR"){let p=R=>A.p[this.bi[u+" "+R]],E=p("Hand"),y=L.norm(L.sub(p("Finger2"),E)),_=L.sub(p("Finger1"),p("Finger4")),v=L.norm(L.sub(_,L.mul(y,L.dot(_,y)))),C=L.norm(L.cross(y,v)),I=L.sub(p("Finger0"),E);L.dot(C,[u==="L"?-1:1,0,0])<0&&(C=L.mul(C,-1));let x=L.cross(v,y),D=A.r[this.bi[u+" Hand"]],S=L.add(L.add(E,L.mul(y,.088)),L.mul(C,.032));g.grip[u]={q:et.mul([],et.inv(D),et.basis(x,v,y)),p:et.rot(et.inv(D),L.sub(S,E))}}}}}mats(t){let e={...this.U,uRow:{value:0},uMd:{value:t.md||this.nomd},uMi:{value:[new zt,new zt]},uMw:{value:[new zt,new zt]},uMs:{value:t.md?t.ms:0},uPuff:{value:0},uFx:{value:new zt},uHiC:{value:new k},uChEnv:{value:0},uKL:{value:[0,1,2].map(()=>new zt(0,5,0,0))},uKC:{value:[0,1,2].map(()=>new zt)},uTintB:{value:new k(1,1,1)},uGlow:{value:1}},i=s=>new re({glslVersion:Oe,vertexShader:fd(),fragmentShader:RI.replace("uniform float uGen,","uniform float uWetC; uniform float uGen,"),defines:s,uniforms:e,side:ve});return{u:e,M:{main:i({}),refl:i({REFL:1,CLIP:1}),probe:i({REFL:1})}}}mesh(t){let e=this.T[t],{u:i,M:s}=this.mats(e),r=new Xt(e.g,s.main);r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1,r.userData={M:s,dyn:1,key:"C",char:1};let a=this.free.pop();return i.uRow.value=a,this.E.scene.add(r),this.E.swap.push(r),{m:r,u:i,row:a,t:e,xray:null}}xray(t){if(t.xray)return t.xray;let e=new Xt(t.m.geometry,new re({glslVersion:Oe,vertexShader:fd(),fragmentShader:DI,uniforms:t.u,depthTest:!1,depthWrite:!1,transparent:!0,blending:xi,blendSrc:si,blendDst:si}));return e.frustumCulled=!1,e.renderOrder=8,e.visible=!1,this.E.scene.add(e),(this.E.noRefl||=[]).push(e),t.xray=e}drop(t){this.E.scene.remove(t.m),t.xray&&(this.E.scene.remove(t.xray),this.E.noRefl.splice(this.E.noRefl.indexOf(t.xray),1));let e=this.E.swap.indexOf(t.m);e>=0&&this.E.swap.splice(e,1),this.free.push(t.row);for(let i in t.m.userData.M)t.m.userData.M[i].dispose()}setMat(t,e,i,s,r){let[a,o,l,c]=i,h=this.data,A=(t*Uc+e*3)*4;h[A]=(1-2*(o*o+l*l))*r,h[A+1]=2*(a*o-c*l)*r,h[A+2]=2*(a*l+c*o)*r,h[A+3]=s[0],h[A+4]=2*(a*o+c*l)*r,h[A+5]=(1-2*(a*a+l*l))*r,h[A+6]=2*(o*l-c*a)*r,h[A+7]=s[1],h[A+8]=2*(a*l-c*o)*r,h[A+9]=2*(o*l+c*a)*r,h[A+10]=(1-2*(a*a+o*o))*r,h[A+11]=s[2]}keyLights(t,e,i){let s=this.E.city.J.lights,r=[];for(let a of s){let o=a[1]-e[0],l=a[2]-e[1]-1.3,c=a[3]-e[2],h=o*o+l*l+c*c;if(h>130)continue;let A=a[7]/(h+1);if(a[0]!=="point"){let d=Math.sqrt(h)||1,f=-(o*a[8]+l*a[9]+c*a[10])/d;if(f<(a[0]==="spot"?Math.cos(a[11]*.0174)*.9:0))continue;A*=a[0]==="area"?f:1}r.push([A,a])}r.sort((a,o)=>o[0]-a[0]);for(let a=0;a<3;a++){let o=r[a],l=t.uKL.value[a],c=t.uKC.value[a],h=Math.min(1,i);if(o){let A=o[1],d=A[7]/(A[0]==="area"?9.87:(A[0]==="spot",39.5));l.x+=(A[1]-l.x)*h,l.y+=(A[2]-l.y)*h,l.z+=(A[3]-l.z)*h,l.w+=(d-l.w)*h,c.x+=(A[4]-c.x)*h,c.y+=(A[5]-c.y)*h,c.z+=(A[6]-c.z)*h}else l.w*=1-h}}flush(){this.tex.needsUpdate=!0}},Yo=new Float32Array(li),pd=new Float32Array(li),Wo=class{constructor(t,e,i={}){this.K=t,this.o=t.mesh(e),this.t=this.o.t,this.u=this.o.u,this.s=i.scale||1,this.p=[0,0,0],this.yaw=0,this.q=new Float32Array(li*4),this.root=[0,.9,0],this.R=Array.from({length:li},()=>[0,0,0,1]),this.P=Array.from({length:li},()=>[0,0,0]),this.base=[],this.act=null,this.hitT=null,this.att=[],this.face={},this.blink=1+Math.random()*3,this.bk=0,this.look=null,this.lk=[0,0],this.lean=0,this.pitch=0,this.tw=0,this.vis=!0,this.kt=9,t.rigs.add(this),this.play(i.anim||"idle",{fade:0}),Yo[2]===0&&t.bones.forEach((s,r)=>{Yo[r]=s==="Pelvis"||/Thigh|Calf|Foot|Toe/.test(s)?0:s==="Spine"?.5:1,pd[r]=/^R /.test(s)&&!/Thigh|Calf|Foot|Toe/.test(s)?1:0})}play(t,{fade:e=.22,speed:i=1,t:s=null,sync:r=!1}={}){let a=this.K.clips[t];if(!a)throw new Error("\uB3D9\uC791 \uC5C6\uC74C "+t);let o=this.base[this.base.length-1];if(o&&o.c===a)return o.sp=i,o;let l={c:a,t:s??(r&&o?o.t/o.c.len*a.len:a.l?Math.random()*a.len:0),sp:i,w:e?0:1,f:e};return this.base.push(l),e||(this.base=[l]),this.base.length>4&&this.base.shift(),l}action(t,{fade:e=.1,out:i=.18,speed:s=1,mask:r="full",from:a=0,to:o=null,hold:l=!1,loop:c=!1}={}){let h=this.K.clips[t];if(!h)throw new Error("\uB3D9\uC791 \uC5C6\uC74C "+t);return this.prev=this.act&&this.act.w>.05?{...this.act,f0:this.act.w}:null,this.act={c:h,n:t,t:a,sp:s,w:this.prev?1:0,x:this.prev?0:1,f:e,out:i,mask:r,to:o??h.len,hold:l,loop:c,done:!1},this.act}stop(t=.15){this.act&&(this.act.out=t,this.act.done=!0,this.act.hold=!1)}flinch(t=1){this.hitT={t:0,k:t,a:Math.random()<.5?"hit_a":"hit_b"}}sample(t,e,i,s,r,a){t.l?(e%=t.len,e<0&&(e+=t.len)):e=Math.min(Math.max(e,0),t.len);let o=e*t.r,l=Math.min(t.f-1,Math.floor(o)),c=Math.min(t.f-1,l+1),h=o-l,A=t.d,d=t.o+l*t.st,f=t.o+c*t.st,m=(this.t.p?this.t.p[0][1]:.895)/t.h/4096,g=r?s*0:s;for(let u=0;u<3;u++){let p=(A[d+u]*(1-h)+A[f+u]*h)*m;this.rt[u]=a?p:this.rt[u]*(1-g)+p*g}for(let u=0;u<li;u++){let p=r?r[u]*s:s;if(p<=0&&!a)continue;let E=d+4+u*4,y=f+4+u*4,_=A[E]*(1-h),v=A[E+1]*(1-h),C=A[E+2]*(1-h),I=A[E+3]*(1-h),x=A[E]*A[y]+A[E+1]*A[y+1]+A[E+2]*A[y+2]+A[E+3]*A[y+3]<0?-h:h;_+=A[y]*x,v+=A[y+1]*x,C+=A[y+2]*x,I+=A[y+3]*x;let D=1/(Math.hypot(_,v,C,I)||1);_*=D,v*=D,C*=D,I*=D;let S=u*4;if(a)i[S]=_,i[S+1]=v,i[S+2]=C,i[S+3]=I;else{let R=i[S]*_+i[S+1]*v+i[S+2]*C+i[S+3]*I<0?-p:p,w=1-p,b=i[S]*w+_*R,Q=i[S+1]*w+v*R,F=i[S+2]*w+C*R,H=i[S+3]*w+I*R,U=1/(Math.hypot(b,Q,F,H)||1);i[S]=b*U,i[S+1]=Q*U,i[S+2]=F*U,i[S+3]=H*U}}}update(t){let e=this.K,i=this.base;this.rt=this.root;for(let o=0;o<i.length;o++){let l=i[o];l.t+=t*l.sp,l.w=l.f?Math.min(1,l.w+t/l.f):1}let s=i[i.length-1];s.w>=1&&i.length>1&&(this.base=[s]),this.base.forEach((o,l)=>this.sample(o.c,o.t,this.q,l?o.w*o.w*(3-2*o.w):1,null,l===0));let r={full:null,upper:Yo,armR:pd};this.prev&&(this.prev.t+=t*this.prev.sp);let a=this.act;if(a&&(a.t+=t*a.sp,a.loop&&a.t>a.to&&(a.t-=a.to),!a.loop&&a.t>=a.to&&!a.hold&&(a.done=!0),a.done?a.w-=t/a.out:a.x?a.w=Math.min(1,a.w+t/a.f):a.m=Math.min(1,(a.m||0)+t/a.f),this.prev&&!a.x?(this.sample(this.prev.c,this.prev.t,this.q,this.prev.f0,r[this.prev.mask]),this.sample(a.c,Math.min(a.t,a.to),this.q,(a.m||0)*Math.max(0,a.w),r[a.mask]),a.m>=1&&(this.prev=null)):a.w>0&&this.sample(a.c,Math.min(a.t,a.to),this.q,a.w*a.w*(3-2*a.w),r[a.mask]),a.w<=0&&a.done&&(this.act=null)),this.hitT){let o=this.hitT,l=e.clips[o.a];o.t+=t;let c=Math.max(0,1-o.t/.42)*o.k*.8;c<=0?this.hitT=null:this.sample(l,o.t*1.1,this.q,c,Yo)}this.solve(t)}solve(t){let e=this.K,i=this.t,s=this.s,r=et.axis(0,1,0,this.yaw),a=this.R,o=this.P,l=e.bi,c=this.q;this.tilt&&et.mul(r,r,this.tilt);let h=L.mul(this.root,s);o[0]=L.add(this.p,et.rot(r,h));let A=[0,0,0,0],d=this.upd||0;if(this.look){let g=o[l.Head]||this.p,u=L.sub(this.look,g),p=et.rot(et.inv(r),u),E=Math.atan2(p[0],p[2]),y=Math.atan2(p[1],Math.hypot(p[0],p[2])),_=Math.min(1,t*5),v=Math.abs(E)<1.9;this.lk[0]+=((v?Math.max(-1.05,Math.min(1.05,E)):0)-this.lk[0])*_,this.lk[1]+=((v?Math.max(-.45,Math.min(.4,y)):0)-this.lk[1])*_}else this.lk[0]*=Math.max(0,1-t*4),this.lk[1]*=Math.max(0,1-t*4);let f=g=>et.axis(...et.rot(r,[0,1,0]),g),m=g=>et.axis(...et.rot(r,[1,0,0]),-g);for(let g=0;g<li;g++){let u=e.par[g],p=g*4;if(A[0]=c[p],A[1]=c[p+1],A[2]=c[p+2],A[3]=c[p+3],u<0)et.mul(a[g],r,A);else{et.mul(a[g],a[u],A);let E=i.off[g],y=et.rot(a[u],[E[0]*s,E[1]*s,E[2]*s]);o[g][0]=o[u][0]+y[0],o[g][1]=o[u][1]+y[1],o[g][2]=o[u][2]+y[2]}g>=1&&g<=3&&(this.pitch||this.tw)&&(a[g]=et.mul([],et.mul([],f(this.tw/3),m(this.pitch/3)),a[g])),(g===4||g===5)&&Math.abs(this.lk[0])+Math.abs(this.lk[1])>.004&&(a[g]=et.mul([],et.mul([],f(this.lk[0]*.5),m(this.lk[1]*.5)),a[g]))}this.fix&&this.fix(this),this.o.m.matrixWorld.setPosition(o[0][0],o[0][1],o[0][2]);for(let g of this.att)g.m.m.matrixWorld.setPosition(o[0][0],o[0][1],o[0][2]);for(let g=0;g<li;g++)this.pal(g);for(let g of this.att){let u=i.grip[g.h],p=l[g.h+" Hand"],E=a[p],y=L.add(o[p],et.rot(E,L.mul(u.p,s)));g.q=et.mul([],E,u.q),g.r&&(g.q=et.mul([],g.q,g.r)),g.p=g.o?L.add(y,et.rot(g.q,g.o)):y,e.setMat(g.m.row,0,g.q,g.p,g.s||1),g.m.u.uChEnv.value=this.u.uChEnv.value,g.m.u.uKL.value=this.u.uKL.value,g.m.u.uKC.value=this.u.uKC.value,g.m.u.uHiC.value.copy(this.u.uHiC.value),g.m.u.uFx.value.y=this.u.uFx.value.y,g.m.u.uFx.value.z=this.u.uFx.value.z}this.faceUp(t),this.kt+=t,(this.kt>.3||t===0)&&(e.keyLights(this.u,this.p,this.kt>5?1:.5),this.u.uChEnv.value=ur(this.p[0],this.p[1],this.p[2]),this.kt=0)}chain(t,e){let i=this.K,s=this.t,r=this.s,a=this.q,o=[0,0,0,0];for(let l=t;l<t+e;l++){let c=i.par[l],h=l*4,A=s.off[l],d=et.rot(this.R[c],[A[0]*r,A[1]*r,A[2]*r]);o[0]=a[h],o[1]=a[h+1],o[2]=a[h+2],o[3]=a[h+3],this.P[l]=L.add(this.P[c],d),et.mul(this.R[l],this.R[c],o)}}ik(t,e,i,s=null,r=1){let a=this.K.bi,o=a[t+" UpperArm"],l=o+1,c=o+2,h=this.P,A=this.R,d=h[o],f=L.len(L.sub(h[l],d)),m=L.len(L.sub(h[c],h[l])),g=L.lerp(h[c],e,r),u=L.sub(g,d),p=L.len(u),E=(f+m)*.999;p>E&&(u=L.mul(u,E/p),p=E);let y=L.norm(u),_=L.sub(i,L.mul(y,L.dot(i,y)));_=L.norm(_);let v=Math.max(-1,Math.min(1,(f*f+p*p-m*m)/(2*f*p))),C=L.add(d,L.add(L.mul(y,f*v),L.mul(_,f*Math.sqrt(1-v*v)))),I=L.add(d,L.mul(y,p)),x=et.from(L.sub(h[l],d),L.sub(C,d)),D=et.mul([],x,A[o]),S=et.rot(x,L.sub(h[c],h[l])),R=et.from(S,L.sub(I,C));A[o]=D;let w=et.mul([],R,et.mul([],x,A[l])),b=et.mul([],R,et.mul([],x,A[c]));A[l]=w,h[l]=C,h[c]=I,A[c]=s?r<1?et.slerp(b,s,r):s:b,this.chain(c+1,15)}pal(t){let e=this.t,i=e.r[t],s=e.p[t],r=et.mul([],this.R[t],[-i[0],-i[1],-i[2],i[3]]),a=et.rot(r,[s[0]*this.s,s[1]*this.s,s[2]*this.s]);this.K.setMat(this.o.row,t,r,[this.P[t][0]-a[0],this.P[t][1]-a[1],this.P[t][2]-a[2]],this.s)}faceUp(t){if(!this.t.md)return;this.blink-=t,this.blink<0&&(this.bk=.16,this.blink=1.6+Math.random()*4);let e=0;this.bk>0&&(this.bk-=t,e=Math.sin(Math.min(1,this.bk/.16)*Math.PI));let i={...this.face};i[14]=Math.max(i[14]||0,e),i[15]=Math.max(i[15]||0,e);let s=Object.entries(i).filter(o=>Math.abs(o[1])>.01).sort((o,l)=>Math.abs(l[1])-Math.abs(o[1])).slice(0,8),r=this.u.uMi.value,a=this.u.uMw.value;for(let o=0;o<8;o++){let l=o>>2,c="xyzw"[o&3];r[l][c]=s[o]?+s[o][0]:0,a[l][c]=s[o]?s[o][1]:0}}attach(t,e="R",i={}){let s=this.K.mesh(t),r={m:s,h:e,n:t,...i};return this.att.push(r),r}detach(t){let e=this.att.findIndex(i=>i.n===t);e>=0&&(this.K.drop(this.att[e].m),this.att.splice(e,1))}show(t){if(this.vis!==t){this.vis=t,this.o.m.visible=t;for(let e of this.att)e.m.m.visible=t;!t&&this.o.xray&&(this.o.xray.visible=!1)}}bone(t){return this.P[this.K.bi[t]]}dispose(){if(!this.dead){this.dead=!0;for(let t of this.att)this.K.drop(t.m);this.att=[],this.K.drop(this.o),this.K.rigs.delete(this)}}}});var Vn,qo=ce(()=>{Vn={p1:["\uC7A5\uBE44","\uC790\uB8E1! \uC5B4\uB514 \uAC00\uB294 \uAC70\uC57C. \uD615\uB2D8\uC740 \uBC8C\uC368 \uB2E4\uB9AC\uB97C \uAC74\uB11C\uC5B4.",3.19],p2:["\uC870\uC6B4","\uBBF8\uBD80\uC778\uACFC \uC544\uB450 \uACF5\uC790\uAC00 \uC544\uC9C1 \uC548\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uC81C\uAC00 \uCC3E\uC544\uC624\uACA0\uC2B5\uB2C8\uB2E4.",4.2],p3:["\uC7A5\uBE44","\uC704\uAD70\uC774 \uC624\uCC9C\uC774\uC57C. \uD63C\uC790 \uB4E4\uC5B4\uAC00\uC11C \uC5B4\uCA4C\uB824\uACE0.",2.24],p4a:["\uC870\uC6B4","\uB3CC\uC544\uC62C \uB54C\uAE4C\uC9C0 \uB2E4\uB9AC\uB97C \uC9C0\uCF1C \uC8FC\uC2ED\uC2DC\uC624.",1.87],p5a:["\uC7A5\uBE44","\uC88B\uC544. \uC774 \uB2E4\uB9AC\uB294 \uB0B4\uAC00 \uC9C0\uD0A8\uB2E4. \uB300\uC2E0 \uC624\uB798\uB294 \uBABB \uBC84\uD168.",2.79],p4b:["\uC870\uC6B4","\uD63C\uC790 \uAC00\uC57C \uB208\uC5D0 \uB35C \uB755\uB2C8\uB2E4.",1.43],p5b:["\uC7A5\uBE44","\uADF8\uAC74 \uB9DE\uB294 \uB9D0\uC774\uB124. \uADF8\uB798\uB3C4 \uC870\uC2EC\uD574.",1.89],p6:["\uC7A5\uBE44","\uC2DC\uC7A5 \uCABD\uC5D0\uC11C \uAC04\uC639\uC744 \uBD24\uB2E4\uB294 \uC0AC\uB78C\uC774 \uC788\uC5B4. \uBA3C\uC800 \uCC3E\uC544\uAC00 \uBD10.",3.12],p7:["\uC7A5\uBE44","\uADF8 \uCC3D \uB9D0\uC774\uC57C, \uC544\uB07C\uC9C0 \uB9D0\uACE0 \uC368. \uB2E4\uC2DC \uAC08\uBA74 \uB418\uB2C8\uAE4C.",2.74],t1:["\uC704\uBCD1","\uD1B5\uD589\uC99D\uC774 \uC5C6\uC73C\uBA74 \uC5EC\uAE30\uC11C \uBABB \uB098\uAC04\uB2E4.",1.66],t2:["\uC2DC\uBBFC","\uC544\uC774\uAC00 \uC57D\uC774 \uD544\uC694\uD574\uC694. \uC81C\uBC1C \uBCF4\uB0B4 \uC8FC\uC138\uC694.",2.19],t3:["\uC704\uBCD1","\uAC70\uAE30 \uB108, \uCC3D \uB0B4\uB824\uB194!",1.01],t4:["\uC2DC\uBBFC","\uACE0\uB9D9\uC2B5\uB2C8\uB2E4. \uC2DC\uC7A5 \uC548\uCABD\uC5D0 \uAC04\uC639 \uC5B4\uB978\uC774 \uACC4\uC138\uC694. \uB9CE\uC774 \uB2E4\uCE58\uC168\uC5B4\uC694.",3.99],j1:["\uAC04\uC639","\uC790\uB8E1\uC778\uAC00. \uC5EC\uAE30\uAE4C\uC9C0 \uB4E4\uC5B4\uC654\uAD70.",1.97],j2:["\uC870\uC6B4","\uB2E4\uCE58\uC168\uC2B5\uB2C8\uAE4C. \uBD80\uC778\uC740 \uC5B4\uB514 \uACC4\uC2ED\uB2C8\uAE4C?",2.15],j3:["\uAC04\uC639","\uC5B4\uAE68\uC5D0 \uD55C \uBC1C \uB9DE\uC558\uB124. \uBD80\uC778\uC740 \uC544\uB450\uB97C \uC548\uACE0 \uB0A8\uCABD\uC73C\uB85C \uAC14\uC5B4. \uC61B \uC0AC\uB2F9 \uCABD\uC77C \uAC70\uC57C.",5.93],j4:["\uAC04\uC639","\uACE8\uBAA9 \uB05D\uC5D0 \uC704\uAD70 \uAC80\uBB38\uC18C\uAC00 \uC788\uB124. \uBBF8\uCD95\uB3C4 \uAC70\uAE30 \uC7A1\uD600 \uC788\uC5B4.",4.03],j5a:["\uC870\uC6B4","\uC774 \uC57D\uC744 \uC4F0\uC2ED\uC2DC\uC624. \uC800\uB294 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4.",2.21],j6a:["\uAC04\uC639","\uACE0\uB9D9\uB124. \uD53C\uAC00 \uBA4E\uC73C\uBA74 \uB098\uB3C4 \uC0AC\uB78C\uC744 \uBAA8\uC544 \uBCF4\uC9C0.",3.17],j5b:["\uC870\uC6B4","\uBA3C\uC800 \uAC00 \uBCF4\uACA0\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30 \uC228\uC5B4 \uACC4\uC2ED\uC2DC\uC624.",2.43],j6b:["\uAC04\uC639","\uADF8\uB798, \uC5B4\uC11C \uAC00\uAC8C. \uB098\uB294 \uAC71\uC815 \uB9D0\uACE0.",2.38],j7:["\uAC04\uC639","\uAC74\uB108\uD3B8 \uC2DC\uC220\uC18C\uC5D0 \uD654\uD0C0 \uC120\uC0DD\uC774 \uC788\uB124. \uB4E4\uB800\uB2E4 \uAC00\uAC8C. \uC804\uC220\uB9DD\uC774 \uC788\uC73C\uBA74 \uC800\uB188\uB4E4 \uC7A5\uBE44\uB97C \uB04C \uC218 \uC788\uC5B4.",6.88],h1:["\uD654\uD0C0","\uC870\uC6B4\uC774\uAD6C\uBA3C. \uAC70\uAE30 \uC549\uAC8C. \uB208 \uD55C\uCABD\uB9CC \uBE4C\uB9AC\uBA74 \uB418\uB124.",4.05],h2:["\uC870\uC6B4","\uC624\uB798 \uAC78\uB9BD\uB2C8\uAE4C?",.91],h3:["\uD654\uD0C0","\uAE08\uBC29\uC774\uC57C. \uC790, \uC804\uC220\uB9DD\uC744 \uC5F0\uACB0\uD588\uB124. \uC801\uC758 \uC7A5\uBE44\uAC00 \uBCF4\uC77C \uAC78\uC138.",4.75],h4:["\uD654\uD0C0","\uAC12\uC740 \uB410\uB124. \uC544\uC774\uB098 \uBB34\uC0AC\uD788 \uB370\uB824\uC624\uAC8C.",2.49],h5:["\uD654\uD0C0","\uD544\uC694\uD55C \uAC8C \uC788\uC73C\uBA74 \uACE0\uB974\uAC8C. \uC7AC\uB8CC\uAC12\uB9CC \uBC1B\uC9C0.",2.86],h6:["\uD654\uD0C0","\uBAB8\uC774 \uB9CE\uC774 \uC0C1\uD588\uAD6C\uBA3C. \uBB34\uB9AC\uD558\uC9C0 \uB9D0\uAC8C.",2.71],c1:["\uBC29\uC1A1","\uB2F9\uC591 \uC9C0\uAD6C\uB294 \uBD09\uC1C4\uB418\uC5C8\uB2E4. \uD1B5\uD589\uC99D\uC774 \uC5C6\uB294 \uC790\uB294 \uBAA8\uB450 \uAD6C\uAE08\uD55C\uB2E4.",5.01],c2:["\uC870\uC6B4","\uC815\uBA74\uC740 \uB137. \uC9C0\uBD95\uC73C\uB85C \uAC00\uAC70\uB098, \uC804\uC220\uB9DD\uC73C\uB85C \uC7A5\uBE44\uB97C \uB044\uACE0 \uC9C0\uB098\uAC08 \uC218 \uC788\uACA0\uB2E4.",4.9],c3:["\uBBF8\uCD95","\uC790\uB8E1 \uC7A5\uAD70! \uC774\uCABD\uC785\uB2C8\uB2E4. \uBB38\uC740 \uC800 \uB2E8\uB9D0\uAE30\uB85C \uC5F4\uB9BD\uB2C8\uB2E4.",4.07],c4:["\uBBF8\uCD95","\uACE0\uB9D9\uC2B5\uB2C8\uB2E4. \uBD80\uC778\uAED8\uC11C\uB294 \uC0AC\uB2F9\uC5D0 \uC228\uC5B4 \uACC4\uC2ED\uB2C8\uB2E4. \uB2E4\uB9AC\uB97C \uB2E4\uCE58\uC168\uC5B4\uC694.",4.47],c5a:["\uC870\uC6B4","\uBD81\uCABD \uC2DC\uC7A5\uC73C\uB85C \uAC00\uC2ED\uC2DC\uC624. \uAE38\uC740 \uCE58\uC6CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",2.9],c6a:["\uBBF8\uCD95","\uC54C\uACA0\uC2B5\uB2C8\uB2E4. \uAC04\uC639 \uC5B4\uB978\uC744 \uCC3E\uC544\uC11C \uAC19\uC774 \uC6C0\uC9C1\uC774\uACA0\uC2B5\uB2C8\uB2E4.",3.58],c5b:["\uC870\uC6B4","\uC704\uAD70\uC5D0 \uB300\uD574 \uC544\uB294 \uAC83\uC774 \uC788\uC2B5\uB2C8\uAE4C?",1.65],c6b:["\uBBF8\uCD95","\uCC3D\uACE0 \uC554\uD638\uB97C \uC555\uB2C8\uB2E4. \uC774\uAC78 \uAC00\uC838\uAC00\uC138\uC694. \uC804\uB3C4 \uC870\uAE08 \uC788\uC2B5\uB2C8\uB2E4.",3.94],c7:["\uBBF8\uCD95","\uAD11\uC7A5\uC5D0\uB294 \uD558\uD6C4\uC740\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2B9\uC0C1\uC758 \uAC80\uC744 \uB9E1\uC740 \uC790\uC608\uC694. \uC870\uC2EC\uD558\uC138\uC694.",4.53],x1:["\uD558\uD6C4\uC740","\uAC70\uAE30 \uC11C\uB77C. \uC0C1\uC0B0\uC758 \uC870\uC6B4\uC774 \uB108\uB0D0.",1.98],x2:["\uD558\uD6C4\uC740","\uC2B9\uC0C1\uC758 \uAC80\uC744 \uB9E1\uC740 \uD558\uD6C4\uC740\uC774\uB2E4. \uC774 \uAC80\uC740 \uCCA0\uD310\uB3C4 \uBCA4\uB2E4.",3.8],x3:["\uC870\uC6B4","\uBE44\uCF1C\uB77C. \uB108\uC640 \uC2F8\uC6B8 \uC2DC\uAC04\uC774 \uC5C6\uB2E4.",1.97],x4:["\uD558\uD6C4\uC740","\uC81C\uBC95\uC774\uAD6C\uB098. \uADF8\uB7EC\uBA74 \uC774 \uAC80\uC73C\uB85C \uC0C1\uB300\uD574 \uC8FC\uC9C0.",2.76],x5:["\uD558\uD6C4\uC740","\uC84C\uB2E4. \uC2B9\uC0C1\uAED8\uC11C \uB9E1\uAE30\uC2E0 \uAC80\uC778\uB370.",2.19],x6a:["\uC870\uC6B4","\uAC80\uB9CC \uB450\uACE0 \uAC00\uB77C. \uB4A4\uCAD3\uC9C0 \uC54A\uACA0\uB2E4.",2.07],x7a:["\uD558\uD6C4\uC740","\uC774 \uBE5A\uC740 \uAE30\uC5B5\uD574 \uB450\uACA0\uB2E4.",1.28],x6b:["\uC870\uC6B4","\uAC11\uC637\uB3C4 \uBC97\uC5B4\uB77C. \uB2E4\uC2DC\uB294 \uC774 \uAD6C\uC5ED\uC5D0 \uC11C\uC9C0 \uB9C8\uB77C.",2.84],x7b:["\uD558\uD6C4\uC740","\uC54C\uC558\uB2E4. \uAC00\uACA0\uB2E4.",1.01],x8:["\uC870\uC6B4","\uCCAD\uAC15\uAC80. \uC774 \uAC80\uC774\uBA74 \uBC29\uD328\uB3C4 \uBCA8 \uC218 \uC788\uACA0\uB2E4.",2.92],s1:["\uC704\uBCD1","\uC774 \uADFC\uCC98\uC5D0 \uC228\uC5C8\uC744 \uAC70\uB2E4. \uC6B0\uBB3C \uC548\uAE4C\uC9C0 \uB4A4\uC838\uB77C.",2.79],s2:["\uBBF8\uBD80\uC778","\uC790\uB8E1 \uC7A5\uAD70. \uC640 \uC8FC\uC168\uAD70\uC694.",1.95],s3:["\uC870\uC6B4","\uB2A6\uC5B4\uC11C \uC8C4\uC1A1\uD569\uB2C8\uB2E4. \uBAA8\uC2DC\uACE0 \uB098\uAC00\uACA0\uC2B5\uB2C8\uB2E4.",2.44],s4:["\uBBF8\uBD80\uC778","\uC800\uB294 \uB2E4\uB9AC\uB97C \uB2E4\uCCD0\uC11C \uAC77\uC9C0 \uBABB\uD569\uB2C8\uB2E4. \uC544\uB450\uB97C \uB370\uB824\uAC00 \uC8FC\uC138\uC694.",4.27],s5a:["\uC870\uC6B4","\uC5C5\uACE0\uC11C\uB77C\uB3C4 \uBAA8\uC2DC\uACA0\uC2B5\uB2C8\uB2E4.",1.31],s6a:["\uBBF8\uBD80\uC778","\uC800\uB97C \uC5C5\uC73C\uBA74 \uCC3D\uC744 \uC4F8 \uC218 \uC5C6\uC5B4\uC694. \uADF8\uB7EC\uBA74 \uC14B \uB2E4 \uB098\uAC00\uC9C0 \uBABB\uD569\uB2C8\uB2E4.",4.86],s5b:["\uC870\uC6B4","\uACF5\uC790\uB294 \uC81C\uAC00 \uC9C0\uD0A4\uACA0\uC2B5\uB2C8\uB2E4. \uBD80\uC778\uB3C4 \uD568\uAED8 \uAC00\uC154\uC57C \uD569\uB2C8\uB2E4.",3.46],s6b:["\uBBF8\uBD80\uC778","\uB9C8\uC74C\uC740 \uC54C\uC544\uC694. \uD558\uC9C0\uB9CC \uC81C\uAC00 \uC788\uC73C\uBA74 \uB2A6\uC5B4\uC9D1\uB2C8\uB2E4.",3.3],s7:["\uBBF8\uBD80\uC778","\uBCF4\uD638 \uC7A5\uCE58 \uC548\uC5D0 \uC788\uC73C\uBA74 \uBE57\uC18C\uB9AC\uC5D0\uB3C4 \uC798 \uC790\uC694. \uC6B8\uBA74 \uC7A0\uAE50 \uBA48\uCDB0\uC11C \uB2EC\uB798 \uC8FC\uC138\uC694.",5.86],s8:["\uBC29\uC1A1","\uC0AC\uB2F9\uC744 \uD3EC\uC704\uD588\uB2E4. \uC548\uC5D0 \uC788\uB294 \uC790\uB294 \uB098\uC640\uB77C.",3.57],s9:["\uBBF8\uBD80\uC778","\uC774 \uBB38\uC740 \uC548\uC5D0\uC11C\uB9CC \uC7A0\uAE00 \uC218 \uC788\uC5B4\uC694. \uC81C\uAC00 \uB2EB\uC744\uAC8C\uC694. \uB3D9\uCABD \uBB38\uC73C\uB85C \uB098\uAC00\uC138\uC694.",5.65],s10:["\uC870\uC6B4","\uBD80\uC778!",.43],s11:["\uBBF8\uBD80\uC778","\uC5B4\uC11C \uAC00\uC138\uC694. \uADF8 \uC544\uC774\uB97C \uBD80\uD0C1\uD569\uB2C8\uB2E4.",2.44],m1:["\uBC29\uC1A1","\uC870\uC6B4\uC774 \uC544\uC774\uB97C \uB370\uB9AC\uACE0 \uB0A8\uBB38\uB300\uB85C\uB85C \uB098\uAC14\uB2E4. \uC804 \uBCD1\uB825\uC740 \uB300\uB85C\uB97C \uB9C9\uC544\uB77C.",5.72],m2:["\uD558\uD6C4\uC740","\uBD81\uCABD \uCD08\uC18C\uB294 \uBE44\uC6CC \uB450\uC5C8\uB2E4. \uC774\uAC78\uB85C \uBE5A\uC740 \uAC1A\uC558\uB2E4.",2.96],m3:["\uC7A5\uD569","\uC870\uC6B4. \uADF8 \uC544\uC774\uB97C \uB118\uACA8\uB77C. \uB108\uB294 \uBCF4\uB0B4 \uC8FC\uACA0\uB2E4.",3.18],m4:["\uC870\uC6B4","\uC774 \uC544\uC774\uB294 \uB118\uAE38 \uC218 \uC5C6\uB2E4.",1.33],m5:["\uC7A5\uD569","\uADF8\uB7EC\uBA74 \uD560 \uC218 \uC5C6\uC9C0. \uD558\uAC04\uC758 \uC7A5\uD569\uC774\uB2E4.",2.43],m6:["\uC7A5\uD569","\uC544\uC774\uB97C \uC548\uACE0\uB3C4 \uC774 \uC815\uB3C4\uC778\uAC00.",1.55],m7:["\uC7A5\uD569","\uC624\uB298\uC740 \uC5EC\uAE30\uAE4C\uC9C0\uB2E4. \uC2B9\uC0C1\uAED8 \uBCF4\uACE0\uD558\uACA0\uB2E4.",2.97],g1:["\uC870\uC870","\uC800 \uC7A5\uC218\uAC00 \uB204\uAD6C\uB0D0.",1.07],g2:["\uC704\uC7A5","\uC0C1\uC0B0\uC758 \uC870\uC790\uB8E1\uC774\uB77C\uACE0 \uD569\uB2C8\uB2E4.",1.48],g3:["\uC870\uC870","\uC544\uAE4C\uC6B4 \uC0AC\uB78C\uC774\uB2E4. \uC0B4\uB824\uC11C \uB370\uB824\uC640\uB77C. \uD65C\uB3C4 \uCD1D\uB3C4 \uC3D8\uC9C0 \uB9C8\uB77C.",4.71],g4:["\uBC29\uC1A1","\uC804 \uBCD1\uB825\uC5D0 \uC54C\uB9B0\uB2E4. \uC0AC\uACA9\uC744 \uBA48\uCDB0\uB77C. \uC0DD\uD3EC\uD558\uB77C\uB294 \uC2B9\uC0C1\uC758 \uBA85\uB839\uC774\uB2E4.",5.81],g5:["\uC870\uC6B4","\uC3D8\uC9C0 \uC54A\uB294\uB2E4. \uC9C0\uAE08 \uB2E4\uB9AC\uB85C \uAC00\uC57C \uD55C\uB2E4.",2.24],b1:["\uC7A5\uBE44","\uC790\uB8E1! \uC5EC\uAE30\uB2E4! \uBE68\uB9AC \uAC74\uB108\uC640!",2.02],b2:["\uC870\uC6B4","\uC775\uB355 \uC7A5\uAD70, \uB4A4\uB97C \uBD80\uD0C1\uD569\uB2C8\uB2E4!",1.62],b3:["\uC7A5\uBE44","\uB0B4\uAC00 \uC5F0\uC778 \uC7A5\uBE44\uB2E4! \uB204\uAC00 \uB098\uC640 \uC2F8\uC6B8 \uD14C\uB0D0!",2.54],b4:["\uC7A5\uBE44","\uB2E4 \uB364\uBCBC\uB77C! \uD55C \uB188\uB3C4 \uBABB \uAC74\uB10C\uB2E4!",1.81],b5:["\uC704\uBCD1","\uC7A5\uBE44\uB2E4! \uBB3C\uB7EC\uC11C\uB77C!",1.14],b6:["\uC7A5\uBE44","\uD558\uD558, \uAF41\uBB34\uB2C8\uB97C \uBE7C\uB294\uAD6C\uBA3C. \uB2E4\uB9AC\uB294 \uB0B4\uAC00 \uB04A\uC744 \uD14C\uB2C8 \uC5B4\uC11C \uD615\uB2D8\uAED8 \uAC00.",3.67],e1:["\uC720\uBE44","\uC790\uB8E1! \uC0B4\uC544 \uC788\uC5C8\uAD6C\uB098.",1.72],e2a:["\uC870\uC6B4","\uACF5\uC790\uB294 \uBB34\uC0AC\uD569\uB2C8\uB2E4. \uC624\uB294 \uB3D9\uC548 \uAC70\uC758 \uC6B8\uC9C0\uB3C4 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",3.45],e2b:["\uC870\uC6B4","\uB9CE\uC774 \uC6B8\uC5C8\uC9C0\uB9CC \uB2E4\uCE5C \uACF3\uC740 \uC5C6\uC2B5\uB2C8\uB2E4.",1.8],e3:["\uC720\uBE44","\uC774 \uC544\uC774 \uB54C\uBB38\uC5D0 \uC7A5\uC218 \uD558\uB098\uB97C \uC783\uC744 \uBED4\uD588\uB2E4.",2.51],e4a:["\uC870\uC6B4","\uBD80\uC778\uC744 \uBAA8\uC154 \uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC6A9\uC11C\uD558\uC2ED\uC2DC\uC624.",2.7],e5a:["\uC720\uBE44","\uC790\uB124 \uD0D3\uC774 \uC544\uB2C8\uB124. \uBD80\uC778\uC774 \uC815\uD55C \uC77C\uC774\uC57C.",2.74],e4b:["\uC870\uC6B4","\uD574\uC57C \uD560 \uC77C\uC744 \uD588\uC744 \uBFD0\uC785\uB2C8\uB2E4.",1.46],e5b:["\uC720\uBE44","\uADF8 \uB9D0\uC744 \uB4E4\uC73C\uB2C8 \uB354 \uACE0\uB9D9\uB124. \uC549\uC544\uC11C \uC880 \uC26C\uAC8C.",3.17],e6:["\uC720\uBE44","\uB0A0\uC774 \uBC1D\uC73C\uBA74 \uD558\uAD6C\uB85C \uAC04\uB2E4. \uC0AC\uB78C\uB4E4\uC744 \uCC59\uACA8 \uC8FC\uAC8C.",3.41],e7:["\uBBF8\uCD95","\uC8FC\uACF5! \uBD80\uC778\uC744 \uCC3E\uC558\uC2B5\uB2C8\uB2E4. \uAC04\uC639 \uC5B4\uB978\uC774 \uBAA8\uC2DC\uACE0 \uC624\uB294 \uC911\uC785\uB2C8\uB2E4.",4.55],a1:["\uC870\uC6B4","\uAD1C\uCC2E\uB2E4. \uC870\uAE08\uB9CC \uCC38\uC544\uB77C.",1.69],a2:["\uC870\uC6B4","\uC27F, \uB2E4 \uC654\uB2E4.",.64],a3:["\uC870\uC6B4","\uC798 \uC790\uB294\uAD6C\uB098.",.74],r1:["\uC870\uC6B4","\uC774\uCABD\uC740 \uB9C9\uD614\uAD70.",.99],r2:["\uC870\uC6B4","\uC18C\uB9AC\uB97C \uB0B4\uC9C0 \uC54A\uB294 \uD3B8\uC774 \uC88B\uACA0\uB2E4.",1.64],r3:["\uC870\uC6B4","\uD654\uC0B4\uC774 \uB5A8\uC5B4\uC84C\uB2E4.",.97],r4:["\uC870\uC6B4","\uC228\uC744 \uC880 \uB3CC\uB9AC\uC790.",1.01],v1:["\uC704\uBCD1","\uC800\uAE30 \uC788\uB2E4!",.31],v2:["\uC704\uBCD1","\uB204\uAD6C\uB0D0!",.59],v3:["\uC704\uBCD1","\uCE68\uC785\uC790\uB2E4! \uC9C0\uC6D0 \uBC14\uB780\uB2E4!",1.37],v4:["\uC704\uBCD1","\uB193\uCCE4\uB2E4. \uD769\uC5B4\uC838\uC11C \uCC3E\uC544\uB77C.",1.43],v5:["\uC704\uBCD1","\uBB34\uC2A8 \uC18C\uB9AC\uC9C0?",.71],v6:["\uC704\uBCD1","\uC544\uBB34\uB3C4 \uC5C6\uAD70.",.75],v7:["\uC704\uBCD1","\uB208\uC774 \uC548 \uBCF4\uC5EC!",.74],v8:["\uC704\uBCD1","\uC7A5\uBE44\uAC00 \uBA39\uD1B5\uC774\uB2E4!",1.06],v9:["\uC704\uBCD1","\uB9C9\uC544\uB77C!",.51],v10:["\uC704\uBCD1","\uB458\uB7EC\uC2F8\uB77C!",.56],v11:["\uC704\uBCD1","\uC5C4\uD3D0\uD574!",.57],v12:["\uC704\uBCD1","\uD55C \uBA85 \uC4F0\uB7EC\uC84C\uB2E4!",.83],v13:["\uC704\uBCD1","\uBE44\uAC00 \uC5B8\uC81C \uADF8\uCE58\uB824\uB098.",1.06],v14:["\uC704\uBCD1","\uAD50\uB300\uAC00 \uBC8C\uC368 \uD55C \uC2DC\uAC04\uC774\uB098 \uB2A6\uC5C8\uC5B4.",1.62],v15:["\uC704\uBCD1","\uC720\uBE44\uB294 \uC774\uBBF8 \uB2E4\uB9AC\uB97C \uAC74\uB11C\uB2E4\uB358\uB370.",1.52],v16:["\uC704\uBCD1","\uC0DD\uD3EC\uD558\uB77C! \uB2E4\uCE58\uAC8C \uD558\uC9C0 \uB9C8\uB77C!",1.59],n1:["\uC2DC\uBBFC","\uB2E4\uB9AC \uCABD\uC740 \uC544\uC9C1 \uC5F4\uB824 \uC788\uB300\uC694.",1.71],n2:["\uC2DC\uBBFC","\uC704\uAD70\uC774 \uACE8\uBAA9\uC744 \uB2E4 \uB9C9\uC558\uC5B4\uC694.",1.49],n3:["\uC2DC\uBBFC","\uAD6D\uBC25 \uC788\uC5B4\uC694. \uB530\uB73B\uD560 \uB54C \uB4E4\uACE0 \uAC00\uC138\uC694.",2.12],n4:["\uC2DC\uBBFC","\uC6B0\uB9AC \uD615\uC774 \uAC80\uBB38\uC18C\uC5D0\uC11C \uC548 \uB3CC\uC544\uC640\uC694.",1.79],n5:["\uC2DC\uBBFC","\uC7A5\uAD70\uB2D8, \uC870\uC2EC\uD558\uC138\uC694. \uC9C0\uBD95\uC5D0\uB3C4 \uC788\uC5B4\uC694.",2.5],n6:["\uC2DC\uBBFC","\uBE44\uAC00 \uC0AC\uD758\uC9F8\uB124\uC694. \uB4F1\uC774 \uB2E4 \uC816\uC5C8\uC5B4\uC694.",2.18],n7:["\uC2DC\uBBFC","\uC800 \uC804\uAD11\uD310, \uD558\uB8E8 \uC885\uC77C \uAC19\uC740 \uB9D0\uB9CC \uD574\uC694.",2.24],n8:["\uC2DC\uBBFC","\uC9D0\uC740 \uB450\uACE0 \uAC00\uB798\uC694. \uB2E4\uB9AC\uAE4C\uC9C0\uB9CC \uAC00\uBA74 \uB41C\uB300\uC694.",2.54]}});var qr,LI,Jo,md=ce(()=>{qo();qr=["step0","step1","step2","step3","step4","step5","astep0","astep1","astep2","astep3","swing0","swing1","swing2","swing3","sword0","sword1","sword2","hit0","hit1","hit2","hit3","clang0","clang1","clang2","parry","break","shield","xfire","xload","bolt0","bolt1","shot0","shot1","shot2","ric0","ric1","ric2","whiz0","whiz1","dash","land","jump","netin","netout","tick","hover","click","lock","hackok","hackno","over","spot","alert","heart","hurt0","hurt1","hurt2","coin","heal","up","save","door","unlock","thunder0","thunder1","boom","cry","coo","rain","city","neon","fire","steam","drone","siren","holo","crowd"],LI={fight:30,tense:3840/92,boss:4800/140,sad:2880/58,explore:3840/76,title:60,bridge:32},Jo=class{constructor(){this.ok=!1,this.B={},this.V={},this.M={},this.vol={all:.8,voice:1,sfx:.9,mus:.6},this.raw={},this.loops=[],this.env={},this.cur=null,this.n={}}fetch(t,e){return this.raw[t]||=fetch(e).then(i=>{if(!i.ok)throw new Error(e+" "+i.status);return i.arrayBuffer()})}async preload(t,e){let i=0;await Promise.all(qr.map(s=>this.fetch(s,`${t}assets/sfx/${s}.mp3`).then(()=>e?.(++i/qr.length))))}async start(t){if(this.C){this.C.resume();return}this.base=t;let e=this.C=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});await e.resume?.();let i=(o,l)=>{let c=e.createGain();return c.gain.value=o,c.connect(l),c},s=e.createDynamicsCompressor();s.threshold.value=-9,s.ratio.value=12,s.attack.value=.002,s.release.value=.12,s.connect(e.destination),this.out=i(1,s),this.slowF=e.createBiquadFilter(),this.slowF.type="lowpass",this.slowF.frequency.value=2e4,this.slowF.connect(this.out),this.gS=i(1,this.slowF),this.gV=i(1,this.out),this.duck=i(1,this.out),this.gM=i(1,this.duck);let r=e.sampleRate*1.5|0,a=e.createBuffer(2,r,e.sampleRate);for(let o=0;o<2;o++){let l=a.getChannelData(o),c=0;for(let h=0;h<r;h++){let A=h/e.sampleRate;c+=((Math.random()*2-1)*Math.exp(-A*4.2)-c)*(.55-.3*A),l[h]=c*(A<.012?0:1)}}this.rev=e.createConvolver(),this.rev.buffer=a,this.rG=i(.16,this.slowF),this.rev.connect(this.rG),this.setVol(),await Promise.all(qr.map(async o=>{this.B[o]=await e.decodeAudioData((await this.fetch(o,`${t}assets/sfx/${o}.mp3`)).slice(0))})),this.ok=!0,this.bed("rain",.34),this.bed("city",.3);for(let o of Object.keys(Vn))this.fetch("v_"+o,`${t}assets/voice/${o}.mp3`).catch(()=>{});this.want&&this.music(this.want)}setVol(t){if(Object.assign(this.vol,t||{}),!this.C)return;let e=this.vol,i=this.C.currentTime;this.out.gain.setTargetAtTime(e.all,i,.05),this.gS.gain.setTargetAtTime(e.sfx,i,.05),this.gV.gain.setTargetAtTime(e.voice*1.25,i,.05),this.gM.gain.setTargetAtTime(e.mus*.8,i,.05)}listen(t,e){if(!this.C)return;let i=this.C.listener;this.lp=t,i.positionX?(i.positionX.value=t[0],i.positionY.value=t[1],i.positionZ.value=t[2],i.forwardX.value=e[0],i.forwardY.value=e[1],i.forwardZ.value=e[2],i.upX.value=0,i.upY.value=1,i.upZ.value=0):(i.setPosition(...t),i.setOrientation(...e,0,1,0))}pan(t,e=2.2,i=60){let s=this.C.createPanner();return s.panningModel="equalpower",s.distanceModel="inverse",s.refDistance=e,s.maxDistance=i,s.rolloffFactor=1.15,s.positionX?(s.positionX.value=t[0],s.positionY.value=t[1],s.positionZ.value=t[2]):s.setPosition(...t),s}play(t,{v:e=1,p:i=null,rate:s=1,jit:r=.06,rev:a=1,ref:o=2.2,delay:l=0}={}){if(!this.ok)return;let c=this.n[t]||(this.n[t]=[qr.includes(t)?[t]:qr.filter(m=>m.startsWith(t)&&/^\d$/.test(m.slice(t.length))),-1]);if(!c[0].length)throw new Error("\uC18C\uB9AC \uC5C6\uC74C "+t);if(i&&this.lp&&Math.hypot(i[0]-this.lp[0],i[2]-this.lp[2])>55)return;let h=Math.floor(Math.random()*c[0].length);c[0].length>1&&h===c[1]&&(h=(h+1)%c[0].length),c[1]=h;let A=this.C.createBufferSource();A.buffer=this.B[c[0][h]],A.playbackRate.value=s*(1+(Math.random()-.5)*2*r);let d=this.C.createGain();d.gain.value=e,A.connect(d);let f=d;if(i){let m=this.pan(i,o);d.connect(m),f=m}if(f.connect(this.gS),a){let m=this.C.createGain();m.gain.value=a,f.connect(m),m.connect(this.rev)}return A.start(this.C.currentTime+l),A}bed(t,e){let i=this.C.createBufferSource();i.buffer=this.B[t],i.loop=!0;let s=this.C.createGain();return s.gain.value=e,i.connect(s),s.connect(this.gS),i.start(0,Math.random()*i.buffer.duration),this.env[t]=s}level(t,e,i=.4){this.env[t]&&this.env[t].gain.setTargetAtTime(e,this.C.currentTime,i)}at(t,e,i,s=1.6){let r={k:t,p:e,v:i,ref:s,s:null};return this.loops.push(r),r}unat(t){let e=this.loops.indexOf(t);e>=0&&this.loops.splice(e,1),this.cut(t)}cut(t){if(t.s){try{t.s.stop()}catch{}t.s.disconnect(),t.n.disconnect(),t.s=null}}tick(){if(!(!this.ok||!this.lp))for(let t of this.loops){let e=Math.hypot(t.p[0]-this.lp[0],t.p[2]-this.lp[2]);if(e<24&&!t.s){t.s=this.C.createBufferSource(),t.s.buffer=this.B[t.k],t.s.loop=!0;let i=this.C.createGain();i.gain.value=t.v,t.n=this.pan(t.p,t.ref),t.s.connect(i),i.connect(t.n),t.n.connect(this.gS),t.s.start(0,Math.random()*t.s.buffer.duration)}else e>28&&t.s&&this.cut(t)}}async line(t,e,{v:i=1,wide:s=!1}={}){if(!this.C)return null;let r={stop:()=>{r.dead=!0;try{r.s?.stop()}catch{}this.duck.gain.setTargetAtTime(1,this.C.currentTime,.3)}};try{let a=this.V[t];if(a||(a=this.V[t]=await this.C.decodeAudioData((await this.fetch("v_"+t,`${this.base}assets/voice/${t}.mp3`)).slice(0))),r.dead)return r;let o=this.C.createBufferSource();o.buffer=a;let l=this.C.createGain();l.gain.value=i,o.connect(l);let c=l;if(e){let A=this.pan(e,s?14:3,90);l.connect(A),c=A}c.connect(this.gV);let h=this.C.createGain();h.gain.value=s?1.2:.35,c.connect(h),h.connect(this.rev),this.duck.gain.setTargetAtTime(.5,this.C.currentTime,.15),o.onended=()=>this.duck.gain.setTargetAtTime(1,this.C.currentTime,.5),o.start(),r.s=o}catch(a){console.warn("\uC74C\uC131\uC744 \uC7AC\uC0DD\uD558\uC9C0 \uBABB\uD568",t,a.message)}return r}async music(t,e=1.6){if(this.want=t,!this.C||this.cur===t)return;let i=this.C.currentTime,s=this.mg;if(this.cur=t,s&&(s.g.gain.cancelScheduledValues(i),s.g.gain.setTargetAtTime(0,i,e/3),setTimeout(()=>{try{s.s.stop()}catch{}},e*1e3+900),this.mg=null),!!t)try{let r=this.M[t]||=await this.C.decodeAudioData((await this.fetch("m_"+t,`${this.base}assets/music/${t}.mp3`)).slice(0));if(this.cur!==t)return;let a=this.C.createBufferSource();a.buffer=r,a.loop=t!=="end";{let l=LI[t];if(l){let c=r.duration>l+.015?.02505668934240363:0;a.loopStart=c,a.loopEnd=Math.min(r.duration,c+l)}}let o=this.C.createGain();o.gain.value=0,o.gain.setTargetAtTime(1,this.C.currentTime,e/3),a.connect(o),o.connect(this.gM),a.start(),this.mg={s:a,g:o}}catch(r){console.warn("\uC74C\uC545\uC744 \uC7AC\uC0DD\uD558\uC9C0 \uBABB\uD568",t,r.message)}}slow(t){this.C&&this.slowF.frequency.setTargetAtTime(t?700:2e4,this.C.currentTime,t?.05:.12)}pause(t){this.C&&(t?this.C.suspend():this.C.resume())}}});var Xo,Id=ce(()=>{Xo=class{constructor(t){this.el=t,this.k={},this.hit={},this.up={},this.mx=0,this.my=0,this.wheel=0,this.locked=!1,this.sens=1,this.inv=!1,this.bot=null,this.pad=null,this.ui=!1;let e={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",ShiftLeft:"run",ShiftRight:"run",KeyC:"crouch",Space:"jump",KeyF:"use",KeyE:"use",KeyQ:"net",KeyR:"reload",KeyH:"heal",KeyX:"heal",Digit1:"n1",Digit2:"n2",Digit3:"n3",Digit4:"n4",Escape:"esc",Enter:"ok",KeyZ:"soothe"};addEventListener("keydown",i=>{let s=e[i.code];s&&(i.repeat||this.press(s),(["Space","ArrowUp","ArrowDown"].includes(i.code)||this.locked&&s!=="esc")&&i.preventDefault())}),addEventListener("keyup",i=>{let s=e[i.code];s&&this.rel(s)}),addEventListener("blur",()=>{for(let i in this.k)this.k[i]&&this.rel(i)}),t.addEventListener("mousedown",i=>{this.locked&&(this.press(["atk","mid","blk"][i.button]||"mid"),i.preventDefault())}),addEventListener("mouseup",i=>this.rel(["atk","mid","blk"][i.button]||"mid")),addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("mousemove",i=>{this.locked&&(Math.abs(i.movementX)>400||Math.abs(i.movementY)>400||(this.mx+=i.movementX,this.my+=i.movementY))}),addEventListener("wheel",i=>{this.locked&&(this.wheel+=Math.sign(i.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{let i=document.pointerLockElement===t;this.locked&&!i&&this.onUnlock?.(),this.locked=i})}lock(){if(!(this.bot||document.pointerLockElement===this.el))try{this.el.requestPointerLock({unadjustedMovement:!0})?.catch?.(()=>{try{this.el.requestPointerLock()?.catch?.(()=>{})}catch{}})}catch{try{this.el.requestPointerLock()}catch{}}}unlock(){document.pointerLockElement&&document.exitPointerLock()}press(t){this.k[t]||(this.hit[t]=!0),this.k[t]=!0}rel(t){this.k[t]&&(this.up[t]=!0),this.k[t]=!1}poll(t){let e=navigator.getGamepads?.()[0];if(this.ax=0,this.az=0,!e)return;let i=o=>Math.abs(o)<.16?0:(o-Math.sign(o)*.16)/.84;this.ax=i(e.axes[0]),this.az=i(e.axes[1]);let s=i(e.axes[2]),r=i(e.axes[3]);this.mx+=s*Math.abs(s)*1500*t,this.my+=r*Math.abs(r)*1e3*t;let a={0:"jump",1:"crouch",2:"use",3:"heal",4:"net",5:"blk",7:"atk",6:"blk",10:"run",11:"soothe",12:"n1",14:"n2",13:"n3",15:"n4",9:"esc"};this.ps||={};for(let o in a){let l=e.buttons[o]?.pressed;l&&!this.ps[o]&&(this.press(a[o]),this.pad=!0),!l&&this.ps[o]&&this.rel(a[o]),this.ps[o]=l}(this.ax||this.az||s||r)&&(this.pad=!0)}end(){this.hit={},this.up={},this.mx=this.my=0,this.wheel=0}}});var Zo,_n,Jr,Xr,Oc=ce(()=>{Mi();zn();Zo=700,_n=k,Jr={transparent:!0,depthWrite:!1,side:ve,blending:xi,blendSrc:si,blendDst:as,glslVersion:Oe},Xr=class n{constructor(t){this.E=t;let e=t.scene,i=t.U;this.n=0,this.pt=[],this.beams=[],this.rings=[],this.lights=[],this.trails=[],this.time=0,this.objs=new Set;let s=this.pg=new vi;s.setAttribute("position",new ne(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),this.pa=new Float32Array(Zo*4),this.pb=new Float32Array(Zo*4),this.pc=new Float32Array(Zo*4);for(let[c,h]of[["iA",this.pa],["iB",this.pb],["iC",this.pc]]){let A=new $e(h,4);A.setUsage(fs),s.setAttribute(c,A)}s.instanceCount=0;let r=new re({...Jr,uniforms:{...i},vertexShader:Re+"in vec4 iA, iB, iC; out vec2 q; flat out vec4 c; flat out float k; void main(){ vec3 d = iA.xyz - uCam; vec3 f = normalize(d); q = position.xy; k = iB.w; vec3 r, u; float L = length(iB.xyz); if (k < .5 && L > .01) { u = iB.xyz / L; r = normalize(cross(u, f)); u *= max(iA.w, L * .022); } else { r = normalize(cross(f, vec3(0., 1., 0.))); u = cross(r, f) * iA.w; } vec3 col = iC.rgb; if (k > .5) { vec3 l, dd; vol(iA.xyz, l, dd); col *= l * 1.3 + .01; for (int i = 0; i < 3; i++) { if (i >= uDN) break; vec3 e = uDL[i].xyz - iA.xyz; float d2 = dot(e, e); col += iC.rgb * uDC[i].rgb * sat(1. - d2 / (uDL[i].w * uDL[i].w)) / (d2 + .5) * .5; } } c = vec4(col, iC.a); gl_Position = projectionMatrix * viewMatrix * vec4(iA.xyz + r * position.x * iA.w + u * position.y, 1.); }",fragmentShader:"precision highp float; uniform sampler2D uNoise; in vec2 q; flat in vec4 c; flat in float k; layout(location=0) out vec4 o; void main(){ float r = length(q); if (r > 1.) discard; float a = 1. - r; if (k > .5) { a = smoothstep(0., .9, a) * (.4 + .9 * texture(uNoise, q * .22 + k * .37).r) * c.a; o = vec4(c.rgb * a, a); } else { a = a * a; o = vec4(c.rgb * a * 3. * c.a, 0.); } }"});this.pm=new Xt(s,r),this.pm.frustumCulled=!1,this.pm.renderOrder=6,e.add(this.pm),this.lv=new Float32Array(6e3*3),this.lc=new Float32Array(6e3*4);let a=this.lg=new Me;a.setAttribute("position",new ne(this.lv,3).setUsage(fs)),a.setAttribute("cl",new ne(this.lc,4).setUsage(fs)),this.lm=new Xt(a,new re({...Jr,vertexShader:"in vec4 cl; out vec4 c; void main(){ c = cl; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; in vec4 c; layout(location=0) out vec4 o; void main(){ o = vec4(c.rgb * c.a, 0.); }"})),this.lm.frustumCulled=!1,this.lm.renderOrder=6,e.add(this.lm),this.rg=new Xi(2,2).rotateX(-Math.PI/2);let o=document.createElement("canvas");o.width=o.height=256;let l=o.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,256,256),l.strokeStyle=l.fillStyle="#fff",l.lineWidth=9,l.strokeRect(26,26,204,204),l.font='700 170px "SealK","Noto Serif KR",serif',l.textAlign="center",l.textBaseline="middle",l.fillText("\u5C01",128,138),this.seal=new Rr(o),this.seal.generateMipmaps=!0,this.seal.minFilter=Te}add(t,e,i,s,r,a,o,l=0,c=0,h=0){this.pt.length>=Zo&&this.pt.shift(),this.pt.push({p:[...t],v:[...e],s:i,l:s,L:s,c:r,a,k:o,g:l,w:c,d:h})}sparks(t,e=14,i=[0,1,0],s=5,r=[1,.62,.25],a=.9){for(let o=0;o<e;o++){let l=()=>(Math.random()-.5)*2*a,c=s*(.35+Math.random()*.9);this.add(t,[(i[0]+l())*c,(i[1]+l())*c,(i[2]+l())*c],.006+Math.random()*.008,.18+Math.random()*.4,r,1.6,0,9,0,1.5)}this.flash(t,r,1.6,.09,4)}flash(t,e,i,s,r=5){let a={p:{x:t[0],y:t[1],z:t[2]},c:e,r,i,i0:i,t:s,T:s};this.lights.push(a),this.E.lights.push(a)}puff(t,e,i,s,r=[.8,.8,.85],a=.3,o=.5){this.add(t,e,i,s,r,a,1+Math.random()*6|0||1,-.05,o,.8)}dust(t,e=6,i=.5){for(let s=0;s<e;s++){let r=Math.random()*6.28;this.puff([t[0]+Math.cos(r)*.15,t[1]+.08,t[2]+Math.sin(r)*.15],[Math.cos(r)*i*1.6,.25,Math.sin(r)*i*1.6],.16,.7,[.7,.72,.78],.22,.9)}}splash(t,e=5){for(let i=0;i<e;i++)this.add(t,[(Math.random()-.5)*1.4,1+Math.random()*1.2,(Math.random()-.5)*1.4],.006,.28,[.5,.6,.75],.25,0,9)}beam(t,e,i,s=.012,r=.07){this.beams.push({a:t,b:e,c:i,w:s,t:r,T:r})}trail(t,e=.13){let i={q:[],c:t,L:e,on:!1,end:!1};return this.trails.push(i),i}ring(t,e,i,s=.5,r=0){let a=new Xt(this.rg,new re({...Jr,uniforms:{t:{value:0},c:{value:new _n(...i)},f:{value:r}},vertexShader:"out vec2 q; void main(){ q = position.xz; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; in vec2 q; uniform float t, f; uniform vec3 c; layout(location=0) out vec4 o; void main(){ float r = length(q); if (r > 1.) discard; float a = f > 0. ? smoothstep(.90, 1., r) * 1.4 + .22 * step(r, t) + .06 : smoothstep(t - .22, t, r) * smoothstep(t + .02, t, r) * (1. - t); o = vec4(c * a, 0.); }"}));a.position.set(t[0],t[1]+.03,t[2]),a.scale.setScalar(e),a.renderOrder=6,this.E.scene.add(a);let o={m:a,t:0,L:s,f:r};return this.rings.push(o),o}mat(t={}){let e={...this.E.U,uEm:{value:new _n(...t.em||[0,0,0])},uHi:{value:new _n},uProbe:{value:t.probe||9}};return new re({glslVersion:Oe,side:ve,uniforms:e,vertexShader:"in vec4 col; out vec3 vP, vN, vL; out vec4 vC; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vL = position; vN = mat3(modelMatrix) * normal; vC = col; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Re+"uniform vec3 uEm, uHi; uniform float uProbe; in vec3 vP, vN, vL; in vec4 vC; layout(location=0) out vec4 o; void main(){ vec3 N = normalize(vN), V = normalize(uCam - vP); if (dot(N, V) < 0.) N = -N; float n = texture(uNoise, vL.xy * .9 + vL.z * .7).r, n2 = texture(uNoise, vL.xy * 5.).g; float r = .34 + .3 * n; vec3 a = vC.rgb * (.72 + .5 * n * n2); float e = step(1.5, vC.a), m = fract(vC.a); vec3 F0 = mix(vec3(.04), a, m * .9), dif = irr(vP, N) + uAlarm * .5, spc = vec3(0.); dynLights(vP, N, V, r, F0, dif, spc); vec2 ab = envBRDF(r, sat(dot(N, V))); spc += env(reflect(-V, N), r, uProbe) * (F0 * ab.x + ab.y) * .8; vec3 c = a * (1. - m * .8) * dif + spc; c = mix(c, uEm * (1.2 + .5 * dot(N, V)), e); c += uHi * (.15 + pow(1. - sat(dot(N, V)), 2.)); o = vec4(c, 1.); }"})}static geo(t){let e=[],i=[],s=[],r=[];for(let[o,l,c,h=[0,0,0],A=[.3,.3,.32],d=.6,f=0]of t){let m=o==="b"?new Pi(...l):o==="c"?new Ys(l[0],l[1],l[2],l[3]||14):o==="s"?new Nr(l[0],14,10):new Fr(l[0],l[1],8,20);m.applyMatrix4(new se().compose(new _n(...c),new ai().setFromEuler(new qi(...h)),new _n(1,1,1)));let g=e.length/3;e.push(...m.attributes.position.array),i.push(...m.attributes.normal.array);for(let u=0;u<m.attributes.position.count;u++)s.push(...A,f?2:d);for(let u of m.index.array)r.push(u+g)}let a=new Me;return a.setAttribute("position",new Ie(e,3)),a.setAttribute("normal",new Ie(i,3)),a.setAttribute("col",new Ie(s,4)),a.setIndex(r),a}obj(t,e,i,s,r=0,a=[1,.2,.1],o=9){let l=new Xt(n.geo(t),this.mat({em:a,probe:o}));return l.position.set(e,i,s),l.rotation.y=r,this.E.scene.add(l),l.userData.dyn=1,this.objs.add(l),l}drop(t){if(t){this.E.scene.remove(t),t.geometry.dispose(),t.material.dispose(),this.objs.delete(t);for(let e of t.children)e.geometry?.dispose(),e.material?.dispose()}}barrier(t,e,i,s,r=3.1,a=[1,.13,.07]){let o=f=>[["b",[.22,r+.3,.22],[f*s/2,(r+.3)/2,0],,[.2,.2,.22],.7],["b",[.34,.16,.34],[f*s/2,.08,0],,[.16,.16,.17],.6],["b",[.05,r-.3,.04],[f*s/2,r/2+.1,.12],,[1,1,1],0,1],["b",[.05,r-.3,.04],[f*s/2,r/2+.1,-.12],,[1,1,1],0,1],["b",[.3,.1,.3],[f*s/2,r+.32,0],,[.35,.28,.16],.8]],l=this.obj([...o(-1),...o(1)],t,0,e,i,a.map(f=>f*3)),c=new Xt(new Xi(s,r).translate(0,r/2+.06,0),new re({...Jr,uniforms:{...this.E.U,uS:{value:this.seal},uC:{value:new _n(...a)},uK:{value:1},uW:{value:new Ot(s,r)}},vertexShader:"out vec2 q; out vec3 vP; void main(){ q = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Re+"uniform sampler2D uS; uniform vec3 uC; uniform float uK; uniform vec2 uW; in vec2 q; in vec3 vP; layout(location=0) out vec4 o; void main(){ vec2 p = q * uW; float n = texture(uNoise, p * .12 + vec2(0., uTime * .03)).r; float l = .5 + .5 * sin(p.y * 46. - uTime * 5.); vec2 g = abs(fract(p * vec2(1.6, 1.6)) - .5); float gr = smoothstep(.485, .5, max(g.x, g.y)); float cell = floor(uW.x / 1.7 + .5); vec2 s = vec2(fract(q.x * cell), (p.y - uW.y * .5) / (uW.x / cell) + .5); s = (s - .5) * 1.35 + .5; if (!gl_FrontFacing) s.x = 1. - s.x; float ma = s.x > 0. && s.x < 1. && s.y > 0. && s.y < 1. ? texture(uS, s).r : 0.; float e = smoothstep(.10, 0., q.y) + smoothstep(.94, 1., q.y); float d = distance(uCam, vP); float near = smoothstep(5., .8, d); float k = uK > .99 ? 1. : step(hash2(floor(p * 9.)), uK) * uK; float a = (.045 + .05 * n + .035 * l + gr * .10 + e * .25 + near * .06) + ma * (.55 + .35 * near); o = vec4(uC * a * 1.9 * k, .10 * k); }"}));c.renderOrder=5,c.userData.dyn=1,l.add(c);let h=this.G.W.add(t,r/2,e,s/2,r/2,.16,i,2);for(let f of[-1,1])this.G.W.add(t+f*s/2*Math.cos(i),(r+.3)/2,e-f*s/2*Math.sin(i),.11,(r+.3)/2,.11,i,2);let A={p:{x:t,y:1.4,z:e},c:a,r:6,i:.9};this.E.lights.push(A);let d={m:l,f:c,box:h,on:!0,k:1,L:A,x:t,z:e,yaw:i,w:s,set:(f,m)=>{d.on=f,h.on=f,m&&(d.k=f?1:0)}};return(this.bars||=[]).push(d),d}shutter(t,e,i,s,r){let a=[],o=Math.ceil(r/.24);for(let A=0;A<o;A++)a.push(["b",[s,.225,.07],[0,.12+A*.24,0],[.12,0,0],[.34,.3,.27],.75]);a.push(["b",[s+.1,.16,.16],[0,.08,0],,[.55,.1,.06],.4]);for(let A of[-1,1])a.push(["b",[.5,.07,.1],[A*s*.3,r*.5,0],,[1,1,1],0,1]);let l=this.obj(a,t,0,e,i,[2.4,.5,.2],9),c=this.G.W.add(t,r/2,e,s/2,r/2,.12,i,2),h={m:l,box:c,y:0,to:0,h:r,set:(A,d)=>{h.to=A?0:r,c.on=A,d&&(h.y=h.to,l.position.y=(h.base||0)+h.y)}};return(this.shut||=[]).push(h),h}camera(t,e,i,s){let r=this.obj([["b",[.1,.26,.1],[0,.16,-.1],,[.3,.3,.32],.7],["b",[.17,.15,.34],[0,0,.08],[.35,0,0],[.55,.55,.56],.3],["c",[.05,.055,.06],[0,-.075,.26],[1.92,0,0],[.05,.05,.06],.5],["s",[.03],[0,-.09,.29],,[1,1,1],0,1]],t,e,i,s,[3,.3,.15]),a=9,o=new Lr(2.6,a,28,1,!0).translate(0,-a/2,0).rotateX(-1.13),l=new Xt(o,new re({...Jr,uniforms:{...this.E.U,uC:{value:new _n(1,.25,.12)}},vertexShader:"out vec3 vP, vN; out float h; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; h = 1. - uv.y; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Re+"uniform vec3 uC; in vec3 vP, vN; in float h; layout(location=0) out vec4 o; void main(){ float f = abs(dot(normalize(vN), normalize(uCam - vP))); float n = texture(uNoise, vP.xz * .11 + uTime * .02).r; o = vec4(uC * pow(f, 1.6) * (1. - h) * (1. - h) * (.10 + .12 * n) * smoothstep(.0, .5, distance(uCam, vP)), 0.); }"}));return l.position.set(0,-.06,.26),l.renderOrder=5,r.add(l),{m:r,c:l,yaw0:s}}update(t,e=t){let i=this.E.cam.position;this.time+=t;let s=0,r=this.pa,a=this.pb,o=this.pc,l=[];for(let u of this.pt){if(u.l-=t,u.l<=0)continue;let p=Math.max(0,1-u.d*t);u.v[0]*=p,u.v[2]*=p,u.v[1]=u.v[1]*p-u.g*t;for(let E=0;E<3;E++)u.p[E]+=u.v[E]*t;u.k===0&&u.g&&u.p[1]<.02&&(u.p[1]=.02,u.v[1]*=-.35,u.v[0]*=.6,u.v[2]*=.6),u.s+=u.w*t,l.push(u)}this.pt=l;let c=l.filter(u=>u.k>0).sort((u,p)=>(p.p[0]-i.x)**2+(p.p[2]-i.z)**2-((u.p[0]-i.x)**2+(u.p[2]-i.z)**2)),h=[...c,...l.filter(u=>u.k===0)];for(let u of h){let p=s*4,E=u.l/u.L;r[p]=u.p[0],r[p+1]=u.p[1],r[p+2]=u.p[2],r[p+3]=u.s,a[p]=u.v[0],a[p+1]=u.v[1],a[p+2]=u.v[2],a[p+3]=u.k,o[p]=u.c[0],o[p+1]=u.c[1],o[p+2]=u.c[2],o[p+3]=u.a*(u.k?Math.min(1,E*1.6)*Math.min(1,(1-E)*6):E),s++}this.pg.instanceCount=s,this.pm.visible=s>0;for(let u of["iA","iB","iC"]){let p=this.pg.attributes[u];p.clearUpdateRanges(),p.addUpdateRange(0,s*4),p.needsUpdate=!0}let A=0,d=this.lv,f=this.lc,m=(u,p,E)=>{A>=6e3||(d[A*3]=u[0],d[A*3+1]=u[1],d[A*3+2]=u[2],f[A*4]=p[0],f[A*4+1]=p[1],f[A*4+2]=p[2],f[A*4+3]=E,A++)},g=(u,p,E,y,_,v,C)=>{m(u,_,v),m(p,_,v),m(E,_,C),m(u,_,v),m(E,_,C),m(y,_,C)};this.beams=this.beams.filter(u=>(u.t-=t)>0);for(let u of this.beams){let p=new _n(u.b[0]-u.a[0],u.b[1]-u.a[1],u.b[2]-u.a[2]),E=new _n(u.a[0]-i.x,u.a[1]-i.y,u.a[2]-i.z),y=p.cross(E).normalize().multiplyScalar(u.w),_=u.t/u.T;g([u.a[0]-y.x,u.a[1]-y.y,u.a[2]-y.z],[u.a[0]+y.x,u.a[1]+y.y,u.a[2]+y.z],[u.b[0]+y.x,u.b[1]+y.y,u.b[2]+y.z],[u.b[0]-y.x,u.b[1]-y.y,u.b[2]-y.z],u.c,_*(u.fa??.25),_)}this.trails=this.trails.filter(u=>!u.end||u.q.length);for(let u of this.trails){for(let v of u.q)v[2]-=t/u.L;u.q=u.q.filter(v=>v[2]>0);let p=u.q,E=(v,C,I,x,D,S)=>{let R=[0,0,0];for(let w=0;w<3;w++)R[w]=.5*(2*C[S][w]+(I[S][w]-v[S][w])*D+(2*v[S][w]-5*C[S][w]+4*I[S][w]-x[S][w])*D*D+(3*C[S][w]-v[S][w]-3*I[S][w]+x[S][w])*D*D*D);return R},y=(v,C,I)=>[v[0]+(C[0]-v[0])*I,v[1]+(C[1]-v[1])*I,v[2]+(C[2]-v[2])*I],_=null;for(let v=1;v<p.length;v++){let C=p[v-1],I=p[v];if(I[3]){_=null;continue}let x=v>1&&!C[3]?p[v-2]:C,D=p[v+1]&&!p[v+1][3]?p[v+1]:I;for(let S=_?1:0;S<=4;S++){let R=S/4,w=E(x,C,I,D,R,0),b=E(x,C,I,D,R,1),Q=C[2]+(I[2]-C[2])*R,F=Q*Q*Q*.62,H=[b,y(w,b,.9),y(w,b,.62),w,F];if(_)for(let U=0;U<3;U++){let z=[0,1,.28,0],G=_[U],Y=_[U+1],X=H[U],rt=H[U+1],Bt=z[U]*_[4],J=z[U+1]*_[4],lt=z[U]*F,Ct=z[U+1]*F;m(G,u.c,Bt),m(Y,u.c,J),m(X,u.c,lt),m(Y,u.c,J),m(rt,u.c,Ct),m(X,u.c,lt)}_=H}}}if(this.lg.setDrawRange(0,A),this.lm.visible=A>0,A)for(let[u,p]of[["position",3],["cl",4]]){let E=this.lg.attributes[u];E.clearUpdateRanges(),E.addUpdateRange(0,A*p),E.needsUpdate=!0}this.rings=this.rings.filter(u=>(u.t+=t,u.m.material.uniforms.t.value=Math.min(1,u.t/u.L),u.t>=u.L||u.kill?(this.E.scene.remove(u.m),u.m.material.dispose(),!1):!0)),this.lights=this.lights.filter(u=>(u.t-=t,u.i=u.i0*Math.max(0,u.t/u.T),u.t<=0?(this.E.lights.splice(this.E.lights.indexOf(u),1),!1):!0));for(let u of this.bars||[])u.k=Math.max(0,Math.min(1,u.k+(u.on?t*2:-t*1.4))),u.f.material.uniforms.uK.value=u.k,u.f.visible=u.k>0,u.L.i=.9*u.k,u.m.material.uniforms.uEm.value.setScalar(0).add({x:u.on?3:.2,y:u.on?.4:1.6,z:u.on?.2:1.1});for(let u of this.shut||[])u.y!==u.to&&(u.y+=Math.sign(u.to-u.y)*Math.min(Math.abs(u.to-u.y),t*(u.to?2.2:3.6)),u.m.position.y=(u.base||0)+u.y),u.m.visible=u.y<u.h-.05}}});var jo,dr,kc,Gc,he,_s,$o,Ed=ce(()=>{jo=class{constructor(t,e){this.B=[],this.g=new Map,this.id=0;for(let i of t.col)this.add(i[0],i[1],i[2],i[3],i[4],i[5],i[6],i[7]);for(let i of t.place){if(!i[9])continue;let s=t.meshes.props[i[0]],r=i[5],a=(s.hi[1]-s.lo[1])*r;if(a<.3||i[2]>2.2)continue;let o=(s.lo[0]+s.hi[0])/2*r,l=(s.lo[2]+s.hi[2])/2*r,c=Math.cos(i[4]),h=Math.sin(i[4]);this.add(i[1]+c*o+h*l,i[2]+(s.lo[1]+s.hi[1])/2*r,i[3]-h*o+c*l,(s.hi[0]-s.lo[0])/2*r*.94,a/2,(s.hi[2]-s.lo[2])/2*r*.94,i[4],1)}}add(t,e,i,s,r,a,o=0,l=0){let c={x:t,y:e,z:i,hx:s,hy:r,hz:a,c:Math.cos(o),s:Math.sin(o),k:l,id:this.id++,on:!0,top:e+r,bot:e-r,q:0};this.B.push(c);let h=Math.abs(c.c)*s+Math.abs(c.s)*a,A=Math.abs(c.s)*s+Math.abs(c.c)*a;for(let d=Math.floor((t-h-.5)/4);d<=Math.floor((t+h+.5)/4);d++)for(let f=Math.floor((i-A-.5)/4);f<=Math.floor((i+A+.5)/4);f++){let m=d*4096+f,g=this.g.get(m);g||this.g.set(m,g=[]),g.push(c)}return c}cell(t,e){return this.g.get(Math.floor(t/4)*4096+Math.floor(e/4))||[]}push(t,e,i,s){let r=!1;for(let a of this.cell(t[0],t[2])){if(!a.on||a.top<=t[1]+s||a.bot>=t[1]+i)continue;let o=t[0]-a.x,l=t[2]-a.z,c=o*a.c-l*a.s,h=o*a.s+l*a.c;if(Math.abs(c)>a.hx+e||Math.abs(h)>a.hz+e)continue;let A=Math.max(-a.hx,Math.min(a.hx,c)),d=Math.max(-a.hz,Math.min(a.hz,h)),f=c-A,m=h-d,g=Math.hypot(f,m);if(g>=e)continue;let u,p;if(g>1e-5){let E=(e-g)/g;u=c+f*E,p=h+m*E}else{let E=a.hx-Math.abs(c),y=a.hz-Math.abs(h);E<y?(u=Math.sign(c||1)*(a.hx+e),p=h):(u=c,p=Math.sign(h||1)*(a.hz+e))}t[0]=a.x+u*a.c+p*a.s,t[2]=a.z-u*a.s+p*a.c,r=!0}return r}move(t,e,i,s,r,a=.48){let o=Math.hypot(e,i),l=Math.max(1,Math.ceil(o/(s*.7))),c=!1;for(let h=0;h<l;h++){t[0]+=e/l,t[2]+=i/l;for(let A=0;A<3&&this.push(t,s,r,a);A++)c=!0}return c}floor(t,e,i,s=.2){let r=0;for(let a of this.cell(t,e)){if(!a.on||a.top>i||a.top<=r)continue;let o=t-a.x,l=e-a.z;Math.abs(o*a.c-l*a.s)<a.hx+s&&Math.abs(o*a.s+l*a.c)<a.hz+s&&(r=a.top)}return r}ray(t,e,i,s=null){let r=i,a=null,o=null,l=++this.rq||(this.rq=1),c=2,h=Math.ceil(i/c);for(let A=0;A<=h;A++){let d=Math.min(i,A*c);if(d-c>r)break;for(let f of this.cell(t[0]+e[0]*d,t[2]+e[2]*d)){if(f.q===l||!f.on||(f.q=l,s&&s(f)))continue;let m=t[0]-f.x,g=t[1]-f.y,u=t[2]-f.z,p=m*f.c-u*f.s,E=m*f.s+u*f.c,y=e[0]*f.c-e[2]*f.s,_=e[0]*f.s+e[2]*f.c,v=0,C=r,I=-1,x=0,D=[[p,y,f.hx],[g,e[1],f.hy],[E,_,f.hz]],S=!0;for(let R=0;R<3;R++){let[w,b,Q]=D[R];if(Math.abs(b)<1e-7){if(Math.abs(w)>Q){S=!1;break}continue}let F=(-Q-w)/b,H=(Q-w)/b,U=-1;if(F>H){let z=F;F=H,H=z,U=1}if(F>v&&(v=F,I=R,x=U),H<C&&(C=H),v>C){S=!1;break}}S&&v<r&&I>=0&&(r=v,a=f,o=I===1?[0,x,0]:I===0?[f.c*x,0,-f.s*x]:[f.s*x,0,f.c*x])}}if(e[1]<-1e-6){let A=-t[1]/e[1];A>0&&A<r&&(r=A,a={ground:1},o=[0,1,0])}return a?{t:r,b:a,n:o,p:[t[0]+e[0]*r,t[1]+e[1]*r,t[2]+e[2]*r]}:null}los(t,e){let i=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],s=Math.hypot(...i);if(s<.01)return!0;let r=this.ray(t,[i[0]/s,i[1]/s,i[2]/s],s-.05,a=>a.k===1&&a.top<1.2);return!r||!!r.b.ground}},dr=.5,kc=-40,Gc=-218,he=160,_s=688,$o=class{constructor(t,e=[0,-62]){this.W=t;let i=he*_s;this.ok=new Uint8Array(i),this.gs=new Float32Array(i),this.fr=new Int32Array(i),this.st=new Uint32Array(i),this.cl=new Uint32Array(i),this.sq=0,this.rebuild(e)}test(t,e,i=.36){for(let s of this.W.cell(t,e)){if(!s.on||s.top<=.5||s.bot>=1.6)continue;let r=t-s.x,a=e-s.z,o=Math.abs(r*s.c-a*s.s)-s.hx,l=Math.abs(r*s.s+a*s.c)-s.hz;if(Math.hypot(Math.max(0,o),Math.max(0,l))<i)return!1}return!0}rebuild(t){let e=new Uint8Array(he*_s);for(let s=0;s<_s;s++)for(let r=0;r<he;r++)e[s*he+r]=this.test(kc+(r+.5)*dr,Gc+(s+.5)*dr)?1:0;this.raw=e,this.ok.fill(0);let i=[];for(let s of Array.isArray(t[0])?t:[t]){let r=this.idx(...s);e[r]&&(this.ok[r]=1,i.push(r))}for(;i.length;){let s=i.pop(),r=s%he,a=s/he|0;for(let[o,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=r+o,h=a+l;if(c<0||h<0||c>=he||h>=_s)continue;let A=h*he+c;e[A]&&!this.ok[A]&&(this.ok[A]=1,i.push(A))}}}idx(t,e){return Math.max(0,Math.min(_s-1,Math.floor((e-Gc)/dr)))*he+Math.max(0,Math.min(he-1,Math.floor((t-kc)/dr)))}pos(t){return[kc+(t%he+.5)*dr,0,Gc+((t/he|0)+.5)*dr]}near(t,e){let i=this.idx(t,e);if(this.ok[i])return i;let s=i%he,r=i/he|0;for(let a=1;a<9;a++){let o=-1,l=1e9;for(let c=-a;c<=a;c++)for(let h=-a;h<=a;h++){if(Math.max(Math.abs(c),Math.abs(h))!==a)continue;let A=s+c,d=r+h;if(A<0||d<0||A>=he||d>=_s||!this.ok[d*he+A])continue;let f=c*c+h*h;f<l&&(l=f,o=d*he+A)}if(o>=0)return o}return-1}free(t,e){let i=Math.hypot(e[0]-t[0],e[2]-t[2]),s=Math.ceil(i/.25);for(let r=1;r<s;r++){let a=r/s;if(!this.ok[this.idx(t[0]+(e[0]-t[0])*a,t[2]+(e[2]-t[2])*a)])return!1}return!0}path(t,e,i=9e3){let s=this.near(t[0],t[2]),r=this.near(e[0],e[2]);if(s<0||r<0)return null;if(s===r)return[e];let a=++this.sq,o=r%he,l=r/he|0,c=[],h=[],A=(g,u)=>{let p=c.length;for(c.push(g),h.push(u);p>0;){let E=p-1>>1;if(h[E]<=u)break;c[p]=c[E],h[p]=h[E],p=E}c[p]=g,h[p]=u},d=()=>{let g=c[0],u=c.pop(),p=h.pop(),E=c.length;if(E){let y=0;for(;;){let _=2*y+1;if(_>=E||(_+1<E&&h[_+1]<h[_]&&_++,h[_]>=p))break;c[y]=c[_],h[y]=h[_],y=_}c[y]=u,h[y]=p}return g},f=g=>{let u=Math.abs(g%he-o),p=Math.abs((g/he|0)-l);return Math.max(u,p)+.414*Math.min(u,p)};this.gs[s]=0,this.st[s]=a,this.fr[s]=-1,A(s,f(s));let m=0;for(;c.length&&m++<i;){let g=d();if(this.cl[g]===a)continue;if(this.cl[g]=a,g===r){let E=[];for(let v=g;v>=0;v=this.fr[v])E.push(this.pos(v));E.reverse();let y=[E[0]],_=0;for(;_<E.length-1;){let v=Math.min(E.length-1,_+40);for(;v>_+1&&!this.free(E[_],E[v]);)v--;y.push(E[v]),_=v}return y.shift(),y}let u=g%he,p=g/he|0;for(let E=-1;E<=1;E++)for(let y=-1;y<=1;y++){if(!E&&!y)continue;let _=u+E,v=p+y;if(_<0||v<0||_>=he||v>=_s)continue;let C=v*he+_;if(!this.ok[C]||this.cl[C]===a||E&&y&&(!this.ok[p*he+_]||!this.ok[v*he+u]))continue;let I=this.gs[g]+(E&&y?1.414:1);(this.st[C]!==a||I<this.gs[C])&&(this.gs[C]=I,this.st[C]=a,this.fr[C]=g,A(C,I+f(C)))}}return null}}});var NI,oe,yn,nn,Zr,tl,el=ce(()=>{Cs();NI=Math.PI/180,oe=n=>n*n*(3-2*n),yn=n=>1-(1-n)**3,nn={spear:{mesh:"zspear",R:{at:-.2,z:[.35,-.5,-.6]},L:{at:.34,z:[-.1,.55,-.5]},idle:{p:[.235,-.255,-.3],d:[-.2,.16,-.95],e:[0,1,.1]},run:{p:[.265,-.375,-.24],d:[-.4,.2,-.9],e:[0,1,.2]},block:{p:[.31,-.245,-.47],d:[-.93,.25,-.16],e:[0,.3,-1]},low:{p:[.24,-.42,-.24],d:[-.3,.1,-.9],e:[0,1,0]},atk:[{n:"thrust",T:.46,hit:.2,dmg:26,range:3.3,arc:13,st:8,push:1.6,k:[[0,null],[.1,{p:[.25,-.235,-.12],d:[-.13,.1,-.98],e:[0,1,.1]},oe],[.21,{p:[.1,-.165,-.66],d:[-.03,.035,-1],e:[0,1,.1]},yn],[.28,{p:[.105,-.17,-.62],d:[-.03,.035,-1],e:[0,1,.1]},oe],[.46,null,oe]]},{n:"sweep",T:.54,hit:.22,dmg:24,range:2.9,arc:62,st:9,push:2,k:[[0,null],[.12,{p:[.34,-.18,-.24],d:[.72,.3,-.62],e:[-1,0,-.4]},oe],[.3,{p:[-.02,-.22,-.42],d:[-.9,.06,-.42],e:[-1,0,.4]},yn],[.38,{p:[-.04,-.24,-.4],d:[-.95,.02,-.28],e:[-1,0,.5]},oe],[.54,null,oe]]},{n:"chop",T:.66,hit:.3,dmg:38,range:3,arc:34,st:12,push:3,k:[[0,null],[.18,{p:[.16,.02,-.26],d:[.14,.97,.1],e:[0,-.2,-1]},oe],[.32,{p:[.06,-.24,-.5],d:[-.06,-.12,-1],e:[0,-1,.1]},yn],[.44,{p:[.07,-.28,-.46],d:[-.07,-.2,-.98],e:[0,-1,.1]},oe],[.66,null,oe]]}],heavy:{n:"spin",T:.82,hit:.36,dmg:62,range:3.5,arc:105,st:24,push:5,brk:1,k:[[0,null],[.24,{p:[.36,-.14,-.16],d:[.9,.22,-.3],e:[-1,0,-.3]},oe],[.44,{p:[-.1,-.17,-.44],d:[-.96,.04,-.2],e:[-1,0,.5]},yn],[.58,{p:[-.1,-.2,-.4],d:[-.98,0,.1],e:[-1,0,.6]},oe],[.82,null,oe]]}},sword:{mesh:"qinggang",R:{at:0,z:[0,-.35,-.9]},L:null,idle:{p:[.27,-.255,-.44],d:[-.22,.9,-.36],e:[-.2,.2,-1]},run:{p:[.3,-.3,-.36],d:[.1,.8,.5],e:[0,.5,-1]},block:{p:[.2,-.13,-.44],d:[-.88,.46,-.06],e:[0,.1,-1]},low:{p:[.26,-.44,-.3],d:[-.2,.9,-.3],e:[0,0,-1]},atk:[{n:"cut1",T:.4,hit:.17,dmg:32,range:2.5,arc:58,st:7,push:1.4,k:[[0,null],[.1,{p:[.34,.02,-.34],d:[.55,.8,.12],e:[-.5,-.5,-.6]},oe],[.24,{p:[-.08,-.25,-.52],d:[-.8,-.22,-.55],e:[-.5,-.8,.1]},yn],[.3,{p:[-.1,-.27,-.5],d:[-.85,-.3,-.4],e:[-.4,-.9,.1]},oe],[.4,null,oe]]},{n:"cut2",T:.4,hit:.16,dmg:32,range:2.5,arc:58,st:7,push:1.4,k:[[0,null],[.1,{p:[-.1,-.1,-.46],d:[-.86,.42,-.22],e:[.6,.2,-.7]},oe],[.23,{p:[.33,-.17,-.5],d:[.82,.06,-.55],e:[1,-.1,.2]},yn],[.3,{p:[.35,-.19,-.48],d:[.88,.02,-.42],e:[1,-.1,.2]},oe],[.4,null,oe]]},{n:"cut3",T:.56,hit:.25,dmg:46,range:2.7,arc:36,st:10,push:2.6,k:[[0,null],[.16,{p:[.2,.1,-.3],d:[.1,.9,.42],e:[0,.2,-1]},oe],[.28,{p:[.1,-.27,-.58],d:[-.05,-.28,-.95],e:[0,-1,-.2]},yn],[.38,{p:[.1,-.31,-.55],d:[-.06,-.36,-.93],e:[0,-1,-.2]},oe],[.56,null,oe]]}],heavy:{n:"lunge",T:.7,hit:.3,dmg:74,range:3.4,arc:24,st:22,push:4,brk:1,lunge:3.2,k:[[0,null],[.2,{p:[.32,-.12,-.16],d:[-.1,.12,-.99],e:[0,-1,0]},oe],[.34,{p:[.1,-.14,-.74],d:[-.02,.02,-1],e:[0,-1,0]},yn],[.46,{p:[.1,-.15,-.72],d:[-.02,.02,-1],e:[0,-1,0]},oe],[.7,null,oe]]}},xbow:{mesh:"xbow",gun:1,R:{at:-.055,z:null},L:{},idle:{p:[.2,-.235,-.36],d:[-.05,.99,.02],e:[-.05,.03,-1]},aim:{p:[0,-.121,-.33],d:[0,1,0],e:[0,0,-1]},run:{p:[.22,-.3,-.3],d:[-.3,.85,.3],e:[-.62,.3,-.7]},block:{p:[.12,-.18,-.34],d:[-.6,.8,0],e:[-.8,-.5,-.3]},low:{p:[.22,-.44,-.28],d:[0,.9,.3],e:[0,-.4,-1]},atk:[],heavy:null}},Zr=(n,t,e)=>({p:L.lerp(n.p,t.p,e),d:L.norm(L.lerp(n.d,t.d,e)),e:L.lerp(n.e,t.e,e)}),tl=class{constructor(t){this.K=t;let e=this.o=t.mesh("arms");this.t=e.t,this.row=e.row;let i=t.E;i.scene.remove(e.m),i.view.add(e.m),i.swap.splice(i.swap.indexOf(e.m),1),this.W={};for(let a in nn){let o=t.mesh(nn[a].mesh);i.scene.remove(o.m),i.view.add(o.m),i.swap.splice(i.swap.indexOf(o.m),1),o.m.visible=!1,o.u.uKL.value=e.u.uKL.value,o.u.uKC.value=e.u.uKC.value,this.W[a]=o}this.cur=null,this.next="spear",this.sw=0,this.pose=null,this.a=null,this.sway=[0,0],this.bob=0,this.kick=0,this.blk=0,this.aim=0,this.run=0,this.low=0,this.hands=null,this.kt=9,this.reload=0,this.R=Array.from({length:li},()=>[0,0,0,1]),this.P=Array.from({length:li},()=>[0,0,0]);let s=t.bi,r=this.t;this.rest={};for(let a of"LR"){let o=d=>r.p[s[a+" "+d]],l=o("Hand"),c=L.norm(L.sub(o("Finger2"),l)),h=L.norm(L.sub(o("Finger1"),o("Finger4"))),A=L.norm(L.cross(c,h));L.dot(A,[a==="L"?-1:1,0,0])<0&&(A=L.mul(A,-1)),this.rest[a]={h:l,curl:L.norm(L.cross(c,A)),l1:L.len(L.sub(o("Forearm"),o("UpperArm"))),l2:L.len(L.sub(l,o("Forearm")))}}}equip(t){t===this.cur&&!this.sw||t===this.next&&this.sw>0||(this.next=t,this.sw<=0&&(this.sw=1),this.a=null)}attack(t,e=1){return this.a={...t,t:0,sp:e,from:this.pose},this.a}recoil(t=1){this.kick=t}posed(t,e){let i=t.idle;this.run>.01&&(i=Zr(i,t.run,oe(this.run))),t.aim&&this.aim>.01&&(i=Zr(i,t.aim,oe(this.aim))),this.blk>.01&&(i=Zr(i,t.block,yn(this.blk)));let s=this.a;if(s&&s.t<s.T){let a=s.k,o=1;for(;o<a.length-1&&s.t>a[o][0];)o++;let l=o===1?s.from||i:a[o-1][1]||i,c=a[o][1]||i,h=(s.t-a[o-1][0])/(a[o][0]-a[o-1][0]);i=Zr(l,c,(a[o][2]||oe)(Math.max(0,Math.min(1,h))))}let r=this.sw>0?this.sw>.5?(1-this.sw)*2:this.sw*2:this.low;return r>0&&(i=Zr(i,t.low,oe(Math.min(1,r)))),i}tick(t){if(this.sw>0){let i=this.sw;this.sw=Math.max(0,this.sw-t*4.2),i>.5&&this.sw<=.5&&(this.cur=this.next)}this.cur||(this.cur=this.next);let e=this.a;e&&(e.t+=t*e.sp,e.t>=e.T&&(this.a=null))}update(t,e,i){let s=this.K,r=(S,R,w)=>S+(R-S)*Math.min(1,t*w);this.cur||(this.cur=this.next),this.run=r(this.run,i.run&&!this.a?1:0,9),this.blk=r(this.blk,i.block?1:0,18),this.aim=r(this.aim,i.aim?1:0,14),this.low=r(this.low,i.low?1:0,8),this.kick=Math.max(0,this.kick-t*6),this.sway[0]=r(this.sway[0],Math.max(-.05,Math.min(.05,-i.mx*.0011)),10),this.sway[1]=r(this.sway[1],Math.max(-.04,Math.min(.04,i.my*.0011)),10);let a=nn[this.cur],o=this.posed(a,t);this.pose=o;let l=i.speed,c=1-this.aim*.8,h=Math.sin(i.step*Math.PI)*.012*Math.min(1,l/4)*c,A=-Math.abs(Math.cos(i.step*Math.PI))*.012*Math.min(1.5,l/4)*c+Math.sin(i.time*1.6)*.0022,d=[o.p[0]+h+this.sway[0]*c,o.p[1]+A+this.sway[1]*c+i.land*-.05-i.crouch*.012,o.p[2]+this.kick*.055],f=L.norm([o.d[0]+this.sway[0]*1.6,o.d[1]-this.sway[1]*1.2,o.d[2]]),m=o.e;this.kick&&a.gun&&(m=[m[0],m[1]+this.kick*.1,m[2]]);let g=[e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w],u=[e.position.x,e.position.y,e.position.z],p=S=>et.rot(g,S),E=S=>L.add(u,et.rot(g,S)),y=L.sub(m,L.mul(f,L.dot(m,f)));y=L.norm(y);let _=L.cross(f,y),v=et.basis(p(_),p(f),p(y)),C=E(d);this.hands={};let I=a.R.at,x=L.sub(C,L.mul(p(f),I));this.wq=v,this.org=x,this.dir=p(a.gun?y:f);for(let S in this.W){let R=this.W[S];R.m.visible=S===this.cur&&!i.hide,R.m.visible&&s.setMat(R.row,0,v,x,1)}if(this.o.m.visible=!i.hide,i.hide)return;for(let S of["R","L"]){let R=a[S],w=S==="R"?1:-1,b=E(S==="R"?[.215,-.34,.12]:[-.15,-.5,.1]),Q,F,H=this.t.grip[S];if(S==="L"&&(!R||a.gun&&this.reload>0)){let U=this.reload>0?Math.sin(Math.min(1,this.reload)*Math.PI):0,z=et.basis(...((G,Y)=>{let X=L.norm(L.sub(Y,L.mul(G,L.dot(G,Y))));return[p(L.cross(G,X)),p(G),p(X)]})(L.norm([.25,.75,-.35]),[.25,-.1,-.95]));F=et.mul([],z,et.inv(H.q)),Q=E(R?[-.1+U*.14,-.3+U*.1,-.34+U*.06]:[-.25+h,-.4+A+this.blk*.16,-.36])}else if(a.gun&&S==="L"){let U=L.norm(y),z=L.norm(L.add(L.mul(_,-w*-.35),L.mul(f,.9))),G=L.norm(L.sub(z,L.mul(U,L.dot(U,z)))),Y=et.basis(p(L.cross(U,G)),p(U),p(G));F=et.mul([],Y,et.inv(H.q)),Q=L.sub(L.add(x,L.add(L.mul(p(y),.13),L.mul(p(f),-.03))),et.rot(F,H.p))}else{let U=f,z=a.gun?y:R.z,G=L.norm(L.sub(z,L.mul(U,L.dot(U,z)))),Y=et.basis(p(L.cross(U,G)),p(U),p(G));F=et.mul([],Y,et.inv(H.q));let X=L.add(x,L.mul(p(f),R.at));Q=L.sub(X,et.rot(F,H.p))}this.arm(S,b,Q,F,p([w*.55,-1,.15]),S==="L"&&!R?.45:1)}{let S=E([.03,-.5,.12]),R=s.bi["L UpperArm"]-1,w=s.bi["R UpperArm"]-1;for(let b=0;b<li;b++)b>=R&&b<R+19||b>=w&&b<w+19||s.setMat(this.row,b,[0,0,0,1],S,0)}this.kt+=t,this.kt>.35&&(s.keyLights(this.o.u,[u[0],u[1]-1.3,u[2]],this.kt>5?1:.6),this.kt=0);let D=i.env;this.o.u.uChEnv.value=D;for(let S in this.W)this.W[S].u.uChEnv.value=D}arm(t,e,i,s,r,a){let o=this.K,l=o.bi,c=this.t,h=this.rest[t],A=this.R,d=this.P,f=l[t+" UpperArm"],m=f-1,g=h.l1,u=h.l2,p=L.sub(i,e),E=L.len(p),y=(g+u)*.998;E>y&&(e=L.add(e,L.mul(p,(E-y)/E)),p=L.sub(i,e),E=y);let _=L.norm(p),v=L.norm(L.sub(r,L.mul(_,L.dot(r,_)))),C=Math.max(-1,Math.min(1,(g*g+E*E-u*u)/(2*g*E))),I=L.add(e,L.add(L.mul(_,g*C),L.mul(v,g*Math.sqrt(1-C*C)))),x=Q=>c.p[Q],D=Q=>c.r[Q],S=et.from(L.sub(x(f+1),x(f)),L.sub(I,e));d[f]=e,A[f]=et.mul([],S,D(f)),d[m]=e,A[m]=A[f],d[f+1]=I;let R=et.mul([],s,et.inv(D(f+2))),w=et.from(L.sub(x(f+2),x(f+1)),L.sub(i,I));{let Q=L.norm(L.sub(i,I)),F=et.rot(w,h.curl),H=et.rot(R,h.curl),U=rt=>L.norm(L.sub(rt,L.mul(Q,L.dot(rt,Q)))),z=U(F),G=U(H),Y=L.dot(L.cross(z,G),Q),X=L.dot(z,G);w=et.mul([],et.axis(...Q,Math.atan2(Y,X)*.72),w)}A[f+1]=et.mul([],w,D(f+1)),d[f+2]=i,A[f+2]=s;let b=[[18,38,62],[62,142,196],[68,150,204],[72,154,208],[74,156,210]];for(let Q=0;Q<5;Q++){let F=f+2,H=[0,0,0,1];for(let U=0;U<3;U++){let z=f+3+Q*3+U,G=h.curl,Y=et.axis(...G,b[Q][U]*NI*a);d[z]=L.add(d[F],et.rot(R,et.rot(H,L.sub(x(z),x(F))))),A[z]=et.mul([],R,et.mul([],Y,D(z))),F=z,H=Y}}for(let Q=m;Q<f+18;Q++){let F=D(Q),H=x(Q),U=et.mul([],A[Q],et.inv(F)),z=et.rot(U,H);o.setMat(this.row,Q,U,L.sub(d[Q],z),1)}}tip(t=1.2){return L.add(this.org,L.mul(this.dir,t))}}});var il,Cd,_d,yd,nl,Hc=ce(()=>{Cs();el();il=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Cd=n=>Math.atan2(Math.sin(n),Math.cos(n)),_d=[{k:"body",n:"\uBAB8",d:["\uCD5C\uB300 \uCCB4\uB825 +25","\uCD5C\uB300 \uCCB4\uB825 +25, \uC57D \uD6A8\uACFC +12","\uCD5C\uB300 \uCCB4\uB825 +30, \uC4F0\uB7EC\uC9C8 \uACF5\uACA9\uC744 \uD55C \uBC88 \uBC84\uD300"]},{k:"blade",n:"\uB0A0",d:["\uCC3D\uACFC \uAC80 \uD53C\uD574 +15%","\uCC3D\uACFC \uAC80 \uD53C\uD574 +15%, \uAC15\uACF5 \uAE30\uB825 \uC18C\uBAA8 \uAC10\uC18C","\uCC3D\uACFC \uAC80 \uD53C\uD574 +20%"]},{k:"net",n:"\uC804\uC220\uB9DD",d:["\uC804\uC220\uB9DD \uC6A9\uB7C9 +2","\uD68C\uBCF5 \uC18D\uB3C4 +50%, \uD6A8\uACFC \uC2DC\uAC04 +30%","\uACFC\uBD80\uD558\uAC00 \uC606 \uC801\uC5D0\uAC8C \uBC88\uC9D0"]},{k:"step",n:"\uAC78\uC74C",d:["\uBC1C\uC18C\uB9AC -30%","\uC801\uC774 \uC54C\uC544\uCC44\uB294 \uC18D\uB3C4 -25%","\uD68C\uD53C \uAE30\uB825 \uC18C\uBAA8 \uC808\uBC18"]},{k:"bolt",n:"\uC5F0\uB178",d:["\uD0C4\uCC3D +3","\uD654\uC0B4 \uD53C\uD574 +25%","\uD0C4\uCC3D +3, \uC7A5\uC804 \uC18D\uB3C4 +40%"]}],yd=[40,70,110],nl=class{constructor(t){this.G=t,this.p=[0,0,0],this.v=[0,0,0],this.up={body:0,blade:0,net:0,step:0,bolt:0},this.coins=0,this.heals=3,this.bolts=24,this.mag=8,this.has={spear:1,xbow:1,sword:0},this.w="spear",this.netOn=!1,this.baby=null,this.reset([0,0,0],0)}get maxHp(){return 100+[0,25,50,80][this.up.body]}get maxNet(){return 8+(this.up.net>0?2:0)}get magMax(){return 8+(this.up.bolt>0?3:0)+(this.up.bolt>2?3:0)}get dmgK(){return[1,1.15,1.3,1.5][this.up.blade]}reset(t,e){this.p=[t[0],t[1]||0,t[2]],this.v=[0,0,0],this.yaw=e,this.pitch=0,this.hp=this.maxHp,this.st=100,this.stw=0,this.net=this.maxNet,this.gr=!0,this.cr=!1,this.eye=1.66,this.inv=0,this.dash=0,this.stun=0,this.combo=0,this.comboT=0,this.blkT=9,this.block=!1,this.aim=!1,this.relT=0,this.fireT=0,this.healT=0,this.step=0,this.stepI=0,this.noise=0,this.spd=0,this.dead=!1,this.shake=0,this.kick=[0,0],this.roll=0,this.hurtT=9,this.runT=0,this.running=!1,this.landK=0,this.fov=66,this.last=this.maxHp,this.atkH=0,this.low=0,this.fatal=0,this.mag=Math.min(this.mag,this.magMax),this.baby&&(this.baby.calm=100,this.baby.cry=!1)}fwd(){return[Math.sin(this.yaw),0,Math.cos(this.yaw)]}dir(){let t=Math.cos(this.pitch);return[Math.sin(this.yaw)*t,Math.sin(this.pitch),Math.cos(this.yaw)*t]}eyeP(){return[this.p[0],this.p[1]+this.eye,this.p[2]]}use(t){!this.has[t]||this.w===t||(this.w=t,this.G.view.equip(t),this.G.au.play("swing",{v:.25,rate:.8}),this.G.net?.close?.())}step_(t,e){let i=this.G,s=i.W,r=i.au,a=!i.lockIn&&!this.dead,o=a?e.k:{},l=a?e.hit:{},c=a?e.up:{};this.hurtT+=t,this.inv=Math.max(0,this.inv-t),this.stun=Math.max(0,this.stun-t),this.comboT-=t,this.fireT-=t,i.view.tick(t),this.shake=Math.max(0,this.shake-t*2.6),this.fatal=Math.max(0,this.fatal-t);let h=.0021*e.sens*(this.aim?.6:1)*(i.netOpen?.75:1);(a||i.softLook)&&(this.yaw-=e.mx*h,this.pitch=il(this.pitch-e.my*h*(e.inv?-1:1),-1.35,1.35)),this.kick[0]*=Math.exp(-t*11),this.kick[1]*=Math.exp(-t*11),l.run&&(this.runT=0),o.run&&(this.runT+=t);let A=(o.r?1:0)-(o.l?1:0)+(a&&e.ax||0),d=(o.f?1:0)-(o.b?1:0)-(a&&e.az||0),f=Math.hypot(A,d);f>1&&(A/=f,d/=f),c.run&&this.runT<.24&&this.dash<=0&&this.stun<=0&&this.doDash(A,d),l.crouch&&(this.cr=!this.cr,this.cr&&(this.running=!1)),this.cr&&o.run&&this.runT>.24&&this.head()&&(this.cr=!1),l.jump&&(this.cr?this.head()&&(this.cr=!1):this.gr&&this.st>8&&this.stun<=0&&(this.v[1]=4.9,this.gr=!1,this.useSt(8),r.play("jump",{v:.4})));let m=this.w!=="xbow",g=!!i.view.a;this.running=o.run&&this.runT>.16&&d>.3&&this.st>1&&!this.cr&&!this.block&&!this.aim&&this.stun<=0&&!(this.soothe>0);let u=this.running?6:this.cr?1.9:3.5;(this.block||this.aim)&&(u=Math.min(u,2.1)),g&&(u*=.55),(this.healT>0||this.soothe>0)&&(u=Math.min(u,1.4)),this.stun>0&&(u=0),this.running&&this.useSt(8.5*t,.35);let p=this.fwd(),E=[-p[2],0,p[0]],y=i.app&&i.stepApproach(t),_=y?y[0]:(p[0]*d+E[0]*A)*u,v=y?y[1]:(p[2]*d+E[2]*A)*u,C=this.gr?13:3.2;if(this.dash>0){this.dash-=t;let w=Math.max(0,this.dash/.26);this.v[0]=this.dd[0]*(3.2+9.5*w),this.v[2]=this.dd[1]*(3.2+9.5*w)}else{let w=1-Math.exp(-C*t);this.v[0]+=(_-this.v[0])*w,this.v[2]+=(v-this.v[2])*w}this.v[1]-=13.5*t;let I=this.p[1];s.move(this.p,this.v[0]*t,this.v[2]*t,.33,this.cr?1.1:1.72);for(let w of i.npcs)if(!i.lockIn&&!w.gone&&!w.o.holo&&!w.hidden&&Math.abs(w.p[1]-this.p[1])<1.4){let b=this.p[0]-w.p[0],Q=this.p[2]-w.p[2],F=Math.hypot(b,Q);if(F<.72&&F>1e-4){let H=(.72-F)*.6;s.move(this.p,b/F*H,Q/F*H,.33,1.72)}}for(let w of i.foes)if(!w.dead&&Math.abs(w.p[1]-this.p[1])<1.6){let b=this.p[0]-w.p[0],Q=this.p[2]-w.p[2],F=Math.hypot(b,Q),H=w.rad+.52;if(F<H&&F>1e-4){let U=(H-F)*.7;s.move(this.p,b/F*U,Q/F*U,.33,1.72)}}this.p[1]+=this.v[1]*t;let x=s.floor(this.p[0],this.p[2],this.p[1]+.52);if(this.p[1]<=x){if(!this.gr){let w=-this.v[1];w>3&&(r.play("land",{v:il(w/9,.3,1)}),this.landK=il(w/8),this.noise=Math.max(this.noise,5*w/5*this.quiet()),w>9.5&&this.hurt((w-9.5)*9,null,{red:1}),this.jolt(w*.8))}this.p[1]=this.gr?this.p[1]+(x-this.p[1])*Math.min(1,t*18):x,Math.abs(this.p[1]-x)<.01&&(this.p[1]=x),this.v[1]=0,this.gr=!0}else this.p[1]-x>.06&&this.v[1]<-.8&&(this.gr&&this.p[1]-x<.5?this.p[1]=Math.max(x,this.p[1]-5*t):this.gr=!1);this.landK=Math.max(0,this.landK-t*4),this.spd=Math.hypot(this.v[0],this.v[2]);let D=this.cr?1.02:1.66;if(this.eye+=(D-this.eye)*Math.min(1,t*11),this.noise=Math.max(0,this.noise-t*16),this.gr&&this.spd>.5&&(this.step+=this.spd*t/(this.running?1.5:this.cr?.95:1.15),(this.step|0)!==this.stepI)){this.stepI=this.step|0;let w=this.running?.5:this.cr?.1:.27;r.play("step",{v:w,rate:this.running?1.05:1,rev:.4}),this.noise=Math.max(this.noise,(this.running?9.5:this.cr?.9:4)*this.quiet()),this.running&&i.fx.splash([this.p[0],this.p[1]+.02,this.p[2]],3)}if(this.stw-=t,this.stw<=0&&!this.block&&(this.st=Math.min(100,this.st+34*t)),this.hp<this.maxHp*.4&&this.hurtT>6&&!this.dead&&!i.inFight&&(this.hp=Math.min(this.maxHp*.4,this.hp+4*t)),i.diff===0&&this.hurtT>5&&!this.dead&&(this.hp=Math.min(this.maxHp,this.hp+3*t)),l.n1&&!i.netOpen&&this.use("spear"),l.n2&&!i.netOpen&&this.use("xbow"),l.n3&&!i.netOpen&&this.use("sword"),e.wheel&&!i.netOpen&&a){let w=["spear","xbow","sword"].filter(b=>this.has[b]);this.use(w[(w.indexOf(this.w)+(e.wheel>0?1:w.length-1))%w.length])}let S=this.stun<=0&&this.healT<=0&&!i.netOpen&&i.view.sw<=0&&this.dash<=.06&&!(this.soothe>0);if(m){this.aim=!1;let w=!!o.blk&&S&&(!g||this.canBreak());w&&!this.block&&(this.blkT=0,g&&(i.view.a=null)),this.block=w,w&&(this.blkT+=t),l.atk&&S&&!this.block&&(this.atkH=0,this.want=.25),this.want>0&&(this.want-=t,this.tryAtk(!1)&&(this.want=0)),o.atk&&S&&(this.atkH+=t,this.atkH>.34&&this.tryAtk(!0)&&(this.atkH=-9))}else{if(this.block=!1,this.aim=!!o.blk&&S,this.relT>0){if(this.relT-=t*(this.up.bolt>2?1.4:1),i.view.reload=il(this.relT/1.25),this.relT<=0){let w=Math.min(this.magMax-this.mag,this.bolts);this.mag+=w,this.bolts-=w,i.view.reload=0}}else o.atk&&S&&this.fireT<=0&&(this.mag>0?this.fire():l.atk&&this.reload());l.reload&&this.reload()}let R=i.view.a;R&&!R.did&&R.t>=R.hit&&(R.did=!0,this.strike(R)),l.heal&&this.heals>0&&this.hp<this.maxHp&&this.healT<=0&&this.stun<=0&&(this.heals--,this.healT=1.1,r.play("heal",{v:.5}),i.view.a=null),this.healT>0&&(this.healT-=t,this.hp=Math.min(this.maxHp,this.hp+(48+(this.up.body>1?12:0))*t/1.1)),this.net=Math.min(this.maxNet,this.net+t*(this.up.net>1?.36:.24)),this.babyStep(t,o),this.last+=(this.hp-this.last)*Math.min(1,t*3)}quiet(){return this.up.step>0?.7:1}head(){let t=[this.p[0],this.p[1]+.9,this.p[2]];return!this.G.W.ray(t,[0,1,0],.95)}canBreak(){let t=this.G.view.a;return t&&t.did&&t.t>t.hit+.05}useSt(t,e=.55){this.st=Math.max(0,this.st-t),this.stw=e}doDash(t,e){let i=this.up.step>2?9:17;if(this.st<6)return;this.useSt(i,.5);let s=this.fwd(),r=[-s[2],0,s[0]];!t&&!e&&(e=-1),this.dd=[s[0]*e+r[0]*t,s[2]*e+r[2]*t],this.dash=.26,this.inv=Math.max(this.inv,.3),this.cr=!1,this.roll=-t*.06,this.G.au.play("dash",{v:.5}),this.noise=Math.max(this.noise,6*this.quiet()),this.G.view.a=null,this.G.stat.dash++,this.jolt(2),this.gr&&this.G.fx.dust(this.p,4,.5)}tryAtk(t){let e=this.G,i=nn[this.w],s=e.view.a;if(s&&(s.t<s.hit+(t?.02:.09)||s.heavy)||this.st<4||this.stun>0)return!1;let r=t?i.heavy:i.atk[this.comboT>0?this.combo%i.atk.length:0];t?this.combo=0:(this.combo=this.comboT>0?this.combo+1:1,this.comboT=r.T+.35),this.useSt(r.st*(t&&this.up.blade>1?.65:1),t?.8:.5);let a=e.view.attack(r);a.heavy=t;let o=e.nearFoe(5,28);if(o&&this.gr){let l=Math.hypot(o.p[0]-this.p[0],o.p[2]-this.p[2]),c=Math.max(0,l-r.range*.62),h=Math.min(r.lunge?9:5.5,c*7),A=[(o.p[0]-this.p[0])/l,(o.p[2]-this.p[2])/l];this.v[0]=A[0]*h,this.v[2]=A[1]*h}else if(r.lunge){let l=this.fwd();this.v[0]+=l[0]*6,this.v[2]+=l[2]*6}return e.au.play(this.w==="sword"?"sword":"swing",{v:t?.8:.55,rate:t?.82:1,delay:Math.max(0,r.hit-.13)}),this.noise=Math.max(this.noise,5),this.cr=!1,!0}strike(t){let e=this.G,i=this.eyeP(),s=this.fwd(),r=[];for(let l of e.foes){if(l.dead||l.gone)continue;let c=l.p[0]-this.p[0],h=l.p[2]-this.p[2],A=Math.hypot(c,h)-l.rad;if(A>t.range||Math.abs(l.p[1]-this.p[1])>1.6)continue;let d=Math.abs(Cd(Math.atan2(c,h)-this.yaw));d>t.arc*Math.PI/180+Math.atan2(l.rad,Math.max(.5,A+l.rad))&&A>.35||e.W.los(i,[l.p[0],l.p[1]+1.2,l.p[2]])&&r.push([d+A*.1,l])}r.sort((l,c)=>l[0]-c[0]);let a=t.arc>50?5:t.arc>30?2:1,o=0;for(let[,l]of r.slice(0,a)){let c=l.aware()?1:2.2;l.hurt(t.dmg*this.dmgK*c,{dir:s,push:t.push,brk:t.brk?3:this.w==="sword"?2.5:1,heavy:t.heavy,src:"p",w:this.w}),o++}if(o)e.stop=t.heavy?.085:.05,this.shake=Math.max(this.shake,t.heavy?.5:.25),this.G.stat.hits+=o;else{let l=this.dir(),c=e.W.ray(i,l,t.range);c&&!c.b.ground&&(e.fx.sparks(c.p,10,c.n,3.5),e.au.play("clang",{p:c.p,v:.35}),this.shake=.15)}}fire(){let t=this.G,e=this.dir(),i=this.aim?.003:.02+this.spd*.004,s=()=>(Math.random()-.5)*2*i,r=L.norm([e[0]+s(),e[1]+s(),e[2]+s()]),a=this.eyeP();this.mag--,this.fireT=.34,t.shots.push({p:[...a],d:r,v:62,dmg:24*(this.up.bolt>1?1.25:1),own:"p",l:1.4,c:[.45,1.6,1.3],q:L.add(t.view.org||a,L.mul(r,.3)),n:0}),t.view.recoil(1),this.kick[0]+=.018,this.kick[1]+=(Math.random()-.5)*.008,t.au.play("xfire",{v:.7}),this.noise=Math.max(this.noise,5.5),t.stat.shots++,this.mag||(this.relT=0)}reload(){if(!(this.relT>0||this.mag>=this.magMax)){if(this.bolts<=0){this.G.ui.toast("\uD654\uC0B4\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"),this.G.bark(null,["r3"]),this.G.au.play("hackno",{v:.4});return}this.relT=1.25,this.G.au.play("xload",{v:.6})}}jolt(t){let e=this.baby;e&&(e.calm=Math.max(0,e.calm-t),e.calm<35&&!e.cry&&(e.cry=!0,e.n=(e.n||0)+1,this.G.onCry?.()))}babyStep(t,e){let i=this.baby;if(this.soothe=0,!i)return;e.soothe&&this.spd<1.6&&!this.G.view.a&&(this.soothe=1,i.calm=Math.min(100,i.calm+21*t),i.sT>0||(i.sT=6,this.G.bark(null,["a1","a2"]))),i.sT=(i.sT||0)-t;let s=this.spd<.4;i.calm=Math.min(100,i.calm+t*(this.G.inFight?.8:s?this.cr?7:4.5:1.8)),this.running&&(i.calm=Math.max(0,i.calm-t*1.1)),i.cry&&i.calm>62&&(i.cry=!1,this.G.onCalm?.()),i.cry&&(this.noise=Math.max(this.noise,11))}hurt(t,e,{red:i=0,push:s=2,shot:r=0}={}){let a=this.G,o=a.au;if(this.dead||a.lockIn)return"miss";if(this.inv>0)return e&&!r&&a.stat.dodge++,"miss";t*=[.55,1,1.45][a.diff];let l=e?e.p||e:null,c=!0,h=0;if(l){let A=Cd(Math.atan2(l[0]-this.p[0],l[2]-this.p[2])-this.yaw);c=Math.abs(A)<1.35,h=A}if(this.block&&c&&!i){let A=L.add(this.eyeP(),L.mul(this.dir(),.8));return this.blkT<.21?(o.play("parry",{v:.9}),a.fx.sparks(A,26,this.dir(),6,[1,.8,.45]),a.stop=.09,this.shake=.35,this.st=Math.min(100,this.st+20),this.blkT=0,a.stat.parry++,r?"reflect":(e?.parried?.(),"parry")):(o.play("clang",{v:.7}),a.fx.sparks(A,12,this.dir(),4),this.useSt(t*1.15+4,.8),this.shake=Math.max(this.shake,.3),this.jolt(t*.35),t*=.12,this.st<=0&&(this.stun=.75,this.block=!1,o.play("break",{v:.6}),a.ui.toast("\uC790\uC138\uAC00 \uBB34\uB108\uC84C\uC2B5\uB2C8\uB2E4")),this.hp-=t,this.hurtT=0,this.hp<=0&&(this.hp=1),"block")}if(this.hp-=t,this.hurtT=0,a.stat.dmg+=t,this.shake=Math.max(this.shake,Math.min(1,.3+t/40)),this.kick[0]+=.03,this.kick[1]+=(h>0?1:-1)*.03,this.roll=(h>0?1:-1)*.05,o.play("hurt",{v:.8}),l){a.ui.hurtDir(h);let A=L.norm([this.p[0]-l[0],0,this.p[2]-l[2]]);this.v[0]+=A[0]*s,this.v[2]+=A[2]*s}if(t>5&&(this.healT=0,this.jolt(t*1.5)),t>24&&(this.stun=.28,a.view.a=null),this.hp<=0){if(this.up.body>2&&!this.saved)return this.saved=!0,this.hp=30,this.inv=1.2,a.ui.toast("\uD55C \uBC88 \uBC84\uD17C\uC2B5\uB2C8\uB2E4"),"hit";this.hp=0,this.dead=!0,a.onDeath()}return"hit"}cam(t,e,i){let s=e.cam,r=this.shake*this.shake,a=A=>Math.sin(i*A)*.6+Math.sin(i*A*1.7+2)*.4,o=this.gr?Math.min(1,this.spd/5):0;this.roll*=Math.exp(-t*7);let l=-Math.abs(Math.sin(this.step*Math.PI))*.035*o*(this.running?1.3:1),c=this.dead?-1*Math.min(1,(this.deadT=(this.deadT||0)+t)*1.6):(this.deadT=0,0);s.position.set(this.p[0],this.p[1]+this.eye+l-this.landK*.16+c,this.p[2]),s.rotation.order="YXZ",s.rotation.set(this.pitch+this.kick[0]+a(31)*r*.03-this.landK*.03,this.yaw+Math.PI+this.kick[1]+a(27)*r*.03,this.roll+a(23)*r*.02+(this.dead?.5*Math.min(1,this.deadT*1.4):0));let h=this.G.opt.fov+(this.running?5:0)+(this.dash>0?7:0)-(this.aim?18:0)-(this.G.netOpen?4:0);this.G.cine&&(h=this.G.cine.fov||h-14),this.fov+=(h-this.fov)*Math.min(1,t*9),s.fov=this.fov,s.updateProjectionMatrix(),s.updateMatrixWorld()}}});var ys,jr,De,FI,UI,PI,OI,kI,xd,GI,sl,rl,HI,vd,zc,Vc,al,Kc=ce(()=>{Cs();ys=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),jr=n=>Math.atan2(Math.sin(n),Math.cos(n)),De=Math.random,FI=n=>n[De()*n.length|0],UI={a:{clip:"atk_a",hit:.23,wind:.52,rec:.55,dmg:11,range:2.1,arc:55,lunge:1.5},b:{clip:"atk_b",hit:.23,wind:.42,rec:.6,dmg:11,range:2.1,arc:55,lunge:1.3},c:{clip:"atk_c",hit:.64,wind:.78,rec:.95,dmg:20,range:2.4,arc:42,lunge:2},dash:{clip:"atk_dash",hit:.3,wind:.62,rec:.9,dmg:17,range:2.4,arc:34,lunge:4.6},bash:{clip:"shield_bash",hit:.2,wind:.6,rec:.8,dmg:13,range:1.8,arc:50,lunge:1.6,stun:.35},kick:{clip:"hook",hit:.25,wind:.5,rec:.7,dmg:9,range:1.7,arc:45,lunge:1.2},red:{clip:"atk_s",hit:.4,wind:.86,rec:1,dmg:30,range:2.9,arc:80,lunge:2.2,red:1},wave:{clip:"atk_c",hit:.64,wind:.8,rec:1,dmg:22,range:0,arc:0,lunge:0,red:1,wave:1},leap:{clip:"atk_h",hit:.37,wind:.95,rec:1.15,dmg:32,range:3.3,arc:180,lunge:0,red:1,leap:1},th:{clip:"atk_dash",hit:.3,wind:.46,rec:.5,dmg:15,range:3.1,arc:20,lunge:2.6}},PI={grunt:{mesh:"grunt",hp:70,weap:["saber"],sp:[1.3,3.1,4.7],seq:[["a"],["a","b"],["c"],["dash"]],reach:1.9,coin:[7,13],guard:.22,sight:21},spear:{mesh:"grunt",hp:64,weap:["spear"],sp:[1.3,2.9,4.5],seq:[["th"],["th","th"],["c"]],reach:2.7,coin:[8,14],guard:.1,sight:21,two:1},gunner:{mesh:"gunner",hp:52,weap:["rifle"],sp:[1.3,2.8,4.4],seq:[["kick"]],reach:1.6,coin:[9,15],gun:1,sight:26,guard:0,f:0},heavy:{mesh:"heavy",hp:130,weap:["saber"],off:"shield",sp:[1.1,2.4,3.5],seq:[["bash"],["a"],["bash","c"]],reach:1.9,coin:[16,24],shield:90,sight:19,guard:0,rad:.42},xiahou:{mesh:"xiahou",name:"\uD558\uD6C4\uC740",hp:480,weap:["saber"],sp:[1.4,3.2,5.2],seq:[["a","b"],["a","b","c"],["dash"],["red"],["c"]],seq2:[["a","b","a"],["dash","b"],["red"],["wave","wave"],["wave","dash"],["a","c"]],reach:2,boss:1,sight:60,guard:.16,coin:[60,60],cd:[.5,1.2]},zhanghe:{mesh:"zhanghe",name:"\uC7A5\uD569",hp:620,weap:["zspear"],sp:[1.5,3.4,5.6],seq:[["th","th"],["th","c"],["red"],["leap"],["dash","th"]],seq2:[["th","th","red"],["leap","th"],["leap","leap"],["c","red"],["dash","c"]],reach:2.8,boss:1,sight:60,guard:.2,coin:[80,80],cd:[.4,1],two:1,tint:[1.4,.6,.4]}},OI=n=>{if(!n.att[0])return;let e=n.t,i=n.K.bi,s=i["R Hand"],r=e.grip.R,a=n.R[s],o=et.mul([],a,r.q),l=L.add(n.P[s],et.rot(a,L.mul(r.p,n.s))),c=et.rot(o,[0,1,0]),h=e.grip.L,A=et.rot(et.axis(0,1,0,n.yaw),[0,0,1]),d=L.dot(c,A)>0?1:-1,f=L.mul(c,d),m=L.add(l,L.mul(c,.46*d)),g=L.sub(L.mul(A,.5),L.mul(f,L.dot(L.mul(A,.5),f)));g=L.add(g,L.mul(L.cross(f,A),.6)),g=L.norm(L.sub(g,L.mul(f,L.dot(g,f))));let u=et.basis(L.cross(f,g),f,g),p=et.mul([],u,et.inv(h.q)),E=n.P[i["L UpperArm"]],y=L.len(L.sub(m,E)),_=n.two2=(n.two2??1)+((y<.62*n.s&&!n.gone2?1:0)-(n.two2??1))*.25;_>.02&&n.ik("L",L.sub(m,et.rot(p,L.mul(h.p,n.s))),L.add([0,-1,0],L.mul(A,-.4)),p,_)},kI=n=>{if(!n.att[0])return;let e=n.s,i=n.K.bi,s=n.t.grip.R,r=et.axis(0,1,0,n.yaw),a=et.rot(r,[0,0,1]),o=et.rot(r,[-1,0,0]),l=Math.min(1,n.wk||0),c=L.norm(L.add([0,1,0],L.add(L.mul(a,.06+.12*l),L.mul(o,.05)))),h=L.add(L.mul(o,-.75),L.mul(a,.65));h=L.norm(L.sub(h,L.mul(c,L.dot(h,c))));let A=et.basis(L.cross(c,h),c,h),d=et.mul([],A,et.inv(s.q)),f=n.P[i["R UpperArm"]],m=L.add(L.add(f,L.mul(a,.24*e)),L.add(L.mul(o,.1*e),[0,-.24*e,0]));n.ik("R",L.sub(m,et.rot(d,L.mul(s.p,e))),L.add([0,-1,0],L.add(L.mul(o,.55),L.mul(a,-.3))),d,1)},xd=n=>{(n.hold=(n.hold??0)+((n.up1?1:0)-(n.hold??0))*.2)>.5?kI(n):OI(n)},GI=n=>{if(!n.att[0]||n.gone2)return;let e=n.s,i=n.K.bi,s=n.t.grip.R,r=n.t.grip.L,a=n.ak=(n.ak??0)+((n.aimIK?1:0)-(n.ak??0))*.14,o=(n.pitch||0)*a-.62*(1-a),l=n.yaw+(n.hYaw||0)*a+.62*(1-a),c=[Math.sin(l)*Math.cos(o),Math.sin(o),Math.cos(l)*Math.cos(o)],h=et.axis(0,1,0,n.yaw),A=et.rot(h,[-1,0,0]),d=L.norm(L.cross([0,1,0],c)),f=L.cross(c,d),m=et.basis(d,f,c),g=n.P[i["R UpperArm"]],u=L.add(L.add(g,L.mul(c,(.27+.02*(1-a))*e)),L.add(L.mul(A,(-.075-.03*(1-a))*e),[0,(.015-.19*(1-a))*e,0])),p=et.mul([],m,et.inv(s.q));n.ik("R",L.sub(u,et.rot(p,L.mul(s.p,e))),L.add([0,-1,0],L.mul(A,.75)),p,1);let E=L.add(u,L.add(L.mul(c,.3*e),L.mul(f,.034*e))),y=L.add(L.mul(f,.55),L.mul(d,-.8));y=L.norm(L.sub(y,L.mul(c,L.dot(y,c))));let _=et.mul([],et.basis(L.cross(c,y),c,y),et.inv(r.q));n.ik("L",L.sub(E,et.rot(_,L.mul(r.p,e))),L.add([0,-1,0],L.mul(A,-.45)),_,1)},sl=class{constructor(t,e,i,s,r,a={}){this.G=t,this.p=[i,a.y||0,s],this.yaw=r,this.v=[0,0],this.rad=a.rad||.34,this.rig=new Wo(t.K,e,{anim:a.anim||"idle",scale:a.scale}),this.rig.p=this.p,this.rig.yaw=r,this.path=null,this.pt=De()*.4,this.go=null,this.turn=7,this.loco=a.anim||"idle",this.lt=0}face(t,e,i=1){let s=Math.atan2(t[0]-this.p[0],t[2]-this.p[2]);this.yaw+=jr(s-this.yaw)*Math.min(1,e*this.turn*i)}walk(t,e,i,s=.5){let r=this.G,a=t[0]-this.p[0],o=t[2]-this.p[2];if(Math.hypot(a,o)<s)return this.halt(i),!0;if(this.pt-=i,this.pt<=0||!this.path){this.pt=.45+De()*.25;let h=r.N.free(this.p,t)?[t]:r.N.path(this.p,t);this.path=h&&h.length?h:null,h||(this.pt=1.2)}if(!this.path)return this.halt(i),!1;let c=this.path[0];for(;this.path.length>1&&Math.hypot(c[0]-this.p[0],c[2]-this.p[2])<.45;)this.path.shift(),c=this.path[0];return this.steer(c[0]-this.p[0],c[2]-this.p[2],e,i),this.yaw+=jr(Math.atan2(this.v[0],this.v[1])-this.yaw)*Math.min(1,i*this.turn),!1}steer(t,e,i,s,r=9){let a=Math.hypot(t,e)||1,o=t/a*i,l=e/a*i;for(let h of this.G.foes)if(h!==this&&!h.dead){let A=this.p[0]-h.p[0],d=this.p[2]-h.p[2],f=Math.hypot(A,d);if(f<1.25&&f>.01){let m=(1.25-f)*2.2;o+=A/f*m,l+=d/f*m}}let c=Math.min(1,s*r);this.v[0]+=(o-this.v[0])*c,this.v[1]+=(l-this.v[1])*c}halt(t){let e=Math.min(1,t*10);this.v[0]-=this.v[0]*e,this.v[1]-=this.v[1]*e}moveBy(t){if(Math.abs(this.v[0])+Math.abs(this.v[1])>.001){this.G.W.move(this.p,this.v[0]*t,this.v[1]*t,this.rad,1.7);let e=this.G.W.floor(this.p[0],this.p[2],this.p[1]+.55);this.p[1]+=(e-this.p[1])*Math.min(1,t*12)}if(this.T&&!this.dead&&!this.scr&&this.aware?.()){let e=this.G.P,i=this.p[0]-e.p[0],s=this.p[2]-e.p[2],r=Math.hypot(i,s),a=this.rad+(this.T.boss?1.05:.92);if(r<a&&r>.001&&Math.abs(this.p[1]-e.p[1])<1.6){let o=(a-r)*Math.min(1,t*14)/r;this.G.W.move(this.p,i*o,s*o,this.rad,1.7)}}this.rig.yaw=this.yaw}gait(t,e,i=null){let s=Math.hypot(...this.v);this.lt-=e;let r=t,a=1,o=i||["walk","jog","run_fast"];if(s>.35){let l=Math.sin(this.yaw)*this.v[0]+Math.cos(this.yaw)*this.v[1],c=l<-.2?-1:1;s<2.1?(r=o[0],a=s/1.35*c):s<4?(r=o[1],a=s/2.9*c):(r=o[2],a=s/5.2)}if(r!==this.loco&&this.lt<=0)this.loco=r,this.lt=.14,this.rig.play(r,{fade:.2,speed:a,sync:s>.35});else if(r===this.loco&&s>.35){let l=this.rig.base[this.rig.base.length-1];l.sp=a}}},rl=class extends sl{constructor(t,e,i,s,r=0,a={}){let o=PI[e];super(t,o.mesh,i,s,r,{...a,rad:o.rad,scale:o.boss?1.07:.97+De()*.06}),this.T=o,this.type=e,this.o=a,this.hp=this.max=o.hp*(o.boss?[.75,1,1.25][t.diff]:1),this.home=[i,0,s],this.hy=r,this.st="idle",this.t=0,this.m=0,this.cd=1+De(),this.poise=0,this.pb=100,this.sh=o.shield||0,this.seen=0,this.last=null,this.gi=0,this.group=a.group||"x",this.strafe=De()<.5?1:-1,this.sT=0,this.pi=0,this.wT=0,this.jam=0,this.blind=0,this.nz=null,this.tag=0,this.barkT=3+De()*9,this.ph=1,this.see=0,this.fi=De()*3|0,this.dT=0,this.hidden=a.hidden;for(let l of o.weap)this.rig.attach(l,"R",{});o.off&&this.rig.attach(o.off,"L"),o.two&&(this.rig.fix=xd),o.gun&&(this.rig.fix=GI),o.boss&&(this.turn=8.5),this.trail=null,t.foes.push(this)}aware(){return this.st==="fight"||this.st==="atk"||this.T.boss}can(){return!this.dead&&this.st!=="stun"&&this.st!=="blind"}alert(t,e){if(this.dead||this.st==="stun"||this.st==="blind"){this.last=t;return}this.st!=="fight"&&this.st!=="atk"&&(e||(this.G.bark(this,this.T.gun?["v1","v3","v11"]:this.G.inFight?["v9","v10"]:["v1","v2","v3"],1),this.G.au.play("spot",{p:this.p,v:.35})),this.st="fight",this.t=0,this.cd=.7+De()*1.2,this.m=1,this.G.onSpot(this)),this.last=[...t],this.seen=0}step(t){let e=this.G,i=e.P;if(this.gone)return;if(this.rig.up1=this.T.two&&(this.st==="idle"||this.st==="sus")&&!this.dead,this.t+=t,this.tag-=t,this.dead){if(this.dT+=t,this.moveBy(t),this.halt(t),this.dT>9){let h=(this.dT-9)/1.6;this.rig.u.uFx.value.z=Math.max(.001,h*.85),h>1&&this.dispose()}return}if(this.scr){this.scr(this,t),this.moveBy(t);return}let s=i.eyeP(),r=i.p[0]-this.p[0],a=i.p[2]-this.p[2],o=Math.hypot(r,a),l=Math.abs(jr(Math.atan2(r,a)-this.yaw));if(this.d=o,this.poise=Math.max(0,this.poise-t*9),this.jam-=t,this.T.boss&&this.t>1.2&&(this.pb=Math.min(100,this.pb+t*5)),--this.fi<=0&&(this.fi=6,this.see=!i.dead&&o<45&&Math.abs(i.p[1]-this.p[1])<7&&e.W.los([this.p[0],this.p[1]+1.6,this.p[2]],[s[0],s[1]-.1,s[2]])?1:0),this.st==="blind"||this.st==="stun"){this.halt(t),this.sT-=t,this.st==="blind"&&(this.rig.play("nervous"),this.loco="nervous"),this.sT<=0&&(this.st=this.last?"search":"idle",this.aw&&(this.st="fight"),this.t=0,this.rig.stop(.2)),this.moveBy(t);return}if(!(this.st==="fight"||this.st==="atk")&&!i.dead){let h=e.light(i.p),A=(i.cr?.55:1)*(i.spd<.3?.85:1)*ys(.45+h*2.2,.45,1.1)*(i.up.step>1?.8:1),d=this.T.sight*A,f=0;this.see&&o<d&&l<1.05&&(f=.22+1.7*(1-o/d)**1.5),this.see&&o<2.2&&l<1.7&&(f=3),i.noise>o*(this.see?1:1.55)&&(f=Math.max(f,.55),this.m>.25&&(this.nz=[...i.p])),f*=[.65,1,1.35][e.diff]*(i.up.step>1?.75:1),this.m=ys(this.m+(f||-.22)*t),this.m>=1?this.alert(i.p):this.m>.42&&this.st==="idle"&&(this.st="sus",this.t=0,this.nz=[...i.p],e.bark(this,["v5","v2"],.7))}this.st==="idle"?this.patrol(t):this.st==="sus"?(this.halt(t),this.face(this.nz||i.p,t,.5),this.gait("look",t),this.t>1.6&&(this.st="search",this.t=0,this.last=this.nz)):this.st==="search"?this.search(t):this.st==="fight"?this.fight(t,o,l):this.st==="atk"&&this.attack(t,o,l),this.moveBy(t)}patrol(t){let e=this.o.patrol;this.rig.look=null,e?this.wT>0?(this.wT-=t,this.halt(t),this.gait("look",t)):this.walk([e[this.pi][0],0,e[this.pi][1]],this.T.sp[0],t)?(this.pi=(this.pi+1)%e.length,this.wT=1.5+De()*2.5):this.gait("idle",t):Math.hypot(this.p[0]-this.home[0],this.p[2]-this.home[2])>.8?(this.walk(this.home,this.T.sp[0],t),this.gait("idle",t)):(this.halt(t),this.yaw+=jr(this.hy-this.yaw)*Math.min(1,t*3),this.gait(this.o.idle||"idle",t)),this.barkT-=t,this.barkT<0&&this.d<16&&(this.barkT=24+De()*30,this.G.bark(this,["v13","v14","v15"]))}search(t){let e=this.last||this.home;this.t<14&&!this.arr?(this.walk(e,this.T.sp[1]*.75,t,1.1)&&(this.arr=1,this.t=0),this.gait("look",t),this.t>13&&(this.arr=1)):(this.halt(t),this.gait("look",t),this.yaw+=Math.sin(this.t*1.3)*t*.9,this.t>5&&(this.arr=0,this.st="idle",this.t=0,this.last=null,this.m=0,this.G.bark(this,["v6"],.8)))}fight(t,e,i){let s=this.G,r=s.P,a=this.T;if(r.dead){this.halt(t),this.gait("guard",t);return}if(this.rig.look=r.eyeP(),this.aw=1,this.see)this.seen=0,this.last=[...r.p];else if(this.seen+=t,this.seen>(a.boss?1e9:7)&&!s.noLose){this.st="search",this.t=0,this.arr=0,this.aw=0,this.rig.look=null,s.bark(this,["v4"],.8);return}if(this.cd-=t,this.rig.pitch*=.9,a.gun&&!s.noShoot)return this.shoot(t,e);let o=a.sp;!(this.tok||a.boss)&&s.token(this)&&(this.tok=!0);let c=a.reach*.9;if(!this.see&&this.last){this.walk(this.last,o[2],t,.8),this.gait("guard",t);return}if(a.boss&&e>7&&this.cd<=.3&&this.ph===2&&De()<t*1.4){this.begin(a.seq2.filter(h=>h[0]==="wave"||h[0]==="leap"||h[0]==="dash"));return}if(this.tok||a.boss)e>c+(this.cd>.3?1.1:.1)?(this.walk(r.p,e>5?o[2]:o[1],t,c*.9),this.gait("guard",t)):e<c*.55?(this.steer(-(r.p[0]-this.p[0]),-(r.p[2]-this.p[2]),1.8,t),this.face(r.p,t),this.gait("guard",t,["walk_c","walk_c","jog"])):(this.circle(t,e,c+.4),this.cd<=0&&i<.7&&this.begin(this.ph===2?a.seq2:a.seq));else{let h=4+this.gi%3*.7;e>h+1.5?this.walk(r.p,e>8?o[2]:o[1],t,h):this.circle(t,e,h),this.gait("guard",t,this.v2?["walk_c","walk_c","jog"]:null)}}circle(t,e,i){let s=this.G.P,r=(s.p[0]-this.p[0])/(e||1),a=(s.p[2]-this.p[2])/(e||1);De()<t*.35&&(this.strafe*=-1);let o=ys((e-i)*1.2,-1,1);this.steer(-a*this.strafe*.8+r*o,r*this.strafe*.8+a*o,Math.abs(o)>.5?1.7:1.05,t),this.face(s.p,t),this.gait("guard",t,["walk_c","walk_c","jog"])}begin(t){let e=FI(t);this.q=[...e],this.next()}next(){let t=this.q.shift();if(!t||this.jam>0){this.endAtk();return}let e={...UI[t]};this.A=e,this.st="atk",this.t=0,this.did=!1,this.gl=!1;let i=this.ph===2?.85:1,s=[1.25,1,.86][this.G.diff];e.wind*=i*s,this.rig.action(e.clip,{fade:.12,speed:Math.max(.05,e.hit*.78/e.wind),out:.22}),e.red&&this.G.au.play("alert",{p:this.p,v:.3,rate:1.5}),e.leap&&(this.lp=[...this.p],this.lt2=null)}endAtk(){this.st="fight",this.t=0;let t=this.T.cd||[1.3,2.6];this.cd=(t[0]+De()*(t[1]-t[0]))*[1.3,1,.75][this.G.diff],this.q=[],this.A=null,this.G.untoken(this)}attack(t,e){let i=this.A,s=this.G.P,r=this.G;if(!i)return this.endAtk();let a=i.wind,o=this.t,l=this.T.two?1.5:.95;if(o<a){if(this.halt(t),o<a*.8&&this.face(s.p,t,1.1),i.leap){if(!this.lt2&&o>a*.3&&(this.lt2=[...s.p],this.ring=r.fx.ring(this.lt2,i.range,[2.2,.25,.1],a*.7+.05,1),this.G.au.play("jump",{p:this.p,v:.8,rate:.7})),this.lt2){let c=ys((o-a*.3)/(a*.7)),h=c*c*(3-2*c);this.p[0]=this.lp[0]+(this.lt2[0]-this.lp[0])*h*.93,this.p[2]=this.lp[2]+(this.lt2[2]-this.lp[2])*h*.93,this.p[1]=Math.sin(c*Math.PI)*2.6}}else if(o>a*.62&&i.lunge&&e>i.range*.6){let c=i.lunge/(a*.38);this.v[0]=Math.sin(this.yaw)*c,this.v[1]=Math.cos(this.yaw)*c}if(!this.gl&&o>a*.45){this.gl=!0;let c=this.tip(l*.8);r.fx.flash(c,i.red?[1,.12,.05]:[1,.7,.3],1.8,.3,4),r.fx.add(c,[0,0,0],i.red?.22:.13,.28,i.red?[2,.16,.08]:[1.5,1,.5],2.4,0),i.red||r.au.play("tick",{p:this.p,v:.25,rate:1.4})}}else{if(this.sw||(this.sw=1,this.rig.act&&(this.rig.act.sp=1.05),r.au.play(this.T.two?"swing":"sword",{p:this.p,v:.7}),this.trail=r.fx.trail(i.red?[2.2,.22,.1]:this.type==="xiahou"&&this.ph===2?[.5,1.1,1.8]:[.8,.55,.4])),!this.did&&o>a+i.hit*.22)if(this.did=!0,this.halt(1),i.leap&&(this.p[1]=0,r.fx.ring(this.p,i.range*1.15,[2,.5,.2],.4),r.fx.dust(this.p,12,1.4),r.au.play("boom",{p:this.p,v:.7}),r.quake(this.p,.7),this.ring&&(this.ring.kill=1)),i.wave){let c=Math.atan2(s.p[0]-this.p[0],s.p[2]-this.p[2]);r.waves.push({p:[this.p[0],0,this.p[2]],d:[Math.sin(c),Math.cos(c)],t:0,dmg:i.dmg,src:this}),r.au.play("whiz",{p:this.p,v:.9,rate:.6})}else{let c=Math.hypot(s.p[0]-this.p[0],s.p[2]-this.p[2]),h=Math.abs(jr(Math.atan2(s.p[0]-this.p[0],s.p[2]-this.p[2])-this.yaw));c<i.range+.25&&h<i.arc*Math.PI/180+.12&&Math.abs(s.p[1]-this.p[1])<1.4&&s.hurt(i.dmg,this,{red:i.red,push:i.red?6:2.5})==="hit"&&(r.au.play("hit",{v:.7}),i.stun&&(s.stun=Math.max(s.stun,i.stun)))}if(this.halt(t*.6),this.trail&&o<a+.3){let c=this.tip(l),h=this.tip(l*.35);this.trail.q.push([h,c,1])}o>a+(this.q.length?i.rec*.42:i.rec)&&(this.sw=0,this.trail&&(this.trail.end=!0),this.trail=null,this.q.length&&(e<i.range+3.5||this.T.boss)?this.next():this.endAtk())}this.gait("guard",t)}tip(t){let e=this.rig.att[0];return e&&e.p?L.add(e.p,L.mul(et.rot(e.q,this.T.gun?[0,0,1]:[0,1,0]),t)):[this.p[0],this.p[1]+1.3,this.p[2]]}shoot(t,e){let i=this.G,s=i.P,r=this.S||(this.S={t:0,n:0,m:0});if(this.rig.aimIK=!0,r.m===0){if(!this.see){this.walk(this.last||s.p,this.T.sp[1],t,1.5),this.gait("guard",t);return}if(e<5){if(this.steer(this.p[0]-s.p[0],this.p[2]-s.p[2],2.6,t),this.face(s.p,t),this.gait("aim_idle",t,["walk_c","jog","jog"]),e<1.7&&this.cd<=0){this.begin([["kick"]]);return}}else e>17?(this.walk(s.p,this.T.sp[1],t,14),this.gait("aim_idle",t)):this.circle(t,e,10.5);this.cd<=0&&this.jam<=0&&e<24&&i.gunToken(this)&&(r.m=1,r.t=0,r.n=0,this.rig.action("aim_idle",{mask:"upper",loop:!0,fade:.2}));return}this.halt(t),this.face(s.p,t,1.2),this.gait("guard",t),r.t+=t;let a=L.add(this.tip(.7),[0,.052,0]),o=s.eyeP(),l=[o[0],o[1]-.32,o[2]],c=L.sub(l,a),h=L.len(c);if(this.rig.pitch=ys(Math.atan2(c[1],Math.hypot(c[0],c[2])),-.6,.6),this.jam>0||!this.see){r.m=0,this.cd=1.2,this.rig.stop(),i.unGun(this);return}if(r.m===1){let A=ys(r.t/.85);i.fx.beams.push({a,b:L.add(a,L.mul(c,.985)),c:[1.4,.12,.06],w:.004+.006*A,t:.02,T:.02,fa:1}),r.t>.85*[1.3,1,.8][i.diff]&&(r.m=2,r.t=.2)}else if(r.t>.17){r.t=0,r.n++;let A=.028+s.spd*.006+(s.dash>0?.1:0),d=()=>(De()-.5)*2*A,f=L.norm(L.add(L.mul(c,1/h),[d(),d()*.7,d()]));i.shots.push({p:a,d:f,v:46,dmg:8.5,own:this,l:1.2,c:[2.2,.7,.25],q:a,n:0}),i.fx.flash(a,[1,.55,.2],2.4,.06,6),i.fx.add(a,[0,0,0],.1,.05,[2,1.1,.5],3,0),i.au.play("shot",{p:this.p,v:.8}),this.rig.action("shoot",{mask:"upper",fade:.03}),r.n>=3+(i.diff>1?1:0)&&(r.m=0,this.cd=2+De()*1.6,i.unGun(this))}}parried(){this.T.boss?(this.pb-=34,this.rig.flinch(.7),this.pb<=0?this.stagger(3.2):this.A&&!this.q.length&&(this.t=Math.max(this.t,this.A.wind+this.A.rec*.5))):this.stagger(2.4)}stagger(t,e="nervous"){this.st="stun",this.sT=t,this.aw=1,this.pb=100,this.q=[],this.A=null,this.sw=0,this.trail&&(this.trail.end=!0,this.trail=null),this.ring&&(this.ring.kill=1),this.p[1]=this.G.W.floor(this.p[0],this.p[2],.6),this.G.untoken(this),this.G.unGun(this),this.S&&(this.S.m=0),this.rig.action("knock",{fade:.08,hold:!0,to:.62,out:.3}),this.G.au.play("break",{p:this.p,v:.5,rate:1.2}),this.stg=1}hurt(t,e={}){let i=this.G;if(this.dead||this.invul)return;let s=i.P,r=[this.p[0]-(e.dir?.[0]||0)*.28,this.p[1]+(e.y||1.25),this.p[2]-(e.dir?.[2]||0)*.28],a=e.dir?-(Math.sin(this.yaw)*e.dir[0]+Math.cos(this.yaw)*e.dir[2]):0,o=this.st==="stun";if(o&&(t*=1.6),this.sh>0&&a>.3&&!o&&!e.net){this.sh-=t*(e.brk||1)*.55,i.au.play("shield",{p:this.p,v:.9}),i.fx.sparks(r,14,[-(e.dir?.[0]||0),.4,-(e.dir?.[2]||0)],4.5),this.rig.flinch(.5),this.sh<=0&&(this.rig.detach("shield"),i.fx.sparks(r,40,[0,.6,0],6,[.6,.8,1]),this.stagger(1.9),i.au.play("break",{p:this.p,v:1})),this.alert(s.p,1);return}if(!o&&!e.net&&!e.heavy&&this.st==="fight"&&a>.4&&De()<this.T.guard?(this.rig.action("block",{fade:.05,to:.45,speed:1.4}),t*=.2,i.au.play("clang",{p:this.p,v:.8}),i.fx.sparks(r,16,L.mul(e.dir,-1),5),this.T.boss&&(this.pb-=4)):(i.au.play("hit",{p:this.p,v:.95}),i.fx.sparks(r,e.heavy?26:14,L.add(L.mul(e.dir||[0,1,0],-.6),[0,.3,0]),4.2,[1,.7,.35]),this.rig.flinch(e.heavy?1.2:.9),this.fl=1),this.hp-=t,this.hT=4,e.dir&&!this.T.boss&&(this.v[0]+=e.dir[0]*(e.push||1),this.v[1]+=e.dir[2]*(e.push||1)),this.T.boss&&(this.pb-=e.heavy?15:4,this.pb<=0&&!o&&this.stagger(3),this.hp/this.max<.52&&this.ph===1&&this.onPhase&&(this.ph=2,this.onPhase()),this.hp<=this.max*.06)){this.hp=this.max*.06,this.beat||(this.beat=!0,this.onBeat?.());return}if(this.hp<=0){this.die(e);return}if(this.T.boss||(this.poise+=t*(e.heavy?2:1),(this.poise>(this.T.shield?60:34)||e.heavy)&&(this.poise=0,this.st==="atk"&&this.endAtk(),e.heavy&&this.stagger(1),this.cd=Math.max(this.cd,.7))),this.alert(s.p,this.st==="fight"),e.src==="p")for(let l of i.foes)l.group===this.group&&l!==this&&Math.hypot(l.p[0]-this.p[0],l.p[2]-this.p[2])<9&&l.alert(s.p,1)}die(t={}){let e=this.G;this.dead=!0,this.dT=0,this.st="dead",e.untoken(this),e.unGun(this),this.trail&&(this.trail.end=!0,this.trail=null),this.ring&&(this.ring.kill=1),this.rig.look=null,this.rig.aimIK=!1,this.rig.gone2=1,this.rig.face={14:1,15:1},this.rig.action("death",{fade:.1,hold:!0,speed:1.35}),e.au.play("land",{p:this.p,v:.7,delay:.5}),t.dir&&(this.v[0]=t.dir[0]*(t.push||2)*1.2,this.v[1]=t.dir[2]*(t.push||2)*1.2);let[i,s]=this.T.coin;if(e.drop(this.p,i+De()*(s-i+1)|0,De()<.34?"bolt":De()<.22?"heal":null),e.stat.kills++,!t.quiet){let r=e.foes.find(a=>!a.dead&&a!==this&&a.group===this.group&&Math.hypot(a.p[0]-this.p[0],a.p[2]-this.p[2])<14&&a.see);r&&(r.alert(this.p),e.bark(r,["v12"],.5))}this.onDie?.(),e.onKill(this)}dispose(){this.gone||(this.gone=!0,this.rig.dispose(),HI(this.G,this))}},HI=(n,t)=>{let e=n.foes.indexOf(t);e>=0&&n.foes.splice(e,1)},vd=[9,10,9,10,11,10,11,10,12,12,10,10,12,13,13,10,11,13,10,11,11],zc=[4,4,3,3,3,8,0,0,0,6,6,-1,5,5,5,4,3,0,-1],Vc=(n,t)=>{let e=[],i=0;for(let r of n){let a=r.charCodeAt(0)-44032;if(a>=0&&a<11172){let o=a/588|0,l=a%588/28|0,c=a%28;zc[o]>=0&&e.push([i,zc[o],zc[o]===0?.9:.5]),e.push([i+.28,vd[l],vd[l]===9?.85:.7]),[16,17,26].includes(c)&&e.push([i+.75,0,.8]),i+=1}else".?!".includes(r)?(e.push([i,-1,0]),i+=2.6):r===","?(e.push([i,-1,0]),i+=1.3):i+=.12}e.push([i,-1,0]);let s=Math.max(.1,t-.15)/Math.max(1,i-2);return e.map(r=>[r[0]*s,r[1],r[2]])},al=class extends sl{constructor(t,e,i,s,r,a=0,o={}){super(t,i,s,r,a,o),this.id=e,this.name=o.name,this.idle=o.anim||"idle",this.fe=o.f?"f_":"",this.o=o,this.mood=o.mood||{},this.lookAt=o.look!==!1,t.npcs.push(this),o.weap&&this.rig.attach(o.weap,"R"),o.two&&(this.rig.fix=xd,this.rig.up1=1,this.rig.hold=1),this.tk=null,this.rig.face={...this.mood}}talk(t,e,i){this.tk={v:Vc(t,e),t:0,d:e},i&&!this.o.still&&this.rig.action(i,{mask:this.o.sit?"upper":"full",fade:.35,out:.5,from:De()*2,loop:!0})}hush(){this.tk&&(this.tk=null,this.rig.face={...this.mood},this.rig.act&&this.rig.stop(.5))}step(t){let e=this.G.P,i=Math.hypot(e.p[0]-this.p[0],e.p[2]-this.p[2]);if(this.d=i,this.o.two&&(this.rig.up1=!(this.scr||this.tk&&this.o.free)),this.scr?this.scr(this,t):(this.halt(t),this.gait(this.idle,t)),i<1.05&&i>.01&&!this.G.lockIn&&!this.o.sit&&!this.o.holo&&Math.abs(e.p[1]-this.p[1])<1.4){let r=(this.p[0]-e.p[0])/i,a=(this.p[2]-e.p[2])/i,o=r*this.v[1]-a*this.v[0]>=0?1:-1,l=Math.hypot(this.v[0],this.v[1])>.5?1.1:0,c=(1.05-i)*Math.min(1,t*9);this.G.W.move(this.p,(r-a*o*l)*c,(a+r*o*l)*c,this.rad,1.7)}this.moveBy(t);let s=this.lookP||(this.lookAt&&(i<5.5||this.tk)?e.eyeP():null);if(this.rig.look=s,this.turnTo&&!this.o.sit&&this.face(this.turnTo,t,.5),this.tk){let r=this.tk;r.t+=t;let a=0;for(;a<r.v.length-1&&r.v[a+1][0]<=r.t;)a++;let o={...this.mood},l=r.v[a],c=r.v[a+1],h=c?ys((r.t-l[0])/Math.max(.05,c[0]-l[0])):0;l[1]>=0&&(o[l[1]]=(o[l[1]]||0)+l[2]*(1-h*.55)),c&&c[1]>=0&&(o[c[1]]=(o[c[1]]||0)+c[2]*h*.6),o[16]=(o[16]||0)+Math.max(0,Math.sin(r.t*2.1))*.25,this.rig.face=o,r.t>r.d&&this.hush()}}dispose(){if(this.gone)return;this.gone=!0,this.rig.dispose();let t=this.G.npcs.indexOf(this);t>=0&&this.G.npcs.splice(t,1)}}});var Ae,Vt,zI,ol,Bd=ce(()=>{Mi();Hc();Ae=n=>document.querySelector(n),Vt=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},zI={spear:"\uCC3D",xbow:"\uC5F0\uB178",sword:"\uCCAD\uAC15\uAC80"},ol=class{constructor(t){this.G=t,this.c={},this.ents=[],this.dirs=[],this.seeD=[],this.v=new k,this.sel=0,this.ch=null,this.menu=null,this.mk=Ae("#mark"),Ae("#menu").addEventListener("pointerover",e=>{e.target.closest("button")&&t.au.play("hover",{v:.3,rev:0})}),Ae("#menu").addEventListener("click",e=>{e.target.closest("button")&&t.au.play("click",{v:.5,rev:0})})}set(t,e,i,s){let r=t+(s||"");if(this.c[r]===i)return;this.c[r]=i;let a=this.c["$"+t]||=Ae(e);s==="html"?a.innerHTML=i:s==="sx"?a.style.transform=`scaleX(${i})`:s&&s[0]==="."?a.classList.toggle(s.slice(1),!!i):a.textContent=i}proj(t,e={}){let i=this.v.set(t[0],t[1],t[2]),s=this.G.E.cam;i.applyMatrix4(s.matrixWorldInverse);let r=i.z>-.05;i.applyMatrix4(s.projectionMatrix);let a=i.x,o=i.y;return r&&(a=-a,o=-o),e.x=(a*.5+.5)*innerWidth,e.y=(-o*.5+.5)*innerHeight,e.b=r,e.in=!r&&Math.abs(a)<1&&Math.abs(o)<1,e.nx=a,e.ny=o,e}hud(t){let e=this.G,i=e.P,s=g=>Math.round(g*200)/200,r=e.showHud&&!(e.lockIn&&document.body.classList.contains("cine"));if(Ae("#hud").hidden=!r,!r)return;this.set("hp","#vit .hp i",s(i.hp/i.maxHp),"sx"),this.set("hpu","#vit .hp u",s(Math.max(i.last,i.hp)/i.maxHp),"sx"),this.set("hpl","#vit .hp",i.hp<i.maxHp*.3,".low"),this.set("st","#vit .st i",s(i.st/100),"sx");let a=i.maxNet;if(this.c.nn!==a&&(this.c.nn=a,Ae("#net").innerHTML="<i></i>".repeat(a),this.np=[...Ae("#net").children]),e.hasNet)for(let g=0;g<a;g++){let u=s(Math.max(0,Math.min(1,i.net-g)));this.c["n"+g]!==u&&(this.c["n"+g]=u,this.np[g].style.setProperty("--f",u))}this.set("nv","#net",!e.hasNet,".hid"),Ae("#net").style.visibility=e.hasNet?"visible":"hidden";let o=i.baby;this.set("bo","#baby",!!o,".on"),o&&(this.set("bc","#baby",o.cry,".cry"),this.set("bt","#baby b",o.cry?"\uC544\uB450\uAC00 \uC6C1\uB2C8\uB2E4 \xB7 Z \uB2EC\uB798\uAE30":o.calm>66?"\uC544\uB450 \xB7 \uC790\uB294 \uC911":"\uC544\uB450 \xB7 \uB4A4\uCC99\uC784"),this.set("bb","#baby .bar i",s(o.calm/100),"sx")),this.set("wn","#wn",zI[i.w]),this.set("am","#ammo",i.w==="xbow"?`${i.mag}<small> / ${i.bolts}</small>`:"","html"),this.set("inv","#inv",`<span>\uC57D<b>${i.heals}</b></span><span>\uC804<b>${i.coins}</b></span>`,"html"),this.set("xb","#cross",i.w==="xbow",".xb"),this.set("xh","#cross",!!e.cine||!!e.choosing,".hid"),this.hitT=(this.hitT||0)-t,this.set("xx","#cross",this.hitT>0,".hit");let l=e.obj;this.set("ob","#obj b",l?.t||""),this.set("os","#obj span",l?.s||""),Ae("#obj").style.opacity=l?1:0;let c=this.mk;if(l&&l.p&&!e.cine){let g=[l.p[0],(l.p[1]||0)+2.1,l.p[2]],u=Math.hypot(g[0]-i.p[0],g[2]-i.p[2]),p=this.proj(g),E=p.x,y=p.y;if(!p.in){let _=Math.hypot(p.nx,p.ny*.8)||1,v=innerWidth,C=innerHeight,I=Math.atan2(p.b?-Math.abs(p.ny):p.ny,p.nx);E=v/2+Math.cos(I)*v*.4,y=C/2-Math.sin(I)*C*.36}c.style.display=u<2.2?"none":"block",c.style.transform=`translate(${E|0}px,${y|0}px)`,this.set("md","#mark span",Math.round(u)+" m")}else c.style.display="none";let h=e.prompt;this.set("pr","#prompt",h?`<kbd>${h.k||"F"}</kbd>${h.t}`:this.c.prhtml||"","html"),this.set("po","#prompt",!!h,".on");let A=0,d=(g,u)=>{let p=this.ents[A];p||(p=Vt("div"),Ae("#ents").append(p),this.ents.push(p));let E=this.proj(g);E.b||!E.in||(p._h!==u&&(p._h=u,p.innerHTML=u),p.style.display="block",p.style.transform=`translate(${E.x|0}px,${E.y|0}px)`,A++)};if(!e.cine){for(let g of e.foes){if(g.dead||g.hidden||g.T.boss||(g.hT=(g.hT||0)-t,(g.d||99)>34))continue;let p=g.st==="fight"||g.st==="atk"?(g.alT=(g.alT||0)+t,g.alT<1.4?'<div class="a r">!</div>':""):(g.alT=0,g.m>.12&&g.st!=="stun"&&g.st!=="blind"?`<div class="a">${g.m>.42?"!":"?"}</div>`:""),E=g.hT>0||g.tag>0?`<div class="b"><i style="transform:scaleX(${s(g.hp/g.max)})"></i></div>`:"";(p||E)&&(g.see||g.tag>0||g.hT>0)&&d([g.p[0],g.p[1]+2.05,g.p[2]],p+E)}for(let g of e.npcs)g.name&&g.d<4.5&&!g.tk&&d([g.p[0],g.p[1]+(g.o.sit?1.55:1.98),g.p[2]],`<div class="n">${g.name}</div>`)}for(let g=A;g<this.ents.length;g++)this.ents[g].style.display="none";for(let g of this.dirs)g.t-=t,g.e.style.opacity=Math.max(0,g.t),g.e.style.transform=`rotate(${-g.a}rad)`,g.t<=0&&g.e.remove();this.dirs=this.dirs.filter(g=>g.t>0);let f=0;for(let g of e.foes)if(!g.dead&&!g.aware()&&g.m>.08&&g.see){let u=this.seeD[f];u||(u=Vt("div","see"),Ae("#dirs").append(u),this.seeD.push(u));let p=Math.atan2(g.p[0]-i.p[0],g.p[2]-i.p[2])-i.yaw;u.style.display="block",u.style.opacity=Math.min(1,.25+g.m),u.style.transform=`rotate(${-p}rad)`,f++}for(;f<this.seeD.length;f++)this.seeD[f].style.display="none";let m=e.bossF;if(this.set("bs","#boss",!!m,".on"),m){this.set("bn","#boss b",m.T.name),this.set("bh","#boss .bar i",s(m.hp/m.max),"sx"),m.lh=(m.lh??m.hp)+(m.hp-(m.lh??m.hp))*Math.min(1,t*2.5),this.set("bu","#boss .bar u",s(m.lh/m.max),"sx");let g=Math.round(100-m.pb);this.c.bw!==g&&(this.c.bw=g,Ae("#boss .pb i").style.transform=`scaleX(${g/100})`)}this.hackUI(),(this.mt=(this.mt||0)-t)<=0&&(this.mt=.05,this.mini())}hackUI(){let t=this.G,e=t.netOpen?t.hackT:null;if(this.set("ho","#hack",!!e,".on"),!e)return;let i=`<h4>${e.name}</h4>`+e.list.map((s,r)=>`<div class="${r===t.hackI?"sel ":""}${s.c>t.P.net?"no":""}"><kbd>${r+1}</kbd><span>${s.n}</span><em>${s.c}</em><small>${s.d}</small></div>`).join("");this.set("hh","#hack",i,"html")}buildMini(){let t=this.G.city.J,e=5,i=-44,s=-222,r=this.mc=document.createElement("canvas");r.width=88*e,r.height=350*e;let a=r.getContext("2d");a.fillStyle="rgba(244,236,220,.16)",a.fillRect(0,0,r.width,r.height);let o=(l,c)=>{a.save(),a.translate((l[0]-i)*e,(l[2]-s)*e),a.rotate(-l[6]),a.fillStyle=c,a.fillRect(-l[3]*e,-l[5]*e,l[3]*2*e,l[5]*2*e),a.restore()};for(let l of t.col){let c=l[1]+l[4],h=l[1]-l[4];c<.6||h>1.6||(a.globalCompositeOperation="destination-out",o(l,"#000"),a.globalCompositeOperation="source-over",o(l,c>2.4?"rgba(12,10,10,.86)":"rgba(90,74,58,.75)"))}this.mS=e,this.mX=i,this.mZ=s}mini(){let t=this.mctx||=Ae("#mini").getContext("2d"),e=this.G,i=e.P,s=300,r=3.4;t.clearRect(0,0,s,s),t.save(),t.beginPath(),t.arc(150,150,146,0,7),t.fillStyle="rgba(12,10,10,.55)",t.fill(),t.clip(),t.translate(150,158),t.rotate(i.yaw+Math.PI),t.scale(r,r),t.translate(-i.p[0],-i.p[2]),t.drawImage(this.mc,this.mX,this.mZ,this.mc.width/this.mS,this.mc.height/this.mS);for(let o of e.fx.bars||[])o.on&&(t.save(),t.translate(o.x,o.z),t.rotate(-o.yaw),t.fillStyle="#e23a1e",t.fillRect(-o.w/2,-.35,o.w,.7),t.restore());for(let o of e.foes)!o.dead&&!o.hidden&&(o.tag>0||o.aware()||o.see&&o.d<26)&&(t.fillStyle=o.aware()?"#ff6a45":"#e2b45c",t.beginPath(),t.arc(o.p[0],o.p[2],1.1,0,7),t.fill(),t.beginPath(),t.moveTo(o.p[0]+Math.sin(o.yaw)*2.6,o.p[2]+Math.cos(o.yaw)*2.6),t.lineTo(o.p[0]+Math.cos(o.yaw)*.9,o.p[2]-Math.sin(o.yaw)*.9),t.lineTo(o.p[0]-Math.cos(o.yaw)*.9,o.p[2]+Math.sin(o.yaw)*.9),t.fill());t.fillStyle="#74d8b8";for(let o of e.npcs)o.name&&(t.beginPath(),t.arc(o.p[0],o.p[2],1.1,0,7),t.fill());t.restore();let a=e.obj;if(a?.p){let o=a.p[0]-i.p[0],l=a.p[2]-i.p[2],c=i.yaw+Math.PI,h=(o*Math.cos(c)-l*Math.sin(c))*r,A=(o*Math.sin(c)+l*Math.cos(c))*r,d=Math.hypot(h,A),f=d>134?134/d:1;t.save(),t.translate(150+h*f,154+A*f),t.rotate(.785),t.strokeStyle="#e2b45c",t.lineWidth=3.5,t.strokeRect(-5.5,-5.5,11,11),t.restore()}t.fillStyle="#f4ecdc",t.beginPath(),t.moveTo(150,146),t.lineTo(157,166),t.lineTo(150,162),t.lineTo(143,166),t.fill(),t.strokeStyle="rgba(244,236,220,.5)",t.lineWidth=2,t.beginPath(),t.arc(150,150,146,0,7),t.stroke()}hurtDir(t){let e=Vt("div");Ae("#dirs").append(e),this.dirs.push({e,a:t,t:1}),this.dirs.length>5&&this.dirs.shift().e.remove()}hit(){this.hitT=.12}sub(t,e,i=""){let s=Ae("#sub");if(!e){s.classList.remove("on");return}s.className="on "+i,s.innerHTML=`<b>${t}</b>${e}`}toast(t,e=3.2){let i=Vt("div","",t),s=Ae("#toast");for(s.append(i);s.children.length>4;)s.firstChild.remove();setTimeout(()=>i.remove(),e*1e3)}card(t,e,i=3){let s=Ae("#card");s.innerHTML=`<b>${t}</b><span>${e||""}</span>`,s.classList.add("on"),clearTimeout(this.cT),this.cT=setTimeout(()=>s.classList.remove("on"),i*1e3)}choice(t){let e=Ae("#choice");if(!t){e.classList.remove("on"),e.innerHTML="",this.ch=null;return}this.ch=t,this.sel=0,e.innerHTML="",t.forEach((i,s)=>{let r=Vt("button",s?"":"sel",`<kbd>${s+1}</kbd>${i}`);r.onclick=()=>{this.pick=s},e.append(r)}),e.classList.add("on"),this.pick=-1}choiceKey(t){let e=Ae("#choice");return t.hit.n1&&(this.pick=0),t.hit.n2&&this.ch.length>1&&(this.pick=1),(t.hit.f||t.hit.b||t.wheel)&&(this.sel=(this.sel+1)%this.ch.length,[...e.children].forEach((i,s)=>i.classList.toggle("sel",s===this.sel)),this.G.au.play("hover",{v:.4})),(t.hit.use||t.hit.ok||t.hit.atk||t.hit.jump)&&(this.pick=this.sel),this.pick}cineBars(t){document.body.classList.toggle("cine",!!t)}load(t,e){Ae("#load .bar i").style.transform=`scaleX(${t})`,e&&(Ae("#lt").textContent=e)}loaded(){Ae("#load").classList.add("off"),setTimeout(()=>Ae("#load").hidden=!0,900)}fail(t){let e=Ae("#load");e.hidden=!1,e.classList.remove("off"),Ae("#lt").textContent="\uC2E4\uD589\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",Ae("#ln").textContent=t}open(t,e){this.menu=t;let i=Ae("#menu");if(i.innerHTML="",i.classList.toggle("on",!!t),!t)return;let s=Vt("div","pane");i.append(s),this["m_"+t](s,e),s.querySelector("button")?.focus({preventScroll:!0})}btns(t,e){let i=Vt("div","btns");for(let[s,r,a,o]of e){let l=Vt("button","b",s+(a?`<small>${a}</small>`:""));l.disabled=!!o,l.onclick=r,i.append(l)}return t.append(i),i}m_title(t){let e=this.G,i=e.saved();t.append(Vt("h1","","\uC7A5\uD310 <em>2208</em>"),Vt("p","lead","\uBE44 \uC624\uB294 \uBC24, \uBD09\uC1C4\uB41C \uB2F9\uC591 \uC9C0\uAD6C. \uC720\uBE44 \uC77C\uD589\uC774 \uB2E4\uB9AC\uB97C \uAC74\uB108\uB294 \uB3D9\uC548 \uBBF8\uBD80\uC778\uACFC \uC544\uB450\uAC00 \uC548\uC5D0 \uB0A8\uC558\uC2B5\uB2C8\uB2E4. \uC870\uC6B4\uC774 \uB418\uC5B4 \uB450 \uC0AC\uB78C\uC744 \uCC3E\uC73C\uB7EC \uB3CC\uC544\uAC11\uB2C8\uB2E4.")),this.btns(t,[...i?[["\uC774\uC5B4\uC11C \uD558\uAE30",()=>e.begin(i.act,i),`${e.acts[i.act].n} \xB7 ${["\uC26C\uC6C0","\uBCF4\uD1B5","\uC5B4\uB824\uC6C0"][i.diff??1]}`]]:[],["\uC0C8\uB85C \uC2DC\uC791",()=>this.open("diff")],["\uC124\uC815",()=>this.open("set","title")],["\uC870\uC791\uBC95",()=>this.open("keys","title")],["\uC81C\uC791 \uC815\uBCF4",()=>this.open("cred","title")]])}m_diff(t){let e=this.G;t.append(Vt("h2","","\uB09C\uC774\uB3C4"));let i=s=>()=>{e.diff=s,e.begin(0,null)};this.btns(t,[["\uC26C\uC6C0",i(0),"\uC774\uC57C\uAE30\uB97C \uD3B8\uD558\uAC8C \uBCF4\uACE0 \uC2F6\uC744 \uB54C. \uD53C\uD574\uAC00 \uC904\uACE0 \uCCB4\uB825\uC774 \uC800\uC808\uB85C \uCC39\uB2C8\uB2E4."],["\uBCF4\uD1B5",i(1),"\uB9C9\uAE30\uC640 \uD68C\uD53C\uB97C \uC11E\uC5B4 \uC2F8\uC6C1\uB2C8\uB2E4."],["\uC5B4\uB824\uC6C0",i(2),"\uC801\uC774 \uBE68\uB9AC \uC54C\uC544\uCC44\uACE0 \uC138\uAC8C \uB54C\uB9BD\uB2C8\uB2E4."],["\uB3CC\uC544\uAC00\uAE30",()=>this.open("title")]])}m_pause(t){let e=this.G;t.append(Vt("h2","","\uBA48\uCDA4")),this.btns(t,[["\uACC4\uC18D\uD558\uAE30",()=>e.resume()],["\uB9C8\uC9C0\uB9C9 \uC800\uC7A5 \uC9C0\uC810\uBD80\uD130",()=>e.retry()],["\uC124\uC815",()=>this.open("set","pause")],["\uC870\uC791\uBC95",()=>this.open("keys","pause")],["\uCC98\uC74C \uD654\uBA74\uC73C\uB85C",()=>e.toTitle()]])}m_dead(t){let e=this.G;t.append(Vt("h2","","\uC4F0\uB7EC\uC84C\uC2B5\uB2C8\uB2E4"),Vt("p","lead",e.tip())),this.btns(t,[["\uB9C8\uC9C0\uB9C9 \uC800\uC7A5 \uC9C0\uC810\uBD80\uD130",()=>e.retry()],["\uB09C\uC774\uB3C4\uB97C \uC26C\uC6C0\uC73C\uB85C \uBC14\uAFB8\uACE0 \uB2E4\uC2DC",()=>{e.diff=0,e.retry()},null,e.diff===0],["\uCC98\uC74C \uD654\uBA74\uC73C\uB85C",()=>e.toTitle()]])}m_set(t,e){let i=this.G,s=i.opt;t.classList.add("full"),t.append(Vt("h2","","\uC124\uC815"));let r=Vt("div","set"),a=(l,c,h,A,d)=>{r.append(Vt("span","",l));let f=Vt("div","seg");for(let[m,g]of h){let u=Vt("button",s[c]===m?"on":"",g);u.onclick=()=>{s[c]=m,[...f.querySelectorAll("button")].forEach(p=>p.classList.toggle("on",p===u)),i.applyOpt(c)},f.append(u)}d&&f.append(Vt("small","",d)),r.append(f)},o=(l,c,h,A,d)=>{r.append(Vt("span","",l));let f=Vt("input");f.type="range",f.min=h,f.max=A,f.step=d,f.value=s[c],f.ariaLabel=l,f.oninput=()=>{s[c]=+f.value,i.applyOpt(c)},r.append(f)};a("\uD654\uC9C8","q",[["auto","\uC790\uB3D9"],["low","\uB0AE\uC74C"],["mid","\uC911\uAC04"],["high","\uB192\uC74C"]],0,"\uC790\uB3D9\uC740 \uD654\uBA74\uC774 \uB290\uB824\uC9C0\uBA74 \uD574\uC0C1\uB3C4\uC640 \uD6A8\uACFC\uB97C \uD55C \uB2E8\uACC4\uC529 \uB0AE\uCDA5\uB2C8\uB2E4."),a("\uB09C\uC774\uB3C4","d",[[0,"\uC26C\uC6C0"],[1,"\uBCF4\uD1B5"],[2,"\uC5B4\uB824\uC6C0"]]),o("\uB9C8\uC6B0\uC2A4 \uAC10\uB3C4","sens",.2,3,.05),o("\uC2DC\uC57C\uAC01","fov",55,90,1),o("\uC804\uCCB4 \uC18C\uB9AC","all",0,1,.05),o("\uC74C\uC131","voice",0,1,.05),o("\uC74C\uC545","mus",0,1,.05),o("\uBC1D\uAE30","exp",.6,1.8,.05),a("\uC790\uB9C9","sub",[[1,"\uCF2C"],[0,"\uB054"]]),a("\uC704\uC544\uB798 \uBC18\uC804","inv",[[0,"\uB054"],[1,"\uCF2C"]]),a("\uD654\uBA74 \uD754\uB4E4\uB9BC","shake",[[1,"\uCF2C"],[0,"\uB054"]]),a("\uCD08\uB2F9 \uD504\uB808\uC784 \uD45C\uC2DC","fpsOn",[[0,"\uB054"],[1,"\uCF2C"]]),t.append(r),this.btns(t,[["\uB3CC\uC544\uAC00\uAE30",()=>this.open(e)]])}m_keys(t,e){t.classList.add("full"),t.append(Vt("h2","","\uC870\uC791\uBC95"));let i=Vt("div","keys");for(let[s,r]of[["W A S D","\uC774\uB3D9"],["\uB9C8\uC6B0\uC2A4","\uC2DC\uC120"],["\uC67C\uCABD \uBC84\uD2BC","\uACF5\uACA9 (\uAE38\uAC8C \uB204\uB974\uBA74 \uAC15\uACF5)"],["\uC624\uB978\uCABD \uBC84\uD2BC","\uB9C9\uAE30 \xB7 \uC5F0\uB178\uB294 \uC870\uC900"],["Shift \uAE38\uAC8C","\uB2EC\uB9AC\uAE30"],["Shift \uC9E7\uAC8C","\uD68C\uD53C. \uD68C\uD53C\uD558\uB294 \uC21C\uAC04\uC5D0\uB294 \uB9DE\uC9C0 \uC54A\uC74C"],["Space","\uB6F0\uAE30"],["C","\uC549\uAE30 \xB7 \uC77C\uC5B4\uC11C\uAE30"],["F","\uB300\uD654 \xB7 \uC90D\uAE30 \xB7 \uC81C\uC555"],["Q","\uC804\uC220\uB9DD \uC5F4\uAE30 \xB7 \uB2EB\uAE30"],["1 2 3 \xB7 \uD720","\uCC3D \xB7 \uC5F0\uB178 \xB7 \uCCAD\uAC15\uAC80"],["R","\uC5F0\uB178 \uC7A5\uC804"],["H","\uC57D \uC4F0\uAE30"],["Z \uAE38\uAC8C","\uC544\uB450 \uB2EC\uB798\uAE30"],["Esc","\uBA48\uCDA4"]])i.append(Vt("div","",`<kbd>${s}</kbd><span>${r}</span>`));t.append(i,Vt("div","txt","\uB178\uB780\uBE5B\uC774 \uB3C4\uB294 \uACF5\uACA9\uC740 \uB9DE\uAE30 \uC9C1\uC804\uC5D0 \uB9C9\uC73C\uBA74 \uCCD0\uB0BC \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBD89\uC740\uBE5B\uC774 \uB3C4\uB294 \uACF5\uACA9\uC740 \uB9C9\uC744 \uC218 \uC5C6\uC73C\uB2C8 \uC606\uC73C\uB85C \uD53C\uD558\uC138\uC694. \uAC8C\uC784\uD328\uB4DC\uB3C4 \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.")),this.btns(t,[["\uB3CC\uC544\uAC00\uAE30",()=>this.open(e)]])}m_cred(t,e){t.classList.add("full"),t.append(Vt("h2","","\uC81C\uC791 \uC815\uBCF4")),t.append(Vt("div","txt",this.G.credits)),this.btns(t,[["\uB3CC\uC544\uAC00\uAE30",()=>this.open(e)]]),t.style.justifyContent="flex-start"}m_shop(t,e){let i=this.G,s=i.P;t.classList.add("full");let r=()=>{t.innerHTML="",t.append(Vt("h2","",`${e.t} \xB7 \uAC00\uC9C4 \uC804 <span style="font-family:Num;color:var(--gold)">${s.coins}</span>`));let a=Vt("div","shop");for(let l of _d){let c=s.up[l.k],h=yd[c],A=Vt("section");A.append(Vt("h3","",`${l.n} ${"\u25CF".repeat(c)}${"\u25CB".repeat(3-c)}`)),A.append(Vt("p","",c<3?"\uB2E4\uC74C: "+l.d[c]:"\uBAA8\uB450 \uC62C\uB838\uC2B5\uB2C8\uB2E4"));let d=Vt("button","",c<3?`${h} \uC804`:"\uC644\uB8CC");d.disabled=c>2||s.coins<h,d.onclick=()=>{s.coins-=h,s.up[l.k]++,l.k==="body"&&(s.hp=s.maxHp),l.k==="net"&&(s.net=s.maxNet),i.au.play("up",{v:.7}),r()},A.append(d),a.append(A)}t.append(a);let o=15;this.btns(t,[[`\uC57D \uD558\uB098 \uC0AC\uAE30 \xB7 ${o} \uC804`,()=>{s.coins-=o,s.heals++,i.au.play("coin"),r()},`\uC9C0\uAE08 ${s.heals}\uAC1C`,s.coins<o||s.heals>=6],["\uD654\uC0B4 12\uBC1C \uC0AC\uAE30 \xB7 12 \uC804",()=>{s.coins-=12,s.bolts+=12,i.au.play("coin"),r()},`\uC9C0\uAE08 ${s.bolts}\uBC1C`,s.coins<12||s.bolts>=60],["\uB098\uAC00\uAE30",()=>i.closeShop()]])};r()}m_end(t,e){t.classList.add("full"),t.append(Vt("h2","",e.t),Vt("p","lead",e.d));let i=Vt("div","stat");for(let[s,r]of e.s)i.append(Vt("span","",s),Vt("b","",r));t.append(i),this.btns(t,[["\uC81C\uC791 \uC815\uBCF4",()=>this.open("cred","end2")],["\uCC98\uC74C \uD654\uBA74\uC73C\uB85C",()=>this.G.toTitle()]]),this.endA=e}m_end2(t){this.m_end(t,this.endA)}}});function wd(n){let t=n.fx,e={mkN:t.barrier(-16.5,-26.2,0,7),mkS:t.barrier(-16.5,34.75,0,7),main:t.barrier(31,-26.5,0,13.6),fence:t.barrier(23.9,67.9,He,10),shN:t.barrier(11,84.6,0,6.4),shE:t.barrier(23.75,93.5,He,5.2),duel:t.barrier(-6,64,He,4),c0:t.barrier(-31.1,56,He,3.4,2.6),c1:t.barrier(-32.2,54.2,0,2.1,2.6),c2:t.barrier(-32.2,57.8,0,2.1,2.6),br:t.barrier(0,-71,0,13.2,2.4,VI),zhS:t.barrier(31,30,0,13.6),zhN:t.barrier(31,-14,0,13.6)},i=t.shutter(11,105.42,0,2.6,3);i.base=.45,i.m.position.y=.45,i.set(!1,!0),n.W.B;let s=(d,f,m)=>e[d].set(f,m),r=(d,f,m)=>{let g=KI(m==="sp"?1.9:1.05);m==="sp"?g.push(["b",[.42,.3,.26],[0,1.95,.04],,[.3,.3,.32],.5],["c",[.1,.1,.05],[-.1,1.95,.18],[He,0,0],[.05,.05,.05],.3],["c",[.1,.1,.05],[.1,1.95,.18],[He,0,0],[.05,.05,.05],.3],["b",[.34,.02,.01],[0,2.12,.172],,[1,1,1],0,1]):g.push(["b",[.62,.95,.42],[0,.72,0],,[.44,.36,.14],.5],["b",[.5,.7,.02],[0,.74,.215],,[.22,.2,.16],.5],["b",[.3,.03,.012],[0,1.02,.23],,[1,1,1],0,1],["b",[.06,.22,.012],[0,.7,.23],,[1,1,1],0,1]);let u=t.obj(g,d,0,f,Math.atan2(n.city?-d*.001:0,1),m==="sp"?[.3,1.8,1.3]:[2.4,1.3,.2]);n.W.add(d,.6,f,m==="sp"?.17:.31,.6,m==="sp"?.17:.21,0,1);let p=[d,m==="sp"?1.9:.8,f],E={n:m==="sp"?"\uC548\uB0B4 \uBC29\uC1A1 \uAE30\uB465":"\uBC30\uC804\uD568",p,m:u,used:0,ok:()=>!E.used};return E.list=m==="sp"?[{n:"\uC720\uC778",c:1,d:"\uC18C\uB9AC\uB97C \uB0B4 \uC801\uC744 \uC774\uCABD\uC73C\uB85C \uBD80\uB985\uB2C8\uB2E4",f:()=>{n.au.play("siren",{p,v:.8}),n.noise([d,0,f],17),E.used=1,n.after(9,()=>E.used=0)}}]:[{n:"\uACFC\uBD80\uD558",c:3,d:"\uD130\uB728\uB824 \uAC00\uAE4C\uC6B4 \uC801\uC744 \uC4F0\uB7EC\uB728\uB9BD\uB2C8\uB2E4",f:()=>{E.used=1,t.sparks(p,60,[0,.5,0],8,[.6,1.1,1.8]),t.ring([d,0,f],4.6,[.6,1.2,2.2],.5),t.flash(p,[.6,.9,1.4],6,.35,11),t.dust([d,0,f],12,1.4),n.au.play("boom",{p,v:1}),n.au.play("over",{p,v:1}),n.quake([d,0,f],.8);for(let y of[...n.foes])if(!y.dead&&Math.hypot(y.p[0]-d,y.p[2]-f)<4.6){let _=L.norm([y.p[0]-d,0,y.p[2]-f]);y.hurt(y.T.boss?40:55,{dir:_,push:4,net:1,heavy:1}),y.dead||y.stagger(2.2)}Math.hypot(n.P.p[0]-d,n.P.p[2]-f)<3&&n.P.hurt(18,{p:[d,0,f]},{red:1,push:6}),n.noise([d,0,f],20),E.m.material.uniforms.uEm.value.set(.02,.02,.02)}}],n.devs.push(E),E};for(let[d,f,m]of[[-22.6,35.4,"sp"],[-17.9,44.9,"bx"],[-13.2,60.2,"sp"],[-24.8,52.2,"bx"],[3.6,60,"bx"],[17.5,74.5,"bx"],[.2,88.4,"sp"],[20.8,101,"bx"],[3.6,99.4,"sp"],[28.2,87,"bx"],[36.6,72,"sp"],[34.6,50.4,"bx"],[28,41,"bx"],[27.6,-4,"bx"],[35.2,14,"bx"],[-6,-47,"bx"],[9,-38,"bx"],[-4.6,-80,"bx"],[4.4,-93,"bx"]])r(d,f,m);let a=(d,f,m,g,u,p,E)=>{t.obj([["c",[.05,.07,f,8],[0,f/2,0],,[.22,.22,.24],.7],["b",[.3,.08,.3],[0,.04,0],,[.16,.16,.17],.6]],d-Math.sin(g)*.12,0,m-Math.cos(g)*.12,0),n.W.add(d,f/2,m,.08,f/2,.08,0,1);let y=t.camera(d,f,m,g),_={o:y,p:[d,f,m],yaw:g,sw:u,group:p,on:!0,m:0,a:0,ph:d*1.7,ok:v=>v.act===E&&v.mode==="play"};_.dev={n:"\uAC10\uC2DC \uCE74\uBA54\uB77C",p:_.p,m:y.m,ok:()=>_.on,list:[{n:"\uAC10\uC2DC \uB044\uAE30",c:1,d:"\uC774 \uCE74\uBA54\uB77C\uB97C \uB055\uB2C8\uB2E4",f:()=>{_.on=!1,_.m=0,t.sparks(_.p,10,[0,-.4,0],2.5,[.5,1.2,1.4])}}]},n.cams.push(_)};a(-19.6,3.2,45.4,ki,.75,"cp",2),a(-15.4,3.2,61.2,ki,.42,"cp",2),a(-24.6,3.2,60.6,-2.3,.5,"yard",2),a(1,3.2,101.2,2.4,.6,"sh",4),a(37.2,3.3,66,-1.9,.6,"ms1",5),a(26.6,3.3,45,2.2,.6,"ms2",5);let o=t.obj([["c",[.21,.23,.44,12],[0,.22,0],,[.24,.11,.07],.1]],11.6,.455,111.3,0),l=(d,f,m,g=2.35,u=1.5,p=11)=>{t.obj([["c",[.03,.045,g-.05,8],[0,g/2,0],,[.2,.2,.22],.7],["c",[.2,.22,.05,14],[0,.025,0],,[.18,.18,.19],.6],["c",[.15,.12,.32,12],[0,g,0],,[1,1,1],0,1],["c",[.18,.18,.03,12],[0,g+.18,0],,[.2,.1,.08],.4],["c",[.13,.13,.03,12],[0,g-.17,0],,[.2,.1,.08],.4]],d,f,m,0,[3.2,1.9,.9]),n.W.add(d,f+g/2,m,.12,g/2,.12,0,1),n.E.lights.push({p:{x:d,y:f+g,z:m},c:[1,.62,.34],r:p,i:u})};l(-2.6,0,-197.2),l(2.7,0,-200.4),l(9.7,.455,111.2,1.7,1.7,9),l(13.5,.455,110.7,1.45,1.5,9);let c=n.city.J.marks,h=Array.isArray(c.steam?.[0])?c.steam:[c.steam];for(let d of h)d&&n.au.at("steam",[d[0],d[1]||.4,d[2]],.3,1.1);for(let[d,f,m,g,u,p]of[["crowd",-16.5,1.5,-9,.34,4],["crowd",-16.5,1.5,15,.3,4],["neon",-19.6,3,-19,.22,1.2],["neon",-13.4,3,-3,.22,1.2],["neon",-19.6,3,20,.2,1.2],["neon",24.6,3.4,-12,.24,1.4],["neon",37.4,3.4,18,.24,1.4],["neon",24.6,3.4,48,.24,1.4],["neon",37.4,3.4,80,.22,1.4],["neon",-7,1,-90,.2,1.4],["neon",7,1,-130,.2,1.4],["fire",11,1.4,112.6,.26,1.6],["drone",6,13,-44,.3,6],["drone",6,12,62,.22,6],["holo",21.4,1.2,88,.2,1.1],["holo",-20.8,1.6,7.6,.16,1.2]])n.au.at(d,[f,m,g],u,p);return{b:e,hall:i,set:s,gates:(d,f,m)=>{let g={mkN:d===0,mkS:d<=1,main:d<=6,fence:!0,shN:d<=3,shE:d<=4,duel:!1,c0:d<=2,c1:d<=2,c2:d<=2,br:d<=6,zhS:!1,zhN:!1};if(m){for(let u in g)g[u]||s(u,!1);return}for(let u in g)s(u,g[u],!0);i.set(d>=5,!0);for(let u of f.devs)u.used=0,u.list[0].n==="\uACFC\uBD80\uD558"&&u.m.material.uniforms.uEm.value.set(2.4,1.3,.2);f.alarmOn=d>=5&&d<=7?.5:0}}}function WI(n,t){n.city.J.marks.civ.forEach((e,i)=>{let[s,r,a,o,l]=YI[i];if(!n.K.T[s])return;let c=(o&&!n.K.T[s].c.f,a),h=n.npc(s,s,e[0],e[2],e[3],{name:r,anim:c,f:o});qI(n,h,l)})}function qI(n,t,e){t.ta="listen",n.ints.push({get p(){return t.p},r:2,t:`${t.name}\uC5D0\uAC8C \uB9D0 \uAC78\uAE30`,c:()=>!t.tk&&!t.gone&&!n.subT&&!t.scr,f:()=>{let i=n.barkId,s=[].concat(e),r=s[(t.lk9=(t.lk9??-1)+1)%s.length];i[r]=0,n.barkT=0,t.tk=null,n.bark({p:t.p,d:1},[r]);let a=n.lineOf(r);t.talk(a[1],a[2],null)}})}function Md(n){let t={v:null,t:0,d:0},e=(i,s,r)=>{t.v=Vc(i,s),t.t0=n.G.t,t.d=s,r&&n.rig.action(r,{fade:.3,out:.4,loop:!0,from:1});let a=()=>{if(!t.v||n.gone)return;let o=n.G.t-t.t0;if(o>t.d)return e.h();let l=0;for(;l<t.v.length-1&&t.v[l+1][0]<=o;)l++;let c=t.v[l];n.rig.face=c[1]>=0?{[c[1]]:c[2],17:.4}:{17:.4}};t.g=a,n.G.spawnCo((function*(){for(;t.v;)a(),yield .02})())};return e.h=()=>{t.v=null,n.rig.face={},JI(n)&&n.rig.stop(.4)},e}var ki,He,VI,Yc,Sd,KI,YI,Kn,JI,Wc=ce(()=>{Oc();Cs();Kc();ki=Math.PI,He=ki/2,VI=[.18,.95,.68],Yc=["\uB178\uB780\uBE5B\uC774 \uB3C4\uB294 \uACF5\uACA9\uC740 \uB9DE\uAE30 \uC9C1\uC804\uC5D0 \uB9C9\uC73C\uBA74 \uCCD0\uB0BC \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uCCD0\uB0B8 \uC801\uC5D0\uAC8C\uB294 F\uB85C \uB9C8\uBB34\uB9AC\uD558\uC138\uC694.","\uBD89\uC740\uBE5B\uC774 \uB3C4\uB294 \uACF5\uACA9\uC740 \uB9C9\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. Shift\uB97C \uC9E7\uAC8C \uB20C\uB7EC \uC606\uC73C\uB85C \uD53C\uD558\uC138\uC694.","\uC549\uC544\uC11C \uC5B4\uB450\uC6B4 \uCABD\uC73C\uB85C \uC6C0\uC9C1\uC774\uBA74 \uC801\uC774 \uB2A6\uAC8C \uC54C\uC544\uCC55\uB2C8\uB2E4.","\uC804\uC220\uB9DD(Q)\uC758 \uC720\uC778\uC73C\uB85C \uC801\uC744 \uB5BC\uC5B4 \uB193\uACE0 \uB4A4\uC5D0\uC11C F\uB85C \uC81C\uC555\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","\uBC29\uD328\uBCD1\uC740 \uB4A4\uB85C \uB3CC\uC544\uAC00\uAC70\uB098 \uAC15\uACF5, \uCCAD\uAC15\uAC80\uC73C\uB85C \uBC29\uD328\uB97C \uBD80\uC218\uC138\uC694.","\uC0AC\uC218\uB294 \uBD89\uC740 \uC870\uC900\uC120\uC774 \uBCF4\uC778 \uB4A4\uC5D0 \uC3E9\uB2C8\uB2E4. \uADF8\uB54C \uC606\uC73C\uB85C \uB2EC\uB9AC\uAC70\uB098 \uC815\uBA74\uC5D0\uC11C \uB9C9\uC73C\uC138\uC694.","\uCCB4\uB825\uC774 \uB0AE\uC73C\uBA74 H\uB85C \uC57D\uC744 \uC4F0\uC138\uC694. \uC4F0\uB294 \uB3D9\uC548\uC5D0\uB294 \uB290\uB824\uC9D1\uB2C8\uB2E4.","\uC2DC\uC220\uC18C\uC640 \uC0AC\uB2F9 \uC55E \uB2E8\uB9D0\uC5D0\uC11C \uC804\uC73C\uB85C \uBAB8\uACFC \uBB34\uAE30\uB97C \uAC15\uD654\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."],Sd=(n,t)=>n.lady?{t:"\uBD80\uC778\uACFC \uC544\uB450\uAC00 \uBAA8\uB450 \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4",d:"\uAC04\uC639\uACFC \uBBF8\uCD95\uC774 \uC0AC\uB2F9\uC758 \uBB38\uC744 \uC5F4\uACE0 \uBBF8\uBD80\uC778\uC744 \uBAA8\uC154 \uC654\uC2B5\uB2C8\uB2E4. \uC57D\uC744 \uB098\uB220 \uC900 \uC77C\uACFC \uBA3C\uC800 \uBCF4\uB0B8 \uC0AC\uB78C\uC774 \uAE38\uC744 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4."}:{t:"\uC544\uB450\uB97C \uB370\uB824\uC654\uC2B5\uB2C8\uB2E4",d:n.jy||n.mz?"\uBBF8\uBD80\uC778\uC758 \uC18C\uC2DD\uC740 \uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4. \uC2DC\uC7A5\uC5D0 \uB0A8\uC740 \uC0AC\uB78C\uB4E4\uC774 \uC0AC\uB2F9 \uCABD\uC744 \uACC4\uC18D \uCC3E\uACE0 \uC788\uC2B5\uB2C8\uB2E4.":"\uBBF8\uBD80\uC778\uC758 \uC18C\uC2DD\uC740 \uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4. \uB0A0\uC774 \uBC1D\uC73C\uBA74 \uB2E4\uC2DC \uC0AC\uB78C\uC744 \uBCF4\uB0B4\uAE30\uB85C \uD588\uC2B5\uB2C8\uB2E4."},KI=(n=1.5)=>[["b",[.34,.1,.34],[0,.05,0],,[.18,.18,.19],.6],["b",[.16,n,.16],[0,n/2,0],,[.24,.24,.26],.7]];YI=[["civ1","\uC9D0 \uC2F8\uB294 \uC2DC\uBBFC","idle",0,["n8","n5"]],["civ2","\uC7A5\uD130 \uC0C1\uC778","f_idle",1,"n3"],["civ3","\uC816\uC740 \uC2DC\uBBFC","umb",0,"n6"],["civ4","\uAE30\uB2E4\uB9AC\uB294 \uC2DC\uBBFC","f_nervous",1,"n4"],["civ5","\uC804\uAD11\uD310 \uBCF4\uB294 \uC2DC\uBBFC","look",0,"n7"],["civ6","\uD53C\uB780\uBBFC","f_talk_n",1,"n1"],["civ7","\uD53C\uB780\uBBFC","nervous",0,"n2"]];Kn=[{n:"\uC7A5\uD310\uAD50",card:"\uBE44 \uC624\uB294 \uBC24, \uB2F9\uC591 \uC9C0\uAD6C",at:[0,0,-66],yaw:.05,mus:"explore",setup(n){n.zf=n.npc("zf","zhangfei",1.7,-63.2,ki+.5,{name:"\uC7A5\uBE44",anim:"idle",scale:1.09,weap:"serpent",two:1}),n.zf.ta="talk_b"},*run(n,t){let e=n.P,i=n.zf,s={\uC7A5\uBE44:i};n.scene(!0,i),yield 1.2,yield*n.talk(["p1","p2","p3"],s);let r=yield*n.ask(["\uB3CC\uC544\uC62C \uB54C\uAE4C\uC9C0 \uB2E4\uB9AC\uB97C \uC9C0\uCF1C \uC8FC\uC2ED\uC2DC\uC624.","\uD63C\uC790 \uAC00\uC57C \uB208\uC5D0 \uB35C \uB755\uB2C8\uB2E4."]);t.zf=r,yield*n.talk(r?["p4b","p5b"]:["p4a","p5a"],s),yield*n.talk(["p6","p7"],s),n.scene(!1),n.objective("\uC2DC\uC7A5\uC73C\uB85C \uAC00\uAE30","W A S D\uB85C \uC6C0\uC9C1\uC774\uACE0 \uB9C8\uC6B0\uC2A4\uB85C \uB458\uB7EC\uBD05\uB2C8\uB2E4. Shift\uB97C \uB204\uB974\uACE0 \uC788\uC73C\uBA74 \uB2EC\uB9BD\uB2C8\uB2E4",[-16.5,0,-30]);let a=n.npc("cv0","civ6",-16.2,-30.6,ki,{name:"\uD53C\uB780\uBBFC",anim:"f_nervous",f:1}),o=n.foe("grunt",-17.4,-28.6,.55,{group:"g0",idle:"angry"}),l=n.foe("grunt",-14.8,-28.8,-.6,{group:"g0"});for(let c of[o,l])c.scr=(h,A)=>{h.halt(A),h.gait(h.o.idle||"idle",A)};yield()=>e.p[2]>-53||e.p[0]<-7,yield()=>n.near(a.p,19),yield*n.say("t1",o),yield*n.say("t2",a),n.objective("\uD53C\uB780\uBBFC\uC744 \uB9C9\uC740 \uC704\uAD70 \uBB3C\uB9AC\uCE58\uAE30","\uC67C\uCABD \uBC84\uD2BC \uACF5\uACA9, \uAE38\uAC8C \uB204\uB974\uBA74 \uAC15\uACF5. \uC624\uB978\uCABD \uBC84\uD2BC \uB9C9\uAE30, Shift \uC9E7\uAC8C \uD68C\uD53C",a.p),yield()=>n.near(a.p,7.5)||o.hp<o.max||l.hp<l.max,o.scr=l.scr=null,n.bark(o,["t3"]),o.alert(e.p,1),l.alert(e.p,1),a.scr=(c,h)=>{c.walk([-21,0,-36],2.6,h,.7),c.gait("f_nervous",h,["f_walk","f_run","f_run"])},yield()=>n.alive("g0")===0,yield 1,a.scr=null,a.turnTo=e.p,a.ta="f_talk",yield*n.say("t4",a),n.take("heal",1),n.place.set("mkN",!1),n.au.play("unlock",{v:.8}),n.reNav(),n.objective("\uC2DC\uC7A5\uC73C\uB85C \uB4E4\uC5B4\uAC00\uAE30","\uC2DC\uC7A5 \uC548\uCABD\uC5D0\uC11C \uAC04\uC639\uC744 \uCC3E\uC2B5\uB2C8\uB2E4",[-16.5,0,-21]),n.spawnCo((function*(){yield 1.5,a.scr=(c,h)=>{c.walk([4,0,-58],2.4,h,1.2)?c.dispose():c.gait("f_idle",h,["f_walk","f_run","f_run"])}})()),yield()=>e.p[2]>-23.5&&e.p[0]<-12,n.nextAct()}},{n:"\uB0A8\uBB38 \uC2DC\uC7A5",card:"\uAC04\uC639\uC744 \uCC3E\uC544\uC11C",at:[-16.5,0,-23],yaw:0,mus:"explore",setup(n){let t=n.city.J.marks;n.zf?.dispose?.(),WI(n),n.jy=n.npc("jy","jianyong",-13.95,9.4,-He,{name:"\uAC04\uC639",anim:"sit",sit:1}),n.jy.ta="talk_sad",n.hw=n.npc("hw","hwata",t.hwata[0],t.hwata[2],t.hwata[3],{name:"\uD654\uD0C0",anim:"idle"}),n.hw.ta="talk_a",n.fx.obj([["b",[.46,.42,.46],[0,.21,0],,[.34,.22,.12],.1]],-13.87,0,9.4,0)},*run(n,t){let e=n.P,i=n.jy,s=n.hw,r={\uAC04\uC639:i,\uD654\uD0C0:s};n.objective("\uAC04\uC639 \uCC3E\uAE30","\uC2DC\uC7A5 \uC548\uCABD, \uB9C9\uD78C \uACE8\uBAA9 \uC55E\uC5D0 \uC549\uC544 \uC788\uC2B5\uB2C8\uB2E4",i.p),yield*n.useAt(i.p,"\uAC04\uC639\uACFC \uC774\uC57C\uAE30\uD558\uAE30",2.6),n.scene(!0,i),yield*n.talk(["j1","j2","j3","j4"],r);let a=yield*n.ask([`\uC774 \uC57D\uC744 \uC4F0\uC2ED\uC2DC\uC624. \uC800\uB294 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4.<small>\uC57D \uD558\uB098\uB97C \uC90D\uB2C8\uB2E4 (\uC9C0\uAE08 ${e.heals}\uAC1C)</small>`,"\uBA3C\uC800 \uAC00 \uBCF4\uACA0\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30 \uC228\uC5B4 \uACC4\uC2ED\uC2DC\uC624."]);t.jy=a===0&&e.heals>0?1:0,t.jy&&e.heals--,yield*n.talk(t.jy?["j5a","j6a"]:["j5b","j6b"],r),yield*n.talk(["j7"],r),n.scene(!1),n.take("coin",40),n.objective("\uD654\uD0C0\uC758 \uC2DC\uC220\uC18C \uB4E4\uB974\uAE30","\uAC04\uC639 \uB9DE\uC740\uD3B8, \uD478\uB978 \uC2ED\uC790 \uAC04\uD310",[s.p[0],0,s.p[2]]),yield*n.useAt(s.p,"\uD654\uD0C0\uC640 \uC774\uC57C\uAE30\uD558\uAE30",2.8),n.scene(!0,s,9),s.turnTo=e.p,yield*n.talk(["h1","h2"],r),n.fadeTo=1,n.au.play("netin",{v:.7}),yield 1.4,n.E.post.fx.glitch.value=1,n.hasNet=!0,e.net=e.maxNet,n.fadeTo=0,yield .5,yield*n.talk(["h3","h4","h5"],r),n.scene(!1),n.shopped=!1,n.shop("\uD654\uD0C0 \uC2DC\uC220\uC18C"),yield()=>n.shopped,n.ints.push({get p(){return s.p},r:2.8,t:"\uAC15\uD654\uD558\uAE30",f:()=>n.shop("\uD654\uD0C0 \uC2DC\uC220\uC18C")}),n.place.set("mkS",!1),n.reNav(),n.au.play("unlock",{v:.5}),n.objective("\uB0A8\uCABD \uAC80\uBB38\uC18C\uB85C \uAC00\uAE30","Q\uB97C \uB204\uB974\uBA74 \uC804\uC220\uB9DD\uC774 \uC5F4\uB9BD\uB2C8\uB2E4. \uC2DC\uAC04\uC774 \uB290\uB824\uC9C0\uACE0 \uC801\uACFC \uC7A5\uCE58\uAC00 \uBCF4\uC785\uB2C8\uB2E4",[-16.5,0,37]),n.ui.toast("\uC804\uC220\uB9DD\uC744 \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4 \xB7 Q",6),yield()=>e.p[2]>33.6,n.nextAct()}},{n:"\uB4B7\uACE8\uBAA9 \uAC80\uBB38\uC18C",card:"\uB4E4\uD0A4\uC9C0 \uC54A\uACE0, \uB610\uB294 \uC815\uBA74\uC73C\uB85C",at:[-16.5,0,31.5],yaw:0,mus:"tense",setup(n,t){let e=(i,s,r,a,o)=>n.foe(i,s,r,a,{group:"cp",...o});e("grunt",-17.4,41.2,.15,{idle:"look"}),e("grunt",-13.2,43.4,.4,{patrol:[[-13.4,43.6],[-20.4,45.2],[-13.4,40.6]]}),e("gunner",-21.8,42.6,-.5),e("grunt",-25,38,0,{patrol:[[-25.5,37],[-30,40],[-25.5,44]]}),e("spear",-14.2,50,0,{patrol:[[-14.2,48],[-14.2,59]]}),n.diff&&e("gunner",-5.6,49,-2.4,{y:4.2,perch:1,group:"cp"}),e("heavy",-28.6,58.6,-1.6,{group:"yard"}),e("grunt",-27.6,52.6,0,{group:"yard",patrol:[[-27.4,52.4],[-27.4,60]]}),n.mz=n.npc("mz","mizhu",-32.5,56,1.57,{name:"\uBBF8\uCD95",anim:"nervous"}),n.mz.ta="talk_n"},*run(n,t){let e=n.P,i=n.mz,s={\uBBF8\uCD95:i};n.objective("\uAC80\uBB38\uC18C\uB97C \uC9C0\uB098 \uAD11\uC7A5\uC73C\uB85C","\uC624\uB978\uCABD \uC9C0\uBD95 \uACC4\uB2E8\uC774\uB098 \uC804\uC220\uB9DD\uC744 \uC4F0\uBA74 \uB35C \uC2F8\uC6C1\uB2C8\uB2E4. \uC11C\uCABD \uAD6C\uCE58\uC18C\uC5D0 \uBBF8\uCD95\uC774 \uC7A1\uD600 \uC788\uC2B5\uB2C8\uB2E4 (\uC120\uD0DD)",[-10,0,64]),yield .8,yield*n.say("c1"),yield*n.say("c2"),n.ui.toast("C \uC549\uAE30 \xB7 \uB4A4\uC5D0\uC11C F \uC81C\uC555",6),n.spawnCo((function*(){yield()=>n.near(i.p,11),yield*n.say("c3",i),yield*n.useAt([-30.7,0,53.4],"\uAD6C\uCE58\uC18C \uBB38 \uC5F4\uAE30",2.3,{c:()=>!n.inFight});for(let a of["c0","c1","c2"])n.place.set(a,!1);n.au.play("unlock",{v:1}),n.reNav(),yield .6,n.scene(!0,i),i.turnTo=e.p,yield*n.talk(["c4"],s);let r=yield*n.ask(["\uBD81\uCABD \uC2DC\uC7A5\uC73C\uB85C \uAC00\uC2ED\uC2DC\uC624. \uAC04\uC639 \uC5B4\uB978\uC774 \uACC4\uC2ED\uB2C8\uB2E4.","\uC704\uAD70\uC5D0 \uB300\uD574 \uC544\uB294 \uAC83\uC774 \uC788\uC2B5\uB2C8\uAE4C?<small>\uC804\uACFC \uD654\uC0B4\uC744 \uC5BB\uC2B5\uB2C8\uB2E4</small>"]);t.mz=r?2:1,yield*n.talk(r?["c5b","c6b"]:["c5a","c6a"],s),r&&(n.take("coin",45),n.take("bolt",12)),yield*n.talk(["c7"],s),n.scene(!1),i.scr=(a,o)=>{a.walk([-16.5,0,26],3.2,o,1)?a.dispose():a.gait("idle",o)}})()),yield()=>e.p[2]>61.8&&e.p[0]>-23&&e.p[0]<-7.5&&e.p[1]<1,yield()=>!n.lockIn,t.mz||(t.mz=0);for(let r of n.foes)r.st==="fight"&&(r.st="search");n.nextAct()}},{n:"\uACE0\uAC00 \uC544\uB798 \uAD11\uC7A5",card:"\uD558\uD6C4\uC740",at:[-12,0,64],yaw:He,mus:"tense",setup(n){let t=n.city.J.marks,e=n.xh=n.foe("xiahou",t.xiahou[0],t.xiahou[2]+6,-He,{group:"x"});e.scr=(i,s)=>{i.halt(s),i.gait("wait",s)}},*run(n,t){let e=n.P,i=n.xh,s={\uD558\uD6C4\uC740:i};i.talk=Md(i),i.hush=i.talk.h,i.ta="talk_x",n.objective("\uAD11\uC7A5\uC744 \uAC00\uB85C\uC9C8\uB7EC \uC0AC\uB2F9\uC73C\uB85C","\uACE0\uAC00 \uC544\uB798\uB97C \uC9C0\uB098\uBA74 \uC61B \uC0AC\uB2F9\uC785\uB2C8\uB2E4",[11,0,82]),yield()=>e.p[0]>-1.5,n.place.set("duel",!0),n.reNav(),n.au.play("alert",{v:.6});for(let o of[...n.foes])o!==i&&o.dispose();n.scene(!0,i),i.look0=1,yield*n.talk(["x1","x2","x3"],s),n.scene(!1),n.objective("\uD558\uD6C4\uC740\uACFC \uC2F8\uC6B0\uAE30","\uB178\uB780\uBE5B \uACF5\uACA9\uC740 \uB9C9\uC544\uC11C \uCCD0\uB0B4\uACE0, \uBD89\uC740\uBE5B \uACF5\uACA9\uC740 \uD53C\uD558\uC138\uC694"),i.scr=null,i.aw=1,i.st="fight",i.t=0,i.cd=.8,n.bossF=i;let r=!1;i.onPhase=()=>{i.invul=!0,i.stagger(1.6),n.spawnCo((function*(){yield*n.say("x4",i),i.rig.detach("saber"),i.rig.attach("qinggang","R"),n.fx.flash(i.tip(.5),[.4,.9,1.6],5,.5,8),n.au.play("sword",{p:i.p,v:1}),i.invul=!1})())},i.onBeat=()=>{r=!0,i.invul=!0},yield()=>r&&!n.P.dead,n.endBoss(),n.waves=[],i.scr=(o,l)=>{o.halt(l)},i.stagger(1),i.st="x",i.rig.action("kneel_open",{hold:!0,to:.55,fade:.3}),n.slowmo=.3,yield .35,n.slowmo=1,yield .5,n.scene(!0,i),yield*n.talk(["x5"],s);let a=yield*n.ask(["\uAC80\uB9CC \uB450\uACE0 \uAC00\uB77C. \uB4A4\uCAD3\uC9C0 \uC54A\uACA0\uB2E4.","\uAC11\uC637\uB3C4 \uBC97\uC5B4\uB77C. \uB2E4\uC2DC\uB294 \uC774 \uAD6C\uC5ED\uC5D0 \uC11C\uC9C0 \uB9C8\uB77C."]);t.xh=a?0:1,yield*n.talk(a?["x6b","x7b"]:["x6a","x7a"],s),i.rig.detach("qinggang"),i.rig.stop(.4),i.hidden=!1,e.has.sword=1,e.use("sword"),n.cine=null,yield .5,yield*n.say("x8"),n.scene(!1),n.take("coin",60),n.take("heal",1),n.ui.toast("\uCCAD\uAC15\uAC80\uC744 \uC5BB\uC5C8\uC2B5\uB2C8\uB2E4 \xB7 3",6),i.scr=(o,l)=>{o.walk([-20,0,64],1.7,l,1)?o.dispose():o.gait("idle",l)},n.place.set("duel",!1),n.place.set("shN",!1),n.reNav(),n.au.play("unlock",{v:.8}),n.objective("\uC61B \uC0AC\uB2F9\uC73C\uB85C \uB4E4\uC5B4\uAC00\uAE30","\uCCAD\uAC15\uAC80\uC740 \uBC29\uD328\uC640 \uAC11\uC637\uC744 \uBCB1\uB2C8\uB2E4",[11,0,86]),yield()=>e.p[2]>83.6,i.gone||i.dispose(),n.nextAct()}},{n:"\uC61B \uC0AC\uB2F9",card:"\uBBF8\uBD80\uC778",at:[11,0,81.5],yaw:0,mus:"tense",setup(n){let t=(i,s,r,a,o)=>n.foe(i,s,r,a,{group:"sh",...o});t("grunt",15.5,93,1.6,{patrol:[[16.4,94],[20,90.5],[15.6,98]]}),t("spear",5,97,0,{patrol:[[4.6,91],[5.4,99.5],[9.2,95]]}),t("gunner",18.4,101.4,-2.6),t("grunt",10,101,ki,{idle:"look"}),n.diff&&t("heavy",2,100,2);let e=n.city.J.marks;n.ld=n.npc("ld","lady",e.lady[0],e.lady[2],ki,{name:"\uBBF8\uBD80\uC778",anim:"f_sit",sit:1,f:1,y:.455,mood:{16:.35,20:.25,21:.25}}),n.ld.ta="f_talk",n.cap=n.fx.obj([["c",[.092,.092,.26,20],[0,0,0],[0,0,He],[.15,.16,.17],.55],["c",[.1,.1,.035,20],[-.115,0,0],[0,0,He],[.42,.35,.22],.85],["c",[.1,.1,.035,20],[.115,0,0],[0,0,He],[.42,.35,.22],.85],["c",[.097,.097,.01,20],[-.088,0,0],[0,0,He],[1,1,1],0,1],["c",[.097,.097,.01,20],[.088,0,0],[0,0,He],[1,1,1],0,1],["c",[.092,.06,.05,20],[.157,0,0],[0,0,He],[.13,.14,.15],.55],["c",[.06,.092,.05,20],[-.157,0,0],[0,0,He],[.13,.14,.15],.55],["b",[.13,.02,.09],[0,.088,.012],,[.62,.58,.5],.3],["b",[.1,.012,.006],[0,.097,.045],,[1,1,1],0,1],["b",[.012,.06,.02],[-.07,.12,-.02],,[.42,.35,.22],.85],["b",[.012,.06,.02],[.07,.12,-.02],,[.42,.35,.22],.85],["b",[.152,.014,.024],[0,.15,-.02],,[.1,.07,.05],.1]],e.lady[0],1.04,e.lady[2]-.25,.25,[.5,1.7,1.25]),n.ints.push({p:[21.4,0,88],r:2.2,t:"\uAC15\uD654 \uB2E8\uB9D0 \uC4F0\uAE30",c:()=>!n.inFight,f:()=>n.shop("\uAC15\uD654 \uB2E8\uB9D0")}),n.termM||(n.termM=n.fx.obj([["b",[.5,1.15,.3],[0,.57,0],,[.26,.25,.24],.6],["b",[.42,.3,.02],[0,1,.155],[-.2,0,0],[1,1,1],0,1]],21.4,0,88,-He,[.3,1.5,1.1]))},*run(n,t){let e=n.P,i=n.ld,s={\uBBF8\uBD80\uC778:i};n.objective("\uC0AC\uB2F9 \uC548\uC5D0\uC11C \uBBF8\uBD80\uC778 \uCC3E\uAE30","\uB9C8\uB2F9\uC758 \uC704\uAD70\uC744 \uCC98\uB9AC\uD558\uAC70\uB098 \uC228\uC5B4\uC11C \uBCF8\uB2F9\uC73C\uB85C \uB4E4\uC5B4\uAC11\uB2C8\uB2E4",[11,.45,108.6]),yield()=>e.p[2]>85.5;let r=n.foes.find(l=>l.group==="sh"&&!l.dead);r&&(yield*n.say("s1",r)),yield()=>e.p[2]>106.4&&Math.abs(e.p[0]-11)<8&&!n.inFight;for(let l of n.foes)l.scr=(c,h)=>{c.halt(h)};n.musF="sad",n.scene(!0,i),yield*n.talk(["s2","s3","s4"],s);let a=yield*n.ask(["\uC5C5\uACE0\uC11C\uB77C\uB3C4 \uBAA8\uC2DC\uACA0\uC2B5\uB2C8\uB2E4.","\uACF5\uC790\uB294 \uC81C\uAC00 \uC9C0\uD0A4\uACA0\uC2B5\uB2C8\uB2E4. \uBD80\uC778\uB3C4 \uD568\uAED8 \uAC00\uC154\uC57C \uD569\uB2C8\uB2E4."]);t.ld=a,yield*n.talk(a?["s5b","s6b"]:["s5a","s6a"],s),n.cap.visible=!1,e.baby={calm:100,cry:!1,n:0},n.au.play("coo",{v:.6}),yield*n.talk(["s7"],s),n.ui.toast("\uC544\uB450\uB97C \uC548\uC558\uC2B5\uB2C8\uB2E4 \xB7 \uD070 \uCDA9\uACA9\uC744 \uBC1B\uC73C\uBA74 \uC6C1\uB2C8\uB2E4 \xB7 Z \uB2EC\uB798\uAE30",7),n.au.play("siren",{v:.3}),n.alarmOn=.5,yield*n.say("s8"),yield*n.talk(["s9"],s),n.scene(!1);for(let l of[...n.foes])l.dispose();n.place.set("shE",!1),n.reNav(),n.objective("\uB3D9\uCABD \uBB38\uC73C\uB85C \uB098\uAC00\uAE30","\uBB38\uC740 \uBD80\uC778\uC774 \uC548\uC5D0\uC11C \uB2EB\uC2B5\uB2C8\uB2E4",[27.5,0,93.5]),yield()=>e.p[2]<104.3,n.place.hall.set(!0),n.au.play("door",{p:[11,1,105],v:1.1}),n.quake([11,0,105],.4),n.reNav(),yield .5,yield*n.say("s10"),yield*n.say("s11",{p:[11,.4,106.5],rig:{s:1}}),n.musF=null;let o=[["grunt",9.6],["grunt",12.4],["spear",11],...n.diff?[["gunner",13.4]]:[]];for(let[l,c]of o)n.foe(l,c,80,0,{group:"sg"}).alert(e.p,1);n.noLose=!0,yield()=>e.p[0]>25,n.noLose=!1,n.nextAct()}},{n:"\uB0A8\uBB38\uB300\uB85C",card:"\uC544\uB450\uB97C \uC548\uACE0",at:[27,0,93.5],yaw:ki,mus:"tense",setup(n,t,e){for(let s of[...n.foes])(s.group!=="sg"||s.d>22)&&s.dispose();n.ld?.dispose?.(),n.cap&&(n.cap.visible=!1);let i=(s,r,a,o,l)=>n.foe(s,r,a,o,l);i("grunt",30,76,0,{group:"ms1",patrol:[[29.6,77],[34,73]]}),i("grunt",34.4,70,.3,{group:"ms1"}),i("gunner",32.6,65,.1,{group:"ms1"}),i("spear",29,52,.2,{group:"ms2"}),i("spear",33.6,54.6,-.2,{group:"ms2",patrol:[[33.4,55.4],[29,57.6]]}),i("heavy",31.2,46,0,{group:"ms2"}),i("gunner",35,43,-.2,{group:"ms2"}),t.xh||(i("grunt",29.4,36.4,.2,{group:"ms3"}),i("gunner",33.6,34.6,-.1,{group:"ms3"}),n.diff&&i("grunt",32,37.6,0,{group:"ms3"}))},*run(n,t){let e=n.P;n.objective("\uB0A8\uBB38\uB300\uB85C\uB97C \uB530\uB77C \uBD81\uCABD\uC73C\uB85C","\uAE38\uC744 \uB9C9\uC740 \uC704\uAD70\uC744 \uB6AB\uAC70\uB098 \uCC28 \uB4A4\uB85C \uC228\uC5B4 \uC9C0\uB098\uAC11\uB2C8\uB2E4",[31,0,25]),yield .6,yield*n.say("m1"),t.xh&&(yield()=>e.p[2]<62,yield*n.say("m2",null,{})),yield()=>e.p[2]<27.5,yield()=>!n.lockIn,n.nextAct()}},{n:"\uB0A8\uBB38\uB300\uB85C \uBD81\uCABD",card:"\uC7A5\uD569",at:[31,0,25.5],yaw:ki,mus:"tense",setup(n){for(let e of[...n.foes])e.dispose();let t=n.zh=n.foe("zhanghe",31,6,0,{group:"z"});t.scr=(e,i)=>{e.halt(i),e.gait("wait",i)}},*run(n,t){let e=n.P,i=n.zh,s={\uC7A5\uD569:i};i.talk=Md(i),i.hush=i.talk.h,i.ta="talk_x",n.place.set("zhS",!0),n.place.set("zhN",!0),n.reNav(),n.objective("\uC7A5\uD569",null,i.p),yield()=>n.near(i.p,13.5),n.scene(!0,i),yield*n.talk(["m3","m4","m5"],s),n.scene(!1),n.save(6),n.objective("\uC7A5\uD569\uACFC \uC2F8\uC6B0\uAE30","\uBC14\uB2E5\uC5D0 \uBD89\uC740 \uC6D0\uC774 \uBCF4\uC774\uBA74 \uADF8 \uBC16\uC73C\uB85C \uB098\uAC00\uC138\uC694"),i.scr=null,i.aw=1,i.st="fight",i.t=0,i.cd=.6,n.bossF=i;let r=!1;i.onPhase=()=>{i.stagger(1.2),n.spawnCo((function*(){yield*n.say("m6",i)})())},i.onBeat=()=>{r=!0,i.invul=!0},yield()=>r&&!e.dead,n.endBoss(),n.slowmo=.3,yield .35,n.slowmo=1,i.scr=(o,l)=>o.halt(l),i.stagger(1),i.st="x",yield .6,n.scene(!0,i),i.rig.stop(.4),yield*n.talk(["m7"],s),n.scene(!1),n.fx.dust(i.p,14,1.4),n.au.play("dash",{p:i.p,v:1,rate:.7});let a=0;i.scr=(o,l)=>{a+=l,o.p[1]+=l*9*Math.min(1,a*3),o.p[2]-=l*7,o.v=[0,0],o.rig.u.uFx.value.z=Math.min(.95,.001+a*.8),a>1.2&&o.dispose()},i.moveBy=o=>{i.rig.yaw=i.yaw},n.take("coin",80),n.take("heal",1),n.place.set("zhN",!1),n.place.set("zhS",!1),n.place.set("main",!1),n.reNav(),n.au.play("unlock",{v:.8}),n.objective("\uC7A5\uD310\uAD50\uB85C \uAC00\uAE30","\uAD11\uC7A5 \uAC74\uB108\uD3B8\uC774 \uB2E4\uB9AC\uC785\uB2C8\uB2E4",[25,0,-44]),yield()=>e.p[2]<-28,n.nextAct()}},{n:"\uC7A5\uD310\uAD50",card:"\uC0B4\uB824\uC11C \uB370\uB824\uC640\uB77C",at:[31,0,-30],yaw:-He-.5,mus:"bridge",setup(n){n.ccA&&(n.au.unat(n.ccA),n.ccA=null);for(let i of[...n.foes])i.dispose();let t=(i,s,r,a,o)=>{let l=n.foe(i,s,r,a,{group:"br",...o});return l.scr=(c,h)=>{c.halt(h),c.gait(c.T.gun?"aim_idle":"guard",h)},l};n.br=[t("gunner",8,-34,1.9),t("gunner",10,-52,1.3),t("grunt",13,-40,1.7),t("grunt",13.5,-46,1.5),t("spear",4,-43,1.6)],n.zf=n.npc("zf","zhangfei",0,-120,0,{name:"\uC7A5\uBE44",anim:"idle",scale:1.09,weap:"serpent",two:1,look:!0}),n.zf.ta="angry";let e=n.cc=n.npc("cc","caocao",-4,-44,He,{anim:"idle",scale:6,holo:1,look:!1,still:1});e.far=1,e.rig.u.uFx.value.y=0,e.hidden=!0,e.rad=0},*run(n,t){let e=n.P,i=n.cc,s=n.zf;n.objective("\uB2E4\uB9AC\uB85C \uAC00\uAE30","",[0,0,-62]),yield()=>e.p[0]<26.5,n.scene(!0),i.hidden=!1,n.lookP([-4,7.4,-44],60),n.au.play("netin",{v:.8}),n.fx.flash([-4,4,-44],[1,.2,.1],5,1.2,16),n.spawnCo((function*(){for(let h=0;h<1;h+=.04)i.rig.u.uFx.value.y=h,yield .03;i.rig.u.uFx.value.y=1})());let r={p:{x:-4,y:4,z:-44},c:[1,.16,.08],r:18,i:1.4};n.E.lights.push(r),n.ccA=n.au.at("holo",[-4,4,-44],.7,6),n.au.play("siren",{v:.15}),yield 1;let a={p:[-4,5,-44],rig:{s:1},talk:(h,A)=>i.talk(h,A,null),hush:()=>i.hush()};yield*n.say("g1",a,{v:1.3}),yield*n.say("g2"),yield*n.say("g3",a,{v:1.3}),yield*n.say("g4"),n.noShoot=!0,n.cine=null,yield*n.say("g5"),n.scene(!1);for(let h of n.br)h.scr=null,h.alert(e.p,1);n.noLose=!0,n.objective("\uB2E4\uB9AC\uB97C \uAC74\uB108\uAE30","\uC801\uC740 \uC3D8\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB458\uB7EC\uC2F8\uC774\uAE30 \uC804\uC5D0 \uB6AB\uACE0 \uB2EC\uB9AC\uC138\uC694",[0,0,-118]);let o=!0;n.spawnCo((function*(){let h=[[31,-30],[-16.5,-22],[20,-58],[-20,-56]],A=0;for(;o;){if(yield n.diff>1?4:6,!o||n.alive("br")>=(n.diff?8:6)||e.dead)continue;let d=h.reduce((m,g)=>{let u=p=>Math.abs(Math.hypot(p[0]-e.p[0],p[1]-e.p[2])-20);return u(m)<u(g)?m:g});n.foe(["grunt","spear","grunt","heavy"][A++%4],d[0]+A%3-1,d[1],0,{group:"br"}).alert(e.p,1)}})()),n.spawnCo((function*(){yield()=>e.p[2]<-66,n.bark(null,["r4"]);for(let[h,A,d]of[["spear",-2,-84],["grunt",2.4,-86],["heavy",0,-99],...n.diff?[["spear",3,-101]]:[]])n.foe(h,A,d,0,{group:"br"}).alert(e.p,1);yield()=>e.p[2]<-80,yield*n.say("b1",s)})()),n.spawnCo((function*(){yield 24,n.bark(n.foes.find(h=>!h.dead),["v16"])})()),yield()=>e.p[2]<-112,o=!1,n.scene(!0,s);for(let h of n.foes)h.dead||(h.scr=(A,d)=>{A.p[2]-s.p[2]>13?A.walk([A.p[0]*.8,0,s.p[2]+12],3.6,d,.6):A.halt(d),A.face(s.p,d),A.gait("guard",d)});yield*n.say("b2"),s.scr=(h,A)=>{h.walk([0,0,-113],2.6,A,.3),h.gait("guard",A),h.face([0,0,-80],A,1.5)},yield 1.2,n.lookTo(s,50),yield*n.say("b3",s,{anim:"cheer",v:1.3}),n.quake(e.p,.8),n.fx.ring(s.p,14,[1.6,.5,.3],.9),n.fx.dust(s.p,14,2),n.au.play("boom",{v:.9});for(let h of n.foes)h.dead||h.rig.flinch(1.4);yield*n.say("b4",s,{anim:"angry",v:1.3}),n.quake(e.p,1),n.fx.ring(s.p,20,[1.8,.5,.3],1),n.au.play("boom",{v:1}),n.au.play("thunder",{v:.7});let l=n.foes.find(h=>!h.dead);n.lookP([0,1.4,-96],56);for(let h of n.foes)h.dead||(h.scr=(A,d)=>{if(A.p[2]>-66){A.dispose();return}A.walk([A.p[0]*.9,0,-60],5,d,1),A.gait("idle",d)});l&&(yield*n.say("b5",l)),yield 1;let c=n.E.lights.indexOf(r);c>=0&&n.E.lights.splice(c,1),i.dispose(),s.scr=null,s.turnTo=e.p,n.lookTo(s),yield*n.say("b6",s),n.scene(!1),n.noLose=!1,n.alarmOn=0;for(let h of[...n.foes])h.dispose();n.musF=null,n.mus="end0",n.mus="explore",n.objective("\uC720\uBE44\uC5D0\uAC8C \uAC00\uAE30","\uB2E4\uB9AC \uB05D\uC5D0 \uC77C\uD589\uC774 \uC788\uC2B5\uB2C8\uB2E4",[0,0,-196]),yield()=>e.p[2]<-187,n.nextAct()}},{n:"\uB2E4\uB9AC \uAC74\uB108",card:"\uD558\uAD6C\uB85C \uAC00\uB294 \uAE38",at:[0,0,-186],yaw:ki,mus:"sad",setup(n,t){n.ccA&&(n.au.unat(n.ccA),n.ccA=null);for(let i of[...n.foes])i.dispose();n.zf?.dispose?.();let e=n.city.J.marks;n.lb=n.npc("lb","liubei",0,-199,0,{name:"\uC720\uBE44",anim:"idle"}),n.lb.ta="talk_a";for(let[i,s,r,a,o,l]of[["civ1",3.6,-198,-.6,"nervous",0],["civ4",-3.4,-197.4,.7,"f_nervous",1],["civ3",-4.4,-200,.5,"umb",0],["civ6",4.6,-200.6,-.5,"f_idle",1]])n.npc(i,i,s,r,a,{anim:o,f:l})},*run(n,t){let e=n.P,i=n.lb,s={\uC720\uBE44:i};n.objective("\uC720\uBE44\uC5D0\uAC8C \uC544\uB450\uB97C \uAC74\uB124\uAE30","",i.p),yield()=>n.near(i.p,4.2),n.scene(!0,i),i.turnTo=e.p,yield*n.talk(["e1"],s),yield*n.say((e.baby?.n||0)<=1?"e2a":"e2b"),n.au.play("coo",{v:.5}),yield*n.talk(["e3"],s);let r=yield*n.ask(["\uBD80\uC778\uC744 \uBAA8\uC154 \uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC6A9\uC11C\uD558\uC2ED\uC2DC\uC624.","\uD574\uC57C \uD560 \uC77C\uC744 \uD588\uC744 \uBFD0\uC785\uB2C8\uB2E4."]);if(yield*n.talk(r?["e4b","e5b"]:["e4a","e5a"],s),t.lady=t.jy&&t.mz===1?1:0,t.lady){let a=n.npc("mz","mizhu",3.4,-184,ki,{name:"\uBBF8\uCD95",anim:"idle"});a.ta="talk_n",n.lookTo(a),a.scr=(o,l)=>{o.walk([1.6,0,e.p[2]+1.6>-190?-193:e.p[2]+1.6],4,l,.6)&&(o.scr=null),o.gait("idle",l)},yield 1.6,yield*n.say("e7",a),n.lookTo(i)}yield*n.talk(["e6"],s),n.musF="end",n.fadeTo=1,yield 2.4,n.scene(!1),n.musF="end",n.finish()}}];JI=n=>n.rig.act&&n.rig.act.loop});var bd,Td=ce(()=>{bd=`
<p>\uC0BC\uAD6D\uC9C0\uC5F0\uC758\uC758 \uC7A5\uD310\uD30C \uB300\uBAA9\uC744 \uBBF8\uB798 \uB3C4\uC2DC\uB85C \uC62E\uAE34 \uBE44\uC0C1\uC5C5 \uC6F9 \uAC8C\uC784\uC785\uB2C8\uB2E4. \uB3C4\uC2DC \uC774\uB984\uACFC \uC778\uBB3C\uC740 \uC5ED\uC0AC\uC640 \uC18C\uC124\uC5D0\uC11C \uAC00\uC838\uC654\uACE0, \uC0AC\uAC74\uC740 \uAC8C\uC784\uC5D0 \uB9DE\uAC8C \uBC14\uAFB8\uC5C8\uC2B5\uB2C8\uB2E4.</p>
<h3>\uC74C\uC131</h3><p>\uB4F1\uC7A5\uC778\uBB3C\uC758 \uC74C\uC131\uC740 \uC0AC\uB78C\uC774 \uB179\uC74C\uD55C \uAC83\uC774 \uC544\uB2C8\uB77C <b>\uAE30\uACC4\uAC00 \uD569\uC131\uD55C \uC74C\uC131</b>\uC785\uB2C8\uB2E4. Supertonic 3 (Supertone, OpenRAIL-M \uC774\uC6A9 \uC870\uAC74)\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.</p>
<h3>\uC778\uBB3C\uACFC \uB3D9\uC791</h3><p>\uC778\uCCB4 \uBAA8\uB378, \uD45C\uC815, \uC77C\uBD80 \uB3D9\uC791: Microsoft Rocketbox Avatar Library (Microsoft, MIT License)<br>\uC804\uD22C\uC640 \uC774\uB3D9 \uB3D9\uC791: Universal Animation Library (Quaternius, CC0)<br>\uAC11\uC637, \uBB34\uAE30, \uC758\uC0C1\uC740 \uC774 \uAC8C\uC784\uC744 \uC704\uD574 \uC0C8\uB85C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.</p>
<h3>\uB3C4\uC2DC</h3><p>\uD45C\uBA74 \uC9C8\uAC10\uACFC \uC77C\uBD80 \uC18C\uD488: Poly Haven (CC0)<br>\uAC74\uBB3C, \uAC04\uD310, \uC870\uBA85 \uBC30\uCE58\uB294 \uC0C8\uB85C \uB9CC\uB4E4\uC5C8\uACE0 Blender Cycles\uB85C \uBE5B\uC744 \uBBF8\uB9AC \uACC4\uC0B0\uD588\uC2B5\uB2C8\uB2E4.</p>
<h3>\uAE00\uAF34 (SIL Open Font License 1.1)</h3><p>Noto Sans KR, Noto Serif TC, Song Myung, Chakra Petch, \uAC04\uD310\uC5D0 \uC4F4 Dela Gothic One, Yuji Boku, Reggae One, Rampart One, Black Han Sans, Do Hyeon, Gugi, Orbit, Gasoek One, Nanum Brush Script</p>
<h3>\uC18C\uB9AC</h3><p>\uD6A8\uACFC\uC74C\uACFC \uC74C\uC545\uC740 \uBAA8\uB450 \uD504\uB85C\uADF8\uB7A8\uC73C\uB85C \uD569\uC131\uD588\uC2B5\uB2C8\uB2E4.</p>
<h3>\uD504\uB85C\uADF8\uB7A8</h3><p>three.js (MIT), Basis Universal (Apache 2.0)</p>
<p>\uC790\uC138\uD55C \uCD9C\uCC98\uC640 \uC774\uC6A9 \uC870\uAC74: <a href="CREDITS.txt" target="_blank" rel="noopener">\uC790\uB8CC\uBCC4 \uC815\uB9AC</a>, <a href="licenses/Fonts-OFL-1.1.txt" target="_blank" rel="noopener">\uAE00\uAF34</a>, <a href="licenses/Microsoft-Rocketbox-MIT.txt" target="_blank" rel="noopener">\uC778\uCCB4 \uBAA8\uB378</a>, <a href="licenses/Supertonic-OpenRAIL-M.txt" target="_blank" rel="noopener">\uC74C\uC131</a>, <a href="licenses/three-MIT.txt" target="_blank" rel="noopener">three.js</a>, <a href="licenses/Basis-Universal-Apache-2.0.txt" target="_blank" rel="noopener">Basis Universal</a></p>`});var Si,$r,ta,Rd,XI,ll,Dd=ce(()=>{Mi();Cs();Oc();Ed();Hc();el();Wr();Kc();Bd();Wc();Td();qo();Si=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),$r=n=>Math.atan2(Math.sin(n),Math.cos(n)),ta="changban2208",Rd=[[0,-62],[-16,0],[-15,40],[-14,56],[-29,56],[10,70],[10,90],[11,104],[11,110],[31,8],[31,60],[31,100],[31,-40],[0,-150],[0,-44],[-25,5]],XI={q:"auto",sens:1,fov:66,all:.8,voice:1,mus:.6,exp:1,sub:1,inv:0,shake:1,fpsOn:0,d:1},ll=class{constructor(t,e,i,s,r){this.E=t,this.city=t.city,this.K=i,this.au=s,this.in=r,this.acts=Kn,this.credits=bd,this.opt={...XI};try{Object.assign(this.opt,JSON.parse(localStorage.getItem(ta+".opt")||"{}"))}catch{}this.diff=this.opt.d,this.W=new jo(t.city.J),this.fx=new Xr(t),this.fx.G=this,this.vol={d:e.tex.v0.image.data,...t.city.J.vol},this.foes=[],this.npcs=[],this.shots=[],this.waves=[],this.drops=[],this.ints=[],this.cams=[],this.devs=[],this.co=[],this.tm=[],this.gt=new Set,this.gg=new Set,this.S={},this.stat=this.newStat(),this.t=0,this.stop=0,this.mode="title",this.view=new tl(i),this.P=new nl(this),this.view.equip("spear"),this.netOpen=!1,this.hackI=0,this.hasNet=!1,this.barkT=0,this.barkId={},this.vs={run:0,block:0,aim:0,low:0,mx:0,my:0,speed:0,step:0,time:0,land:0,crouch:0,env:9},this.ui=new ol(this),this.ui.buildMini(),this.place=wd(this),this.N=new $o(this.W,Rd),this.showHud=!1,this.fade=1,this.fadeTo=0,this.amb={rain:0};let a=this;for(let o of this.city.J.marks.steam)(this.steam||=[]).push({p:o,t:Math.random()});this.applyOpt()}newStat(){return{t:0,kills:0,hits:0,shots:0,parry:0,dodge:0,dash:0,dmg:0,hacks:0,down:0,spot:0,deaths:0}}applyOpt(t){let e=this.opt,i=this.in;i.sens=e.sens,i.inv=!!e.inv,this.au.setVol({all:e.all,voice:e.voice,mus:e.mus}),document.body.classList.toggle("nosub",!e.sub),t==="d"&&(this.diff=e.d),(!t||t==="q")&&this.onQ?.(e.q),document.getElementById("fps").hidden=!e.fpsOn;try{localStorage.setItem(ta+".opt",JSON.stringify(e))}catch{}}saved(){try{let t=JSON.parse(localStorage.getItem(ta)||"null");return t&&t.v===1&&Kn[t.act]?t:null}catch{return null}}save(t){let e=this.P,i={v:1,act:t,S:{...this.S},diff:this.diff,stat:{...this.stat},net:this.hasNet,p:{up:{...e.up},coins:e.coins,heals:Math.max(e.heals,2),bolts:Math.max(e.bolts,12),mag:e.magMax,has:{...e.has},w:e.w,cry:e.baby?.n||0}};this.cp=i;try{localStorage.setItem(ta,JSON.stringify(i))}catch{}t&&(this.ui.toast("\uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4"),this.au.play("save",{v:.4}))}begin(t,e){let i=this.P;this.au.pause(!1),e?(this.S={...e.S},this.diff=e.diff,this.stat={...this.newStat(),...e.stat},this.hasNet=e.net,Object.assign(i,{up:{...e.p.up},coins:e.p.coins,heals:e.p.heals,bolts:e.p.bolts,mag:e.p.mag,has:{...e.p.has},w:e.p.w||"spear"}),this.cry0=e.p.cry||0):(this.S={},this.stat=this.newStat(),this.hasNet=!1,this.cry0=0,Object.assign(i,{up:{body:0,blade:0,net:0,step:0,bolt:0},coins:0,heals:3,bolts:24,mag:8,has:{spear:1,xbow:1,sword:0},w:"spear"})),this.opt.d=this.diff,this.toAct(t,!0)}toAct(t,e){e&&(this.clear(),this.P.saved=!1),this.act=t;let i=Kn[t];e?(this.P.baby=t>=5?{calm:100,cry:!1,n:this.cry0||0}:null,this.P.reset(i.at,i.yaw),this.view.cur=null,this.view.next=this.P.w,this.view.sw=0,this.view.a=null,this.place.gates(t,this),i.setup?.(this,this.S,!0),this.reNav(),this.fade=1,this.fadeTo=0):(this.place.gates(t,this,!0),i.setup?.(this,this.S,!1),this.reNav()),this.save(t),this.mode="play",this.showHud=!0,this.ui.open(null),this.in.lock(),this.in.ui=!1,this.main=this.gen(i.run(this,this.S)),this.mus=i.mus||"explore",i.card&&e&&this.ui.card(i.n,i.card,3.4)}nextAct(){this.act+1<Kn.length&&this.toAct(this.act+1,!1)}retry(){let t=this.cp||this.saved();if(!t)return this.toTitle();let e=this.diff;this.begin(t.act,{...t,diff:e,stat:this.stat})}clear(){for(let t of[...this.foes])t.dispose();for(let t of[...this.npcs])t.dispose();for(let t of this.drops)this.fx.drop(t.m);this.foes=[],this.npcs=[],this.shots=[],this.waves=[],this.drops=[],this.ints=[],this.co=[],this.tm=[],this.gt.clear(),this.gg.clear(),this.main=null,this.obj=null,this.cine=null,this.app=null,this.lockIn=!1,this.softLook=!1,this.noShoot=!1,this.noLose=!1,this.bossF=null,this.choosing=!1,this.prompt=null,this.netOpen=!1,this.voice?.stop(),this.voice=null,this.ui.sub(),this.ui.choice(null),this.ui.cineBars(!1),this.E.U.uAlarm.value.set(0,0,0),this.alarm=0;for(let t of this.cams)t.on=!0,t.m=0;for(let t of this.devs)t.used=0;this.view.scene=!1,this.holo=null}reNav(){this.N.rebuild(Rd)}toTitle(){this.clear(),this.au.pause(!1),this.mode="title",this.showHud=!1,this.in.unlock(),this.ui.open("title"),this.mus="title",this.fade=1,this.fadeTo=0,this.tcam=0}pause(){this.mode==="play"&&(this.mode="pause",this.ui.open("pause"),this.in.unlock(),this.au.pause(!0))}resume(){this.mode="play",this.ui.open(null),this.in.lock(),this.au.pause(!1)}shop(t){this.mode="shop",this.ui.open("shop",{t}),this.in.unlock()}closeShop(){this.mode="play",this.ui.open(null),this.in.lock(),this.shopped=!0}onDeath(){this.stat.deaths++,this.au.play("boom",{v:.5}),this.after(1.8,()=>{this.mode="dead",this.ui.open("dead"),this.in.unlock()}),this.fadeTo=.75,this.ui.sub(),this.voice?.stop()}swA(){return nn.sword.heavy}spA(){return nn.spear.atk[0]}probe(t,e,i){return ur(t,e,i)}tip(){return Yc[Math.random()*Yc.length|0]}gen(t){return{g:t,w:0,f:null,done:!1}}spawnCo(t){let e=this.gen(t);return this.co.push(e),e}runGen(t,e){if(!t||t.done)return;let i=0;for(;i++<40;){if(t.f){if(!t.f())return;t.f=null}if(t.w>0){if(t.w-=e,t.w>0)return;e=0}let s=t.g.next();if(this.main!==t&&!this.co.includes(t)){s.done&&(t.done=!0);return}if(s.done){t.done=!0;return}typeof s.value=="number"?t.w=s.value:typeof s.value=="function"?t.f=s.value:t.w=.001}}after(t,e){this.tm.push({t,f:e})}*say(t,e=null,i={}){let[s,r,a]=Vn[t],o=s==="\uC870\uC6B4",l=s==="\uBC29\uC1A1";this.voice?.stop();let c=null,h=!1,A=e?[e.p[0],e.p[1]+1.6*(e.rig.s||1),e.p[2]]:null;this.fast||this.au.line(t,l?null:A,{wide:l,v:i.v||1}).then(m=>{c=m,h&&m?.stop()}),this.voice={stop:()=>{h=!0,c?.stop()}},this.ui.sub(i.name||s,r,o?"me":["\uD558\uD6C4\uC740","\uC7A5\uD569","\uC870\uC870","\uC704\uBCD1","\uC704\uC7A5","\uBC29\uC1A1"].includes(s)?"foe":""),e&&e.talk&&e.talk(r,a,i.anim||e.ta||"talk_n");let d=this.t;this.subT=1;let f=0;yield()=>{let m=this.t-d;return m>.35&&this.lockIn&&(this.in.hit.use||this.in.hit.ok||this.in.hit.atk||this.in.hit.jump)&&(f=1),f||m>a+.28},f&&this.voice.stop(),e?.hush?.(),this.ui.sub(),this.subT=0}*talk(t,e={}){for(let i of t){let s=e[Vn[i][0]]||null;s&&this.lockIn&&this.lookTo(s),yield*this.say(i,s)}}*ask(t){this.choosing=!0,this.ui.choice(t),this.in.unlock(),this.in.hit={},yield()=>this.ui.choiceKey(this.in)>=0;let e=this.ui.pick;return this.au.play("click",{v:.6,rev:0}),this.ui.choice(null),this.choosing=!1,this.mode==="play"&&this.in.lock(),yield .15,e}scene(t,e,i){this.lockIn=t,this.softLook=!1,this.ui.cineBars(t),this.view.scene=t,t?(this.P.cr=!1,this.netOpen&&this.netClose(),this.prompt=null,e&&(this.lookTo(e),e.rig&&!e.o?.holo&&(this.app={w:e,d:i||(e.T?.boss?4.4:e.o?.sit?2.3:2.5),t:0,pt:0}))):(this.cine=null,this.app=null)}stepApproach(t){let e=this.app,i=this.P;if(!e)return null;let s=e.w,r=[i.p[0],i.p[1]+1.62,i.p[2]],a=[s.p[0],s.p[1]+(s.o?.sit?1.05:1.5),s.p[2]],o=L.sub(a,r),l=L.len(o),c=o[2]/l*.22,h=-o[0]/l*.22,A=E=>{let y=this.W.ray([r[0]+c*E,r[1],r[2]+h*E],L.mul(o,1/l),Math.max(.1,l-.35));return!y||y.b.ground};e.t+=t;let d=A(0)&&(l<1.7||A(1)&&A(-1));if(!this.lockIn||s.gone||e.t>6||d&&l<=e.d)return this.app=null,null;(e.pt-=t)<=0&&(e.pt=.5,e.path=this.N.free(i.p,s.p)?[s.p]:this.N.path(i.p,s.p,3e4));let f=e.path;if(!f)return this.app=null,null;for(;f.length>1&&Math.hypot(f[0][0]-i.p[0],f[0][2]-i.p[2])<.45;)f.shift();let m=f[0][0]-i.p[0],g=f[0][2]-i.p[2],u=Math.hypot(m,g)||1,p=Math.min(3.1,1.1+(d?l-e.d:2)*1.3);return[m/u*p,g/u*p]}lookTo(t,e){this.cine={w:t,fov:e}}lookP(t,e){this.cine={p:t,fov:e}}*useAt(t,e,i=2.2,s={}){let r=!1,a={p:t,t:e,r:i,f:()=>r=!0,...s};this.ints.push(a),yield()=>r,this.ints=this.ints.filter(o=>o!==a)}near(t,e){return Math.hypot(this.P.p[0]-t[0],this.P.p[2]-t[2])<e}objective(t,e,i){this.obj=t?{t,s:e,p:i}:null,t&&this.objL!==t&&(this.objL=t,this.au.play("lock",{v:.3,rev:0}))}foe(t,e,i,s,r){return new rl(this,t,e,i,s,r)}npc(t,e,i,s,r,a){return new al(this,t,e,i,s,r,a)}alive(t){let e=0;for(let i of this.foes)i.group===t&&!i.dead&&e++;return e}token(t){let e=this.diff>1?3:2;for(let i of this.gt)(i.dead||i.gone||i.st==="stun")&&this.gt.delete(i);return this.gt.has(t)?!0:this.gt.size<e&&t.d<9?(this.gt.add(t),!0):!1}untoken(t){this.gt.delete(t)&&(t.tok=!1),t.tok=!1}gunToken(t){for(let e of this.gg)(e.dead||e.gone)&&this.gg.delete(e);return this.gg.size<2?(this.gg.add(t),!0):!1}unGun(t){this.gg.delete(t)}onSpot(t){this.stat.spot++,this.after(.7,()=>{if(!t.dead)for(let e of this.foes)e!==t&&!e.dead&&e.group===t.group&&Math.hypot(e.p[0]-t.p[0],e.p[2]-t.p[2])<26&&e.alert(this.P.p,1)})}onKill(t){this.ui.hit(),this.tagKill=this.t}nearFoe(t,e){let i=null,s=1e9,r=this.P;for(let a of this.foes){if(a.dead||a.hidden)continue;let o=a.p[0]-r.p[0],l=a.p[2]-r.p[2],c=Math.hypot(o,l);if(c>t||Math.abs(a.p[1]-r.p[1])>1.5)continue;let h=Math.abs($r(Math.atan2(o,l)-r.yaw));h>e*Math.PI/180||c+h*2<s&&(s=c+h*2,i=a)}return i}noise(t,e){for(let i of this.foes)!i.dead&&i.can()&&!i.aware()&&Math.hypot(i.p[0]-t[0],i.p[2]-t[2])<e&&(i.st="search",i.t=0,i.arr=0,i.last=[...t],i.m=Math.max(i.m,.3),this.bark(i,["v5"],.6))}bark(t,e,i=1){if(this.t<this.barkT||Math.random()>i||this.subT)return;let s=e[Math.random()*e.length|0];if(this.barkId[s]>this.t)return;this.barkT=this.t+1.9,this.barkId[s]=this.t+14,this.fast||this.au.line(s,t?[t.p[0],1.6,t.p[2]]:null,{v:t?.95:.9});let[r,a,o]=Vn[s];if(!t||t.d<18){this.ui.sub(r,a,t?r==="\uC704\uBCD1"?"foe":"":"me");let l=this.bk=(this.bk||0)+1;this.after(o+.2,()=>{!this.subT&&this.bk===l&&this.ui.sub()})}}onCry(){this.au.play("cry",{v:.55}),this.cryT=6,this.S.cryTip||(this.S.cryTip=1,this.ui.toast("\uC544\uB450\uAC00 \uC6C1\uB2C8\uB2E4. \uBA48\uCDB0\uC11C Z\uB97C \uB204\uB974\uACE0 \uB2EC\uB798 \uC8FC\uC138\uC694",6))}onCalm(){this.au.play("coo",{v:.45}),this.bark(null,["a3"],.8)}light(t){let e=this.vol,[i,s,r]=e.n,a=Si(Math.round((t[0]-e.o[0])/e.s[0]),0,i-1),o=Si(Math.round((t[1]+1-e.o[1])/e.s[1]),0,s-1),l=Si(Math.round((t[2]-e.o[2])/e.s[2]),0,r-1),c=(l*i*s+o*i+a)*4,h=e.d[c]/255,A=e.d[c+1]/255,d=e.d[c+2]/255;return(h*h*.3+A*A*.6+d*d*.1)*6}quake(t,e){let i=Math.hypot(t[0]-this.P.p[0],t[2]-this.P.p[2]);this.P.shake=Math.max(this.P.shake,e*Si(1.3-i/12))}drop(t,e,i){let s=[[e,"coin"]];i&&s.push([i==="bolt"?5:1,i]);for(let[r,a]of s){let o=Math.random()*6.28,l=a==="coin"?[["c",[.055,.055,.016],[0,.02,0],[0,0,0],[.75,.55,.2],.9],["c",[.05,.05,.016],[.03,.04,.01],[.2,0,.1],[.8,.6,.25],.9],["b",[.022,.02,.022],[0,.032,0],,[1,1,1],0,1]]:a==="heal"?[["b",[.2,.1,.13],[0,.05,0],,[.75,.74,.7],.2],["b",[.1,.012,.03],[0,.105,0],,[1,1,1],0,1],["b",[.03,.012,.1],[0,.105,0],,[1,1,1],0,1]]:[["c",[.012,.012,.34,6],[0,.03,0],[0,0,1.57],[.2,.2,.22],.8],["c",[.012,.012,.34,6],[.01,.03,.03],[0,.1,1.57],[.2,.2,.22],.8],["b",[.03,.03,.08],[.1,.035,.015],,[1,1,1],0,1]],c=this.fx.obj(l,t[0],t[1]+.9,t[2],o,a==="coin"?[2.4,1.6,.5]:a==="heal"?[2.6,.4,.25]:[.5,2.2,1.7]);this.drops.push({m:c,n:r,k:a,v:[Math.cos(o)*1.3,2.4,Math.sin(o)*1.3],t:0,y:t[1]})}}take(t,e){let i=this.P;t==="coin"?(i.coins+=e,this.au.play("coin",{v:.5}),this.ui.toast(`\uC804 ${e}`)):t==="heal"?(i.heals=Math.min(6,i.heals+e),this.au.play("coin",{v:.5,rate:.8}),this.ui.toast("\uC57D \uD558\uB098")):(i.bolts=Math.min(60,i.bolts+e),this.au.play("xload",{v:.4}),this.ui.toast(`\uD654\uC0B4 ${e}\uBC1C`))}netToggle(){!this.hasNet||this.lockIn||this.P.dead||(this.netOpen?this.netClose():this.netStart())}netStart(){this.netOpen=!0,this.hackI=0,this.au.play("netin",{v:.5,rev:0}),this.au.slow(!0)}netClose(){this.netOpen=!1,this.hackT=null,this.au.play("netout",{v:.4,rev:0}),this.au.slow(!1)}hacks(t){let e=this.P,i=e.up.net>1?1.3:1;if(t.dev)return t.dev.list;let s=t.T.boss,r=s?2:1,a=[];return s||a.push({n:"\uC2DC\uC57C \uCC28\uB2E8",c:2,d:`${Math.round(6*i)}\uCD08 \uB3D9\uC548 \uBCF4\uC9C0 \uBABB\uD569\uB2C8\uB2E4`,f:()=>{t.untok?.(),this.untoken(t),this.unGun(t),t.S&&(t.S.m=0),t.st="blind",t.sT=6*i,t.aw=0,t.m=0,t.A=null,t.sw=0,this.bark(t,["v7"])}}),a.push({n:"\uACFC\uBD80\uD558",c:3*r,d:"\uCDA9\uACA9\uC744 \uC8FC\uACE0 \uC7A0\uC2DC \uBA48\uCD94\uAC8C \uD569\uB2C8\uB2E4",f:()=>{let o=(l,c)=>{this.fx.sparks([l.p[0],1.3,l.p[2]],30,[0,.4,0],5,[.5,.9,1.4]),this.au.play("over",{p:l.p,v:.9}),l.hurt(c,{net:1,dir:null}),l.dead||(l.T.boss?(l.pb-=45,l.pb<=0&&l.stagger(3)):l.stagger(2.6*i))};if(o(t,30),e.up.net>2){let l=this.foes.filter(c=>c!==t&&!c.dead&&Math.hypot(c.p[0]-t.p[0],c.p[2]-t.p[2])<4.5)[0];l&&o(l,22)}}}),a.push({n:"\uBB34\uAE30 \uC7A0\uAE08",c:2*r,d:`${Math.round((s?3:7)*i)}\uCD08 \uB3D9\uC548 \uACF5\uACA9\uD558\uC9C0 \uBABB\uD569\uB2C8\uB2E4`,f:()=>{t.jam=(s?3:7)*i,t.st==="atk"&&t.endAtk(),this.fx.sparks([t.p[0],1.1,t.p[2]],12,[0,.5,0],3,[.4,1.4,1.1]),this.bark(t,["v8"])}}),a}netStep(){let t=this.P,e=this.in,i=null,s=1e9,r=t.eyeP(),a=t.dir(),o=(A,d)=>{let f=L.sub(d,r),m=L.len(f);if(m>38||m<.3)return;let g=Math.acos(Si(L.dot(f,a)/m,-1,1)),u=g+m*.0015;g<.16+.5/m&&u<s&&(s=u,i=A)};for(let A of this.foes)!A.dead&&!A.hidden&&(A.tag=Math.max(A.tag,.3),o(A,[A.p[0],A.p[1]+1.2,A.p[2]]));for(let A of this.devs)!A.used&&A.ok()&&o({dev:A},A.p);for(let A of this.cams)A.on&&o({dev:A.dev},A.p);if(!i){this.hackT=null;return}this.hackT&&(this.hackT.o===i||i.dev&&this.hackT.o.dev===i.dev)||(this.hackI=0,this.au.play("tick",{v:.3,rev:0})),this.hackT={o:i,name:i.dev?i.dev.n:i.T.name||{grunt:"\uC704\uAD70 \uBCF4\uBCD1",spear:"\uC704\uAD70 \uCC3D\uBCD1",gunner:"\uC704\uAD70 \uC0AC\uC218",heavy:"\uC704\uAD70 \uBC29\uD328\uBCD1"}[i.type],list:this.hacks(i)};let c=this.hackT.list;e.wheel&&(this.hackI=(this.hackI+(e.wheel>0?1:c.length-1))%c.length);let h=-1;for(let A=0;A<4;A++)e.hit["n"+(A+1)]&&(h=A);if((e.hit.atk||e.hit.use)&&(h=this.hackI),h>=0&&c[h]){let A=c[h];if(t.net<A.c){this.au.play("hackno",{v:.5});return}t.net-=A.c,this.stat.hacks++,A.f(),this.au.play("hackok",{v:.6}),this.E.post.fx.glitch.value=.6,i.dev&&(this.hackT=null)}}step(t){if(this.mode==="title"){this.titleStep(t);return}if(this.mode!=="play")return;let e=this.in;this.netOpen&&!this.lockIn&&this.netStep(),e.hit.net&&this.netToggle(),e.hit.esc&&!this.fast&&!document.pointerLockElement&&this.pause(),this.stop=Math.max(0,this.stop-t);let i=this.stop>0?.05:this.netOpen?.13:this.slowmo||1,s=t*i;this.ts=i,this.t+=s,this.stat.t+=t;for(let r of[...this.tm])if((r.t-=s)<=0&&(this.tm.splice(this.tm.indexOf(r),1),r.f(),this.mode!=="play"))return;this.runGen(this.main,s);for(let r of[...this.co])this.runGen(r,s);if(this.co=this.co.filter(r=>!r.done),this.mode==="play"){if(this.interact(),this.netOpen){let r=e.hit;e.hit={...r,atk:!1,n1:!1,n2:!1,n3:!1};let a=e.wheel;e.wheel=0,this.P.step_(s,e),e.wheel=a,e.hit=r}else this.P.step_(s,e);this.fi=0,this.inFight=!1;for(let r of[...this.foes])r.step(s),!r.dead&&r.aware()&&r.d<45&&!r.scr&&(this.inFight=!0);for(let r of[...this.npcs])r.step(s);this.stepShots(s),this.stepWaves(s),this.stepDrops(s),this.stepCams(s),this.P.baby?.cry&&(this.cryT=(this.cryT||0)-s,this.cryT<=0&&(this.cryT=6.2,this.au.play("cry",{v:.5})))}}interact(){if(this.prompt=null,this.lockIn||this.P.dead||this.netOpen)return;let t=this.P,e=this.in,i=null,s=9;for(let r of this.foes){if(r.dead||r.T.boss||r.hidden||r.scr)continue;let a=r.p[0]-t.p[0],o=r.p[2]-t.p[2],l=Math.hypot(a,o);if(l>1.95||Math.abs(r.p[1]-t.p[1])>1||Math.abs($r(Math.atan2(a,o)-t.yaw))>.75)continue;let h=Math.sin(r.yaw)*a+Math.cos(r.yaw)*o>.15*l;if(!r.aware()&&r.st!=="stun"&&h||r.st==="blind"?i={t:"\uC81C\uC555",f:()=>this.takedown(r)}:r.st==="stun"&&r.stg&&r.hp<60&&(i={t:"\uB9C8\uBB34\uB9AC",f:()=>this.takedown(r)}),i)break}if(!i)for(let r of this.ints){if(r.c&&!r.c())continue;let a=r.p,o=Math.hypot(a[0]-t.p[0],a[2]-t.p[2]);if(o>(r.r||2)||Math.abs((a[1]||0)-t.p[1])>2)continue;let l=Math.abs($r(Math.atan2(a[0]-t.p[0],a[2]-t.p[2])-t.yaw));l>1&&o>.7||o+l<s&&(s=o+l,i=r)}this.prompt=i,i&&e.hit.use&&(this.au.play("click",{v:.4,rev:0}),i.f(),this.prompt=null)}takedown(t){this.stat.down++;let e=this.P;t.scr=(a,o)=>a.halt(o),this.untoken(t),this.unGun(t),t.rig.stop(.05);let i=e.w==="sword"?"sword":"spear";e.stun=.7,e.inv=1.1;let s=Math.atan2(t.p[0]-e.p[0],t.p[2]-e.p[2]);e.yaw+=$r(s-e.yaw)*.8;let r=this.view.cur==="xbow"?null:e.w==="sword"?this.view.attack({...this.swA(),did:!0}):this.view.attack({...this.spA(),did:!0});r&&(r.did=!0),this.au.play("swing",{v:.4}),this.after(.2,()=>{t.gone||(t.scr=null,t.hp=0,this.au.play("hit",{p:t.p,v:.6}),this.fx.sparks([t.p[0],t.p[1]+1.2,t.p[2]],8,[0,.4,0],2.5),t.die({dir:e.fwd(),push:.6,quiet:1}),e.shake=.25)})}stepShots(t){for(let e of this.shots){e.l-=t;let i=e.v*t,s=e.p,r=L.add(s,L.mul(e.d,i)),a=this.W.ray(s,e.d,i,d=>d.k===2&&e.own==="x"),o=a?a.t:i,l=null,c=0,h=(d,f,m)=>{let g=d-s[0],u=f-s[2],p=e.d[0]*e.d[0]+e.d[2]*e.d[2];if(p<1e-6)return null;let E=(g*e.d[0]+u*e.d[2])/p,y=Si(E,0,o),_=s[0]+e.d[0]*y-d,v=s[2]+e.d[2]*y-f;return _*_+v*v<m*m?y:null};if(e.own==="p")for(let d of this.foes){if(d.dead||d.hidden)continue;let f=h(d.p[0],d.p[2],.33);if(f==null)continue;let m=s[1]+e.d[1]*f-d.p[1];m>-.05&&m<1.92&&f<=o&&(o=f,l=d,c=m)}else{let d=this.P,f=h(d.p[0],d.p[2],.3);if(f!=null){let m=s[1]+e.d[1]*f-d.p[1];m>0&&m<(d.cr?1.15:1.8)&&(o=f,l=d)}}let A=L.add(s,L.mul(e.d,o));if(this.fx.beams.push({a:e.n++?L.sub(A,L.mul(e.d,Math.min(1.6,i*1.3))):e.q,b:A,c:e.c,w:.01,t:.034,T:.034,fa:.1}),l)if(e.l=0,l===this.P){let d=this.P.hurt(e.dmg,e.own,{shot:1,push:.6});if(d==="reflect"&&e.own?.p)this.after(.02,()=>this.shots.push({p:this.P.eyeP(),d:L.norm(L.sub([e.own.p[0],1.3,e.own.p[2]],this.P.eyeP())),v:60,dmg:26,own:"p",l:1,c:[2.4,1.6,.6],q:this.P.eyeP(),n:0}));else if(d==="miss"){e.l=.5,e.p=L.add(A,L.mul(e.d,.8));continue}}else{let d=c>1.48*l.rig.s,f=!l.aware();l.hurt(e.dmg*(d?1.9:1)*(f?2.2:1),{dir:[e.d[0],0,e.d[2]],push:.8,y:c,src:"p",brk:1}),this.ui.hit(),d&&this.au.play("tick",{v:.5,rate:.7})}else if(a&&o>=a.t-1e-6)e.l=0,this.fx.sparks(a.p,7,a.n,2.6,[1,.7,.4]),this.au.play("ric",{p:a.p,v:.35}),e.own==="p"&&this.noise(a.p,4);else if(e.own!=="p"){let d=this.P.eyeP(),f=L.sub(d,A),m=L.len(f);!e.wz&&m<1.8&&(e.wz=1,this.au.play("whiz",{p:A,v:.5}))}e.p=r}this.shots=this.shots.filter(e=>e.l>0)}stepWaves(t){for(let e of this.waves){e.t+=t;let i=13.5*t,s=this.W.ray([e.p[0],.8,e.p[2]],[e.d[0],0,e.d[1]],i+.3);e.p[0]+=e.d[0]*i,e.p[2]+=e.d[1]*i;let r=[e.d[1],-e.d[0]],a=Math.min(1,e.t*5)*1.35,o=[];for(let f=-5;f<=5;f++){let m=f/5,g=(1-m*m)*.8;o.push([e.p[0]+r[0]*m*a+e.d[0]*g,.95+m*.35,e.p[2]+r[1]*m*a+e.d[1]*g])}for(let f=0;f<10;f++)this.fx.beams.push({a:o[f],b:o[f+1],c:[2.6,.5,.3],w:.05*(1.2-Math.abs(f-4.5)/6),t:.02,T:.02,fa:1});Math.random()<.5&&this.fx.add([e.p[0],.06,e.p[2]],[0,1.5,0],.01,.3,[1.6,.6,.3],1.4,0,6);let l=this.P,c=l.p[0]-e.p[0],h=l.p[2]-e.p[2],A=c*e.d[0]+h*e.d[1],d=c*r[0]+h*r[1];!e.hit&&Math.abs(A)<.75&&Math.abs(d)<a+.1&&l.p[1]<1.2&&(e.hit=!0,l.hurt(e.dmg,e.src,{red:1,push:4})==="hit"&&this.au.play("hit",{v:.7})),s&&!s.b.ground&&(e.t=9,this.fx.sparks(s.p,20,s.n,4,[1.4,.5,.3]))}this.waves=this.waves.filter(e=>e.t<1.5)}stepDrops(t){let e=this.P;for(let i of this.drops){i.t+=t;let s=i.m.position;i.t<.8?(i.v[1]-=9*t,s.x+=i.v[0]*t,s.z+=i.v[2]*t,s.y=Math.max(i.y+.02,s.y+i.v[1]*t),s.y<=i.y+.021&&(i.v[0]*=.8,i.v[2]*=.8)):(i.m.rotation.y+=t*1.6,s.y=i.y+.12+Math.sin(i.t*2.4)*.03);let r=e.p[0]-s.x,a=e.p[2]-s.z,o=Math.hypot(r,a);if(i.t>.5&&o<2.6&&!e.dead){let l=Math.min(o,t*(9-o*2));s.x+=r/o*l,s.z+=a/o*l,s.y+=(e.p[1]+.8-s.y)*t*5,o<.7&&(this.take(i.k,i.n),this.fx.drop(i.m),i.x=1)}i.t>90&&(this.fx.drop(i.m),i.x=1)}this.drops=this.drops.filter(i=>!i.x)}stepCams(t){let e=0;for(let r of this.cams){let a=r.on&&r.ok(this);if(r.o.c.visible=a,r.o.m.material.uniforms.uEm.value.setScalar(a?0:.02).add(a?{x:3,y:r.m>.1?.2:.5,z:.15}:{x:.02,y:.1,z:.08}),!a)continue;r.m<.25&&(r.a=Math.sin(this.t*.42+r.ph)*r.sw),r.o.m.rotation.y=r.yaw+r.a;let o=this.P.p,l=o[0]-r.p[0],c=o[1]+1-r.p[1],h=o[2]-r.p[2],A=Math.hypot(l,c,h),d=r.yaw+r.a,f=[Math.sin(d)*.904,-.427,Math.cos(d)*.904],m=(l*f[0]+c*f[1]+h*f[2])/A,g=A<9.8&&m>.955&&!this.P.dead&&this.W.los(r.p,[o[0],o[1]+1.1,o[2]]);if(r.m=Si(r.m+(g?t*[.7,1.1,1.5][this.diff]:-t*.5)),g&&!r.sn&&this.au.play("spot",{p:r.p,v:.3}),r.sn=g,r.o.c.material.uniforms.uC.value.set(1,.25-r.m*.2,.12).multiplyScalar(1+r.m*2),r.m>=1&&!(r.al>this.t)){r.al=this.t+12,this.alarm=5,this.au.play("alert",{v:.5}),this.ui.toast("\uAC10\uC2DC \uCE74\uBA54\uB77C\uC5D0 \uC7A1\uD614\uC2B5\uB2C8\uB2E4");for(let u of this.foes)u.group===r.group&&!u.dead&&u.alert([...o],1)}}this.alarm=Math.max(0,(this.alarm||0)-t);let s=Math.max(this.alarm>0?Math.min(1,this.alarm):0,this.alarmOn||0)*(.5+.5*Math.sin(this.t*6));this.E.U.uAlarm.value.set(.055*s,.005*s,.003*s)}titleStep(t){this.t+=t,this.tcam=(this.tcam||0)+t}frame(t){let e=this.E,i=this.P,s=e.post.fx,r=t*(this.ts||1),a=e.cam,o=this.mode!=="title";if(o){if(this.cine){let u=this.cine.w,p=u?[u.p[0],u.p[1]+(u.o?.sit?1.12:1.56)*(u.rig?.s||1),u.p[2]]:this.cine.p,E=i.eyeP(),y=L.sub(p,E),_=Math.atan2(y[0],y[2]),v=Math.atan2(y[1],Math.hypot(y[0],y[2])),C=Math.min(1,t*4.5);i.yaw+=$r(_-i.yaw)*C,i.pitch+=(v-i.pitch)*C}i.cam(t,e,this.t+performance.now()*1e-4*0),this.opt.shake||(i.shake=0),this.fade+=Si(this.fadeTo-this.fade,-t*1.3,t*1.3)}else{let u=this.tcam,p=[[-16.6,1.5,-21,-16.4,2.3,8,.1],[11,1.4,60,11,2.4,100,-.12],[6,1.6,-58,-12,3.2,-30,.2]],E=Math.floor(u/16)%3,y=u%16,_=p[E];a.rotation.order="YXZ",a.position.set(_[0]+Math.sin(y*.1)*_[6]*6,_[1]+y*.02,_[2]+y*.16),a.lookAt(_[3],_[4],_[5]),a.fov=52,a.updateProjectionMatrix(),a.updateMatrixWorld(),this.view.scene=!0,this.fade=Math.max(Si(1-y/1.2),Si((y-14.8)/1.2))*.9}let l=this.vs,c=this.view,h=this.in;if(c.hidden=!o,Object.assign(l,{run:i.running,block:i.block,aim:i.aim,low:c.scene||i.healT>0||i.soothe>0||i.dead?1:0,mx:this.mxS||0,my:this.myS||0,speed:i.spd,step:i.step,time:this.t,land:i.landK,crouch:i.cr?1:0,hide:!o||c.scene&&c.low>.96,env:this.pe??9}),this.et=(this.et||0)-t,this.et<=0&&(this.et=.4,l.env=this.pe=this.probe(a.position.x,a.position.y,a.position.z)),c.update(r,a,l),o&&c.a&&c.a.t>c.a.hit-.12&&c.a.t<c.a.hit+.13&&c.cur!=="xbow"){let u=this.vtr||=this.fx.trail(c.cur==="sword"?[.5,1.3,2]:[1.1,.9,.6],.11),p=c.cur==="sword"?[.35,1.02]:[.95,1.42];u.q.push([c.tip(p[0]),c.tip(p[1]),1,u.brk]),u.brk=0}else this.vtr&&(this.vtr.end=!0,this.vtr=null);let A=new k(0,0,-1).applyQuaternion(a.quaternion),d=[...this.foes,...this.npcs,...this.extra||[]],f=[];for(let u of d){let p=u.rig,E=u.p[0]-a.position.x,y=u.p[1]+1-a.position.y,_=u.p[2]-a.position.z,v=Math.hypot(E,y,_),C=(E*A.x+y*A.y+_*A.z)/(v||1),I=!u.hidden&&(u.far||v<85)&&(v<4||C>.38||u.far&&C>0);if(p.show(I),p.acc=(p.acc||0)+r,u.cd2=v,I){let D=v>34?3:v>18?2:1;((e.frame+p.o.row)%D===0||r===0)&&(p.update(p.acc),p.acc=0)}else if(p.acc>.1){for(let D of p.base)D.t+=p.acc*D.sp;p.act&&(p.act.t+=p.acc*p.act.sp,p.act.loop?p.act.t%=p.act.to:p.act.t>=p.act.to&&!p.act.hold&&(p.act=null)),p.acc=0,p.P[p.K.bi.Head]=[u.p[0],u.p[1]+1.6,u.p[2]]}v<30&&I&&!(u.dead&&u.dT>1.4)&&!u.o?.holo&&f.push([v,u.p]);let x=this.netOpen||u.tag>0&&u.T;if(u.T&&!u.dead){let D=this.K.xray(p.o),S=!!(x&&I);if(D.visible=S,S){let R=this.hackT?.o===u;D.material.uniforms.uHiC.value.set(R?1.7:.9,R?.55:.16,R?.2:.06).multiplyScalar(this.netOpen?1:.35)}else p.u.uHiC.value.set(0,0,0)}else p.o.xray&&(p.o.xray.visible=!1,p.u.uHiC.value.set(0,0,0))}f.sort((u,p)=>u[0]-p[0]),e.occ=f.slice(0,14).map(([,u])=>({a:{x:u[0],y:u[1],z:u[2],w:.42},b:{x:0,y:1,z:.1,w:0}})),this.bossF&&this.bossGlow();for(let u of this.steam)if(!(Math.hypot(u.p[0]-a.position.x,u.p[2]-a.position.z)>26)&&(u.t-=r,u.t<=0)){u.t=.11;let E=u.p[3];this.fx.puff([u.p[0]+(Math.random()-.5)*.3*E,u.p[1],u.p[2]+(Math.random()-.5)*.3*E],[(Math.random()-.5)*.15+.08,.5+Math.random()*.25,(Math.random()-.5)*.15],.1*E,1.9,[.8,.8,.85],.13,.34)}this.keyLight(t),this.fx.update(r),this.place.tick?.(r,this),this.K.flush(),s.hurt.value+=((o?Si(1-i.hurtT*2.6)*.34+(i.hp<i.maxHp*.3?.2+.08*Math.sin(this.t*6):0):0)-s.hurt.value)*Math.min(1,t*9),s.slow.value+=((this.netOpen?1:0)-s.slow.value)*Math.min(1,t*12),s.glitch.value=Math.max(0,s.glitch.value-t*3),s.fade.value=Si(this.fade),s.exp.value=this.opt.exp,s.sat.value=i.dead&&o?.25:1;let m=[a.position.x,a.position.y,a.position.z];this.au.listen(m,[A.x,A.y,A.z]),this.au.tick();let g=this.W.ray([m[0],m[1],m[2]],[0,1,0],16)?1:0;this.cov=(this.cov??g)+(g-(this.cov??g))*Math.min(1,t*2),this.au.level("rain",.4-.26*this.cov),e.render(this.mode==="play"||this.mode==="title"?r:0),this.ui.hud(t),this.music(),o&&i.hp<i.maxHp*.3&&!i.dead&&(this.hb=(this.hb||0)-t,this.hb<=0&&(this.hb=.95,this.au.play("heart",{v:.6,rev:0})))}keyLight(t){let e=this.kl||=[{p:{x:0,y:0,z:0},c:[1,.86,.7],r:5.5,i:0},{p:{x:0,y:0,z:0},c:[.45,.75,1],r:5,i:0}],i=this.mode==="play"&&this.lockIn&&this.cine?.w;if(i&&i.p){let r=this.P.p,a=r[0]-i.p[0],o=r[2]-i.p[2],l=Math.hypot(a,o)||1,c=a/l,h=o/l,A=i.rig?.s||1,d=i.p[1]+(i.o?.sit?1.25:1.75)*A;e[0].p.x=i.p[0]+c*1.15+h*.95,e[0].p.y=d+.25,e[0].p.z=i.p[2]+h*1.15-c*.95,e[1].p.x=i.p[0]-c*.85-h*.8,e[1].p.y=d+.35,e[1].p.z=i.p[2]-h*.85+c*.8}let s=i?1:0;e.forEach((r,a)=>{r.i+=((s?[.95,.7][a]:0)-r.i)*Math.min(1,t*4);let o=this.E.lights.indexOf(r);r.i>.01&&o<0?this.E.lights.push(r):r.i<=.01&&o>=0&&this.E.lights.splice(o,1)})}bossGlow(){let t=this.bossF;if(t.type==="xiahou"&&t.ph===2){let e=t.tip(.6);t.lt9||(t.lt9={p:{},c:[.35,.8,1.4],r:4,i:.8},this.E.lights.push(t.lt9)),Object.assign(t.lt9.p,{x:e[0],y:e[1],z:e[2]})}}endBoss(){let t=this.bossF;if(t?.lt9){let e=this.E.lights.indexOf(t.lt9);e>=0&&this.E.lights.splice(e,1),t.lt9=null}this.bossF=null}music(){let t=this.mode==="title"?"title":this.bossF?"boss":this.musF||(this.inFight?(this.fT=5,"fight"):(this.fT=(this.fT||0)-.016)>0?"fight":this.mus);t!==this.lm&&(this.lm=t,this.au.music(t,t==="fight"||t==="boss"?.8:2.2))}finish(){let t=this.stat,e=Sd(this.S,this),i=Math.round(t.t/60);this.mode="end",this.in.unlock();try{localStorage.removeItem(ta)}catch{}this.showHud=!1,this.ui.open("end",{...e,s:[["\uAC78\uB9B0 \uC2DC\uAC04",i+"\uBD84"],["\uC4F0\uB7EC\uB728\uB9B0 \uC801",t.kills],["\uBAB0\uB798 \uC81C\uC555",t.down],["\uCCD0\uB0B4\uAE30",t.parry],["\uC804\uC220\uB9DD \uC0AC\uC6A9",t.hacks],["\uB4E4\uD0A8 \uD69F\uC218",t.spot],["\uC544\uB450\uAC00 \uC6B4 \uD69F\uC218",this.P.baby?.n||0],["\uB2E4\uC2DC \uC2DC\uC791",t.deaths]]})}}});async function Ld(n,t){let e=n.E,i=n.K,s=n.P,r=n.fx,a=e.gl.getContext(),o=new Uint8Array(4),l=()=>a.readPixels(0,0,1,1,a.RGBA,a.UNSIGNED_BYTE,o),c=n.mode;n.mode="warm",n.warm=!0;let h=document.createElement("div");h.setAttribute("aria-hidden","true"),h.style.cssText="position:fixed;inset:0;pointer-events:none";let A="<kbd>1</kbd>";h.innerHTML=`<div id="hud"><div id="obj"><i></i><b>\uC2DC\uC7A5\uC73C\uB85C \uAC00\uAE30</b><span>\uB9C8\uC6B0\uC2A4\uB85C \uB458\uB7EC\uBD05\uB2C8\uB2E4</span></div><canvas id="mini" width="300" height="300"></canvas><div id="mark" style="transform:translate(400px,300px)"><i></i><span>12 m</span></div><div id="ents"><div style="transform:translate(500px,300px)"><div class="a r">!</div><div class="b"><i style="transform:scaleX(.6)"></i></div></div><div style="transform:translate(620px,300px)"><div class="a">?</div><div class="n">\uC2DC\uBBFC</div></div></div><div id="cross" class="hit xb"><i></i></div><div id="dirs"><div style="transform:rotate(.4rad)"></div><div class="see" style="opacity:.6;transform:rotate(-.7rad)"></div></div><div id="prompt" class="on">${A}\uB300\uD654</div><div id="hack" class="on"><h4>\uBC30\uC804\uD568</h4><div class="sel">${A}<span>\uACFC\uBD80\uD558</span><em>3</em><small>\uD130\uB728\uB9BD\uB2C8\uB2E4</small></div><div class="no">${A}<span>\uB044\uAE30</span><em>1</em></div></div><div id="boss" class="on"><b>\uD558\uD6C4\uC740</b><div class="bar"><u></u><i style="transform:scaleX(.7)"></i></div><div class="pb"><i style="transform:scaleX(.4)"></i></div></div><div id="vit"><div class="seal">\u8D99</div><div class="col"><div id="baby" class="on cry"><b>\uC544\uB450</b><div class="bar"><i></i></div></div><div class="bar hp low"><u></u><i style="transform:scaleX(.8)"></i></div><div class="bar st"><i></i></div><div id="net"><i style="--f:.5"></i><i style="--f:1"></i></div></div></div><div id="wep"><div id="ammo">8<small> / 24</small></div><div id="wn">\uC5F0\uB178</div><div id="inv"><span>\uC57D<b>3</b></span></div></div><div id="toast"><div>\uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4</div></div></div><div id="sub" class="on foe"><b>\uC704\uBCD1</b>\uAC70\uAE30 \uC11C\uB77C</div><div id="choice" class="on"><button class="sel">${A}\uC608</button><button>${A}\uC544\uB2C8\uC694<small>\uC804\uC744 \uC5BB\uC2B5\uB2C8\uB2E4</small></button></div><div id="card" class="on"><b>\uC7A5\uD310\uAD50</b><span>\uBE44 \uC624\uB294 \uBC24</span></div><div id="menu" class="on"><div class="pane full" style="opacity:.5"><h2>\uC2DC\uC220\uC18C</h2><div class="shop"><section><h3>\uBAB8 \u25CF\u25CB\u25CB</h3><p>\uB2E4\uC74C</p><button>40 \uC804</button><button disabled>70 \uC804</button></section></div></div></div>`;let d=document.querySelector("#load");document.body.insertBefore(h,d),d.style.background="rgba(11,9,9,.985)";let f=h.querySelector("#mini").getContext("2d"),m=n.ui,g=m.mctx,u=R=>[...h.querySelectorAll(R)],p=0,E=()=>{let R=++p,w=R%2;for(let Q of u(".bar i,.bar u,.pb i,.b i"))Q.style.transform=`scaleX(${.2+R*37%70/100})`;u("#mark")[0].style.transform=`translate(${400+R*7}px,${300+R*3}px)`,u("#mark span")[0].textContent=12+R+" m",u("#cross")[0].className=["hit","","xb","hit xb","hid"][R%5],u("#dirs div").forEach((Q,F)=>{Q.style.opacity=1-(R*3+F)%10/10,Q.style.transform=`rotate(${R*.37+F}rad)`}),u("#ents>div").forEach((Q,F)=>{Q.style.transform=`translate(${500+F*120+R*5}px,${300+R*2}px)`,Q.innerHTML=['<div class="a r">!</div>','<div class="a">?</div>','<div class="a r">!</div><div class="b"><i style="transform:scaleX(.5)"></i></div>','<div class="b"><i style="transform:scaleX(.8)"></i></div>','<div class="n">\uC2DC\uBBFC</div>'][(R+F)%5]}),u(".bar.hp")[0].classList.toggle("low",!!w),u("#baby")[0].classList.toggle("cry",!!w),u("#prompt,#hack,#boss").forEach((Q,F)=>Q.classList.toggle("on",(R+F)%4>0)),u("#inv")[0].innerHTML=`<span>\uC57D<b>${R}</b></span><span>\uC804<b>${R*3}</b></span>`,u("#ammo")[0].innerHTML=`${R%9}<small> / 24</small>`;let b=u("#toast")[0];if(b){let Q=document.createElement("div");Q.textContent="\uC804 "+R,b.append(Q),b.children.length>3&&b.firstChild.remove()}u("#sub").forEach(Q=>{Q.innerHTML=`<b>\uC870\uC6B4</b>${["\uC2DC\uC7A5\uC73C\uB85C \uAC00\uAE30","\uC57D \uD558\uB098","\uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4"][R%3]}`})},y=async()=>{E(),await Qd()},_=Object.keys(i.T),v=[],C=()=>{for(let R of v.splice(0))i.drop(R)};for(let R of["grunt","gunner","zhangfei","lady"]){let w=n.npc("w",R,0,-60,0,{});w.name=null}let I=()=>{let R=[];e.city.cullProps(0,1.6,-60,0,0,50),e.scene.traverse(w=>{w.isMesh&&(R.push([w,w.visible,w.frustumCulled]),w.visible=!0,w.frustumCulled=!1)});for(let[w,b]of[["refl",e.rt],["main",e.post.rt.main]])e.setMat(w),e.gl.setRenderTarget(b),e.gl.render(e.scene,e.cam);for(let[w,b,Q]of R)w.visible=b,w.frustumCulled=Q;l()},x=Object.keys(nn);s.reset([0,0,-66],.05),s.has={...s.has};let D=[0,1.4,-63],S=!0;for(let R=0;R<Math.max(_.length/10,x.length);R++){for(let Q of _.slice(R*10,R*10+10)){let F=i.mesh(Q);F.m.visible=!0,v.push(F)}let w=x[R];w&&(n.view.cur=n.view.next=w,n.view.sw=0,n.view.low=0),r.sparks(D,10),r.flash(D,[1,.6,.3],1,.2,5),r.puff(D,[0,.5,0],.3,.6),r.splash([0,.02,-63],3),r.dust([0,0,-63],3),r.beam(D,[0,1,-58],[2,1,.5]);let b=r.trail([1,.8,.5],.2);for(let Q=0;Q<4;Q++)b.q.push([[Q*.2,1,-63],[Q*.2,1.6,-63],1,0]);if(b.end=!0,S){let Q=r.ring([0,0,-63],2,[2,.5,.2],9);r.rings.splice(r.rings.indexOf(Q),1),r.keep=Q.m}n.step(.016),n.frame(.016),S&&(n.netOpen=!0,n.frame(.016),n.netOpen=!1,m.mctx=f,m.mini(),m.mctx=g,m.mini()),S=!1,C(),await y()}I(),await y(),r.keep.visible=!1,i.keep=n.npcs[0],n.npcs.splice(0,1),i.keep.hidden=!0,i.keep.rig.show(!1),i.rigs.delete(i.keep.rig);{let R=e.swap.indexOf(i.keep.rig.o.m);R>=0&&e.swap.splice(R,1)}for(let R of[...n.npcs])R.dispose();for(let[R,w]of Kn.entries())s.reset(w.at,w.yaw),n.frame(.016),R%3===2&&(l(),t?.(R/Kn.length),await y());for(let R=0;R<8;R++)await y();l(),await Qd(),h.remove(),d.style.background="",n.mode=c,n.warm=!1,n.view.cur=null,n.view.next="spear",n.fx.trails=[],n.fx.beams=[]}var Qd,Nd=ce(()=>{Wc();el();Qd=()=>new Promise(n=>{let t=0,e=()=>{t||(t=1,n())};requestAnimationFrame(()=>requestAnimationFrame(e)),setTimeout(e,400)})});var $I=Gd(()=>{ud();Wr();Cs();md();Id();Dd();Nd();qo();var pi=n=>document.querySelector(n),ea=new URLSearchParams(location.search),qc=pi("#cv"),ia="./",vs=(n,t)=>{pi("#load .bar i").style.transform=`scaleX(${n})`,t&&(pi("#lt").textContent=t)},hl=n=>{let t=pi("#load");t.hidden=!1,t.classList.remove("off"),pi("#lt").textContent="\uC2E4\uD589\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",pi("#ln").textContent=n},ue=null;addEventListener("error",n=>{ue||hl(n.message),console.error(n.error||n.message)});var cl=()=>new Promise(n=>{let t=new MessageChannel;t.port1.onmessage=n,t.port2.postMessage(0)}),ZI=window.__tl=[],vn=n=>ZI.push([n,Math.round(performance.now())]);async function jI(){let n=document.createElement("canvas").getContext("webgl2");if(!n)return hl("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 WebGL2\uB97C \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uCD5C\uC2E0 Chrome, Edge, Firefox\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");if(n.getExtension("WEBGL_lose_context")?.loseContext(),matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches&&!ea.has("force"))return hl("\uD0A4\uBCF4\uB4DC\uC640 \uB9C8\uC6B0\uC2A4\uAC00 \uC788\uB294 \uCEF4\uD4E8\uD130\uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694.");let t=Promise.all(["400 20px Head","500 20px Body","400 20px Num","700 20px SealK"].map(D=>document.fonts.load(D,"\uC7A5\uD310 2208 \u5C01\u8D99").catch(()=>{}))),e=47e6,i=0,s=D=>{i+=D,vs(Math.min(.86,i/e*.86),`\uB3C4\uC2DC\uC640 \uC778\uBB3C\uC744 \uB0B4\uB824\uBC1B\uB294 \uC911 \xB7 ${(i/1048576).toFixed(0)} MB`)},r=new Vo(qc),a=new Jo,o=()=>r.resize(innerWidth*Math.min(devicePixelRatio,1.5)|0,innerHeight*Math.min(devicePixelRatio,1.5)|0);r.setQ(ea.get("q")||"high"),o();for(let D of["chars.json","chars.bin","anim.json","anim.bin","tex/char_a.ktx2","tex/char_n.ktx2"])sd(ia+"assets/"+D,s);let l=a.preload(ia).catch(D=>console.warn(D)),[c]=await Promise.all([rd(r.gl,ia,s),t]);vn("\uB3C4\uC2DC \uBC1B\uC74C"),vs(.88,"\uB3C4\uC2DC\uB97C \uC138\uC6B0\uB294 \uC911"),await cl(),r.build(c),vn("\uB3C4\uC2DC \uC138\uC6C0"),r.precompile();let h=await gd(r,c,ia,s);vn("\uC778\uBB3C"),await cl(),vs(.9,"\uBC18\uC0AC\uB97C \uACC4\uC0B0\uD558\uB294 \uC911");for(let D of r.probes())vs(.9+D*.07),await cl();vn("\uBC18\uC0AC"),await l,vn("\uC18C\uB9AC"),vs(.98,"\uC900\uBE44\uD558\uB294 \uC911"),await cl();let A=new Xo(qc);ue=new ll(r,c,h,a,A),window.__G=ue,ue.lineOf=D=>Vn[D],addEventListener("resize",o);let d=(()=>{let D=r.gl.getContext(),S=D.getExtension("WEBGL_debug_renderer_info");return S?D.getParameter(S.UNMASKED_RENDERER_WEBGL):""})(),f=/intel|uhd|iris|mali|adreno|swiftshader|llvmpipe|basic render/i.test(d)&&!/arc/i.test(d),m=0,g=f?[["low",1.12],["low",1],["low",.86],["low",.74]]:[["high",1],["high",.86],["mid",1],["mid",.86],["low",1],["low",.82]],u=()=>{let[D,S]=g[m];r.dyn=S,r.setQ(D)};ue.onQ=D=>{if(ea.has("q")){r.setQ(ea.get("q"));return}D==="auto"?u():(r.dyn=1,r.setQ(D))},ue.onQ(ue.opt.q),A.onUnlock=()=>{ue.mode==="play"&&!ue.choosing&&ue.pause()},qc.addEventListener("click",()=>{ue.mode==="play"&&!ue.choosing&&A.lock()}),document.addEventListener("visibilitychange",()=>{document.hidden&&ue.mode==="play"&&ue.pause()}),vn("\uAC8C\uC784 \uB9CC\uB4E6"),await r.precompile(),vn("\uC170\uC774\uB354"),await Ld(ue,D=>vs(.985+D*.015)),vn("\uCCAB \uADF8\uB9BC"),vs(1,"\uC900\uBE44\uD588\uC2B5\uB2C8\uB2E4");let p=[],E=performance.now(),y=0,_=0,v=0,C=0;ue.toTitle();let I=D=>{if(requestAnimationFrame(I),ue.hold)return;let S=Math.max(0,(D-E)/1e3);E=D,S>.25&&(S=.25);let R=S;S=Math.min(S,.05),A.poll(S),ue.mxS=(ue.mxS||0)*.5+A.mx*.5,ue.myS=(ue.myS||0)*.5+A.my*.5;let w=S>.034?2:1;for(let b=0;b<w;b++)ue.step(S/w),b===0&&(A.hit={},A.up={},A.mx=A.my=0,A.wheel=0);if(ue.frame(S),A.end(),y+=R,_++,p.push(R),y>1.5){p.sort((Q,F)=>Q-F),C=y/_;let b=p[p.length>>1];p.length=0,ue.opt.fpsOn&&(pi("#fps").textContent=`${Math.round(1/C)} fps \xB7 ${r.rw}\xD7${r.rh} \xB7 ${r.qn}`),ue.opt.q==="auto"&&!ea.has("q")&&ue.mode==="play"&&!document.hidden&&(v=b>.0205&&ue.stat.t>5?v+1:0,v>=3&&m<g.length-1&&(m++,v=0,u())),y=_=0}};requestAnimationFrame(I);let x=pi("#ln");x.innerHTML='<button class="b" id="go">\uB4E4\uC5B4\uAC00\uAE30</button><br>\uC18C\uB9AC\uAC00 \uB098\uC635\uB2C8\uB2E4. \uD5E4\uB4DC\uD3F0\uC744 \uC4F0\uBA74 \uC801\uC758 \uBC29\uD5A5\uC744 \uB4E3\uAE30 \uC27D\uC2B5\uB2C8\uB2E4.',pi("#go").onclick=async()=>{pi("#go").disabled=!0,pi("#load").classList.add("off"),setTimeout(()=>pi("#load").hidden=!0,900);try{await a.start(ia)}catch(D){console.warn("\uC18C\uB9AC\uB97C \uCF1C\uC9C0 \uBABB\uD568",D)}},pi("#go").focus(),vn("\uB05D"),window.__booted=!0}jI().catch(n=>{console.error(n),hl(n.message||String(n))})});export default $I();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
