var Ie=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(i){throw e=[i],i}};var hf=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function uf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ff(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dh(){let s=yr("canvas");return s.style.display="block",s}function vr(...s){let t="THREE."+s.shift();Qs?Qs("log",t,...s):console.log(t,...s)}function Qh(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Rt(...s){s=Qh(s);let t="THREE."+s.shift();if(Qs)Qs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ft(...s){s=Qh(s);let t="THREE."+s.shift();if(Qs)Qs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Hi(...s){let t=s.join(" ");t in _A||(_A[t]=!0,Rt(...s))}function Nh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Nn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function pf(s,t){return(s%t+t)%t}function yc(s,t,e){return(1-e)*s+e*t}function ko(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ho(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lh(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ho(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Uh(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ho(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function gf(){let s={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(n.r=nn(n.r),n.g=nn(n.g),n.b=nn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(n.r=bs(n.r),n.g=bs(n.g),n.b=bs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ti?Ds:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[sn]:{primaries:t,whitePoint:i,transfer:Ds,toXYZ:yA,fromXYZ:vA,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:yA,fromXYZ:vA,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),s}function nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Mc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}function Rc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Oc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){zn.fromArray(s,r);let o=n.x*Math.abs(zn.x)+n.y*Math.abs(zn.y)+n.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),A=i.dot(zn);if(Math.max(-Math.max(l,c,A),Math.min(l,c,A))>o)return!1}return!0}function QA(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Nn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function Qf(s,t,e,i,n,r,a,o){let l;if(t.side===He?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===wn,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ma);return c<e.near||c>e.far?null:{distance:c,point:Ma.clone(),object:s}}function Sa(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Ea),s.getVertexAttribute("position",l,Ca),s.getVertexAttribute("position",c,_a);let A=Qf(s,t,e,i,Ea,Ca,_a,OA);if(A){let h=new L;Sr.getBarycoord(OA,Ea,Ca,_a,h),n&&(s.getVertexAttribute("uv",o,xa),s.getVertexAttribute("uv",l,ya),s.getVertexAttribute("uv",c,va),A.uv=new pt().addScaledVector(xa,h.x).addScaledVector(ya,h.y).addScaledVector(va,h.z)),r&&(s.getVertexAttribute("uv1",o,xa),s.getVertexAttribute("uv1",l,ya),s.getVertexAttribute("uv1",c,va),A.uv1=new pt().addScaledVector(xa,h.x).addScaledVector(ya,h.y).addScaledVector(va,h.z)),a&&(s.getVertexAttribute("normal",o,LA),s.getVertexAttribute("normal",l,UA),s.getVertexAttribute("normal",c,PA),A.normal=new L().addScaledVector(LA,h.x).addScaledVector(UA,h.y).addScaledVector(PA,h.z),A.normal.dot(i.direction)>0&&A.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};Sr.getNormal(Ea,Ca,_a,u.normal),A.face=u,A.barycoord=h}return A}function HA(s,t,e,i,n,r,a){let o=jc.distanceSqToPoint(s);if(o<e){let l=new L;jc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function bl(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,A,h){let u=(a-r)/c-(o-r)/(c+A)+(o-a)/A,d=(o-a)/A-(l-a)/(A+h)+(l-o)/h;u*=A,d*=A,n(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}function KA(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Ff(s,t){let e=1-s;return e*e*t}function Lf(s,t){return 2*(1-s)*s*t}function Uf(s,t){return s*s*t}function Er(s,t,e,i){return Ff(s,t)+Lf(s,e)+Uf(s,i)}function Pf(s,t){let e=1-s;return e*e*e*t}function Of(s,t){let e=1-s;return 3*e*e*s*t}function Gf(s,t){return 3*(1-s)*s*s*t}function kf(s,t){return s*s*s*t}function Cr(s,t,e,i,n){return Pf(s,t)+Of(s,e)+Gf(s,i)+kf(s,n)}function Hf(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Oh(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Wf(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let A=o,h=l;for(let u=e;u<n;u+=e){let d=s[u],f=s[u+1];d<o&&(o=d),f<l&&(l=f),d>A&&(A=d),f>h&&(h=f)}c=Math.max(A-o,h-l),c=c!==0?32767/c:0}return kr(r,a,e,o,l,c,0),a}function Oh(s,t,e,i,n){let r;if(n===sp(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=WA(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=WA(a/i|0,s[a],s[a+1],r);return r&&Gs(r,r.next)&&(zr(r),r=r.next),r}function Jn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Gs(e,e.next)||Ee(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function kr(s,t,e,i,n,r,a){if(!s)return;!a&&r&&jf(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Vf(s,i,n,r):zf(s)){t.push(l.i,s.i,c.i),zr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Kf(Jn(s),t),kr(s,t,e,i,n,r,2)):a===2&&Yf(s,t,e,i,n,r):kr(Jn(s),t,e,i,n,r,1);break}}}function zf(s){let t=s.prev,e=s,i=s.next;if(Ee(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,A=Math.min(n,r,a),h=Math.min(o,l,c),u=Math.max(n,r,a),d=Math.max(o,l,c),f=i.next;for(;f!==t;){if(f.x>=A&&f.x<=u&&f.y>=h&&f.y<=d&&Ir(n,o,r,l,a,c,f.x,f.y)&&Ee(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Vf(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Ee(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,A=n.y,h=r.y,u=a.y,d=Math.min(o,l,c),f=Math.min(A,h,u),I=Math.max(o,l,c),p=Math.max(A,h,u),g=$c(d,f,t,e,i),E=$c(I,p,t,e,i),y=s.prevZ,x=s.nextZ;for(;y&&y.z>=g&&x&&x.z<=E;){if(y.x>=d&&y.x<=I&&y.y>=f&&y.y<=p&&y!==n&&y!==a&&Ir(o,A,l,h,c,u,y.x,y.y)&&Ee(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=I&&x.y>=f&&x.y<=p&&x!==n&&x!==a&&Ir(o,A,l,h,c,u,x.x,x.y)&&Ee(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=I&&y.y>=f&&y.y<=p&&y!==n&&y!==a&&Ir(o,A,l,h,c,u,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=E;){if(x.x>=d&&x.x<=I&&x.y>=f&&x.y<=p&&x!==n&&x!==a&&Ir(o,A,l,h,c,u,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Kf(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Gs(i,n)&&kh(i,e,e.next,n)&&Hr(i,n)&&Hr(n,i)&&(t.push(i.i,e.i,n.i),zr(e),zr(e.next),e=s=n),e=e.next}while(e!==s);return Jn(e)}function Yf(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ep(a,o)){let l=Hh(a,o);a=Jn(a,a.next),l=Jn(l,l.next),kr(a,t,e,i,n,r,0),kr(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Wf(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=Oh(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(tp(c))}n.sort(qf);for(let r=0;r<n.length;r++)e=Jf(n[r],e);return e}function qf(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Jf(s,t){let e=Xf(s,t);if(!e)return t;let i=Hh(e,s);return Jn(i,i.next),Jn(e,e.next)}function Xf(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Gs(s,e))return e;do{if(Gs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let h=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,A=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Gh(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let h=Math.abs(n-e.y)/(i-e.x);Hr(e,s)&&(h<A||h===A&&(e.x>a.x||e.x===a.x&&Zf(a,e)))&&(a=e,A=h)}e=e.next}while(e!==o);return a}function Zf(s,t){return Ee(s.prev,s,t.prev)<0&&Ee(t.next,s,s.next)<0}function jf(s,t,e,i){let n=s;do n.z===0&&(n.z=$c(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,$f(n)}function $f(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function $c(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function tp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Gh(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Ir(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Gh(s,t,e,i,n,r,a,o)}function ep(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ip(s,t)&&(Hr(s,t)&&Hr(t,s)&&np(s,t)&&(Ee(s.prev,s,t.prev)||Ee(s,t.prev,t))||Gs(s,t)&&Ee(s.prev,s,s.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Gs(s,t){return s.x===t.x&&s.y===t.y}function kh(s,t,e,i){let n=Da(Ee(s,t,e)),r=Da(Ee(s,t,i)),a=Da(Ee(e,i,s)),o=Da(Ee(e,i,t));return!!(n!==r&&a!==o||n===0&&Ra(s,e,t)||r===0&&Ra(s,i,t)||a===0&&Ra(e,s,i)||o===0&&Ra(e,t,i))}function Ra(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Da(s){return s>0?1:s<0?-1:0}function ip(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&kh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Hr(s,t){return Ee(s.prev,s,s.next)<0?Ee(s,t,s.next)>=0&&Ee(s,s.prev,t)>=0:Ee(s,t,s.prev)<0||Ee(s,s.next,t)<0}function np(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Hh(s,t){let e=tl(s.i,s.x,s.y),i=tl(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function WA(s,t,e,i){let n=tl(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function zr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}function qA(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function JA(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function rp(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}function As(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(XA(n))n.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(XA(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ze(s){let t={};for(let e=0;e<s.length;e++){let i=As(s[e]);for(let n in i)t[n]=i[n]}return t}function XA(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ap(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tl(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}function Ms(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Qa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Vh(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function lp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Ap(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Vh(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=lp(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function ZA(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function jA(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}function $A(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Ql(s,t,e,i){let n=Ep(i);switch(e){case vl:return s*t;case ri:return s*t/n.components*n.byteLength;case vo:return s*t/n.components*n.byteLength;case Xe:return s*t*2/n.components*n.byteLength;case Bo:return s*t*2/n.components*n.byteLength;case ss:return s*t*3/n.components*n.byteLength;case Be:return s*t*4/n.components*n.byteLength;case Mo:return s*t*4/n.components*n.byteLength;case Tn:case ln:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xr:case An:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case So:case rs:return Math.max(s,16)*Math.max(t,8)/4;case Ws:case Rn:return Math.max(s,8)*Math.max(t,8)/2;case qs:case as:case Js:case Xs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case os:case cs:case Zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hn:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case bo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Dn:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Po:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Qn:case Go:case js:return Math.ceil(s/4)*Math.ceil(t/4)*16;case $s:case tr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ls:case er:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ep(s){switch(s){case Mt:case xl:return{byteLength:1,components:1};case cn:case yl:case ye:return{byteLength:2,components:1};case xo:case yo:return{byteLength:2,components:4};case si:case _o:case xe:return{byteLength:4,components:1};case Ks:case Ys:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var ih,al,nh,Yr,sh,Hs,wn,He,ae,es,zs,ol,cl,ll,Co,is,rh,ah,oh,ch,lh,Wr,Ah,hh,Al,hl,uh,dh,fh,ph,gh,mh,Ih,Eh,Ch,Oa,Ga,ka,Rs,Ha,za,Va,Ka,ul,_h,xh,Bi,dl,fl,pl,gl,ml,Il,El,Cl,Ki,bn,qr,Jr,Ci,li,Ya,re,Vs,_l,ee,yh,De,Mt,xl,yl,cn,_o,si,xe,ye,xo,yo,ns,Ks,Ys,vl,ss,Be,zi,Yi,ri,vo,Xe,Bo,Mo,Tn,ln,Xr,An,Ws,So,Rn,rs,qs,as,os,Js,Xs,cs,Zs,hn,wo,bo,To,Dn,Ro,Do,Qo,No,Fo,Lo,Uo,Po,Oo,Qn,Go,js,$s,tr,ls,er,_r,Wa,Ua,qc,Jc,Xc,Zc,vh,Bl,Bh,ti,be,sn,Ds,ne,Pa,Mh,Sh,wh,bh,Zr,Th,Rh,Ml,Sl,wl,jr,ir,Ei,xr,df,_A,Qs,Fh,Vi,Ye,xc,qa,pt,Je,L,vc,xA,Ut,Bc,yA,vA,Wt,gs,Ja,mf,Ns,If,Sc,Ue,zt,Xa,Pe,Br,En,te,ms,Ti,Ef,Cf,pn,ca,oi,BA,MA,Fi,Mr,_f,SA,Is,Xi,la,fr,xf,yf,wA,bA,TA,RA,vf,Es,wc,bc,Tc,Li,Yn,Bf,Fs,Ph,Ri,kn,qt,We,rn,Di,Zi,Dc,ji,Cs,_s,DA,Qc,Nc,Fc,Lc,Uc,Pc,Sr,_i,$i,Qi,Aa,xs,ys,vs,gn,mn,Hn,pr,ha,ua,zn,Mf,we,da,Sf,Zt,Ls,Us,jt,wf,gr,Gc,Ui,bf,Ii,kc,Bs,ci,mr,Gi,fa,pa,se,wr,$e,Wn,Hc,Tf,Rf,Ni,Df,Cn,tn,zc,ga,ma,br,Za,NA,Vn,Ia,FA,Ea,Ca,_a,LA,UA,PA,xa,ya,va,Vc,Ba,OA,Ma,Pt,xi,Oe,Kn,Nf,wa,an,GA,ja,$a,kA,jc,ba,Ta,Tr,_n,Rr,Ps,qn,Dr,yi,Qr,Nr,vi,Ai,Fr,hi,Os,to,zA,VA,Kc,Yc,Wc,eo,Lr,io,Ur,no,Pr,so,Or,YA,ro,Gr,xn,el,Ts,yn,on,Xn,Zn,zh,op,cp,ui,ao,oo,co,vn,lo,Ao,ho,uo,di,Bn,fo,po,go,Vr,Mn,mo,il,Io,Kh,jn,en,nl,$n,Na,Fa,ki,ts,In,th,eh,qe,ks,ni,Kr,Ss,ws,Sn,Eo,Rl,hp,Dl,up,dp,fp,pp,gp,mp,Ip,La,sl,de,qE,rl,Nl=Ie(()=>{ih=0,al=1,nh=2,Yr=1,sh=2,Hs=3,wn=0,He=1,ae=2,es=0,zs=1,ol=2,cl=3,ll=4,Co=5,is=100,rh=101,ah=102,oh=103,ch=104,lh=200,Wr=201,Ah=202,hh=203,Al=204,hl=205,uh=206,dh=207,fh=208,ph=209,gh=210,mh=211,Ih=212,Eh=213,Ch=214,Oa=0,Ga=1,ka=2,Rs=3,Ha=4,za=5,Va=6,Ka=7,ul=0,_h=1,xh=2,Bi=0,dl=1,fl=2,pl=3,gl=4,ml=5,Il=6,El=7,Cl=300,Ki=301,bn=302,qr=303,Jr=304,Ci=1e3,li=1001,Ya=1002,re=1003,Vs=1004,_l=1005,ee=1006,yh=1007,De=1008,Mt=1009,xl=1010,yl=1011,cn=1012,_o=1013,si=1014,xe=1015,ye=1016,xo=1017,yo=1018,ns=1020,Ks=35902,Ys=35899,vl=1021,ss=1022,Be=1023,zi=1026,Yi=1027,ri=1028,vo=1029,Xe=1030,Bo=1031,Mo=1033,Tn=33776,ln=33777,Xr=33778,An=33779,Ws=35840,So=35841,Rn=35842,rs=35843,qs=36196,as=37492,os=37496,Js=37488,Xs=37489,cs=37490,Zs=37491,hn=37808,wo=37809,bo=37810,To=37811,Dn=37812,Ro=37813,Do=37814,Qo=37815,No=37816,Fo=37817,Lo=37818,Uo=37819,Po=37820,Oo=37821,Qn=36492,Go=36494,js=36495,$s=36283,tr=36284,ls=36285,er=36286,_r=2300,Wa=2301,Ua=2302,qc=2303,Jc=2400,Xc=2401,Zc=2402,vh=3200,Bl=0,Bh=1,ti="",be="srgb",sn="srgb-linear",Ds="linear",ne="srgb",Pa=7680,Mh=519,Sh=512,wh=513,bh=514,Zr=515,Th=516,Rh=517,Ml=518,Sl=519,wl=35044,jr=35048,ir="300 es",Ei=2e3,xr=2001;df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(df.Float16Array=Float16Array);_A={},Qs=null;Fh={[Oa]:Oa,[ka]:Va,[Ha]:Ha,[Rs]:za,[Ga]:Ga,[Va]:ka,[Ka]:Ka,[za]:Rs},Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xc=Math.PI/180,qa=180/Math.PI;pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],A=i[n+2],h=i[n+3],u=r[a+0],d=r[a+1],f=r[a+2],I=r[a+3];if(h!==I||l!==u||c!==d||A!==f){let p=l*u+c*d+A*f+h*I;p<0&&(u=-u,d=-d,f=-f,I=-I,p=-p);let g=1-o;if(p<.9995){let E=Math.acos(p),y=Math.sin(E);g=Math.sin(g*E)/y,o=Math.sin(o*E)/y,l=l*g+u*o,c=c*g+d*o,A=A*g+f*o,h=h*g+I*o}else{l=l*g+u*o,c=c*g+d*o,A=A*g+f*o,h=h*g+I*o;let E=1/Math.sqrt(l*l+c*c+A*A+h*h);l*=E,c*=E,A*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=A,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],A=i[n+3],h=r[a],u=r[a+1],d=r[a+2],f=r[a+3];return t[e]=o*f+A*h+l*d-c*u,t[e+1]=l*f+A*u+c*h-o*d,t[e+2]=c*f+A*d+o*u-l*h,t[e+3]=A*f-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),A=o(n/2),h=o(r/2),u=l(i/2),d=l(n/2),f=l(r/2);switch(a){case"XYZ":this._x=u*A*h+c*d*f,this._y=c*d*h-u*A*f,this._z=c*A*f+u*d*h,this._w=c*A*h-u*d*f;break;case"YXZ":this._x=u*A*h+c*d*f,this._y=c*d*h-u*A*f,this._z=c*A*f-u*d*h,this._w=c*A*h+u*d*f;break;case"ZXY":this._x=u*A*h-c*d*f,this._y=c*d*h+u*A*f,this._z=c*A*f+u*d*h,this._w=c*A*h-u*d*f;break;case"ZYX":this._x=u*A*h-c*d*f,this._y=c*d*h+u*A*f,this._z=c*A*f-u*d*h,this._w=c*A*h+u*d*f;break;case"YZX":this._x=u*A*h+c*d*f,this._y=c*d*h+u*A*f,this._z=c*A*f-u*d*h,this._w=c*A*h-u*d*f;break;case"XZY":this._x=u*A*h-c*d*f,this._y=c*d*h-u*A*f,this._z=c*A*f+u*d*h,this._w=c*A*h+u*d*f;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],A=e[6],h=e[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(A-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(A-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+A)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+A)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,A=e._w;return this._x=i*A+a*o+n*c-r*l,this._y=n*A+a*l+r*o-i*c,this._z=r*A+a*c+i*l-n*o,this._w=a*A-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),A=Math.sin(c);l=Math.sin(l*c)/A,e=Math.sin(e*c)/A,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xA.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xA.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),A=2*(o*e-r*n),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*A,this.y=i+l*A+o*c-r*h,this.z=n+l*h+r*A-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vc.copy(this).projectOnVector(t),this.sub(vc)}reflect(t){return this.sub(vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new L,xA=new Je,Ut=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let A=this.elements;return A[0]=t,A[1]=n,A[2]=o,A[3]=e,A[4]=r,A[5]=l,A[6]=i,A[7]=a,A[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],A=i[4],h=i[7],u=i[2],d=i[5],f=i[8],I=n[0],p=n[3],g=n[6],E=n[1],y=n[4],x=n[7],v=n[2],C=n[5],m=n[8];return r[0]=a*I+o*E+l*v,r[3]=a*p+o*y+l*C,r[6]=a*g+o*x+l*m,r[1]=c*I+A*E+h*v,r[4]=c*p+A*y+h*C,r[7]=c*g+A*x+h*m,r[2]=u*I+d*E+f*v,r[5]=u*p+d*y+f*C,r[8]=u*g+d*x+f*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],A=t[8];return e*a*A-e*o*c-i*r*A+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],A=t[8],h=A*a-o*c,u=o*l-A*r,d=c*r-a*l,f=e*h+i*u+n*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/f;return t[0]=h*I,t[1]=(n*c-A*i)*I,t[2]=(o*i-n*a)*I,t[3]=u*I,t[4]=(A*e-n*l)*I,t[5]=(n*r-o*e)*I,t[6]=d*I,t[7]=(i*l-c*e)*I,t[8]=(a*e-i*r)*I,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new Ut,yA=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vA=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt=gf();Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gs===void 0&&(gs=yr("canvas")),gs.width=t.width,gs.height=t.height;let n=gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=nn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(nn(e[i]/255)*255):e[i]=nn(e[i]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mf=0,Ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Mc(n[a].image)):r.push(Mc(n[a]))}else r=Mc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};If=0,Sc=new L,Ue=class s extends Vi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=li,n=li,r=ee,a=De,o=Be,l=Mt,c=s.DEFAULT_ANISOTROPY,A=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Nn(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=Cl;Ue.DEFAULT_ANISOTROPY=1;zt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],A=l[4],h=l[8],u=l[1],d=l[5],f=l[9],I=l[2],p=l[6],g=l[10];if(Math.abs(A-u)<.01&&Math.abs(h-I)<.01&&Math.abs(f-p)<.01){if(Math.abs(A+u)<.1&&Math.abs(h+I)<.1&&Math.abs(f+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(d+1)/2,v=(g+1)/2,C=(A+u)/4,m=(h+I)/4,_=(f+p)/4;return y>x&&y>v?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=C/i,r=m/i):x>v?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=C/n,r=_/n):v<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(v),i=m/r,n=_/r),this.set(i,n,r,e),this}let E=Math.sqrt((p-f)*(p-f)+(h-I)*(h-I)+(u-A)*(u-A));return Math.abs(E)<.001&&(E=1),this.x=(p-f)/E,this.y=(h-I)/E,this.z=(u-A)/E,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Vi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ee,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new zt(0,0,t,e),this.scissorTest=!1,this.viewport=new zt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ue({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ee,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends Xa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Br=class extends Ue{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=re,this.minFilter=re,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},En=class extends Ue{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=re,this.minFilter=re,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},te=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,A,h,u,d,f,I,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,A,h,u,d,f,I,p)}set(t,e,i,n,r,a,o,l,c,A,h,u,d,f,I,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=A,g[10]=h,g[14]=u,g[3]=d,g[7]=f,g[11]=I,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),a=1/ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),A=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*A,d=a*h,f=o*A,I=o*h;e[0]=l*A,e[4]=-l*h,e[8]=c,e[1]=d+f*c,e[5]=u-I*c,e[9]=-o*l,e[2]=I-u*c,e[6]=f+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*A,d=l*h,f=c*A,I=c*h;e[0]=u+I*o,e[4]=f*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*A,e[9]=-o,e[2]=d*o-f,e[6]=I+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*A,d=l*h,f=c*A,I=c*h;e[0]=u-I*o,e[4]=-a*h,e[8]=f+d*o,e[1]=d+f*o,e[5]=a*A,e[9]=I-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*A,d=a*h,f=o*A,I=o*h;e[0]=l*A,e[4]=f*c-d,e[8]=u*c+I,e[1]=l*h,e[5]=I*c+u,e[9]=d*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,f=o*l,I=o*c;e[0]=l*A,e[4]=I-u*h,e[8]=f*h+d,e[1]=h,e[5]=a*A,e[9]=-o*A,e[2]=-c*A,e[6]=d*h+f,e[10]=u-I*h}else if(t.order==="XZY"){let u=a*l,d=a*c,f=o*l,I=o*c;e[0]=l*A,e[4]=-h,e[8]=c*A,e[1]=u*h+I,e[5]=a*A,e[9]=d*h-f,e[2]=f*h-d,e[6]=o*A,e[10]=I*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ef,t,Cf)}lookAt(t,e,i){let n=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),pn.crossVectors(i,oi),pn.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),pn.crossVectors(i,oi)),pn.normalize(),ca.crossVectors(oi,pn),n[0]=pn.x,n[4]=ca.x,n[8]=oi.x,n[1]=pn.y,n[5]=ca.y,n[9]=oi.y,n[2]=pn.z,n[6]=ca.z,n[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],A=i[1],h=i[5],u=i[9],d=i[13],f=i[2],I=i[6],p=i[10],g=i[14],E=i[3],y=i[7],x=i[11],v=i[15],C=n[0],m=n[4],_=n[8],S=n[12],B=n[1],b=n[5],D=n[9],T=n[13],Q=n[2],F=n[6],k=n[10],U=n[14],H=n[3],G=n[7],Y=n[11],Z=n[15];return r[0]=a*C+o*B+l*Q+c*H,r[4]=a*m+o*b+l*F+c*G,r[8]=a*_+o*D+l*k+c*Y,r[12]=a*S+o*T+l*U+c*Z,r[1]=A*C+h*B+u*Q+d*H,r[5]=A*m+h*b+u*F+d*G,r[9]=A*_+h*D+u*k+d*Y,r[13]=A*S+h*T+u*U+d*Z,r[2]=f*C+I*B+p*Q+g*H,r[6]=f*m+I*b+p*F+g*G,r[10]=f*_+I*D+p*k+g*Y,r[14]=f*S+I*T+p*U+g*Z,r[3]=E*C+y*B+x*Q+v*H,r[7]=E*m+y*b+x*F+v*G,r[11]=E*_+y*D+x*k+v*Y,r[15]=E*S+y*T+x*U+v*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],A=t[2],h=t[6],u=t[10],d=t[14],f=t[3],I=t[7],p=t[11],g=t[15],E=l*d-c*u,y=o*d-c*h,x=o*u-l*h,v=a*d-c*A,C=a*u-l*A,m=a*h-o*A;return e*(I*E-p*y+g*x)-i*(f*E-p*v+g*C)+n*(f*y-I*v+g*m)-r*(f*x-I*C+p*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],A=t[10];return e*(a*A-o*c)-i*(r*A-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],A=t[8],h=t[9],u=t[10],d=t[11],f=t[12],I=t[13],p=t[14],g=t[15],E=e*o-i*a,y=e*l-n*a,x=e*c-r*a,v=i*l-n*o,C=i*c-r*o,m=n*c-r*l,_=A*I-h*f,S=A*p-u*f,B=A*g-d*f,b=h*p-u*I,D=h*g-d*I,T=u*g-d*p,Q=E*T-y*D+x*b+v*B-C*S+m*_;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/Q;return t[0]=(o*T-l*D+c*b)*F,t[1]=(n*D-i*T-r*b)*F,t[2]=(I*m-p*C+g*v)*F,t[3]=(u*C-h*m-d*v)*F,t[4]=(l*B-a*T-c*S)*F,t[5]=(e*T-n*B+r*S)*F,t[6]=(p*x-f*m-g*y)*F,t[7]=(A*m-u*x+d*y)*F,t[8]=(a*D-o*B+c*_)*F,t[9]=(i*B-e*D-r*_)*F,t[10]=(f*C-I*x+g*E)*F,t[11]=(h*x-A*C-d*E)*F,t[12]=(o*S-a*b-l*_)*F,t[13]=(e*b-i*S+n*_)*F,t[14]=(I*y-f*v-p*E)*F,t[15]=(A*v-h*y+u*E)*F,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,A=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,A*o+i,A*l-n*a,0,c*l-n*o,A*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,A=a+a,h=o+o,u=r*c,d=r*A,f=r*h,I=a*A,p=a*h,g=o*h,E=l*c,y=l*A,x=l*h,v=i.x,C=i.y,m=i.z;return n[0]=(1-(I+g))*v,n[1]=(d+x)*v,n[2]=(f-y)*v,n[3]=0,n[4]=(d-x)*C,n[5]=(1-(u+g))*C,n[6]=(p+E)*C,n[7]=0,n[8]=(f+y)*m,n[9]=(p-E)*m,n[10]=(1-(u+I))*m,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ms.set(n[0],n[1],n[2]).length(),o=ms.set(n[4],n[5],n[6]).length(),l=ms.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ti.copy(this);let c=1/a,A=1/o,h=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=A,Ti.elements[5]*=A,Ti.elements[6]*=A,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,e.setFromRotationMatrix(Ti),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ei,l=!1){let c=this.elements,A=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,I;if(l)f=r/(a-r),I=a*r/(a-r);else if(o===Ei)f=-(a+r)/(a-r),I=-2*a*r/(a-r);else if(o===xr)f=-a/(a-r),I=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=A,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=I,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ei,l=!1){let c=this.elements,A=2/(e-t),h=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n),f,I;if(l)f=1/(a-r),I=a/(a-r);else if(o===Ei)f=-2/(a-r),I=-(a+r)/(a-r);else if(o===xr)f=-1/(a-r),I=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=A,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=I,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ms=new L,Ti=new te,Ef=new L(0,0,0),Cf=new L(1,1,1),pn=new L,ca=new L,oi=new L,BA=new te,MA=new Je,Fi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],A=n[9],h=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-A,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-A,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-A,d),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return BA.makeRotationFromQuaternion(t),this.setFromRotationMatrix(BA,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return MA.setFromEuler(this),this.setFromQuaternion(MA,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_f=0,SA=new L,Is=new Je,Xi=new te,la=new L,fr=new L,xf=new L,yf=new Je,wA=new L(1,0,0),bA=new L(0,1,0),TA=new L(0,0,1),RA={type:"added"},vf={type:"removed"},Es={type:"childadded",child:null},wc={type:"childremoved",child:null},bc=!0,Tc=!0,Li=class s extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Fi,i=new Je,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new te},normalMatrix:{value:new Ut}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(wA,t)}rotateY(t){return this.rotateOnAxis(bA,t)}rotateZ(t){return this.rotateOnAxis(TA,t)}translateOnAxis(t,e){return SA.copy(t).applyQuaternion(this.quaternion),this.position.add(SA.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wA,t)}translateY(t){return this.translateOnAxis(bA,t)}translateZ(t){return this.translateOnAxis(TA,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?la.copy(t):la.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(fr,la,this.up):Xi.lookAt(la,fr,this.up),this.quaternion.setFromRotationMatrix(Xi),n&&(Xi.extractRotation(n.matrixWorld),Is.setFromRotationMatrix(Xi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(RA),Es.child=t,this.dispatchEvent(Es),Es.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),wc.child=t,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(RA),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,A=l.length;c<A;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),A=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),A.length>0&&(i.images=A),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let A=o[c];delete A.metadata,l.push(A)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=t}};Li.DEFAULT_UP=new L(0,1,0);Yn=class extends Li{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bf={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let I of t.hand.values()){let p=e.getJointPose(I,i),g=this._getHandJoint(c,I);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let A=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=A.position.distanceTo(h.position),d=.02,f=.005;c.inputState.pinching&&u>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},kn={h:0,s:0,l:0};qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Wt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Wt.workingColorSpace){if(t=pf(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Rc(a,r,t+1/3),this.g=Rc(a,r,t),this.b=Rc(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,n),this}setStyle(t,e=be){function i(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let i=Ph[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nn(t.r),this.g=nn(t.g),this.b=nn(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return Wt.workingToColorSpace(We.copy(this),t),Math.round(Kt(We.r*255,0,255))*65536+Math.round(Kt(We.g*255,0,255))*256+Math.round(Kt(We.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(We.copy(this),e);let i=We.r,n=We.g,r=We.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,A=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=A<=.5?h/(a+o):h/(2-a-o),a){case i:l=(n-r)/h+(n<r?6:0);break;case n:l=(r-i)/h+2;break;case r:l=(i-n)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=A,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=be){Wt.workingToColorSpace(We.copy(this),t);let e=We.r,i=We.g,n=We.b;return t!==be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(kn),Ri.s===0&&(Ri.h=kn.h),kn.s===0&&(kn.h=Ri.h);let i=yc(Ri.h,kn.h,e),n=yc(Ri.s,kn.s,e),r=yc(Ri.l,kn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new qt;qt.NAMES=Ph;rn=class extends Li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new L,Zi=new L,Dc=new L,ji=new L,Cs=new L,_s=new L,DA=new L,Qc=new L,Nc=new L,Fc=new L,Lc=new zt,Uc=new zt,Pc=new zt,Sr=class s{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Di.subVectors(t,e),n.cross(Di);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Di.subVectors(n,e),Zi.subVectors(i,e),Dc.subVectors(t,e);let a=Di.dot(Di),o=Di.dot(Zi),l=Di.dot(Dc),c=Zi.dot(Zi),A=Zi.dot(Dc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*A)*u,f=(a*A-o*l)*u;return r.set(1-d-f,f,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Lc.setScalar(0),Uc.setScalar(0),Pc.setScalar(0),Lc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,i),Pc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,i,n){return Di.subVectors(i,e),Zi.subVectors(t,e),Di.cross(Zi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Di.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Cs.subVectors(n,i),_s.subVectors(r,i),Qc.subVectors(t,i);let l=Cs.dot(Qc),c=_s.dot(Qc);if(l<=0&&c<=0)return e.copy(i);Nc.subVectors(t,n);let A=Cs.dot(Nc),h=_s.dot(Nc);if(A>=0&&h<=A)return e.copy(n);let u=l*h-A*c;if(u<=0&&l>=0&&A<=0&&l-A>0)return a=l/(l-A),e.copy(i).addScaledVector(Cs,a);Fc.subVectors(t,r);let d=Cs.dot(Fc),f=_s.dot(Fc);if(f>=0&&d<=f)return e.copy(r);let I=d*c-l*f;if(I<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(_s,o);let p=A*f-d*h;if(p<=0&&h-A>=0&&d-f>=0)return DA.subVectors(r,n),o=(h-A)/(h-A+(d-f)),e.copy(n).addScaledVector(DA,o);let g=1/(p+I+u);return a=I*g,o=u*g,e.copy(i).addScaledVector(Cs,a).addScaledVector(_s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_i=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)),Aa.applyMatrix4(t.matrixWorld),this.union(Aa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pr),ha.subVectors(this.max,pr),xs.subVectors(t.a,pr),ys.subVectors(t.b,pr),vs.subVectors(t.c,pr),!Oc(Mf,xs,ys,vs,ha)))return!1;gn.subVectors(ys,xs),mn.subVectors(vs,ys),Hn.subVectors(xs,vs);let e=[0,-gn.z,gn.y,0,-mn.z,mn.y,0,-Hn.z,Hn.y,gn.z,0,-gn.x,mn.z,0,-mn.x,Hn.z,0,-Hn.x,-gn.y,gn.x,0,-mn.y,mn.x,0,-Hn.y,Hn.x,0];return Oc(e,xs,ys,vs,ha)?(ua.crossVectors(gn,mn),e=[ua.x,ua.y,ua.z],Oc(e,xs,ys,vs,ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new L,new L,new L,new L,new L,new L,new L,new L],Qi=new L,Aa=new _i,xs=new L,ys=new L,vs=new L,gn=new L,mn=new L,Hn=new L,pr=new L,ha=new L,ua=new L,zn=new L,Mf=[1,0,0,0,1,0,0,0,1];we=new L,da=new pt,Sf=0,Zt=class extends Vi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wl,this.updateRanges=[],this.gpuType=xe,this.version=0,this._normalizationScale=t!==void 0?Ho(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uh(t,this.array)}},Ls=class extends Zt{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Us=class extends Zt{constructor(t,e,i){super(new Uint32Array(t),e,i)}},jt=class extends Zt{constructor(t,e,i){super(new Float32Array(t),e,i)}},wf=new _i,gr=new L,Gc=new L,Ui=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):wf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(gr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Gc)),this.expandByPoint(gr.copy(t.center).sub(Gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bf=0,Ii=new te,kc=new Li,Bs=new L,ci=new _i,mr=new _i,Gi=new L,fa=new L,pa=new L,se=class s extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?Us:Ls)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ut().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,i){return Ii.makeTranslation(t,e,i),this.applyMatrix4(Ii),this}scale(t,e,i){return Ii.makeScale(t,e,i),this.applyMatrix4(Ii),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,ci.min),pa.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(fa.addVectors(ci.min,mr.min),pa.addVectors(ci.max,mr.max),ci.expandByPoint(fa),ci.expandByPoint(pa)):(ci.expandByPoint(mr.min),ci.expandByPoint(mr.max))}ci.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Gi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,A=o.count;c<A;c++)Gi.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(t,c),Gi.add(Bs)),n=Math.max(n,i.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let S=0;S<i.count;S++)o[S]=new L,l[S]=new L;let A=new L,h=new L,u=new L,d=new pt,f=new pt,I=new pt,p=new L,g=new L;function E(S,B,b){c[S]=c[B]=c[b]=1,A.fromBufferAttribute(i,S),h.fromBufferAttribute(i,B),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,S),f.fromBufferAttribute(r,B),I.fromBufferAttribute(r,b),h.sub(A),u.sub(A),f.sub(d),I.sub(d);let D=1/(f.x*I.y-I.x*f.y);isFinite(D)&&(p.copy(h).multiplyScalar(I.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-I.x).multiplyScalar(D),o[S].add(p),o[B].add(p),o[b].add(p),l[S].add(g),l[B].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let S=0,B=y.length;S<B;++S){let b=y[S],D=b.start,T=b.count;for(let Q=D,F=Math.min(t.count,D+T);Q<F;Q+=3)E(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let x=new L,v=new L,C=new L,m=new L;function _(S){C.fromBufferAttribute(n,S),m.copy(C);let B=o[S];x.copy(B),x.sub(C.multiplyScalar(C.dot(B))).normalize(),x.lengthSq()===0&&(Math.abs(m.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(m,x).normalize()),v.crossVectors(m,B);let D=v.dot(l[S])<0?-1:1;a.setXYZW(S,x.x,x.y,x.z,D)}for(let S=0,B=i.count;S<B;++S)c[S]&&_(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Zt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new L,r=new L,a=new L,o=new L,l=new L,c=new L,A=new L,h=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let f=t.getX(u+0),I=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,I),a.fromBufferAttribute(e,p),A.subVectors(a,r),h.subVectors(n,r),A.cross(h),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,I),c.fromBufferAttribute(i,p),o.add(A),l.add(A),c.add(A),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(I,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),A.subVectors(a,r),h.subVectors(n,r),A.cross(h),i.setXYZ(u+0,A.x,A.y,A.z),i.setXYZ(u+1,A.x,A.y,A.z),i.setXYZ(u+2,A.x,A.y,A.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(o,l){let c=o.array,A=o.itemSize,h=o.normalized,u=new c.constructor(l.length*A),d=0,f=0;for(let I=0,p=l.length;I<p;I++){o.isInterleavedBufferAttribute?d=l[I]*o.data.stride+o.offset:d=l[I]*A;for(let g=0;g<A;g++)u[f++]=c[d++]}return new Zt(u,A,h)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let A=0,h=c.length;A<h;A++){let u=c[A],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],A=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];A.push(d.toJSON(t.data))}A.length>0&&(n[l]=A,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let A=n[c];this.setAttribute(c,A.clone(e))}let r=t.morphAttributes;for(let c in r){let A=[],h=r[c];for(let u=0,d=h.length;u<d;u++)A.push(h[u].clone(e));this.morphAttributes[c]=A}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,A=a.length;c<A;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wl,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=QA(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=QA(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};$e=new L,Wn=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Ho(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Zt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uh(t,this.data.array)}},Hc=new L,Tf=new L,Rf=new Ut,Ni=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Hc.subVectors(i,e).cross(Tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Hc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rf.getNormalMatrix(t),n=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Df=0,Cn=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=zs,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=hl,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ni().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},tn=new L,zc=new L,ga=new L,ma=new L,br=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tn.copy(this.origin).addScaledVector(this.direction,e),tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){zc.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),ma.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ga),o=ma.dot(this.direction),l=-ma.dot(ga),c=ma.lengthSq(),A=Math.abs(1-a*a),h,u,d,f;if(A>0)if(h=a*l-o,u=a*o-l,f=r*A,h>=0)if(u>=-f)if(u<=f){let I=1/A;h*=I,u*=I,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-f?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=f?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(zc).addScaledVector(ga,u),d}intersectSphere(t,e){if(t.radius<0)return null;tn.subVectors(t.center,this.origin);let i=tn.dot(this.direction),n=tn.dot(tn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),A>=0?(r=(t.min.y-u.y)*A,a=(t.max.y-u.y)*A):(r=(t.max.y-u.y)*A,a=(t.min.y-u.y)*A),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,tn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,A=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,f=e.x-a.x,I=e.y-a.y,p=e.z-a.z,g=i.x-a.x,E=i.y-a.y,y=i.z-a.z,x=Math.abs(l),v=Math.abs(c),C=Math.abs(A),m,_,S,B,b,D,T,Q,F,k,U,H;if(x>=v&&x>=C?(S=l,D=h,F=f,H=g,l>=0?(m=c,_=A,B=u,b=d,T=I,Q=p,k=E,U=y):(m=A,_=c,B=d,b=u,T=p,Q=I,k=y,U=E)):v>=C?(S=c,D=u,F=I,H=E,c>=0?(m=A,_=l,B=d,b=h,T=p,Q=f,k=y,U=g):(m=l,_=A,B=h,b=d,T=f,Q=p,k=g,U=y)):(S=A,D=d,F=p,H=y,A>=0?(m=l,_=c,B=h,b=u,T=f,Q=I,k=g,U=E):(m=c,_=l,B=u,b=h,T=I,Q=f,k=E,U=g)),S===0)return null;let G=m/S,Y=_/S,Z=1/S,nt=B-G*D,Ct=b-Y*D,q=T-G*F,rt=Q-Y*F,Et=k-G*H,Tt=U-Y*H,mt=Et*rt-Tt*q,Gt=nt*Tt-Ct*Et,Me=q*Ct-rt*nt;if(n){if(mt<0||Gt<0||Me<0)return null}else if((mt<0||Gt<0||Me<0)&&(mt>0||Gt>0||Me>0))return null;let Dt=mt+Gt+Me;if(Dt===0)return null;let oe=Z*(mt*D+Gt*F+Me*H);return(Dt>0?oe<0:oe>0)?null:this.at(oe/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Za=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},NA=new te,Vn=new br,Ia=new Ui,FA=new L,Ea=new L,Ca=new L,_a=new L,LA=new L,UA=new L,PA=new L,xa=new pt,ya=new pt,va=new pt,Vc=new zt,Ba=new zt,OA=new L,Ma=new L,Pt=class extends Li{constructor(t=new se,e=new Za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ba.setScalar(0);for(let c=0,A=a.length;c<A;c++){let h=l[c];h!==0&&(Vc.fromBufferAttribute(a[c],e),o?Ba.addScaledVector(Vc,h):Ba.addScaledVector(Vc.sub(i),h))}i.add(Ba)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(r),Vn.copy(t.ray).recast(t.near),!(Ia.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(Ia,FA)===null||Vn.origin.distanceToSquared(FA)>(t.far-t.near)**2))&&(NA.copy(r).invert(),Vn.copy(t.ray).applyMatrix4(NA),!(i.boundingBox!==null&&Vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,I=u.length;f<I;f++){let p=u[f],g=a[p.materialIndex],E=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=E,v=y;x<v;x+=3){let C=o.getX(x),m=o.getX(x+1),_=o.getX(x+2);n=Sa(this,g,t,i,c,A,h,C,m,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let f=Math.max(0,d.start),I=Math.min(o.count,d.start+d.count);for(let p=f,g=I;p<g;p+=3){let E=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);n=Sa(this,a,t,i,c,A,h,E,y,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,I=u.length;f<I;f++){let p=u[f],g=a[p.materialIndex],E=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=E,v=y;x<v;x+=3){let C=x,m=x+1,_=x+2;n=Sa(this,g,t,i,c,A,h,C,m,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let f=Math.max(0,d.start),I=Math.min(l.count,d.start+d.count);for(let p=f,g=I;p<g;p+=3){let E=p,y=p+1,x=p+2;n=Sa(this,a,t,i,c,A,h,E,y,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};xi=class extends Ue{constructor(t=null,e=1,i=1,n,r,a,o,l,c=re,A=re,h,u){super(null,a,o,l,c,A,n,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oe=class extends Zt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kn=new Ui,Nf=new pt(.5,.5),wa=new L,an=class{constructor(t=new Ni,e=new Ni,i=new Ni,n=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],A=r[4],h=r[5],u=r[6],d=r[7],f=r[8],I=r[9],p=r[10],g=r[11],E=r[12],y=r[13],x=r[14],v=r[15];if(n[0].setComponents(c-a,d-A,g-f,v-E).normalize(),n[1].setComponents(c+a,d+A,g+f,v+E).normalize(),n[2].setComponents(c+o,d+h,g+I,v+y).normalize(),n[3].setComponents(c-o,d-h,g-I,v-y).normalize(),i)n[4].setComponents(l,u,p,x).normalize(),n[5].setComponents(c-l,d-u,g-p,v-x).normalize();else if(n[4].setComponents(c-l,d-u,g-p,v-x).normalize(),e===Ei)n[5].setComponents(c+l,d+u,g+p,v+x).normalize();else if(e===xr)n[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){Kn.center.set(0,0,0);let e=Nf.distanceTo(t.center);return Kn.radius=.7071067811865476+e,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(wa.x=n.normal.x>0?t.max.x:t.min.x,wa.y=n.normal.y>0?t.max.y:t.min.y,wa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},GA=new te,ja=class s{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];GA.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new an),i[n].setFromProjectionMatrix(GA,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new an),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}},$a=class extends Cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kA=new te,jc=new br,ba=new Ui,Ta=new L,Tr=class extends Li{constructor(t=new se,e=new $a){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(n),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;kA.copy(n).invert(),jc.copy(t.ray).applyMatrix4(kA);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let f=u,I=d;f<I;f++){let p=c.getX(f);Ta.fromBufferAttribute(h,p),HA(Ta,p,l,n,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let f=u,I=d;f<I;f++)Ta.fromBufferAttribute(h,f),HA(Ta,f,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};_n=class extends Ue{constructor(t=[],e,i,n,r,a,o,l,c,A,h,u){super(null,a,o,l,c,A,n,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Rr=class extends _n{constructor(t,e,i,n,r,a){super(t,e,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=li,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ps=class extends _n{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,Ki),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},qn=class extends Ue{constructor(t=[],e=Ki,i,n,r,a,o,l,c,A){super(t,e,i,n,r,a,o,l,c,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dr=class extends Ue{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yi=class extends Ue{constructor(t,e,i=si,n,r,a,o=re,l=re,c,A=zi,h=1){if(A!==zi&&A!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,n,r,a,o,l,A,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends yi{constructor(t,e=si,i=Ki,n,r,a=re,o=re,l,c=zi){let A={width:t,height:t,depth:1},h=[A,A,A,A,A,A];super(t,t,e,i,n,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Nr=class extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vi=class s extends se{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],A=[],h=[],u=0,d=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(A,3)),this.setAttribute("uv",new jt(h,2));function f(I,p,g,E,y,x,v,C,m,_,S){let B=x/m,b=v/_,D=x/2,T=v/2,Q=C/2,F=m+1,k=_+1,U=0,H=0,G=new L;for(let Y=0;Y<k;Y++){let Z=Y*b-T;for(let nt=0;nt<F;nt++){let Ct=nt*B-D;G[I]=Ct*E,G[p]=Z*y,G[g]=Q,c.push(G.x,G.y,G.z),G[I]=0,G[p]=0,G[g]=C>0?1:-1,A.push(G.x,G.y,G.z),h.push(nt/m),h.push(1-Y/_),U+=1}}for(let Y=0;Y<_;Y++)for(let Z=0;Z<m;Z++){let nt=u+Z+F*Y,Ct=u+Z+F*(Y+1),q=u+(Z+1)+F*(Y+1),rt=u+(Z+1)+F*Y;l.push(nt,Ct,rt),l.push(Ct,q,rt),H+=6}o.addGroup(d,H,S),d+=H,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ai=class s extends se{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let A=[],h=[],u=[],d=[],f=0,I=[],p=i/2,g=0;E(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(A),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function E(){let x=new L,v=new L,C=0,m=(e-t)/i;for(let _=0;_<=r;_++){let S=[],B=_/r,b=B*(e-t)+t;for(let D=0;D<=n;D++){let T=D/n,Q=T*l+o,F=Math.sin(Q),k=Math.cos(Q);v.x=b*F,v.y=-B*i+p,v.z=b*k,h.push(v.x,v.y,v.z),x.set(F,m,k).normalize(),u.push(x.x,x.y,x.z),d.push(T,1-B),S.push(f++)}I.push(S)}for(let _=0;_<n;_++)for(let S=0;S<r;S++){let B=I[S][_],b=I[S+1][_],D=I[S+1][_+1],T=I[S][_+1];(t>0||S!==0)&&(A.push(B,b,T),C+=3),(e>0||S!==r-1)&&(A.push(b,D,T),C+=3)}c.addGroup(g,C,0),g+=C}function y(x){let v=f,C=new pt,m=new L,_=0,S=x===!0?t:e,B=x===!0?1:-1;for(let D=1;D<=n;D++)h.push(0,p*B,0),u.push(0,B,0),d.push(.5,.5),f++;let b=f;for(let D=0;D<=n;D++){let Q=D/n*l+o,F=Math.cos(Q),k=Math.sin(Q);m.x=S*k,m.y=p*B,m.z=S*F,h.push(m.x,m.y,m.z),u.push(0,B,0),C.x=F*.5+.5,C.y=k*.5*B+.5,d.push(C.x,C.y),f++}for(let D=0;D<n;D++){let T=v+D,Q=b+D;x===!0?A.push(Q,Q+1,T):A.push(Q+1,Q,T),_+=3}c.addGroup(g,_,x===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fr=class s extends Ai{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Rt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let A=i[n],u=i[n+1]-A,d=(a-A)/u;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new pt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,n=[],r=[],a=[],o=new L,l=new te;for(let d=0;d<=t;d++){let f=d/t;n[d]=this.getTangentAt(f,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,A=Math.abs(n[0].x),h=Math.abs(n[0].y),u=Math.abs(n[0].z);A<=c&&(c=A,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Kt(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,f))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(n[f],d*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Os=class extends hi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let A=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*A-d*h+this.aX,c=u*h+d*A+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},to=class extends Os{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};zA=new L,VA=new L,Kc=new bl,Yc=new bl,Wc=new bl,eo=class extends hi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new L){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,A;this.closed||o>0?c=n[(o-1)%r]:(VA.subVectors(n[0],n[1]).add(n[0]),c=VA);let h=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?A=n[(o+2)%r]:(zA.subVectors(n[r-1],n[r-2]).add(n[r-1]),A=zA),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(h),d),I=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(A),d);I<1e-4&&(I=1),f<1e-4&&(f=I),p<1e-4&&(p=I),Kc.initNonuniformCatmullRom(c.x,h.x,u.x,A.x,f,I,p),Yc.initNonuniformCatmullRom(c.y,h.y,u.y,A.y,f,I,p),Wc.initNonuniformCatmullRom(c.z,h.z,u.z,A.z,f,I,p)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,h.x,u.x,A.x,this.tension),Yc.initCatmullRom(c.y,h.y,u.y,A.y,this.tension),Wc.initCatmullRom(c.z,h.z,u.z,A.z,this.tension));return i.set(Kc.calc(l),Yc.calc(l),Wc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new L().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Lr=class extends hi{constructor(t=new pt,e=new pt,i=new pt,n=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new pt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Cr(t,n.x,r.x,a.x,o.x),Cr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends hi{constructor(t=new L,e=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Cr(t,n.x,r.x,a.x,o.x),Cr(t,n.y,r.y,a.y,o.y),Cr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ur=class extends hi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends hi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends hi{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Er(t,n.x,r.x,a.x),Er(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends hi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Er(t,n.x,r.x,a.x),Er(t,n.y,r.y,a.y),Er(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],A=n[a>n.length-2?n.length-1:a+1],h=n[a>n.length-3?n.length-1:a+2];return i.set(KA(o,l.x,c.x,A.x,h.x),KA(o,l.y,c.y,A.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new pt().fromArray(n))}return this}},YA=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:eo,CubicBezierCurve:Lr,CubicBezierCurve3:io,EllipseCurve:Os,LineCurve:Ur,LineCurve3:no,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:so,SplineCurve:Or}),ro=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new YA[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let A=l[c];i&&i.equals(A)||(e.push(A),i=A)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new YA[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Gr=class extends ro{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ur(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Pr(this.currentPoint.clone(),new pt(t,e),new pt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Lr(this.currentPoint.clone(),new pt(t,e),new pt(i,n),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Or(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,A=this.currentPoint.y;return this.absellipse(t+c,e+A,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Os(t,e,i,n,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let A=c.getPoint(1);return this.currentPoint.copy(A),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xn=class extends Gr{constructor(t){super(t),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Gr().fromJSON(n))}return this}};el=class{static triangulate(t,e,i=2){return Hf(t,e,i)}},Ts=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];qA(t),JA(i,t);let a=t.length;e.forEach(qA);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,JA(i,e[l]);let o=el.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};yn=class s extends se{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Kt(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],A=1/e,h=new L,u=new pt,d=new L,f=new L,I=new L,p=0,g=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:p=t[E+1].x-t[E].x,g=t[E+1].y-t[E].y,d.x=g*1,d.y=-p,d.z=g*0,I.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:I.normalize(),l.push(I.x,I.y,I.z);break;default:p=t[E+1].x-t[E].x,g=t[E+1].y-t[E].y,d.x=g*1,d.y=-p,d.z=g*0,f.copy(d),d.x+=I.x,d.y+=I.y,d.z+=I.z,d.normalize(),l.push(d.x,d.y,d.z),I.copy(f)}for(let E=0;E<=e;E++){let y=i+E*A*n,x=Math.sin(y),v=Math.cos(y);for(let C=0;C<=t.length-1;C++){h.x=t[C].x*x,h.y=t[C].y,h.z=t[C].x*v,a.push(h.x,h.y,h.z),u.x=E/e,u.y=C/(t.length-1),o.push(u.x,u.y);let m=l[3*C+0]*x,_=l[3*C+1],S=l[3*C+0]*v;c.push(m,_,S)}}for(let E=0;E<e;E++)for(let y=0;y<t.length-1;y++){let x=y+E*t.length,v=x,C=x+t.length,m=x+t.length+1,_=x+1;r.push(v,C,_),r.push(m,_,C)}this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},on=class s extends se{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,A=l+1,h=t/o,u=e/l,d=[],f=[],I=[],p=[];for(let g=0;g<A;g++){let E=g*u-a;for(let y=0;y<c;y++){let x=y*h-r;f.push(x,-E,0),I.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<o;E++){let y=E+c*g,x=E+c*(g+1),v=E+1+c*(g+1),C=E+1+c*g;d.push(y,x,C),d.push(x,v,C)}this.setIndex(d),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(I,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Xn=class s extends se{constructor(t=new xn([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let A=0;A<t.length;A++)c(t[A]),this.addGroup(o,l,A),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new jt(n,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(a,2));function c(A){let h=n.length/3,u=A.extractPoints(e),d=u.shape,f=u.holes;Ts.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=f.length;p<g;p++){let E=f[p];Ts.isClockWise(E)===!0&&(f[p]=E.reverse())}let I=Ts.triangulateShape(d,f);for(let p=0,g=f.length;p<g;p++){let E=f[p];d=d.concat(E)}for(let p=0,g=d.length;p<g;p++){let E=d[p];n.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let p=0,g=I.length;p<g;p++){let E=I[p],y=E[0]+h,x=E[1]+h,v=E[2]+h;i.push(y,x,v),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return rp(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};Zn=class s extends se{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,A=[],h=new L,u=new L,d=[],f=[],I=[],p=[];for(let g=0;g<=i;g++){let E=[],y=g/i,x=a+y*o,v=t*Math.cos(x),C=Math.sqrt(t*t-v*v),m=0;g===0&&a===0?m=.5/e:g===i&&l===Math.PI&&(m=-.5/e);for(let _=0;_<=e;_++){let S=_/e,B=n+S*r;h.x=-C*Math.cos(B),h.y=v,h.z=C*Math.sin(B),f.push(h.x,h.y,h.z),u.copy(h).normalize(),I.push(u.x,u.y,u.z),p.push(S+m,1-y),E.push(c++)}A.push(E)}for(let g=0;g<i;g++)for(let E=0;E<e;E++){let y=A[g][E+1],x=A[g][E],v=A[g+1][E],C=A[g+1][E+1];(g!==0||a>0)&&d.push(y,x,C),(g!==i-1||l<Math.PI)&&d.push(x,v,C)}this.setIndex(d),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(I,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};zh={clone:As,merge:Ze},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(n.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ut().fromArray(n.value);break;case"m4":this.uniforms[i].value=new te().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ao=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oo=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},co=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};vn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lo=class extends vn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,o=2*e-i;break;case Zc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:a=t,l=2*i-e;break;case Zc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,A=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*A,this._offsetNext=a*A}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,A=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(i-e)/(n-e),I=f*f,p=I*f,g=-u*p+2*u*I-u*f,E=(1+u)*p+(-1.5-2*u)*I+(-.5+u)*f+1,y=(-1-d)*p+(1.5+d)*I+.5*f,x=d*p-d*I;for(let v=0;v!==o;++v)r[v]=g*a[A+v]+E*a[c+v]+y*a[l+v]+x*a[h+v];return r}},Ao=class extends vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,A=(i-e)/(n-e),h=1-A;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*A;return r}},ho=class extends vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},uo=class extends vn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,A=this.inTangents,h=this.outTangents;if(!A||!h){let f=(i-e)/(n-e),I=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*I+a[l+p]*f;return r}let u=o*2,d=t-1;for(let f=0;f!==o;++f){let I=a[c+f],p=a[l+f],g=d*u+f*2,E=h[g],y=h[g+1],x=t*u+f*2,v=A[x],C=A[x+1],m=Ap(i,e,E,v,n);r[f]=Vh(m,I,y,C,p)}return r}};di=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Qa(t.settings)&&(i.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new uo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Ua:e=this.InterpolantFactoryMethodSmooth;break;case qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Rt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Qa(this.settings)&&(ZA(this.settings.inTangents,t),ZA(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Qa(this.settings)&&(jA(this.settings.inTangents,t),jA(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&ff(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],A=t[o+1];if(c!==A&&(o!==1||c!==t[0]))if(n)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let I=e[h+f];if(I!==e[u+f]||I!==e[d+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Qa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Wa;Bn=class extends di{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=_r;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;fo=class extends di{constructor(t,e,i,n){super(t,e,i,n)}};fo.prototype.ValueTypeName="color";po=class extends di{constructor(t,e,i,n){super(t,e,i,n)}};po.prototype.ValueTypeName="number";go=class extends vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let A=c+o;c!==A;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends di{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;Mn=class extends di{constructor(t,e,i){super(t,e,i)}};Mn.prototype.ValueTypeName="string";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=_r;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;mo=class extends di{constructor(t,e,i,n){super(t,e,i,n)}};mo.prototype.ValueTypeName="vector";il={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&($A(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!$A(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};Io=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(A){o++,r===!1&&n.onStart!==void 0&&n.onStart(A,a,o),r=!0},this.itemEnd=function(A){a++,n.onProgress!==void 0&&n.onProgress(A,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(A){n.onError!==void 0&&n.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),l?l(A):A},this.setURLModifier=function(A){return l=A,this},this.addHandler=function(A,h){return c.push(A,h),this},this.removeHandler=function(A){let h=c.indexOf(A);return h!==-1&&c.splice(h,2),this},this.getHandler=function(A){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],f=c[h+1];if(d.global&&(d.lastIndex=0),d.test(A))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kh=new Io,jn=class{constructor(t){this.manager=t!==void 0?t:Kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jn.DEFAULT_MATERIAL_NAME="__DEFAULT";en={},nl=class extends Error{constructor(t,e){super(t),this.response=e}},$n=class extends jn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=il.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(en[t]!==void 0){en[t].push({onLoad:e,onProgress:i,onError:n});return}en[t]=[],en[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Rt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let A=en[t],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,f=d!==0,I=0,p=new ReadableStream({start(g){E();function E(){h.read().then(({done:y,value:x})=>{if(y)g.close();else{I+=x.byteLength;let v=new ProgressEvent("progress",{lengthComputable:f,loaded:I,total:d});for(let C=0,m=A.length;C<m;C++){let _=A[C];_.onProgress&&_.onProgress(v)}g.enqueue(x),E()}},y=>{g.error(y)})}}});return new Response(p)}else throw new nl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(A=>new DOMParser().parseFromString(A,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(f=>d.decode(f))}}}).then(c=>{il.add(`file:${t}`,c);let A=en[t];delete en[t];for(let h=0,u=A.length;h<u;h++){let d=A[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let A=en[t];if(A===void 0)throw this.manager.itemError(t),c;delete en[t];for(let h=0,u=A.length;h<u;h++){let d=A[h];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Na=new L,Fa=new Je,ki=new L,ts=class extends Li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Na,Fa,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Fa,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Na,Fa,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Fa,ki.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},In=new L,th=new pt,eh=new pt,qe=class extends ts{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,th,eh),e.subVectors(eh,th)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ks=class extends ts{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=A*this.view.offsetY,l=o-A*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ni=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Kr=class extends wr{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Ss=-90,ws=1,Sn=class extends Li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new qe(Ss,ws,t,e);n.layers=this.layers,this.add(n);let r=new qe(Ss,ws,t,e);r.layers=this.layers,this.add(r);let a=new qe(Ss,ws,t,e);a.layers=this.layers,this.add(a);let o=new qe(Ss,ws,t,e);o.layers=this.layers,this.add(o);let l=new qe(Ss,ws,t,e);l.layers=this.layers,this.add(l);let c=new qe(Ss,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,A]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let I=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=I,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(h,u,d),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Eo=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Rl="\\[\\]\\.:\\/",hp=new RegExp("["+Rl+"]","g"),Dl="[^"+Rl+"]",up="[^"+Rl.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",Dl),fp=/(WCOD+)?/.source.replace("WCOD",up),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),mp=new RegExp("^"+dp+fp+pp+gp+"$"),Ip=["material","materials","bones","map"],La=["__proto__","constructor","prototype"],sl=class{constructor(t,e,i){let n=i||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},de=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(t){let e=mp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Ip.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(La.includes(i)||La.includes(e.objectIndex)||La.includes(n)||La.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===c){c=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=sl;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];qE=new Float32Array(1),rl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function du(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Bp(s){let t=new WeakMap;function e(l,c){let A=l.array,h=l.usage,u=A.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,A,h),l.onUploadCallback();let f;if(A instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)f=s.HALF_FLOAT;else if(A instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(A instanceof Int16Array)f=s.SHORT;else if(A instanceof Uint32Array)f=s.UNSIGNED_INT;else if(A instanceof Int32Array)f=s.INT;else if(A instanceof Int8Array)f=s.BYTE;else if(A instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:d,type:f,bytesPerElement:A.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,A){let h=c.array,u=c.updateRanges;if(s.bindBuffer(A,l),u.length===0)s.bufferSubData(A,0,h);else{u.sort(n);let d=0;for(let f=1;f<u.length;f++){let I=u[d],p=u[f];p.start<=I.start+I.count+1?I.count=Math.max(I.count,p.start+p.count-I.start):(++d,u[d]=p)}u.length=d+1;for(let f=0,I=u.length;f<I;f++){let p=u[f];s.bufferSubData(A,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let A=t.get(l);if(A===void 0)t.set(l,e(l,c));else if(A.version<l.version){if(A.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,l,c),A.version=l.version}}return{get:r,remove:a,update:o}}function Yo(s,t,e){return new hs(s,{minFilter:De,generateMipmaps:t,type:ye,colorSpace:sn,depthBuffer:e})}function sr(s,t,e){return new ui({name:s,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:He,blending:es,depthTest:!1,depthWrite:!1})}function Yh(s){return sr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wh(s){return sr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function o0(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function l0(s,t,e,i,n,r){let a=new qt(0),o=n===!0?0:1,l,c,A=null,h=0,u=null,d=new WeakMap,f=null;function I(v){let C=v.isScene===!0?v.background:null;if(C&&C.isTexture){let m=C.mapping;(m===Ki||m===bn||m===qr||m===Jr)&&v.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=p(v):C=t.get(C)}return C}function p(v){let C=v.background,m=d.get(v);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(v,m));let _=v.backgroundBlurriness;if(m.texture!==C||m.version!==C.pmremVersion||m.blurriness!==_){let S=C.image;if(!(S&&(C.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;f===null&&(f=new Ul(s)),m.renderTarget=f.fromTexture(C,_,m.renderTarget),m.texture!==C&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),C.addEventListener("dispose",m.onTextureDispose),m.texture=C),m.version=C.pmremVersion,m.blurriness=_}return m.renderTarget.texture}function g(v){let C=!1,m=I(v);m===null?y(a,o):m&&m.isColor&&(y(m,1),C=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function E(v,C){let m=I(C);m&&m.isCubeTexture?(c===void 0&&(c=new Pt(new vi(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:As(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,S,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(C.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fu),c.material.toneMapped=Wt.getTransfer(m.colorSpace)!==ne,(A!==m||h!==m.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,A=m,h=m.version,u=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Pt(new on(2,2),new ui({name:"BackgroundMaterial",uniforms:As(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(m.colorSpace)!==ne,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(A!==m||h!==m.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,A=m,h=m.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function y(v,C){v.getRGB(zo,Tl(s)),e.buffers.color.setClear(zo.r,zo.g,zo.b,C,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(v,C=1){a.set(v),o=C,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,y(a,o)},render:g,addToRenderList:E,dispose:x}}function A0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(b,D,T,Q,F){let k=!1,U=h(b,Q,T,D);r!==U&&(r=U,c(r.object)),k=d(b,Q,T,F),k&&f(b,Q,T,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(b,D,T,Q),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function A(b){return s.deleteVertexArray(b)}function h(b,D,T,Q){let F=Q.wireframe===!0,k=i[D.id];k===void 0&&(k={},i[D.id]=k);let U=b.isInstancedMesh===!0?b.id:0,H=k[U];H===void 0&&(H={},k[U]=H);let G=H[T.id];G===void 0&&(G={},H[T.id]=G);let Y=G[F];return Y===void 0&&(Y=u(l()),G[F]=Y),Y}function u(b){let D=[],T=[],Q=[];for(let F=0;F<e;F++)D[F]=0,T[F]=0,Q[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:T,attributeDivisors:Q,object:b,attributes:{},index:null}}function d(b,D,T,Q){let F=r.attributes,k=D.attributes,U=0,H=T.getAttributes();for(let G in H)if(H[G].location>=0){let Z=F[G],nt=k[G];if(nt===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),Z===void 0||Z.attribute!==nt||nt&&Z.data!==nt.data)return!0;U++}return r.attributesNum!==U||r.index!==Q}function f(b,D,T,Q){let F={},k=D.attributes,U=0,H=T.getAttributes();for(let G in H)if(H[G].location>=0){let Z=k[G];Z===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor));let nt={};nt.attribute=Z,Z&&Z.data&&(nt.data=Z.data),F[G]=nt,U++}r.attributes=F,r.attributesNum=U,r.index=Q}function I(){let b=r.newAttributes;for(let D=0,T=b.length;D<T;D++)b[D]=0}function p(b){g(b,0)}function g(b,D){let T=r.newAttributes,Q=r.enabledAttributes,F=r.attributeDivisors;T[b]=1,Q[b]===0&&(s.enableVertexAttribArray(b),Q[b]=1),F[b]!==D&&(s.vertexAttribDivisor(b,D),F[b]=D)}function E(){let b=r.newAttributes,D=r.enabledAttributes;for(let T=0,Q=D.length;T<Q;T++)D[T]!==b[T]&&(s.disableVertexAttribArray(T),D[T]=0)}function y(b,D,T,Q,F,k,U){U===!0?s.vertexAttribIPointer(b,D,T,F,k):s.vertexAttribPointer(b,D,T,Q,F,k)}function x(b,D,T,Q){I();let F=Q.attributes,k=T.getAttributes(),U=D.defaultAttributeValues;for(let H in k){let G=k[H];if(G.location>=0){let Y=F[H];if(Y===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),Y!==void 0){let Z=Y.normalized,nt=Y.itemSize,Ct=t.get(Y);if(Ct===void 0)continue;let q=Ct.buffer,rt=Ct.type,Et=Ct.bytesPerElement,Tt=rt===s.INT||rt===s.UNSIGNED_INT||Y.gpuType===_o;if(Y.isInterleavedBufferAttribute){let mt=Y.data,Gt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Me=Y.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Dt=0;Dt<G.locationSize;Dt++)g(G.location+Dt,mt.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Dt=0;Dt<G.locationSize;Dt++)p(G.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Dt=0;Dt<G.locationSize;Dt++)y(G.location+Dt,nt/G.locationSize,rt,Z,Gt*Et,(Me+nt/G.locationSize*Dt)*Et,Tt)}else{if(Y.isInstancedBufferAttribute){for(let mt=0;mt<G.locationSize;mt++)g(G.location+mt,Y.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let mt=0;mt<G.locationSize;mt++)p(G.location+mt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let mt=0;mt<G.locationSize;mt++)y(G.location+mt,nt/G.locationSize,rt,Z,nt*Et,nt/G.locationSize*mt*Et,Tt)}}else if(U!==void 0){let Z=U[H];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(G.location,Z);break;case 3:s.vertexAttrib3fv(G.location,Z);break;case 4:s.vertexAttrib4fv(G.location,Z);break;default:s.vertexAttrib1fv(G.location,Z)}}}}E()}function v(){S();for(let b in i){let D=i[b];for(let T in D){let Q=D[T];for(let F in Q){let k=Q[F];for(let U in k)A(k[U].object),delete k[U];delete Q[F]}}delete i[b]}}function C(b){if(i[b.id]===void 0)return;let D=i[b.id];for(let T in D){let Q=D[T];for(let F in Q){let k=Q[F];for(let U in k)A(k[U].object),delete k[U];delete Q[F]}}delete i[b.id]}function m(b){for(let D in i){let T=i[D];for(let Q in T){let F=T[Q];if(F[b.id]===void 0)continue;let k=F[b.id];for(let U in k)A(k[U].object),delete k[U];delete F[b.id]}}}function _(b){for(let D in i){let T=i[D],Q=b.isInstancedMesh===!0?b.id:0,F=T[Q];if(F!==void 0){for(let k in F){let U=F[k];for(let H in U)A(U[H].object),delete U[H];delete F[k]}delete T[Q],Object.keys(T).length===0&&delete i[D]}}}function S(){B(),a=!0,r!==n&&(r=n,c(r.object))}function B(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:S,resetDefaultState:B,dispose:v,releaseStatesOfGeometry:C,releaseStatesOfObject:_,releaseStatesOfProgram:m,initAttributes:I,enableAttribute:p,disableUnusedAttributes:E}}function h0(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,A){A!==0&&(s.drawArraysInstanced(i,l,c,A),e.update(c,i,A))}function o(l,c,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,A);let u=0;for(let d=0;d<A;d++)u+=c[d];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function u0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(m){return!(m!==Be&&i.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let _=m===ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Mt&&m!==xe&&!_&&i.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",A=l(c);A!==c&&(Rt("WebGLRenderer:",c,"not supported, using",A,"instead."),c=A);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:I,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:x,maxSamples:v,samples:C}}function d0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ni,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=A(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,I=h.clipIntersection,p=h.clipShadows,g=s.get(h);if(!n||f===null||f.length===0||r&&!p)r?A(null):c();else{let E=r?0:i,y=E*4,x=g.clippingState||null;l.value=x,x=A(f,u,y,d);for(let v=0;v!==y;++v)x[v]=e[v];g.clippingState=x,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function A(h,u,d,f){let I=h!==null?h.length:0,p=null;if(I!==0){if(p=l.value,f!==!0||p===null){let g=d+I*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,x=d;y!==I;++y,x+=4)a.copy(h[y]).applyMatrix4(E,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=I,t.numIntersection=0,p}}function E0(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pu}u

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
	`)}function C0(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gu}},`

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
	`)}function _0(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p0}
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
	`)}function x0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===qr||d===Jr)if(t.has(u)){let f=t.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let I=new hs(f.height);return I.fromEquirectangularTexture(s,u),t.set(u,I),u.addEventListener("dispose",c),o(I.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,f=d===qr||d===Jr,I=d===Ki||d===bn;if(f||I){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Wo(s)),p=f?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let E=u.image;return f&&E&&E.height>0||I&&E&&l(E)?(i===null&&(i=new Wo(s)),p=f?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",A),p.texture):null}}}return u}function o(u,d){return d===qr?u.mapping=Ki:d===Jr&&(u.mapping=bn),u}function l(u){let d=0,f=6;for(let I=0;I<f;I++)u[I]!==void 0&&d++;return d===f}function c(u){let d=u.target;d.removeEventListener("dispose",c);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function A(u){let d=u.target;d.removeEventListener("dispose",A);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function y0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Hi("WebGLRenderer: "+i+" extension not supported."),n}}}function v0(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let I=r.get(f);I&&(t.remove(I),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,I){return n[I.id]!==void 0||(I.addEventListener("dispose",o),n[I.id]=new WeakRef(I),a.register(I,I.id,I),e.memory.geometries++),I}function A(f){let I=f.attributes;for(let p in I)t.update(I[p],s.ARRAY_BUFFER)}function h(f){let I=f.index,p=f.attributes.position,g=0;if(p===void 0)return;let E=I!==null?I.count:p.count-1,y=p.count>=65535?Us:Ls,x=new y(Math.ceil(E/3)*6,1),v=x.array;if(I!==null){let m=I.array;g=I.version;for(let _=0,S=0;_<E;_+=3){let B=m[_+0],b=m[_+1],D=m[_+2];v[S++]=B,v[S++]=b,v[S++]=b,v[S++]=D,v[S++]=D,v[S++]=B}}else{g=p.version;for(let m=0,_=0;m<E;m+=3){let S=m+0,B=m+1,b=m+2;v[_++]=S,v[_++]=B,v[_++]=B,v[_++]=b,v[_++]=b,v[_++]=S}}x.version=g;let C=r.get(f);C&&t.remove(C),r.set(f,x)}function u(f){let I=r.get(f);if(I){let p=f.index;p!==null&&I.version<p.version&&h(f)}else h(f);return r.get(f)}function d(){for(let f in n){let I=n[f].deref();I!==void 0&&l(I)}}return{get:c,update:A,getWireframeAttribute:u,dispose:d}}function B0(s,t,e){let i;function n(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){s.drawElements(i,u,r,h*a),e.update(u,i,1)}function c(h,u,d){d!==0&&(s.drawElementsInstanced(i,u,r,h*a,d),e.update(u,i,d))}function A(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,d);let I=0;for(let p=0;p<d;p++)I+=u[p];e.update(I,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=A}function M0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function S0(s,t,e){let i=new WeakMap,n=new zt;function r(a,o,l){let c=a.morphTargetInfluences,A=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=A!==void 0?A.length:0,u=i.get(o);if(u===void 0||u.count!==h){let S=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,I=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],y=0;d===!0&&(y=1),f===!0&&(y=2),I===!0&&(y=3);let x=o.attributes.position.count*y,v=1;x>t.maxTextureSize&&(v=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let C=new Float32Array(x*v*4*h),m=new Br(C,x,v,h);m.type=xe,m.needsUpdate=!0;let _=y*4;for(let B=0;B<h;B++){let b=p[B],D=g[B],T=E[B],Q=x*v*4*B;for(let F=0;F<b.count;F++){let k=F*_;d===!0&&(n.fromBufferAttribute(b,F),C[Q+k+0]=n.x,C[Q+k+1]=n.y,C[Q+k+2]=n.z,C[Q+k+3]=0),f===!0&&(n.fromBufferAttribute(D,F),C[Q+k+4]=n.x,C[Q+k+5]=n.y,C[Q+k+6]=n.z,C[Q+k+7]=0),I===!0&&(n.fromBufferAttribute(T,F),C[Q+k+8]=n.x,C[Q+k+9]=n.y,C[Q+k+10]=n.z,C[Q+k+11]=T.itemSize===4?n.w:1)}}u={count:h,texture:m,size:new pt(x,v)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let I=0;I<c.length;I++)d+=c[I];let f=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function w0(s,t,e,i,n){let r=new WeakMap;function a(c){let A=n.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==A&&(t.update(u),r.set(u,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==A&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,A))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==A&&(d.update(),r.set(d,A))}return u}function o(){r=new WeakMap}function l(c){let A=c.target;A.removeEventListener("dispose",l),i.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:a,dispose:o}}function T0(s,t,e,i,n,r){let a=new Pe(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,A=new se;A.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new jt([0,2,0,0,2,0],2));let h=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pt(A,h),d=new ks(-1,1,1,-1,0,1),f=null,I=null,p=!1,g,E=null,y=[],x=!1,v=performance.now();this.setSize=function(C,m){a.setSize(C,m),o!==null&&o.setSize(C,m),l!==null&&l.setSize(C,m);for(let _=0;_<y.length;_++){let S=y[_];S.setSize&&S.setSize(C,m)}},this.setEffects=function(C){y=C,x=y.length>0&&y[0].isRenderPass===!0;let m=a.width,_=a.height;y.length>0&&o===null&&(o=new Pe(m,_,{type:ye,depthBuffer:!1,stencilBuffer:!1}),l=new Pe(m,_,{type:ye,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&y.some(B=>B.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new yi(m,_),r===!0&&(c.format=Yi,c.type=ns)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let B=0;B<y.length;B++){let b=y[B];b.setSize&&b.setSize(m,_),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(C,m){if(p||C.toneMapping===Bi&&y.length===0)return!1;if(E=m,m!==null){let _=m.width,S=m.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return x===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=Bi,!0},this.hasRenderPass=function(){return x},this.end=function(C){C.toneMapping=g,p=!0;let m=performance.now(),_=(m-v)/1e3;v=m;let S=a,B=o;for(let b=0;b<y.length;b++){let D=y[b];D.enabled!==!1&&(D.render(C,B,S,_),D.needsSwap!==!1&&(S=B,B=B===o?l:o))}if(f!==C.outputColorSpace||I!==C.toneMapping){f=C.outputColorSpace,I=C.toneMapping,h.defines={},Wt.getTransfer(f)===ne&&(h.defines.SRGB_TRANSFER="");let b=b0[I];b&&(h.defines[b]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,C.setRenderTarget(E),C.render(u,d),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),A.dispose(),h.dispose()}}function rr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Xh[n];if(r===void 0&&(r=new Float32Array(n),Xh[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Qe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Jo(s,t){let e=Zh[t];e===void 0&&(e=new Int32Array(t),Zh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function R0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function D0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function N0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function F0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Qe(e,i))return;tu.set(i),s.uniformMatrix2fv(this.addr,!1,tu),Ne(e,i)}}function L0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Qe(e,i))return;$h.set(i),s.uniformMatrix3fv(this.addr,!1,$h),Ne(e,i)}}function U0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Qe(e,i))return;jh.set(i),s.uniformMatrix4fv(this.addr,!1,jh),Ne(e,i)}}function P0(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function O0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function G0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function k0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function H0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function V0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function K0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function Xo(s){return s.version===0&&(s.compareFunction=Sl,s.needsUpdate=!0),s}function Y0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Xo(Iu):r=mu,e.setTexture2D(t||r,n)}function W0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||_u,n)}function q0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Xo(Eu):r=xu,e.setTextureCube(t||r,n)}function J0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Cu,n)}function X0(s){switch(s){case 5126:return R0;case 35664:return D0;case 35665:return Q0;case 35666:return N0;case 35674:return F0;case 35675:return L0;case 35676:return U0;case 5124:case 35670:return P0;case 35667:case 35671:return O0;case 35668:case 35672:return G0;case 35669:case 35673:return k0;case 5125:return H0;case 36294:return z0;case 36295:return V0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return J0}}function Z0(s,t){s.uniform1fv(this.addr,t)}function j0(s,t){let e=rr(t,this.size,2);s.uniform2fv(this.addr,e)}function $0(s,t){let e=rr(t,this.size,3);s.uniform3fv(this.addr,e)}function tI(s,t){let e=rr(t,this.size,4);s.uniform4fv(this.addr,e)}function eI(s,t){let e=rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function iI(s,t){let e=rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function nI(s,t){let e=rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function sI(s,t){s.uniform1iv(this.addr,t)}function rI(s,t){s.uniform2iv(this.addr,t)}function aI(s,t){s.uniform3iv(this.addr,t)}function oI(s,t){s.uniform4iv(this.addr,t)}function cI(s,t){s.uniform1uiv(this.addr,t)}function lI(s,t){s.uniform2uiv(this.addr,t)}function AI(s,t){s.uniform3uiv(this.addr,t)}function hI(s,t){s.uniform4uiv(this.addr,t)}function uI(s,t,e){let i=this.cache,n=t.length,r=Jo(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Xo(Iu):a=mu;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function dI(s,t,e){let i=this.cache,n=t.length,r=Jo(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||_u,r[a])}function fI(s,t,e){let i=this.cache,n=t.length,r=Jo(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Xo(Eu):a=xu;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function pI(s,t,e){let i=this.cache,n=t.length,r=Jo(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Cu,r[a])}function gI(s){switch(s){case 5126:return Z0;case 35664:return j0;case 35665:return $0;case 35666:return tI;case 35674:return eI;case 35675:return iI;case 35676:return nI;case 5124:case 35670:return sI;case 35667:case 35671:return rI;case 35668:case 35672:return aI;case 35669:case 35673:return oI;case 5125:return cI;case 36294:return lI;case 36295:return AI;case 36296:return hI;case 35678:case 36198:case 36298:case 36306:case 35682:return uI;case 35679:case 36299:case 36307:return dI;case 35680:case 36300:case 36308:case 36293:return fI;case 36289:case 36303:case 36311:case 36292:return pI}}function eu(s,t){s.seq.push(t),s.map[t.id]=t}function mI(s,t,e){let i=s.name,n=i.length;for(Fl.lastIndex=0;;){let r=Fl.exec(i),a=Fl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){eu(e,c===void 0?new Pl(o,s,t):new Ol(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Gl(o),eu(e,h)),e=h}}}function iu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function CI(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function _I(s){Wt._getMatrix(nu,Wt.workingColorSpace,s);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(s)){case Ds:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function su(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+CI(s.getShaderSource(t),o)}else return r}function xI(s,t){let e=_I(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function vI(s,t){let e=yI[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function BI(){Wt.getLuminanceCoefficients(Vo);let s=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MI(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function SI(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function wI(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ta(s){return s!==""}function ru(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function au(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function kl(s){return s.replace(bI,TI)}function TI(s,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kl(e)}function ou(s){return s.replace(RI,DI)}function DI(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function cu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function NI(s){return QI[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function LI(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":FI[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function PI(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":UI[s.combine]||"ENVMAP_BLENDING_NONE"}function OI(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=NI(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=LI(e),h=PI(e),u=MI(e),d=SI(r),f=n.createProgram(),I,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(I=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ta).join(`
`),I.length>0&&(I+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(I=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+A:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?vI("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,xI("linearToOutputTexel",e.outputColorSpace),BI(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),a=kl(a),a=ru(a,e),a=au(a,e),o=kl(o),o=ru(o,e),o=au(o,e),a=ou(a),o=ou(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,I=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,p=["#define varying in",e.glslVersion===ir?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ir?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=g+I+a,y=g+p+o,x=iu(n,n.VERTEX_SHADER,E),v=iu(n,n.FRAGMENT_SHADER,y);n.attachShader(f,x),n.attachShader(f,v),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function C(B){if(s.debug.checkShaderErrors){let b=n.getProgramInfoLog(f)||"",D=n.getShaderInfoLog(x)||"",T=n.getShaderInfoLog(v)||"",Q=b.trim(),F=D.trim(),k=T.trim(),U=!0,H=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,x,v);else{let G=su(n,x,"vertex"),Y=su(n,v,"fragment");Ft("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Q+`
`+G+`
`+Y)}else Q!==""?Rt("WebGLProgram: Program Info Log:",Q):(F===""||k==="")&&(H=!1);H&&(B.diagnostics={runnable:U,programLog:Q,vertexShader:{log:F,prefix:I},fragmentShader:{log:k,prefix:p}})}n.deleteShader(x),n.deleteShader(v),m=new nr(n,f),_=wI(n,f)}let m;this.getUniforms=function(){return m===void 0&&C(this),m};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(f,II)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=EI++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=x,this.fragmentShader=v,this}function kI(s){return s===Xe||s===cs||s===ls}function HI(s,t,e,i,n,r){let a=new Mr,o=new Hl,l=new Set,c=[],A=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function f(m,_,S,B,b,D){let T=B.fog,Q=b.geometry,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?B.environment:null,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,U=t.get(m.envMap||F,k),H=u[m.type],G=i.precision;m.precision!==null&&(G=i.getMaxPrecision(m.precision),G!==m.precision&&Rt("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let Y=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Z=Y!==void 0?Y.length:0,nt=0;Q.morphAttributes.position!==void 0&&(nt=1),Q.morphAttributes.normal!==void 0&&(nt=2),Q.morphAttributes.color!==void 0&&(nt=3);let Ct,q,rt,Et;if(H){let ft=qi[H];Ct=ft.vertexShader,q=ft.fragmentShader}else{Ct=m.vertexShader,q=m.fragmentShader;let ft=o.getVertexShaderStage(m),Ht=o.getFragmentShaderStage(m);o.update(m,ft,Ht),rt=ft.id,Et=Ht.id}let Tt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),Gt=b.isInstancedMesh===!0,Me=b.isBatchedMesh===!0,Dt=!!m.map,oe=!!m.matcap,fe=!!U,Jt=fe&&U.isPMREMTexture===!0,Ge=!!m.aoMap,Ce=!!m.lightMap,fi=!!m.bumpMap&&m.wireframe===!1,pe=!!m.normalMap,Si=!!m.displacementMap,ke=!!m.emissiveMap,ai=!!m.metalnessMap,pi=!!m.roughnessMap,gi=m.anisotropy>0,O=m.clearcoat>0,mi=m.diffuseRoughness>0,ge=m.dispersion>0,me=m.retroreflectivity>0,ct=m.iridescence>0,Te=m.sheen>0,Qt=m.transmission>0,Ot=gi&&!!m.anisotropyMap,R=O&&!!m.clearcoatMap,M=O&&!!m.clearcoatNormalMap,z=O&&!!m.clearcoatRoughnessMap,tt=mi&&!!m.diffuseRoughnessMap,$=ct&&!!m.iridescenceMap,at=ct&&!!m.iridescenceThicknessMap,lt=Te&&!!m.sheenColorMap,X=Te&&!!m.sheenRoughnessMap,j=!!m.specularMap,ot=!!m.specularColorMap,_t=!!m.specularIntensityMap,N=Qt&&!!m.transmissionMap,J=Qt&&!!m.thicknessMap,et=!!m.gradientMap,st=!!m.alphaMap,ut=m.alphaTest>0,dt=!!m.alphaHash,Nt=!!m.extensions,it=Bi;m.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(it=s.toneMapping);let kt=Jt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Bt={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:Ct,fragmentShader:q,defines:m.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:Me,batchingColor:Me&&b._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&b.instanceColor!==null,instancingMorph:Gt&&b.morphTexture!==null,outputColorSpace:Tt===null?s.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Dt,matcap:oe,envMap:fe,envMapMode:fe&&U.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?kt.length-1:null,envMapSize:Jt?kt[0].width:null,aoMap:Ge,lightMap:Ce,bumpMap:fi,normalMap:pe,displacementMap:Si,emissiveMap:ke,normalMapObjectSpace:pe&&m.normalMapType===Bh,normalMapTangentSpace:pe&&m.normalMapType===Bl,packedNormalMap:pe&&m.normalMapType===Bl&&kI(m.normalMap.format),metalnessMap:ai,roughnessMap:pi,anisotropy:gi,anisotropyMap:Ot,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:mi,diffuseRoughnessMap:tt,dispersion:ge,retroreflection:me,iridescence:ct,iridescenceMap:$,iridescenceThicknessMap:at,sheen:Te,sheenColorMap:lt,sheenRoughnessMap:X,specularMap:j,specularColorMap:ot,specularIntensityMap:_t,transmission:Qt,transmissionMap:N,thicknessMap:J,gradientMap:et,opaque:m.transparent===!1&&m.blending===zs&&m.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:dt,combine:m.combine,mapUv:Dt&&d(m.map.channel),aoMapUv:Ge&&d(m.aoMap.channel),lightMapUv:Ce&&d(m.lightMap.channel),bumpMapUv:fi&&d(m.bumpMap.channel),normalMapUv:pe&&d(m.normalMap.channel),displacementMapUv:Si&&d(m.displacementMap.channel),emissiveMapUv:ke&&d(m.emissiveMap.channel),metalnessMapUv:ai&&d(m.metalnessMap.channel),roughnessMapUv:pi&&d(m.roughnessMap.channel),anisotropyMapUv:Ot&&d(m.anisotropyMap.channel),clearcoatMapUv:R&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(m.sheenRoughnessMap.channel),specularMapUv:j&&d(m.specularMap.channel),specularColorMapUv:ot&&d(m.specularColorMap.channel),specularIntensityMapUv:_t&&d(m.specularIntensityMap.channel),transmissionMapUv:N&&d(m.transmissionMap.channel),thicknessMapUv:J&&d(m.thicknessMap.channel),alphaMapUv:st&&d(m.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(pe||gi),vertexNormals:!!Q.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!Q.attributes.uv&&(Dt||st),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||Q.attributes.normal===void 0&&pe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:mt,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:nt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Dt&&m.map.isVideoTexture===!0&&Wt.getTransfer(m.map.colorSpace)===ne,decodeVideoTextureEmissive:ke&&m.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(m.emissiveMap.colorSpace)===ne,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ae,flipSided:m.side===He,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Nt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&m.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function I(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let S in m.defines)_.push(S),_.push(m.defines[S]);return m.isRawShaderMaterial===!1&&(p(_,m),g(_,m)),_.push(m.customProgramCacheKey),_.join()}function p(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapPMREM),m.push(_.envMapMaxLod),m.push(_.envMapSize),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.diffuseRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.numSunLights),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numSunLightShadows),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbeGrids),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)}function g(m,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function E(m){let _=u[m.type],S;if(_){let B=qi[_];S=zh.clone(B.uniforms)}else S=m.uniforms;return S}function y(m,_){let S=A.get(_);return S!==void 0?++S.usedTimes:(S=new OI(s,_,m,n),c.push(S),A.set(_,S)),S}function x(m){if(--m.usedTimes===0){let _=c.indexOf(m);c[_]=c[c.length-1],c.pop(),A.delete(m.cacheKey),m.destroy()}}function v(m){o.remove(m)}function C(){o.dispose()}return{getParameters:f,getProgramCacheKey:I,getUniforms:E,acquireProgram:y,releaseProgram:x,releaseShaderCache:v,programs:c,dispose:C}}function zI(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function VI(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function lu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Au(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,f,I,p,g){let E=s[t];return E===void 0?(E={id:u.id,object:u,geometry:d,material:f,materialVariant:a(u),groupOrder:I,renderOrder:u.renderOrder,z:p,group:g},s[t]=E):(E.id=u.id,E.object=u,E.geometry=d,E.material=f,E.materialVariant=a(u),E.groupOrder=I,E.renderOrder=u.renderOrder,E.z=p,E.group=g),t++,E}function l(u,d,f,I,p,g,E){E.reversedDepth===!0&&(p=-p);let y=o(u,d,f,I,p,g);f.transmission>0?i.push(y):f.transparent===!0?n.push(y):e.push(y)}function c(u,d,f,I,p,g){let E=o(u,d,f,I,p,g);f.transmission>0?i.unshift(E):f.transparent===!0?n.unshift(E):e.unshift(E)}function A(u,d){e.length>1&&e.sort(u||VI),i.length>1&&i.sort(d||lu),n.length>1&&n.sort(d||lu)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:h,sort:A}}function KI(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Au,s.set(i,[a])):n>=r.length?(a=new Au,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function YI(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new qt};break;case"SpotLight":e={position:new L,direction:new L,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function WI(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function JI(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function XI(s){let t=new YI,e=WI(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new L,r=new te,a=new te;function o(c){let A=0,h=0,u=0,d=0,f=0,I=0,p=0,g=0,E=0,y=0,x=0,v=0,C=0,m=0,_=0,S=0;c.sort(JI);for(let b=0,D=c.length;b<D;b++){let T=c[b],Q=T.color,F=T.intensity,k=T.distance,U=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Xe?U=T.shadow.map.texture:U=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)A+=Q.r*F,h+=Q.g*F,u+=Q.b*F;else if(T.isSunLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,Y=e.get(T);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[f]=Y,i.sunShadowMap[f]=U;let Z=G.getViewportCount();for(let nt=0;nt<Z;nt++)i.sunShadowMatrix[I+nt]=G.getMatrix(nt),i.sunShadowCascade[I+nt]=G._cascadeData[nt];I+=Z,f++}i.sun[d]=H,d++}else if(T.isDirectionalLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,Y=e.get(T);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=T.shadow.matrix,v++}i.directional[p]=H,p++}else if(T.isSpotLight){let H=t.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(Q).multiplyScalar(F),H.distance=k,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,i.spot[E]=H;let G=T.shadow;if(T.map&&(i.spotLightMap[_]=T.map,_++,G.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[E]=G.matrix,T.castShadow){let Y=e.get(T);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[E]=Y,i.spotShadowMap[E]=U,m++}E++}else if(T.isRectAreaLight){let H=t.get(T);H.color.copy(Q).multiplyScalar(F),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),i.rectArea[y]=H,y++}else if(T.isPointLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let G=T.shadow,Y=e.get(T);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=T.shadow.matrix,C++}i.point[g]=H,g++}else if(T.isHemisphereLight){let H=t.get(T);H.skyColor.copy(T.color).multiplyScalar(F),H.groundColor.copy(T.groundColor).multiplyScalar(F),i.hemi[x]=H,x++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=h,i.ambient[2]=u;let B=i.hash;(B.sunLength!==d||B.directionalLength!==p||B.pointLength!==g||B.spotLength!==E||B.rectAreaLength!==y||B.hemiLength!==x||B.numSunShadows!==f||B.numDirectionalShadows!==v||B.numPointShadows!==C||B.numSpotShadows!==m||B.numSpotMaps!==_)&&(i.sun.length=d,i.directional.length=p,i.spot.length=E,i.rectArea.length=y,i.point.length=g,i.hemi.length=x,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=I,i.sunShadowCascade.length=I,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,B.sunLength=d,B.directionalLength=p,B.pointLength=g,B.spotLength=E,B.rectAreaLength=y,B.hemiLength=x,B.numSunShadows=f,B.numDirectionalShadows=v,B.numPointShadows=C,B.numSpotShadows=m,B.numSpotMaps=_,i.version=qI++)}function l(c,A){let h=0,u=0,d=0,f=0,I=0,p=0,g=A.matrixWorldInverse;for(let E=0,y=c.length;E<y;E++){let x=c[E];if(x.isSunLight){let v=i.sun[h];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),h++}else if(x.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),u++}else if(x.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let v=i.rectArea[I];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),I++}else if(x.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function hu(s){let t=new XI(s),e=[],i=[],n=[];function r(h){A.camera=h,e.length=0,i.length=0,n.length=0}function a(h){h.isLightProbeGrid?n.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),n.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let A={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ZI(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new hu(s),t.set(n,[o])):r>=a.length?(o=new hu(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function iE(s,t,e){let i=new an,n=new pt,r=new pt,a=new zt,o=new oo,l=new co,c={},A=e.maxTextureSize,h={[wn]:He,[He]:wn,[ae]:ae},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:jI,fragmentShader:$I}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let f=new se;f.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new Pt(f,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let g=this.type;this.render=function(C,m,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===sh&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let S=s.getRenderTarget(),B=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),D=s.state;D.setBlending(es),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let T=g!==this.type;T&&m.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(F=>F.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,F=C.length;Q<F;Q++){let k=C[Q],U=k.shadow;if(U===void 0){Rt("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let H=U.getFrameExtents();n.multiply(H),r.copy(U.mapSize),(n.x>A||n.y>A)&&(n.x>A&&(r.x=Math.floor(A/H.x),n.x=r.x*H.x,U.mapSize.x=r.x),n.y>A&&(r.y=Math.floor(A/H.y),n.y=r.y*H.y,U.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||T===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Hs){if(k.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Pe(n.x,n.y,{format:Xe,type:ye,minFilter:ee,magFilter:ee,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new yi(n.x,n.y,xe),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=zi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=re,U.map.depthTexture.magFilter=re}else k.isPointLight?(U.map=new hs(n.x),U.map.depthTexture=new Qr(n.x,si)):(U.map=new Pe(n.x,n.y),U.map.depthTexture=new yi(n.x,n.y,si)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=zi,this.type===Yr?(U.map.depthTexture.compareFunction=G?Ml:Zr,U.map.depthTexture.minFilter=ee,U.map.depthTexture.magFilter=ee):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=re,U.map.depthTexture.magFilter=re);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,_);let Z=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let nt=0;nt<Y;nt++){let Ct=U.getCamera(nt);if(k.isPointLight){let q=U.camera,rt=U.matrix,Et=k.distance||q.far;Et!==q.far&&(q.far=Et,q.updateProjectionMatrix()),$r.setFromMatrixPosition(k.matrixWorld),q.position.copy($r),Ll.copy(q.position),Ll.add(tE[nt]),q.up.copy(eE[nt]),q.lookAt(Ll),q.updateMatrixWorld(),rt.makeTranslation(-$r.x,-$r.y,-$r.z),uu.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(uu,q.coordinateSystem,q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)s.setRenderTarget(U.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(U.map),s.clear());let q=U.getViewport(nt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(a)}i=U.getFrustum(nt),x(m,_,Ct,k,Z,this.type)}U.isPointLightShadow!==!0&&this.type===Hs&&E(U,_),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(S,B,b)};function E(C,m){let _=t.update(I);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new Pe(n.x,n.y,{format:Xe,type:ye}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(m,null,_,u,I,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(m,null,_,d,I,null)}function y(C,m,_,S){let B=null,b=_.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(b!==void 0)B=b;else if(B=_.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let D=B.uuid,T=m.uuid,Q=c[D];Q===void 0&&(Q={},c[D]=Q);let F=Q[T];F===void 0&&(F=B.clone(),Q[T]=F,m.addEventListener("dispose",v)),B=F}if(B.visible=m.visible,B.wireframe=m.wireframe,S===Hs?B.side=m.shadowSide!==null?m.shadowSide:m.side:B.side=m.shadowSide!==null?m.shadowSide:h[m.side],B.alphaMap=m.alphaMap,B.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,B.map=m.map,B.clipShadows=m.clipShadows,B.clippingPlanes=m.clippingPlanes,B.clipIntersection=m.clipIntersection,B.displacementMap=m.displacementMap,B.displacementScale=m.displacementScale,B.displacementBias=m.displacementBias,B.wireframeLinewidth=m.wireframeLinewidth,B.linewidth=m.linewidth,_.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let D=s.properties.get(B);D.light=_}return B}function x(C,m,_,S,B,b){if(C.visible===!1)return;if(C.layers.test(B)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Hs)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,C.matrixWorld);let Q=t.update(C),F=C.material;if(Array.isArray(F)){let k=Q.groups;for(let U=0,H=k.length;U<H;U++){let G=k[U],Y=F[G.materialIndex];if(Y&&Y.visible){let Z=y(C,Y,S,b);C.onBeforeShadow(s,C,m,_,Q,Z,G),s.renderBufferDirect(_,null,Q,Z,C,G),C.onAfterShadow(s,C,m,_,Q,Z,G)}}}else if(F.visible){let k=y(C,F,S,b);C.onBeforeShadow(s,C,m,_,Q,k,null),s.renderBufferDirect(_,null,Q,k,C,null),C.onAfterShadow(s,C,m,_,Q,k,null)}}let T=C.children;for(let Q=0,F=T.length;Q<F;Q++)x(T[Q],m,_,S,B,b)}function v(C){C.target.removeEventListener("dispose",v);for(let _ in c){let S=c[_],B=C.target.uuid;B in S&&(S[B].dispose(),delete S[B])}}}function nE(s,t){function e(){let N=!1,J=new zt,et=null,st=new zt(0,0,0,0);return{setMask:function(ut){et!==ut&&!N&&(s.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){N=ut},setClear:function(ut,dt,Nt,it,kt){kt===!0&&(ut*=it,dt*=it,Nt*=it),J.set(ut,dt,Nt,it),st.equals(J)===!1&&(s.clearColor(ut,dt,Nt,it),st.copy(J))},reset:function(){N=!1,et=null,st.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,et=null,st=null,ut=null;return{setReversed:function(dt){if(J!==dt){let Nt=t.get("EXT_clip_control");dt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),J=dt;let it=ut;ut=null,this.setClear(it)}},getReversed:function(){return J},setTest:function(dt){dt?mt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(dt){et!==dt&&!N&&(s.depthMask(dt),et=dt)},setFunc:function(dt){if(J&&(dt=Fh[dt]),st!==dt){switch(dt){case Oa:s.depthFunc(s.NEVER);break;case Ga:s.depthFunc(s.ALWAYS);break;case ka:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case Ha:s.depthFunc(s.EQUAL);break;case za:s.depthFunc(s.GEQUAL);break;case Va:s.depthFunc(s.GREATER);break;case Ka:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=dt}},setLocked:function(dt){N=dt},setClear:function(dt){ut!==dt&&(ut=dt,J&&(dt=1-dt),s.clearDepth(dt))},reset:function(){N=!1,et=null,st=null,ut=null,J=!1}}}function n(){let N=!1,J=null,et=null,st=null,ut=null,dt=null,Nt=null,it=null,kt=null;return{setTest:function(Bt){N||(Bt?mt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Bt){J!==Bt&&!N&&(s.stencilMask(Bt),J=Bt)},setFunc:function(Bt,ft,Ht){(et!==Bt||st!==ft||ut!==Ht)&&(s.stencilFunc(Bt,ft,Ht),et=Bt,st=ft,ut=Ht)},setOp:function(Bt,ft,Ht){(dt!==Bt||Nt!==ft||it!==Ht)&&(s.stencilOp(Bt,ft,Ht),dt=Bt,Nt=ft,it=Ht)},setLocked:function(Bt){N=Bt},setClear:function(Bt){kt!==Bt&&(s.clearStencil(Bt),kt=Bt)},reset:function(){N=!1,J=null,et=null,st=null,ut=null,dt=null,Nt=null,it=null,kt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,A={},h={},u={},d=new WeakMap,f=[],I=null,p=!1,g=null,E=null,y=null,x=null,v=null,C=null,m=null,_=new qt(0,0,0),S=0,B=!1,b=null,D=null,T=null,Q=null,F=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=H>=2);let Y=null,Z={},nt=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),q=new zt().fromArray(nt),rt=new zt().fromArray(Ct);function Et(N,J,et,st){let ut=new Uint8Array(4),dt=s.createTexture();s.bindTexture(N,dt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<et;Nt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(J+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return dt}let Tt={};Tt[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(Rs),pe(!1),Si(al),mt(s.CULL_FACE),Ce(es);function mt(N){A[N]!==!0&&(s.enable(N),A[N]=!0)}function Gt(N){A[N]!==!1&&(s.disable(N),A[N]=!1)}function Me(N,J){return N===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===J&&u[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),u[s.DRAW_FRAMEBUFFER]=J,u[s.READ_FRAMEBUFFER]=J,!0):u[N]===J?!1:(s.bindFramebuffer(N,J),u[N]=J,!0)}function Dt(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),u[N]||null}function oe(N,J){let et=f,st=!1;if(N){et=d.get(J),et===void 0&&(et=[],d.set(J,et));let ut=N.textures;if(et.length!==ut.length||et[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Nt=ut.length;dt<Nt;dt++)et[dt]=s.COLOR_ATTACHMENT0+dt;et.length=ut.length,st=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,st=!0);st&&s.drawBuffers(et)}function fe(N){return I!==N?(s.useProgram(N),I=N,!0):!1}let Jt={[is]:s.FUNC_ADD,[rh]:s.FUNC_SUBTRACT,[ah]:s.FUNC_REVERSE_SUBTRACT};Jt[oh]=s.MIN,Jt[ch]=s.MAX;let Ge={[lh]:s.ZERO,[Wr]:s.ONE,[Ah]:s.SRC_COLOR,[Al]:s.SRC_ALPHA,[gh]:s.SRC_ALPHA_SATURATE,[fh]:s.DST_COLOR,[uh]:s.DST_ALPHA,[hh]:s.ONE_MINUS_SRC_COLOR,[hl]:s.ONE_MINUS_SRC_ALPHA,[ph]:s.ONE_MINUS_DST_COLOR,[dh]:s.ONE_MINUS_DST_ALPHA,[mh]:s.CONSTANT_COLOR,[Ih]:s.ONE_MINUS_CONSTANT_COLOR,[Eh]:s.CONSTANT_ALPHA,[Ch]:s.ONE_MINUS_CONSTANT_ALPHA};function Ce(N,J,et,st,ut,dt,Nt,it,kt,Bt){if(N===es){p===!0&&(Gt(s.BLEND),p=!1);return}if(p===!1&&(mt(s.BLEND),p=!0),N!==Co){if(N!==g||Bt!==B){if((E!==is||v!==is)&&(s.blendEquation(s.FUNC_ADD),E=is,v=is),Bt)switch(N){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ol:s.blendFunc(s.ONE,s.ONE);break;case cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ll:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ft("WebGLState: Invalid blending: ",N);break}else switch(N){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ol:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case cl:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ll:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",N);break}y=null,x=null,C=null,m=null,_.set(0,0,0),S=0,g=N,B=Bt}return}ut=ut||J,dt=dt||et,Nt=Nt||st,(J!==E||ut!==v)&&(s.blendEquationSeparate(Jt[J],Jt[ut]),E=J,v=ut),(et!==y||st!==x||dt!==C||Nt!==m)&&(s.blendFuncSeparate(Ge[et],Ge[st],Ge[dt],Ge[Nt]),y=et,x=st,C=dt,m=Nt),(it.equals(_)===!1||kt!==S)&&(s.blendColor(it.r,it.g,it.b,kt),_.copy(it),S=kt),g=N,B=!1}function fi(N,J){N.side===ae?Gt(s.CULL_FACE):mt(s.CULL_FACE);let et=N.side===He;J&&(et=!et),pe(et),N.blending===zs&&N.transparent===!1?Ce(es):Ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let st=N.stencilWrite;o.setTest(st),st&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ai(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){b!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),b=N)}function Si(N){N!==ih?(mt(s.CULL_FACE),N!==D&&(N===al?s.cullFace(s.BACK):N===nh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),D=N}function ke(N){N!==T&&(U&&s.lineWidth(N),T=N)}function ai(N,J,et){N?(mt(s.POLYGON_OFFSET_FILL),(Q!==J||F!==et)&&(Q=J,F=et,a.getReversed()&&(J=-J,et=-et),s.polygonOffset(J,et))):Gt(s.POLYGON_OFFSET_FILL)}function pi(N){N?mt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function gi(N){N===void 0&&(N=s.TEXTURE0+k-1),Y!==N&&(s.activeTexture(N),Y=N)}function O(N,J,et){et===void 0&&(Y===null?et=s.TEXTURE0+k-1:et=Y);let st=Z[et];st===void 0&&(st={type:void 0,texture:void 0},Z[et]=st),(st.type!==N||st.texture!==J)&&(Y!==et&&(s.activeTexture(et),Y=et),s.bindTexture(N,J||Tt[N]),st.type=N,st.texture=J)}function mi(){let N=Z[Y];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ge(){try{s.compressedTexImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function me(){try{s.compressedTexImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function ct(){try{s.texSubImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Te(){try{s.texSubImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Qt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Ot(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function R(){try{s.texStorage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function M(){try{s.texStorage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function z(){try{s.texImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function tt(){try{s.texImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function $(N){return h[N]!==void 0?h[N]:s.getParameter(N)}function at(N,J){h[N]!==J&&(s.pixelStorei(N,J),h[N]=J)}function lt(N){q.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function X(N){rt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),rt.copy(N))}function j(N,J){let et=c.get(J);et===void 0&&(et=new WeakMap,c.set(J,et));let st=et.get(N);st===void 0&&(st=s.getUniformBlockIndex(J,N.name),s.uniformBlockBinding(J,st,st),et.set(N,st))}function ot(N,J,et){let ut=c.get(J).get(N);l[ut]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,ut,et),l[ut]=et)}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),A={},h={},Y=null,Z={},u={},l={},d=new WeakMap,f=[],I=null,p=!1,g=null,E=null,y=null,x=null,v=null,C=null,m=null,_=new qt(0,0,0),S=0,B=!1,b=null,D=null,T=null,Q=null,F=null,q.set(0,0,s.canvas.width,s.canvas.height),rt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Gt,bindFramebuffer:Me,getBoundFramebuffer:Dt,drawBuffers:oe,useProgram:fe,setBlending:Ce,setMaterial:fi,setFlipSided:pe,setCullFace:Si,setLineWidth:ke,setPolygonOffset:ai,setScissorTest:pi,activeTexture:gi,bindTexture:O,unbindTexture:mi,compressedTexImage2D:ge,compressedTexImage3D:me,texImage2D:z,texImage3D:tt,pixelStorei:at,getParameter:$,updateUBOMapping:j,uniformBlockBinding:ot,texStorage2D:R,texStorage3D:M,texSubImage2D:ct,texSubImage3D:Te,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Ot,scissor:lt,viewport:X,reset:_t}}function sE(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,A=new WeakMap,h=new Set,u,d=new WeakMap,f=new Set,I=new FinalizationRegistry(R=>f.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):yr("canvas")}function E(R,M,z){let tt=1,$=Ot(R);if(($.width>z||$.height>z)&&(tt=z/Math.max($.width,$.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let at=Math.floor(tt*$.width),lt=Math.floor(tt*$.height);u===void 0&&(u=g(at,lt));let X=M?g(at,lt):u;return X.width=at,X.height=lt,X.getContext("2d").drawImage(R,0,0,at,lt),Rt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+at+"x"+lt+")."),X}else return"data"in R&&Rt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function y(R){return R.type===xe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(R,M,z,tt,$,at=!1){if(R!==null){if(s[R]!==void 0)return s[R];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=M;if(M===s.RED&&(z===s.FLOAT&&(X=s.R32F),z===s.HALF_FLOAT&&(X=s.R16F),z===s.UNSIGNED_BYTE&&(X=s.R8),z===s.UNSIGNED_SHORT&&lt&&(X=lt.R16_EXT),z===s.SHORT&&lt&&(X=lt.R16_SNORM_EXT)),M===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.R8UI),z===s.UNSIGNED_SHORT&&(X=s.R16UI),z===s.UNSIGNED_INT&&(X=s.R32UI),z===s.BYTE&&(X=s.R8I),z===s.SHORT&&(X=s.R16I),z===s.INT&&(X=s.R32I)),M===s.RG&&(z===s.FLOAT&&(X=s.RG32F),z===s.HALF_FLOAT&&(X=s.RG16F),z===s.UNSIGNED_BYTE&&(X=s.RG8),z===s.UNSIGNED_SHORT&&lt&&(X=lt.RG16_EXT),z===s.SHORT&&lt&&(X=lt.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RG8UI),z===s.UNSIGNED_SHORT&&(X=s.RG16UI),z===s.UNSIGNED_INT&&(X=s.RG32UI),z===s.BYTE&&(X=s.RG8I),z===s.SHORT&&(X=s.RG16I),z===s.INT&&(X=s.RG32I)),M===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RGB8UI),z===s.UNSIGNED_SHORT&&(X=s.RGB16UI),z===s.UNSIGNED_INT&&(X=s.RGB32UI),z===s.BYTE&&(X=s.RGB8I),z===s.SHORT&&(X=s.RGB16I),z===s.INT&&(X=s.RGB32I)),M===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),z===s.UNSIGNED_INT&&(X=s.RGBA32UI),z===s.BYTE&&(X=s.RGBA8I),z===s.SHORT&&(X=s.RGBA16I),z===s.INT&&(X=s.RGBA32I)),M===s.RGB&&(z===s.UNSIGNED_SHORT&&lt&&(X=lt.RGB16_EXT),z===s.SHORT&&lt&&(X=lt.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),M===s.RGBA){let j=at?Ds:Wt.getTransfer($);z===s.FLOAT&&(X=s.RGBA32F),z===s.HALF_FLOAT&&(X=s.RGBA16F),z===s.UNSIGNED_BYTE&&(X=j===ne?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&lt&&(X=lt.RGBA16_EXT),z===s.SHORT&&lt&&(X=lt.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function m(R,M){let z;return R?M===null||M===si||M===ns?z=s.DEPTH24_STENCIL8:M===xe?z=s.DEPTH32F_STENCIL8:M===cn&&(z=s.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===si||M===ns?z=s.DEPTH_COMPONENT24:M===xe?z=s.DEPTH_COMPONENT32F:M===cn&&(z=s.DEPTH_COMPONENT16),z}function _(R,M){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==re&&R.minFilter!==ee?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function S(R){let M=new WeakRef(R);i.get(R).__ref=M,f.add(M),I.register(R,M,M)}function B(R){let M=i.get(R).__ref;M!==void 0&&(f.delete(M),I.unregister(M))}function b(R){T(R.target)}function D(R){Q(R.target)}function T(R){R.removeEventListener("dispose",b),B(R),k(R),R.isVideoTexture&&A.delete(R),R.isHTMLTexture&&h.delete(R)}function Q(R){R.removeEventListener("dispose",D),B(R),H(R)}function F(){for(let R of f){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?Q(M):T(M))}f.clear(),h.clear()}function k(R){let M=i.get(R);if(M.__webglInit===void 0)return;let z=R.source,tt=d.get(z);if(tt){let $=tt[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&U(R),Object.keys(tt).length===0&&d.delete(z)}i.remove(R)}function U(R){let M=i.get(R);s.deleteTexture(M.__webglTexture);let z=R.source,tt=d.get(z);delete tt[M.__cacheKey],a.memory.textures--}function H(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&T(z),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let at=0;at<M.__webglFramebuffer[$].length;at++)s.deleteFramebuffer(M.__webglFramebuffer[$][at]);else s.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)s.deleteFramebuffer(M.__webglFramebuffer[$]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let tt=R.textures;for(let $=0,at=tt.length;$<at;$++){let lt=i.get(tt[$]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(tt[$])}i.remove(R)}let G=0;function Y(){G=0}function Z(){return G}function nt(R){G=R}function Ct(){let R=G;return R>=n.maxTextures&&Rt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,R}function q(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function rt(R,M){let z=i.get(R);if(R.isVideoTexture&&Te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let tt=R.image;if(tt===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(z,R,M);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+M)}function Et(R,M){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ce(z,R,M);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+M)}function Tt(R,M){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ce(z,R,M);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+M)}function mt(R,M){let z=i.get(R);if(R.version>0&&z.__version!==R.version){fi(z,R,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+M)}let Gt={[Ci]:s.REPEAT,[li]:s.CLAMP_TO_EDGE,[Ya]:s.MIRRORED_REPEAT},Me={[re]:s.NEAREST,[Vs]:s.NEAREST_MIPMAP_NEAREST,[_l]:s.NEAREST_MIPMAP_LINEAR,[ee]:s.LINEAR,[yh]:s.LINEAR_MIPMAP_NEAREST,[De]:s.LINEAR_MIPMAP_LINEAR},Dt={[Sh]:s.NEVER,[Sl]:s.ALWAYS,[wh]:s.LESS,[Zr]:s.LEQUAL,[bh]:s.EQUAL,[Ml]:s.GEQUAL,[Th]:s.GREATER,[Rh]:s.NOTEQUAL};function oe(R,M){let z=M.magFilter,tt=M.minFilter;if(M.type===xe&&M.format!==zi&&M.format!==Yi&&t.has("OES_texture_float_linear")===!1&&((z!==re||tt!==re&&tt!==Vs)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=re,tt=tt!==re&&tt!==ee&&M.mipmaps.length>0?Vs:re),s.texParameteri(R,s.TEXTURE_WRAP_S,Gt[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Gt[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Gt[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Me[z]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Me[tt]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Dt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===re||M.minFilter!==_l&&M.minFilter!==De||M.type===xe&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function fe(R,M){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",b),S(M));let tt=M.source,$=d.get(tt);$===void 0&&($={},d.set(tt,$));let at=q(M);if(at!==R.__cacheKey){$[at]===void 0&&($[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),$[at].usedTimes++;let lt=$[R.__cacheKey];lt!==void 0&&($[R.__cacheKey].usedTimes--,lt.usedTimes===0&&U(M)),R.__cacheKey=at,R.__webglTexture=$[at].texture}return z}function Jt(R,M,z){return Math.floor(Math.floor(R/z)/M)}function Ge(R,M,z,tt){let at=R.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,z,tt,M.data);else{at.sort((_t,N)=>_t.start-N.start);let lt=0;for(let _t=1;_t<at.length;_t++){let N=at[lt],J=at[_t],et=N.start+N.count,st=Jt(J.start,M.width,4),ut=Jt(N.start,M.width,4);J.start<=et+1&&st===ut&&Jt(J.start+J.count-1,M.width,4)===st?N.count=Math.max(N.count,J.start+J.count-N.start):(++lt,at[lt]=J)}at.length=lt+1;let X=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let _t=0,N=at.length;_t<N;_t++){let J=at[_t],et=Math.floor(J.start/4),st=Math.ceil(J.count/4),ut=et%M.width,dt=Math.floor(et/M.width),Nt=st,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(s.TEXTURE_2D,0,ut,dt,Nt,it,z,tt,M.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,X),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function Ce(R,M,z){let tt=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=s.TEXTURE_3D);let $=fe(R,M),at=M.source;e.bindTexture(tt,R.__webglTexture,s.TEXTURE0+z);let lt=i.get(at);if(at.version!==lt.__version||$===!0){if(e.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=Wt.getPrimaries(Wt.workingColorSpace),kt=M.colorSpace===ti?null:Wt.getPrimaries(M.colorSpace),Bt=M.colorSpace===ti||it===kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let j=E(M.image,!1,n.maxTextureSize);j=Qt(M,j);let ot=r.convert(M.format,M.colorSpace),_t=r.convert(M.type),N=C(M.internalFormat,ot,_t,M.normalized,M.colorSpace,M.isVideoTexture);oe(tt,M);let J,et=M.mipmaps,st=M.isVideoTexture!==!0,ut=lt.__version===void 0||$===!0,dt=at.dataReady,Nt=_(M,j);if(M.isDepthTexture)N=m(M.format===Yi,M.type),ut&&(st?e.texStorage2D(s.TEXTURE_2D,1,N,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,N,j.width,j.height,0,ot,_t,null));else if(M.isDataTexture)if(et.length>0){st&&ut&&e.texStorage2D(s.TEXTURE_2D,Nt,N,et[0].width,et[0].height);for(let it=0,kt=et.length;it<kt;it++)J=et[it],st?dt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,J.width,J.height,ot,_t,J.data):e.texImage2D(s.TEXTURE_2D,it,N,J.width,J.height,0,ot,_t,J.data);M.generateMipmaps=!1}else st?(ut&&e.texStorage2D(s.TEXTURE_2D,Nt,N,j.width,j.height),dt&&Ge(M,j,ot,_t)):e.texImage2D(s.TEXTURE_2D,0,N,j.width,j.height,0,ot,_t,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){st&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Nt,N,et[0].width,et[0].height,j.depth);for(let it=0,kt=et.length;it<kt;it++)if(J=et[it],M.format!==Be)if(ot!==null)if(st){if(dt)if(M.layerUpdates.size>0){let Bt=Ql(J.width,J.height,M.format,M.type);for(let ft of M.layerUpdates){let Ht=J.data.subarray(ft*Bt/J.data.BYTES_PER_ELEMENT,(ft+1)*Bt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,ft,J.width,J.height,1,ot,Ht)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,j.depth,ot,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,N,J.width,J.height,j.depth,0,J.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,j.depth,ot,_t,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,N,J.width,J.height,j.depth,0,ot,_t,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{st&&ut&&e.texStorage2D(s.TEXTURE_2D,Nt,N,et[0].width,et[0].height);for(let it=0,kt=et.length;it<kt;it++)J=et[it],M.format!==Be?ot!==null?st?dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,J.width,J.height,ot,J.data):e.compressedTexImage2D(s.TEXTURE_2D,it,N,J.width,J.height,0,J.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,J.width,J.height,ot,_t,J.data):e.texImage2D(s.TEXTURE_2D,it,N,J.width,J.height,0,ot,_t,J.data)}else if(M.isDataArrayTexture)if(st){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Nt,N,j.width,j.height,j.depth),dt)if(M.layerUpdates.size>0){let it=Ql(j.width,j.height,M.format,M.type);for(let kt of M.layerUpdates){let Bt=j.data.subarray(kt*it/j.data.BYTES_PER_ELEMENT,(kt+1)*it/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,kt,j.width,j.height,1,ot,_t,Bt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ot,_t,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,ot,_t,j.data);else if(M.isData3DTexture)st?(ut&&e.texStorage3D(s.TEXTURE_3D,Nt,N,j.width,j.height,j.depth),dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ot,_t,j.data)):e.texImage3D(s.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,ot,_t,j.data);else if(M.isFramebufferTexture){if(ut)if(st)e.texStorage2D(s.TEXTURE_2D,Nt,N,j.width,j.height);else{let it=j.width,kt=j.height;for(let Bt=0;Bt<Nt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,N,it,kt,0,ot,_t,null),it>>=1,kt>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==it){it.appendChild(j),h.add(M),it.onpaint=Ht=>{let Se=Ht.changedElements;for(let wi of h)Se.includes(wi.image)&&(wi.needsUpdate=!0)},it.requestPaint();return}let kt;try{kt=it.getElementImageDefaultSize(j)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;it.requestPaint();return}let Bt=Math.ceil(kt.width),ft=Math.ceil(kt.height);if(Bt===0||ft===0)return;(ut||R.__width!==Bt||R.__height!==ft)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Bt,ft,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Bt,R.__height=ft),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:Bt,height:ft}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ut){let it=Ot(et[0]);e.texStorage2D(s.TEXTURE_2D,Nt,N,it.width,it.height)}for(let it=0,kt=et.length;it<kt;it++)J=et[it],st?dt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ot,_t,J):e.texImage2D(s.TEXTURE_2D,it,N,ot,_t,J);M.generateMipmaps=!1}else if(st){if(ut){let it=Ot(j);e.texStorage2D(s.TEXTURE_2D,Nt,N,it.width,it.height)}dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,_t,j)}else e.texImage2D(s.TEXTURE_2D,0,N,ot,_t,j);y(M)&&M.mipmapsAutoUpdate===!0&&x(tt),lt.__version=at.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function fi(R,M,z){if(M.image.length!==6)return;let tt=fe(R,M),$=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);let at=i.get($);if($.version!==at.__version||tt===!0){e.activeTexture(s.TEXTURE0+z);let lt=Wt.getPrimaries(Wt.workingColorSpace),X=M.colorSpace===ti?null:Wt.getPrimaries(M.colorSpace),j=M.colorSpace===ti||lt===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ot=M.isCompressedTexture||M.image[0].isCompressedTexture,_t=M.image[0]&&M.image[0].isDataTexture,N=[];for(let ft=0;ft<6;ft++)!ot&&!_t?N[ft]=E(M.image[ft],!0,n.maxCubemapSize):N[ft]=_t?M.image[ft].image:M.image[ft],N[ft]=Qt(M,N[ft]);let J=N[0],et=r.convert(M.format,M.colorSpace),st=r.convert(M.type),ut=C(M.internalFormat,et,st,M.normalized,M.colorSpace),dt=M.isVideoTexture!==!0,Nt=at.__version===void 0||tt===!0,it=$.dataReady,kt=_(M,J);oe(s.TEXTURE_CUBE_MAP,M);let Bt;if(M.isDepthTexture){if(ut=m(M.format===Yi,M.type),Nt)if(dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,J.width,J.height);else for(let ft=0;ft<6;ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,J.width,J.height,0,et,st,null)}else if(ot){dt&&Nt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,ut,J.width,J.height);for(let ft=0;ft<6;ft++){Bt=N[ft].mipmaps;for(let Ht=0;Ht<Bt.length;Ht++){let Se=Bt[Ht];M.format!==Be?et!==null?dt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,Se.width,Se.height,et,Se.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,ut,Se.width,Se.height,0,Se.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,Se.width,Se.height,et,st,Se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,ut,Se.width,Se.height,0,et,st,Se.data)}}}else{if(Bt=M.mipmaps,dt&&Nt){Bt.length>0&&kt++;let ft=Ot(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,ut,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(_t){dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,N[ft].width,N[ft].height,et,st,N[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,N[ft].width,N[ft].height,0,et,st,N[ft].data);for(let Ht=0;Ht<Bt.length;Ht++){let wi=Bt[Ht].image[ft].image;dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,wi.width,wi.height,et,st,wi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,ut,wi.width,wi.height,0,et,st,wi.data)}}else{dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,et,st,N[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,et,st,N[ft]);for(let Ht=0;Ht<Bt.length;Ht++){let Se=Bt[Ht];dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,et,st,Se.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,ut,et,st,Se.image[ft])}}}y(M)&&M.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),at.__version=$.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function pe(R,M,z,tt,$,at){let lt=r.convert(z.format,z.colorSpace),X=r.convert(z.type),j=C(z.internalFormat,lt,X,z.normalized,z.colorSpace),ot=i.get(M),_t=i.get(z);if(_t.__renderTarget=M,!ot.__hasExternalTextures){let N=Math.max(1,M.width>>at),J=Math.max(1,M.height>>at);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,at,j,N,J,M.depth,0,lt,X,null):e.texImage2D($,at,j,N,J,0,lt,X,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,$,_t.__webglTexture,0,me(M)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,$,_t.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Si(R,M,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){let tt=M.depthTexture,$=tt&&tt.isDepthTexture?tt.type:null,at=m(M.stencilBuffer,$),lt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(M),at,M.width,M.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(M),at,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,at,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,R)}else{let tt=M.textures;for(let $=0;$<tt.length;$++){let at=tt[$],lt=r.convert(at.format,at.colorSpace),X=r.convert(at.type),j=C(at.internalFormat,lt,X,at.normalized,at.colorSpace);ct(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(M),j,M.width,M.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(M),j,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,j,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(R,M,z){let tt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(M.depthTexture);$.__renderTarget=M;let at=tt?M.depthTexture.image[0]:M.depthTexture.image;(!$.__webglTexture||at.width!==M.width||at.height!==M.height)&&(at.width=M.width,at.height=M.height,M.depthTexture.needsUpdate=!0),tt?mt(M.depthTexture,0):rt(M.depthTexture,0);let lt=$.__webglTexture,X=me(M),j=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,ot=M.depthTexture.format===Yi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===zi)ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,j,lt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,ot,j,lt,0);else if(M.depthTexture.format===Yi)ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,j,lt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,ot,j,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ai(R){let M=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),tt){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,tt.removeEventListener("dispose",$)};tt.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=tt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)ke(M.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?ke(M.__webglFramebuffer[0],R,0):ke(M.__webglFramebuffer,R,0);else if(z){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]===void 0)M.__webglDepthbuffer[tt]=s.createRenderbuffer(),Si(M.__webglDepthbuffer[tt],R,!1);else{let $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,at)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Si(M.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pi(R,M,z){let tt=i.get(R);M!==void 0&&pe(tt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&ai(R)}function gi(R){let M=R.texture,z=i.get(R),tt=i.get(M);R.addEventListener("dispose",D),S(R);let $=R.textures,at=R.isWebGLCubeRenderTarget===!0,lt=$.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=M.version,a.memory.textures++),at){z.__webglFramebuffer=[];for(let X=0;X<6;X++)if(M.mipmaps.length>0){z.__webglFramebuffer[X]=[];for(let j=0;j<M.mipmaps.length;j++)z.__webglFramebuffer[X][j]=s.createFramebuffer()}else z.__webglFramebuffer[X]=s.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let X=0;X<M.mipmaps.length;X++)z.__webglFramebuffer[X]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(lt)for(let X=0,j=$.length;X<j;X++){let ot=i.get($[X]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let X=0;X<$.length;X++){let j=$[X];z.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[X]);let ot=r.convert(j.format,j.colorSpace),_t=r.convert(j.type),N=C(j.internalFormat,ot,_t,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),J=me(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,N,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,z.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Si(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),oe(s.TEXTURE_CUBE_MAP,M);for(let X=0;X<6;X++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)pe(z.__webglFramebuffer[X][j],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,j);else pe(z.__webglFramebuffer[X],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);y(M)?x(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let X=0,j=$.length;X<j;X++){let ot=$[X],_t=i.get(ot),N=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,_t.__webglTexture),oe(N,ot),pe(z.__webglFramebuffer,R,ot,s.COLOR_ATTACHMENT0+X,N,0),y(ot)&&x(N)}e.unbindTexture()}else{let X=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(X=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,tt.__webglTexture),oe(X,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)pe(z.__webglFramebuffer[j],R,M,s.COLOR_ATTACHMENT0,X,j);else pe(z.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,X,0);y(M)?x(X):M.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ai(R)}function O(R){let M=R.textures;for(let z=0,tt=M.length;z<tt;z++){let $=M[z];if(y($)&&$.mipmapsAutoUpdate===!0){let at=v(R),lt=i.get($).__webglTexture;e.bindTexture(at,lt),x(at),e.unbindTexture()}}}let mi=[];function ge(R){if(R.samples>0){if(ct(R)===!1){let M=R.textures,z=R.width,tt=R.height,$=s.COLOR_BUFFER_BIT,at=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=i.get(R),X=M.length>1;if(X)for(let ot=0;ot<M.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ot=0;ot<M.length;ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[ot]);let _t=i.get(M[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_t,0)}s.blitFramebuffer(0,0,z,tt,0,0,z,tt,$,s.NEAREST),l===!0&&(mi.length=0,mi.push(s.COLOR_ATTACHMENT0+ot),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&mi.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,mi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let ot=0;ot<M.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,lt.__webglColorRenderbuffer[ot]);let _t=i.get(M[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,_t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function me(R){return Math.min(n.maxSamples,R.samples)}function ct(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Te(R){let M=a.render.frame;A.get(R)!==M&&(A.set(R,M),R.update())}function Qt(R,M){let z=R.colorSpace,tt=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==sn&&z!==ti&&(Wt.getTransfer(z)===ne?(tt!==Be||$!==Mt)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",z)),M}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=Y,this.getTextureUnits=Z,this.setTextureUnits=nt,this.setTexture2D=rt,this.setTexture2DArray=Et,this.setTexture3D=Tt,this.setTextureCube=mt,this.rebindTextures=pi,this.setupRenderTarget=gi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ai,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ct,this.dispose=F}function rE(s,t){function e(i,n=ti){let r,a=Wt.getTransfer(n);if(i===Mt)return s.UNSIGNED_BYTE;if(i===xo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===yo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ks)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ys)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===xl)return s.BYTE;if(i===yl)return s.SHORT;if(i===cn)return s.UNSIGNED_SHORT;if(i===_o)return s.INT;if(i===si)return s.UNSIGNED_INT;if(i===xe)return s.FLOAT;if(i===ye)return s.HALF_FLOAT;if(i===vl)return s.ALPHA;if(i===ss)return s.RGB;if(i===Be)return s.RGBA;if(i===zi)return s.DEPTH_COMPONENT;if(i===Yi)return s.DEPTH_STENCIL;if(i===ri)return s.RED;if(i===vo)return s.RED_INTEGER;if(i===Xe)return s.RG;if(i===Bo)return s.RG_INTEGER;if(i===Mo)return s.RGBA_INTEGER;if(i===Tn||i===ln||i===Xr||i===An)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ln)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===An)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ln)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===An)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ws||i===So||i===Rn||i===rs)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ws)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rn)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qs||i===as||i===os||i===Js||i===Xs||i===cs||i===Zs)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qs||i===as)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===os)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Js)return r.COMPRESSED_R11_EAC;if(i===Xs)return r.COMPRESSED_SIGNED_R11_EAC;if(i===cs)return r.COMPRESSED_RG11_EAC;if(i===Zs)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hn||i===wo||i===bo||i===To||i===Dn||i===Ro||i===Do||i===Qo||i===No||i===Fo||i===Lo||i===Uo||i===Po||i===Oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hn)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===To)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dn)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ro)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Do)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===No)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qn||i===Go||i===js)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Qn)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===js)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$s||i===tr||i===ls||i===er)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$s)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ls)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===er)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function lE(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Tl(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,E,y,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),A(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),f(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),I(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,E,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===He&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===He&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let E=t.get(g),y=E.envMap,x=E.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(cE.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(yu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,E,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*E,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function A(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,E){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===He&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,g){g.matcap&&(p.matcap.value=g.matcap)}function I(p,g){let E=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function AE(s,t,e,i){let n={},r={};function a(E,y){let x=y.program;i.uniformBlockBinding(E,x,n[E.id])}function o(E,y){let x=n[E.id];x===void 0&&(f(E),x=l(E),n[E.id]=x,E.addEventListener("dispose",p));let v=y.program;i.updateUBOMapping(E,v);let C=t.render.frame;r[E.id]!==C&&(c(E),r[E.id]=C)}function l(E){let y=s.createBuffer(),x=E.__size,v=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,x,v),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(E){let y=n[E.id],x=E.uniforms,v=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let C=0,m=x.length;C<m;C++){let _=x[C];if(Array.isArray(_))for(let S=0,B=_.length;S<B;S++)A(_[S],C,S,v);else A(_,C,0,v)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function A(E,y,x,v){if(u(E,y,x,v)===!0){let C=E.__offset,m=E.value;if(Array.isArray(m)){let _=0;for(let S=0;S<m.length;S++){let B=m[S],b=I(B,!0);h(B,E.__data,_),_+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,E.__data)}}function h(E,y,x){typeof E=="number"||typeof E=="boolean"?y[x]=E:E.isMatrix3?(y[x]=E.elements[0],y[x+1]=E.elements[1],y[x+2]=E.elements[2],y[x+3]=0,y[x+4]=E.elements[3],y[x+5]=E.elements[4],y[x+6]=E.elements[5],y[x+7]=0,y[x+8]=E.elements[6],y[x+9]=E.elements[7],y[x+10]=E.elements[8],y[x+11]=0):ArrayBuffer.isView(E)?y.set(E.subarray(0,y.length-x),x):E.toArray(y,x)}function u(E,y,x,v){let C=E.value,m=y+"_"+x;if(Array.isArray(C)){v[m]===void 0&&(v[m]=[]);let _=v[m],S=!1;for(let B=0;B<C.length;B++)d(C[B],_,B)===!0&&(S=!0);return S}return d(C,v,m)}function d(E,y,x){if(y[x]===void 0)return typeof E=="number"||typeof E=="boolean"?y[x]=E:ArrayBuffer.isView(E)?y[x]=E.slice():y[x]=E.clone(),!0;{let v=y[x];if(typeof E=="number"||typeof E=="boolean"){if(v!==E)return y[x]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(v.equals(E)===!1)return v.copy(E),!0}}return!1}function f(E){let y=E.uniforms,x=0,v=16;for(let m=0,_=y.length;m<_;m++){let S=Array.isArray(y[m])?y[m]:[y[m]];for(let B=0,b=S.length;B<b;B++){let D=S[B],T=Array.isArray(D.value)?D.value:[D.value],Q=Array.isArray(y[m])||Array.isArray(D.value),F=x;for(let U=0,H=T.length;U<H;U++){let G=T[U],Y=I(G,Q),Z=x%v,nt=Z%Y.boundary,Ct=Z+nt;x+=nt,Ct!==0&&v-Ct<Y.storage&&(x+=v-Ct),U===0&&(F=x),x+=Y.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((x-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}let C=x%v;return C>0&&(x+=v-C),E.__size=x,E.__cache={},this}function I(E,y){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=16,x.storage=48):E.isMatrix4?(x.boundary=16,x.storage=64):E.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(x.boundary=16,x.storage=E.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",E),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(E){let y=E.target;y.removeEventListener("dispose",p),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function g(){for(let E in n)s.deleteBuffer(n[E]);n={},r={}}return{bind:a,update:o,dispose:g}}function uE(){return Wi===null&&(Wi=new xi(hE,16,16,Xe,ye),Wi.name="DFG_LUT",Wi.minFilter=ee,Wi.magFilter=ee,Wi.wrapS=li,Wi.wrapT=li,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Mp,Sp,wp,bp,Tp,Rp,Dp,Qp,Np,Fp,Lp,Up,Pp,Op,Gp,kp,Hp,zp,Vp,Kp,Yp,Wp,qp,Jp,Xp,Zp,jp,$p,tg,eg,ig,ng,sg,rg,ag,og,cg,lg,Ag,hg,ug,dg,fg,pg,gg,mg,Ig,Eg,Cg,_g,xg,yg,vg,Bg,Mg,Sg,wg,bg,Tg,Rg,Dg,Qg,Ng,Fg,Lg,Ug,Pg,Og,Gg,kg,Hg,zg,Vg,Kg,Yg,Wg,qg,Jg,Xg,Zg,jg,$g,tm,em,im,nm,sm,rm,am,om,cm,lm,Am,hm,um,dm,fm,pm,gm,mm,Im,Em,Cm,_m,xm,ym,vm,Bm,Mm,Sm,wm,bm,Tm,Rm,Dm,Qm,Nm,Fm,Lm,Um,Pm,Om,Gm,km,Hm,zm,Vm,Km,Ym,Wm,qm,Jm,Xm,Zm,jm,$m,t0,e0,i0,n0,s0,Vt,hs,Ko,r0,qh,a0,Ul,gt,qi,zo,c0,fu,Jh,f0,p0,pu,gu,g0,m0,I0,Wo,b0,mu,Iu,Eu,Cu,_u,xu,Xh,Zh,jh,$h,tu,Pl,Ol,Gl,Fl,nr,II,EI,nu,yI,Vo,bI,RI,QI,FI,UI,GI,Hl,zl,qI,jI,$I,tE,eE,uu,$r,Ll,aE,oE,Vl,Kl,cE,yu,hE,Wi,qo,ei=Ie(()=>{Nl();Nl();Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ANISOTROPY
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,vg=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform float backgroundBlurriness;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Dm=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Hm=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Jm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,jm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,i0=`uniform vec3 color;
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
}`,n0=`uniform float rotation;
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
}`,s0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Mp,alphahash_pars_fragment:Sp,alphamap_fragment:wp,alphamap_pars_fragment:bp,alphatest_fragment:Tp,alphatest_pars_fragment:Rp,aomap_fragment:Dp,aomap_pars_fragment:Qp,batching_pars_vertex:Np,batching_vertex:Fp,begin_vertex:Lp,beginnormal_vertex:Up,bsdfs:Pp,iridescence_fragment:Op,bumpmap_pars_fragment:Gp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Vp,color_fragment:Kp,color_pars_fragment:Yp,color_pars_vertex:Wp,color_vertex:qp,common:Jp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:Zp,displacementmap_vertex:jp,emissivemap_fragment:$p,emissivemap_pars_fragment:tg,colorspace_fragment:eg,colorspace_pars_fragment:ig,envmap_fragment:ng,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:mg,envmap_vertex:og,fog_vertex:cg,fog_pars_vertex:lg,fog_fragment:Ag,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:dg,lights_lambert_fragment:fg,lights_lambert_pars_fragment:pg,lights_pars_begin:gg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Eg,lights_phong_fragment:Cg,lights_phong_pars_fragment:_g,lights_physical_fragment:xg,lights_physical_pars_fragment:yg,lights_fragment_begin:vg,lights_fragment_maps:Bg,lights_fragment_end:Mg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Rg,map_fragment:Dg,map_pars_fragment:Qg,map_particle_fragment:Ng,map_particle_pars_fragment:Fg,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Pg,morphcolor_vertex:Og,morphnormal_vertex:Gg,morphtarget_pars_vertex:kg,morphtarget_vertex:Hg,normal_fragment_begin:zg,normal_fragment_maps:Vg,normal_pars_fragment:Kg,normal_pars_vertex:Yg,normal_vertex:Wg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:jg,opaque_fragment:$g,packing:tm,premultiplied_alpha_fragment:em,project_vertex:im,dithering_fragment:nm,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:cm,shadowmap_vertex:lm,shadowmask_pars_fragment:Am,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:dm,skinnormal_vertex:fm,specularmap_fragment:pm,specularmap_pars_fragment:gm,tonemapping_fragment:mm,tonemapping_pars_fragment:Im,transmission_fragment:Em,transmission_pars_fragment:Cm,uv_pars_fragment:_m,uv_pars_vertex:xm,uv_vertex:ym,worldpos_vertex:vm,background_vert:Bm,background_frag:Mm,backgroundCube_vert:Sm,backgroundCube_frag:wm,cube_vert:bm,cube_frag:Tm,depth_vert:Rm,depth_frag:Dm,distance_vert:Qm,distance_frag:Nm,equirect_vert:Fm,equirect_frag:Lm,linedashed_vert:Um,linedashed_frag:Pm,meshbasic_vert:Om,meshbasic_frag:Gm,meshlambert_vert:km,meshlambert_frag:Hm,meshmatcap_vert:zm,meshmatcap_frag:Vm,meshnormal_vert:Km,meshnormal_frag:Ym,meshphong_vert:Wm,meshphong_frag:qm,meshphysical_vert:Jm,meshphysical_frag:Xm,meshtoon_vert:Zm,meshtoon_frag:jm,points_vert:$m,points_frag:t0,shadow_vert:e0,shadow_frag:i0,sprite_vert:n0,sprite_frag:s0},hs=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new qn(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new vi(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:es});r.uniforms.tEquirect.value=e;let a=new Pt(n,r),o=e.minFilter;return e.minFilter===De&&(e.minFilter=ee),new Sn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Ko=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Sn(1,10,null),this._boxMesh=new Pt(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ki||t.mapping===bn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};r0=256,qh=256,a0=512,Ul=class{constructor(t){this._cubeMapGenerator=new Ko(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(ko(6/r),16),r0),o=Math.min(2*a,qh),l=2/o,c=2/a,A=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Yo(a,!1,!1),i.texture.minFilter=ee);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=o0());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(A*A),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*A/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Ki||t.mapping===bn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ko(n),qh),a0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};gt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},qi={basic:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ze([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ze([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ze([gt.points,gt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ze([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ze([gt.common,gt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ze([gt.sprite,gt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Ze([gt.common,gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Ze([gt.lights,gt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};qi.physical={uniforms:Ze([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};zo={r:0,b:0,g:0},c0=new te,fu=new Ut;fu.set(-1,0,0,0,1,0,0,0,1);Jh=256,f0=3,p0=20,pu=256,gu=16,g0=3,m0=new L,I0=new qt,Wo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ko(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=m0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,f=l.autoClearStencil,I=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,I===null&&(t.background=l.getClearColor(I0));let p=new Sn(i,n,A);return p.position.copy(o),p.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=f,t.background=I,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jh,ko(t))}_fromTexture(t,e){t.mapping===Ki||t.mapping===bn?this._setSize(t.image.length===0?Jh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Yo(t,!1,!1),i=Math.log2(t)-f0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E0(),this._integrationMaterial=C0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gu);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-g0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(pu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};b0={[dl]:"LINEAR_TONE_MAPPING",[fl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[gl]:"ACES_FILMIC_TONE_MAPPING",[Il]:"AGX_TONE_MAPPING",[El]:"NEUTRAL_TONE_MAPPING",[ml]:"CUSTOM_TONE_MAPPING"};mu=new Ue,Iu=new yi(1,1),Eu=new Qr(1),Cu=new Br,_u=new En,xu=new qn,Xh=[],Zh=[],jh=new Float32Array(16),$h=new Float32Array(9),tu=new Float32Array(4);Pl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=X0(e.type)}},Ol=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gI(e.type)}},Gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Fl=/(\w+)(\])?(\[|\.)?/g;nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);mI(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};II=37297,EI=0;nu=new Ut;yI={[dl]:"Linear",[fl]:"Reinhard",[pl]:"Cineon",[gl]:"ACESFilmic",[Il]:"AgX",[El]:"Neutral",[ml]:"Custom"};Vo=new L;bI=/^[ \t]*#include +<([\w\d./]+)>/gm;RI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;QI={[Yr]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};FI={[bn]:"ENVMAP_MODE_REFRACTION"};UI={[ul]:"ENVMAP_BLENDING_MULTIPLY",[_h]:"ENVMAP_BLENDING_MIX",[xh]:"ENVMAP_BLENDING_ADD"};GI=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new zl(t),e.set(t,i)),i}},zl=class{constructor(t){this.id=GI++,this.code=t,this.usedTimes=0}};qI=0;jI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$I=`uniform sampler2D shadow_pass;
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
}`,tE=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],eE=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],uu=new te,$r=new L,Ll=new L;aE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oE=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ui({vertexShader:aE,fragmentShader:oE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new on(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends Vi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,A=null,h=null,u=null,d=null,f=null,I=typeof XRWebGLBinding<"u",p=new Vl,g={},E=e.getContextAttributes(),y=null,x=null,v=[],C=[],m=new pt,_=null,S=null,B=new qe;B.viewport=new zt;let b=new qe;b.viewport=new zt;let D=[B,b],T=new Eo,Q=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=v[q];return rt===void 0&&(rt=new Fs,v[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=v[q];return rt===void 0&&(rt=new Fs,v[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=v[q];return rt===void 0&&(rt=new Fs,v[q]=rt),rt.getHandSpace()};function k(q){let rt=C.indexOf(q.inputSource);if(rt===-1)return;let Et=v[rt];Et!==void 0&&(Et.update(q.inputSource,q.frame,c||a),Et.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",H);for(let q=0;q<v.length;q++){let rt=C[q];rt!==null&&(C[q]=null,v[q].disconnect(rt))}Q=null,F=null,p.reset();for(let q in g)delete g[q];if(t.setRenderTarget(y),d=null,u=null,h=null,n=null,x=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(m.width,m.height,!1),S!==null){let q=S.camera;q.fov=S.fov,q.zoom=S.zoom,q.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&I&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",U),n.addEventListener("inputsourceschange",H),E.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(m),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Tt=null,mt=null;E.depth&&(mt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=E.stencil?Yi:zi,Tt=E.stencil?ns:si);let Gt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Gt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Pe(u.textureWidth,u.textureHeight,{format:Be,type:Mt,depthTexture:new yi(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,Et),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Pe(d.framebufferWidth,d.framebufferHeight,{format:Be,type:Mt,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ct.setContext(n),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(q){for(let rt=0;rt<q.removed.length;rt++){let Et=q.removed[rt],Tt=C.indexOf(Et);Tt>=0&&(C[Tt]=null,v[Tt].disconnect(Et))}for(let rt=0;rt<q.added.length;rt++){let Et=q.added[rt],Tt=C.indexOf(Et);if(Tt===-1){for(let Gt=0;Gt<v.length;Gt++)if(Gt>=C.length){C.push(Et),Tt=Gt;break}else if(C[Gt]===null){C[Gt]=Et,Tt=Gt;break}if(Tt===-1)break}let mt=v[Tt];mt&&mt.connect(Et)}}function G(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let rt=q.near,Et=q.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(Et=p.depthFar)),T.near=b.near=B.near=rt,T.far=b.far=B.far=Et,(Q!==T.near||F!==T.far)&&(n.updateRenderState({depthNear:T.near,depthFar:T.far}),Q=T.near,F=T.far),T.layers.mask=q.layers.mask|6,B.layers.mask=T.layers.mask&-5,b.layers.mask=T.layers.mask&-3;let Tt=q.parent,mt=T.cameras;G(T,Tt);for(let Gt=0;Gt<mt.length;Gt++)G(mt[Gt],Tt);T.projectionMatrix.copy(B.projectionMatrix),T.projectionMatrixInverse.copy(B.projectionMatrixInverse),S===null&&q.isPerspectiveCamera&&(S={camera:q,fov:q.fov,zoom:q.zoom}),Y(q,T,Tt)};function Y(q,rt,Et){Et===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(Et.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=qa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(T)},this.getCameraTexture=function(q){return g[q]};let Z=null;function nt(q,rt){if(A=rt.getViewerPose(c||a),f=rt,A!==null){let Et=A.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Tt=!1;Et.length!==T.cameras.length&&(T.cameras.length=0,Tt=!0);for(let Dt=0;Dt<Et.length;Dt++){let oe=Et[Dt],fe=null;if(d!==null)fe=d.getViewport(oe);else{let Ge=h.getViewSubImage(u,oe);fe=Ge.viewport,Dt===0&&(t.setRenderTargetTextures(x,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(x))}let Jt=D[Dt];Jt===void 0&&(Jt=new qe,Jt.layers.enable(Dt),Jt.viewport=new zt,D[Dt]=Jt),Jt.matrix.fromArray(oe.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(oe.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(fe.x,fe.y,fe.width,fe.height),Dt===0&&(T.matrix.copy(Jt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Tt===!0&&T.cameras.push(Jt)}let mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&I){h=i.getBinding();let Dt=h.getDepthInformation(Et[0]);Dt&&Dt.isValid&&Dt.texture&&p.init(Dt,n.renderState)}if(mt&&mt.includes("camera-access")&&I){t.state.unbindTexture(),h=i.getBinding();for(let Dt=0;Dt<Et.length;Dt++){let oe=Et[Dt].camera;if(oe){let fe=g[oe];fe||(fe=new Nr,g[oe]=fe);let Jt=h.getCameraImage(oe);fe.sourceTexture=Jt}}}}for(let Et=0;Et<v.length;Et++){let Tt=C[Et],mt=v[Et];Tt!==null&&mt!==void 0&&mt.update(Tt,rt,c||a)}Z&&Z(q,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),f=null}let Ct=new du;Ct.setAnimationLoop(nt),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}},cE=new te,yu=new Ut;yu.set(-1,0,0,0,1,0,0,0,1);hE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;qo=class{constructor(t={}){let{canvas:e=Dh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Mt}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let I=d,p=new Set([Mo,Bo,vo]),g=new Set([Mt,si,cn,ns,xo,yo]),E=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,C=null,m=[],_=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,b=!1,D=null,T=null,Q=null,F=null;this._outputColorSpace=be;let k=0,U=0,H=null,G=-1,Y=null,Z=new zt,nt=new zt,Ct=null,q=new qt(0),rt=0,Et=e.width,Tt=e.height,mt=1,Gt=null,Me=null,Dt=new zt(0,0,Et,Tt),oe=new zt(0,0,Et,Tt),fe=!1,Jt=new an,Ge=new ja,Ce=!1,fi=!1,pe=new te,Si=new L,ke=new zt,ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pi=!1;function gi(){return H===null?mt:1}let O=i;function mi(w,P){return e.getContext(w,P)}let ge,me,ct,Te,Qt,Ot,R,M,z,tt,$,at,lt,X,j,ot,_t,N,J,et,st,ut,dt;try{let w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),O===null){let P="webgl2";if(O=mi(P,w),O===null)throw mi(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(w){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ft("WebGLRenderer: "+w.message),w}function Nt(){ge=new y0(O),ge.init(),st=new rE(O,ge),me=new u0(O,ge,t,st),ct=new nE(O,ge),me.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),T=O.createFramebuffer(),Q=O.createFramebuffer(),F=O.createFramebuffer(),Te=new M0(O),Qt=new zI,Ot=new sE(O,ge,ct,Qt,me,st,Te),R=new x0(B),M=new Bp(O),ut=new A0(O,M),z=new v0(O,M,Te,ut),tt=new w0(O,z,M,ut,Te),N=new S0(O,me,Ot),j=new d0(Qt),$=new HI(B,R,ge,me,ut,j),at=new lE(B,Qt),lt=new KI,X=new ZI(ge),_t=new l0(B,R,ct,tt,f,l),ot=new iE(B,tt,me),dt=new AE(O,Te,me,ct),J=new h0(O,ge,Te),et=new B0(O,ge,Te),Te.programs=$.programs,B.capabilities=me,B.extensions=ge,B.properties=Qt,B.renderLists=lt,B.shadowMap=ot,B.state=ct,B.info=Te}I!==Mt&&(S=new T0(I,e.width,e.height,o,n,r));let it=new Kl(B,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(w){w===void 0||w===mt||(mt=w,this.setSize(Et,Tt,!1))},this.getSize=function(w){return w.set(Et,Tt)},this.setSize=function(w,P,W=!0){if(it.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=w,Tt=P,e.width=Math.floor(w*mt),e.height=Math.floor(P*mt),W===!0&&(e.style.width=w+"px",e.style.height=P+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,w,P)},this.getDrawingBufferSize=function(w){return w.set(Et*mt,Tt*mt).floor()},this.setDrawingBufferSize=function(w,P,W){Et=w,Tt=P,mt=W,e.width=Math.floor(w*W),e.height=Math.floor(P*W),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,w,P)},this.setEffects=function(w){if(I===Mt){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let P=0;P<w.length;P++)if(w[P].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(Dt)},this.setViewport=function(w,P,W,V){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,P,W,V),ct.viewport(Z.copy(Dt).multiplyScalar(gi()).round())},this.getScissor=function(w){return w.copy(oe)},this.setScissor=function(w,P,W,V){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,P,W,V),ct.scissor(nt.copy(oe).multiplyScalar(gi()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){ct.setScissorTest(fe=w)},this.setOpaqueSort=function(w){Gt=w},this.setTransparentSort=function(w){Me=w},this.getClearColor=function(w){return w.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(w=!0,P=!0,W=!0){let V=0;if(w){let K=!1;if(H!==null){let At=H.texture.format;K=p.has(At)}if(K){let At=H.texture.type,xt=g.has(At),ht=_t.getClearColor(),It=_t.getClearAlpha(),St=ht.r,Lt=ht.g,Xt=ht.b;xt?(E[0]=St,E[1]=Lt,E[2]=Xt,E[3]=It,O.clearBufferuiv(O.COLOR,0,E)):(y[0]=St,y[1]=Lt,y[2]=Xt,y[3]=It,O.clearBufferiv(O.COLOR,0,y))}else V|=O.COLOR_BUFFER_BIT}P&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),S!==null&&S.dispose(),_t.dispose(),lt.dispose(),X.dispose(),Ot.dispose(),Qt.dispose(),R.dispose(),tt.dispose(),z.dispose(),ut.dispose(),dt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",hA),it.removeEventListener("sessionend",uA),Pn.stop()};function kt(w){w.preventDefault(),vr("WebGLRenderer: Context Lost."),b=!0}function Bt(){vr("WebGLRenderer: Context Restored."),b=!1;let w=Te.autoReset,P=ot.enabled,W=ot.autoUpdate,V=ot.needsUpdate,K=ot.type;Nt(),Te.autoReset=w,ot.enabled=P,ot.autoUpdate=W,ot.needsUpdate=V,ot.type=K}function ft(w){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ht(w){let P=w.target;P.removeEventListener("dispose",Ht),Se(P)}function Se(w){wi(w),Qt.remove(w)}function wi(w){let P=Qt.get(w).programs;P!==void 0&&(P.forEach(function(W){$.releaseProgram(W)}),(w.isShaderMaterial||w.isNodeMaterial)&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,P,W,V,K,At){P===null&&(P=ai);let xt=K.isMesh&&K.matrixWorld.determinantAffine()<0,ht=cf(w,P,W,V,K);ct.setMaterial(V,xt);let It=W.index,St=1;if(V.wireframe===!0){if(It=z.getWireframeAttribute(W),It===void 0)return;St=2}let Lt=W.drawRange,Xt=W.attributes.position,vt=Lt.start*St,Yt=(Lt.start+Lt.count)*St;At!==null&&(vt=Math.max(vt,At.start*St),Yt=Math.min(Yt,(At.start+At.count)*St)),It!==null?(vt=Math.max(vt,0),Yt=Math.min(Yt,It.count)):Xt!=null&&(vt=Math.max(vt,0),Yt=Math.min(Yt,Xt.count));let _e=Yt-vt;if(_e<0||_e===1/0)return;ut.setup(K,V,ht,W,It);let Ae,le=J;if(It!==null&&(Ae=M.get(It),le=et,le.setIndex(Ae)),K.isMesh)V.wireframe===!0?(ct.setLineWidth(V.wireframeLinewidth*gi()),le.setMode(O.LINES)):le.setMode(O.TRIANGLES);else if(K.isLine){let Ve=V.linewidth;Ve===void 0&&(Ve=1),ct.setLineWidth(Ve*gi()),K.isLineSegments?le.setMode(O.LINES):K.isLineLoop?le.setMode(O.LINE_LOOP):le.setMode(O.LINE_STRIP)}else K.isPoints?le.setMode(O.POINTS):K.isSprite&&le.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))le.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ve=K._multiDrawStarts,yt=K._multiDrawCounts,je=K._multiDrawCount,ie=It?M.get(It).bytesPerElement:1,On=Qt.get(V).currentProgram.getUniforms();for(let Ke=0;Ke<je;Ke++)On.setValue(O,"_gl_DrawID",Ke),le.render(Ve[Ke]/ie,yt[Ke])}else if(K.isInstancedMesh)le.renderInstances(vt,_e,K.count);else if(W.isInstancedBufferGeometry){let Ve=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,yt=Math.min(W.instanceCount,Ve);le.renderInstances(vt,_e,yt)}else le.render(vt,_e)};function AA(w,P,W,V){D!==null&&w.isNodeMaterial&&D.setObject(V,w),Ce===!0&&j.setState(w,W,!1),w.transparent===!0&&w.side===ae&&w.forceSinglePass===!1?(w.side=He,w.needsUpdate=!0,dr(w,P,V),w.side=wn,w.needsUpdate=!0,dr(w,P,V),w.side=ae):dr(w,P,V)}this.compile=function(w,P,W=null){W===null&&(W=w),D!==null&&D.renderStart(w,P,W),C=X.get(W),C.init(P),_.push(C),W.traverseVisible(function(K){K.isLight&&K.layers.test(P.layers)&&(C.pushLight(K),K.castShadow&&C.pushShadow(K))}),w!==W&&w.traverseVisible(function(K){K.isLight&&K.layers.test(P.layers)&&(C.pushLight(K),K.castShadow&&C.pushShadow(K))}),C.setupLights(),D!==null&&D.updateLights(C.state.lightsArray),fi=this.localClippingEnabled,Ce=j.init(this.clippingPlanes,fi),Ce===!0&&j.setGlobalState(this.clippingPlanes,P),D!==null&&ot.render(C.state.shadowsArray,W,P);let V=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let At=K.material;if(At)if(Array.isArray(At))for(let xt=0;xt<At.length;xt++){let ht=At[xt];AA(ht,W,P,K),V.add(ht)}else AA(At,W,P,K),V.add(At)}),C=_.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(w,P,W=null){let V=this.compile(w,P,W);return new Promise(K=>{function At(){if(V.forEach(function(xt){let It=Qt.get(xt).currentProgram;(It===void 0||It.isReady())&&V.delete(xt)}),V.size===0){K(w);return}setTimeout(At,10)}ge.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Cc=null;function af(w){Cc&&Cc(w)}function hA(){Pn.stop()}function uA(){Pn.start()}let Pn=new du;Pn.setAnimationLoop(af),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(w){Cc=w,it.setAnimationLoop(w),w===null?Pn.stop():Pn.start()},it.addEventListener("sessionstart",hA),it.addEventListener("sessionend",uA),this.render=function(w,P){if(P!==void 0&&P.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;D!==null&&D.renderStart(w,P);let W=it.enabled===!0&&it.isPresenting===!0,V=S!==null&&(H===null||W)&&S.begin(B,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(P),P=it.getCamera()),w.isScene===!0&&w.onBeforeRender(B,w,P,H),C=X.get(w,_.length),C.init(P),C.state.textureUnits=Ot.getTextureUnits(),_.push(C),pe.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ge.setFromArrayCamera(P):Jt.setFromProjectionMatrix(pe,Ei,P.reversedDepth),fi=this.localClippingEnabled,Ce=j.init(this.clippingPlanes,fi),v=lt.get(w,m.length),v.init(),m.push(v),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let xt=B.xr.getDepthSensingMesh();xt!==null&&_c(xt,P,-1/0,B.sortObjects)}_c(w,P,0,B.sortObjects),v.finish(),D!==null&&D.updateLights(C.state.lightsArray),B.sortObjects===!0&&v.sort(Gt,Me),pi=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,pi&&_t.addToRenderList(v,w),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&j.beginShadows();let K=C.state.shadowsArray;if(ot.render(K,w,P),Ce===!0&&j.endShadows(),(V&&S.hasRenderPass())===!1){let xt=v.opaque,ht=v.transmissive;if(C.setupLights(),P.isArrayCamera){let It=P.cameras;if(ht.length>0)for(let St=0,Lt=It.length;St<Lt;St++){let Xt=It[St];fA(xt,ht,w,Xt)}pi&&_t.render(w);for(let St=0,Lt=It.length;St<Lt;St++){let Xt=It[St];dA(v,w,Xt,Xt.viewport)}}else ht.length>0&&fA(xt,ht,w,P),pi&&_t.render(w),dA(v,w,P)}H!==null&&U===0&&(Ot.updateMultisampleRenderTarget(H),Ot.updateRenderTargetMipmap(H)),V&&S.end(B),w.isScene===!0&&w.onAfterRender(B,w,P),ut.resetDefaultState(),G=-1,Y=null,_.pop(),_.length>0?(C=_[_.length-1],Ot.setTextureUnits(C.state.textureUnits),Ce===!0&&j.setGlobalState(B.clippingPlanes,C.state.camera)):C=null,m.pop(),m.length>0?v=m[m.length-1]:v=null,D!==null&&D.renderEnd()};function _c(w,P,W,V){if(w.visible===!1)return;if(w.layers.test(P.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(P);else if(w.isLight)C.pushLight(w),w.castShadow&&C.pushShadow(w);else if(w.isSprite){let xt=P.isArrayCamera?Ge:Jt;if(!w.frustumCulled||w.intersectsFrustum(xt)){V&&ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pe);let ht=tt.update(w),It=w.material;It.visible&&v.push(w,ht,It,W,ke.z,null,P)}}else if(w.isMesh||w.isLine||w.isPoints){let xt=P.isArrayCamera?Ge:Jt;if(!w.frustumCulled||w.intersectsFrustum(xt)){let ht=tt.update(w),It=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ke.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),ke.copy(ht.boundingSphere.center)),ke.applyMatrix4(w.matrixWorld).applyMatrix4(pe)),Array.isArray(It)){let St=ht.groups;for(let Lt=0,Xt=St.length;Lt<Xt;Lt++){let vt=St[Lt],Yt=It[vt.materialIndex];Yt&&Yt.visible&&v.push(w,ht,Yt,W,ke.z,vt,P)}}else It.visible&&v.push(w,ht,It,W,ke.z,null,P)}}}let At=w.children;for(let xt=0,ht=At.length;xt<ht;xt++)_c(At[xt],P,W,V)}function dA(w,P,W,V){let{opaque:K,transmissive:At,transparent:xt}=w;C.setupLightsView(W),Ce===!0&&j.setGlobalState(B.clippingPlanes,W),V&&ct.viewport(Z.copy(V)),K.length>0&&aa(K,P,W),At.length>0&&aa(At,P,W),xt.length>0&&aa(xt,P,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function fA(w,P,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[V.id]===void 0){let vt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[V.id]=new Pe(1,1,{generateMipmaps:!0,type:vt?ye:Mt,minFilter:De,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let At=C.state.transmissionRenderTarget[V.id],xt=V.viewport||Z;At.setSize(xt.z*B.transmissionResolutionScale,xt.w*B.transmissionResolutionScale);let ht=B.getRenderTarget(),It=B.getActiveCubeFace(),St=B.getActiveMipmapLevel();B.setRenderTarget(At),B.getClearColor(q),rt=B.getClearAlpha(),rt<1&&B.setClearColor(16777215,.5),B.clear(),pi&&_t.render(W);let Lt=B.toneMapping;B.toneMapping=Bi;let Xt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),C.setupLightsView(V),Ce===!0&&j.setGlobalState(B.clippingPlanes,V),aa(w,W,V),Ot.updateMultisampleRenderTarget(At),Ot.updateRenderTargetMipmap(At),ge.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Yt=0,_e=P.length;Yt<_e;Yt++){let Ae=P[Yt],{object:le,geometry:Ve,material:yt,group:je}=Ae;if(yt.side===ae&&le.layers.test(V.layers)){let ie=yt.side;yt.side=He,yt.needsUpdate=!0,pA(le,W,V,Ve,yt,je),yt.side=ie,yt.needsUpdate=!0,vt=!0}}vt===!0&&(Ot.updateMultisampleRenderTarget(At),Ot.updateRenderTargetMipmap(At))}B.setRenderTarget(ht,It,St),B.setClearColor(q,rt),Xt!==void 0&&(V.viewport=Xt),B.toneMapping=Lt}function aa(w,P,W){let V=P.isScene===!0?P.overrideMaterial:null;for(let K=0,At=w.length;K<At;K++){let xt=w[K],{object:ht,geometry:It,group:St}=xt,Lt=xt.material;Lt.allowOverride===!0&&V!==null&&(Lt=V),ht.layers.test(W.layers)&&pA(ht,P,W,It,Lt,St)}}function pA(w,P,W,V,K,At){D!==null&&K.isNodeMaterial&&D.setObject(w,K),w.onBeforeRender(B,P,W,V,K,At),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(B,P,W,V,w,At),K.transparent===!0&&K.side===ae&&K.forceSinglePass===!1?(K.side=He,K.needsUpdate=!0,B.renderBufferDirect(W,P,V,K,w,At),K.side=wn,K.needsUpdate=!0,B.renderBufferDirect(W,P,V,K,w,At),K.side=ae):B.renderBufferDirect(W,P,V,K,w,At),w.onAfterRender(B,P,W,V,K,At)}function gA(w){let P=0;for(let W of w)W.texture!==null&&P++;return P}function dr(w,P,W){P.isScene!==!0&&(P=ai);let V=Qt.get(w),K=C.state.lights,At=C.state.shadowsArray,xt=K.state.version,ht=$.getParameters(w,K.state,At,P,W,C.state.lightProbeGridArray),It=$.getProgramCacheKey(ht),St=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?P.environment:null,V.fog=P.fog;let Lt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=R.get(w.envMap||V.environment,Lt),V.envMapRotation=V.environment!==null&&w.envMap===null?P.environmentRotation:w.envMapRotation,St===void 0&&(w.addEventListener("dispose",Ht),St=new Map,V.programs=St,V.programVariants=new Map);let Xt=St.get(It);if(Xt!==void 0){if(V.currentProgram===Xt&&V.lightsStateVersion===xt)return IA(w,ht),Xt}else ht.uniforms=$.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,W,ht),w.onBeforeCompile(ht,B),Xt=$.acquireProgram(ht,It),St.set(It,Xt),V.uniforms=ht.uniforms;let vt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(vt.clippingPlanes=j.uniform),IA(w,ht),V.needsLights=Af(w),V.lightsStateVersion=xt,V.needsLights&&(vt.ambientLightColor.value=K.state.ambient,vt.sunLights.value=K.state.sun,vt.sunLightShadows.value=K.state.sunShadow,vt.directionalLights.value=K.state.directional,vt.directionalLightShadows.value=K.state.directionalShadow,vt.spotLights.value=K.state.spot,vt.spotLightShadows.value=K.state.spotShadow,vt.rectAreaLights.value=K.state.rectArea,vt.ltc_1.value=K.state.rectAreaLTC1,vt.ltc_2.value=K.state.rectAreaLTC2,vt.pointLights.value=K.state.point,vt.pointLightShadows.value=K.state.pointShadow,vt.hemisphereLights.value=K.state.hemi,vt.sunShadowMatrix.value=K.state.sunShadowMatrix,vt.sunShadowCascade.value=K.state.sunShadowCascade,vt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,vt.spotLightMatrix.value=K.state.spotLightMatrix,vt.spotLightMap.value=K.state.spotLightMap,vt.pointShadowMatrix.value=K.state.pointShadowMatrix),V.numLightProbeGrids=gA(C.state.lightProbeGridArray),V.currentProgram=Xt,V.uniformsList=null,Xt}function of(w,P,W,V,K){let At=Qt.get(w),xt=At.currentProgram.id+","+V+","+K,ht=At.programVariants.get(xt);return ht===void 0?(ht=dr(w,P,W),At.programVariants.set(xt,ht)):(At.currentProgram=ht,At.uniformsList=null,At.outputColorSpace=V,At.toneMapping=K),ht}function mA(w){if(w.uniformsList===null){let P=w.currentProgram.getUniforms();w.uniformsList=nr.seqWithValue(P.seq,w.uniforms)}return w.uniformsList}function IA(w,P){let W=Qt.get(w);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function cf(w,P,W,V,K){P.isScene!==!0&&(P=ai),Ot.resetTextureUnits();let At=P.fog,xt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?P.environment:null,ht=H===null?B.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Wt.workingColorSpace,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,St=R.get(V.envMap||xt,It),Lt=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),vt=!!W.morphAttributes.position,Yt=!!W.morphAttributes.normal,_e=!!W.morphAttributes.color,Ae=Bi;V.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ae=B.toneMapping);let le=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ve=le!==void 0?le.length:0,yt=Qt.get(V),je=C.state.lights;if(Ce===!0&&(fi===!0||w!==Y)){let ue=w===Y&&V.id===G;j.setState(V,w,ue)}let ie=!1,On=!1;V.version===yt.__version?yt.needsLights&&yt.lightsStateVersion!==je.state.version||K.isBatchedMesh&&yt.batching===!1||!K.isBatchedMesh&&yt.batching===!0||K.isBatchedMesh&&yt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&yt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&yt.instancing===!1||!K.isInstancedMesh&&yt.instancing===!0||K.isSkinnedMesh&&yt.skinning===!1||!K.isSkinnedMesh&&yt.skinning===!0||K.isInstancedMesh&&yt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&yt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&yt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&yt.instancingMorph===!1&&K.morphTexture!==null||yt.envMap!==St||V.fog===!0&&yt.fog!==At||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==j.numPlanes||yt.numIntersection!==j.numIntersection)||yt.vertexAlphas!==Lt||yt.vertexTangents!==Xt||yt.morphTargets!==vt||yt.morphNormals!==Yt||yt.morphColors!==_e||yt.morphTargetsCount!==Ve||yt.numLightProbeGrids!==gA(C.state.lightProbeGridArray)?ie=!0:(yt.outputColorSpace!==ht||yt.toneMapping!==Ae)&&(On=!0):(ie=!0,yt.__version=V.version);let Ke=yt.currentProgram;(ie===!0||On===!0)&&(Ke=On===!0?of(V,P,K,ht,Ae):dr(V,P,K),D&&V.isNodeMaterial&&D.onUpdateProgram(V,Ke,yt));let oa=!1,fn=!1,Gn=!1,$t=Ke.getUniforms(),Le=yt.uniforms;if(ct.useProgram(Ke.program)&&(oa=!0,fn=!0,Gn=!0),V.id!==G&&(G=V.id,fn=!0),oa||Y!==w){ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),$t.setValue(O,"projectionMatrix",w.projectionMatrix),$t.setValue(O,"viewMatrix",w.matrixWorldInverse);let Re=$t.map.cameraPosition;Re!==void 0&&Re.setValue(O,Si.setFromMatrixPosition(w.matrixWorld)),me.logarithmicDepthBuffer&&$t.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&$t.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,fn=!0,Gn=!0)}if(yt.needsLights&&(je.state.sunShadowMap.length>0&&$t.setValue(O,"sunShadowMap",je.state.sunShadowMap,Ot),je.state.directionalShadowMap.length>0&&$t.setValue(O,"directionalShadowMap",je.state.directionalShadowMap,Ot),je.state.spotShadowMap.length>0&&$t.setValue(O,"spotShadowMap",je.state.spotShadowMap,Ot),je.state.pointShadowMap.length>0&&$t.setValue(O,"pointShadowMap",je.state.pointShadowMap,Ot)),K.isSkinnedMesh){$t.setOptional(O,K,"bindMatrix"),$t.setOptional(O,K,"bindMatrixInverse");let ue=K.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),$t.setValue(O,"boneTexture",ue.boneTexture,Ot))}K.isBatchedMesh&&($t.setOptional(O,K,"batchingTexture"),$t.setValue(O,"batchingTexture",K._matricesTexture,Ot),$t.setOptional(O,K,"batchingIdTexture"),$t.setValue(O,"batchingIdTexture",K._indirectTexture,Ot),$t.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&$t.setValue(O,"batchingColorTexture",K._colorsTexture,Ot));let bi=W.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&N.update(K,W,Ke),(fn||yt.receiveShadow!==K.receiveShadow)&&(yt.receiveShadow=K.receiveShadow,$t.setValue(O,"receiveShadow",K.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&P.environment!==null&&(Le.envMapIntensity.value=P.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=uE()),fn){if($t.setValue(O,"toneMappingExposure",B.toneMappingExposure),yt.needsLights&&lf(Le,Gn),At&&V.fog===!0&&at.refreshFogUniforms(Le,At),at.refreshMaterialUniforms(Le,V,mt,Tt,C.state.transmissionRenderTarget[w.id]),yt.needsLights&&yt.numLightProbeGrids>0){let ue=x,Re=0;for(let Oi of C.state.lightProbeGridArray)Oi.texture!==null&&(ue.textures[Re]=Oi.texture,ue.min[Re]=Oi.boundingBox.min,ue.max[Re]=Oi.boundingBox.max,ue.resolution[Re]=Oi.resolution,ue.intensity[Re]=Oi.intensity,Re++);for(let Oi in ue)ue[Oi].length=Re;Le.probesSH.value=ue.textures,Le.probesMin.value=ue.min,Le.probesMax.value=ue.max,Le.probesResolution.value=ue.resolution,Le.probesIntensity.value=ue.intensity}nr.upload(O,mA(yt),Le,Ot)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(nr.upload(O,mA(yt),Le,Ot),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&$t.setValue(O,"center",K.center),$t.setValue(O,"modelViewMatrix",K.modelViewMatrix),$t.setValue(O,"normalMatrix",K.normalMatrix),$t.setValue(O,"modelMatrix",K.matrixWorld),V.uniformsGroups!==void 0){let ue=V.uniformsGroups;for(let Re=0,Oi=ue.length;Re<Oi;Re++){let CA=ue[Re];dt.update(CA,Ke),dt.bind(CA,Ke)}}return Ke}function lf(w,P){w.ambientLightColor.needsUpdate=P,w.sunLights.needsUpdate=P,w.sunLightShadows.needsUpdate=P,w.directionalLights.needsUpdate=P,w.directionalLightShadows.needsUpdate=P,w.pointLights.needsUpdate=P,w.pointLightShadows.needsUpdate=P,w.spotLights.needsUpdate=P,w.spotLightShadows.needsUpdate=P,w.rectAreaLights.needsUpdate=P,w.hemisphereLights.needsUpdate=P}function Af(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,P,W){let V=Qt.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Qt.get(w.texture).__webglTexture=P,Qt.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,P){let W=Qt.get(w);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(w,P=0,W=0){H=w,k=P,U=W;let V=null,K=!1,At=!1;if(w){let ht=Qt.get(w);if(ht.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(O.FRAMEBUFFER,ht.__webglFramebuffer),Z.copy(w.viewport),nt.copy(w.scissor),Ct=w.scissorTest,ct.viewport(Z),ct.scissor(nt),ct.setScissorTest(Ct),G=-1;return}else if(ht.__webglFramebuffer===void 0)Ot.setupRenderTarget(w);else if(ht.__hasExternalTextures)Ot.rebindTextures(w,Qt.get(w.texture).__webglTexture,Qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Lt=w.depthTexture;if(ht.__boundDepthTexture!==Lt){if(Lt!==null&&Qt.has(Lt)&&(w.width!==Lt.image.width||w.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(w)}}let It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(At=!0);let St=Qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(St[P])?V=St[P][W]:V=St[P],K=!0):w.samples>0&&Ot.useMultisampledRTT(w)===!1?V=Qt.get(w).__webglMultisampledFramebuffer:Array.isArray(St)?V=St[W]:V=St,Z.copy(w.viewport),nt.copy(w.scissor),Ct=w.scissorTest}else Z.copy(Dt).multiplyScalar(mt).round(),nt.copy(oe).multiplyScalar(mt).round(),Ct=fe;if(W!==0&&(V=T),ct.bindFramebuffer(O.FRAMEBUFFER,V)&&ct.drawBuffers(w,V),ct.viewport(Z),ct.scissor(nt),ct.setScissorTest(Ct),K){let ht=Qt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+P,ht.__webglTexture,W)}else if(At){let ht=P;for(let It=0;It<w.textures.length;It++){let St=Qt.get(w.textures[It]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+It,St.__webglTexture,W,ht)}}else if(w!==null&&W!==0){let ht=Qt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,W)}G=-1};function EA(w){let P=Qt.get(w);return(P.__readFormat!==w.format||P.__readType!==w.type)&&(P.__readFormat=w.format,P.__readType=w.type,P.__formatReadable=me.textureFormatReadable(w.format),P.__typeReadable=me.textureTypeReadable(w.type)),P}this.readRenderTargetPixels=function(w,P,W,V,K,At,xt,ht=0){if(!(w&&w.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(It=It[xt]),Array.isArray(It)&&(It=It[0]),It){let St=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,It);try{let Lt=w.textures[ht],Xt=Lt.format,vt=Lt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Yt=EA(Lt);if(Yt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=w.width-V&&W>=0&&W<=w.height-K&&O.readPixels(P,W,V,K,st.convert(Xt),st.convert(vt),At)}finally{ct.bindFramebuffer(O.READ_FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(w,P,W,V,K,At,xt,ht=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(It=It[xt]),Array.isArray(It)&&(It=It[0]),It)if(P>=0&&P<=w.width-V&&W>=0&&W<=w.height-K){let St=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,It);let Lt=w.textures[ht],Xt=Lt.format,vt=Lt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Yt=EA(Lt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_e),O.bufferData(O.PIXEL_PACK_BUFFER,At.byteLength,O.STREAM_READ),O.readPixels(P,W,V,K,st.convert(Xt),st.convert(vt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(O.READ_FRAMEBUFFER,St);let Ae=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Nh(O,Ae,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_e),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,At),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(_e),O.deleteSync(Ae),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,P=null,W=0){let V=Math.pow(2,-W),K=Math.floor(w.image.width*V),At=Math.floor(w.image.height*V),xt=P!==null?P.x:0,ht=P!==null?P.y:0;Ot.setTexture2D(w,0),ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,xt,ht,K,At),ct.unbindTexture()},this.copyTextureToTexture=function(w,P,W=null,V=null,K=0,At=0){let xt,ht,It,St,Lt,Xt,vt,Yt,_e,Ae=w.isCompressedTexture?w.mipmaps[At]:w.image;if(W!==null)xt=W.max.x-W.min.x,ht=W.max.y-W.min.y,It=W.isBox3?W.max.z-W.min.z:1,St=W.min.x,Lt=W.min.y,Xt=W.isBox3?W.min.z:0;else{let $t=Math.pow(2,-K);xt=Math.floor(w.width*$t),ht=Math.floor(w.height*$t),w.isDataArrayTexture?It=Ae.depth:w.isData3DTexture?It=Math.floor(Ae.depth*$t):It=1,St=0,Lt=0,Xt=0}V!==null?(vt=V.x,Yt=V.y,_e=V.z):(vt=0,Yt=0,_e=0);let le=st.convert(P.format),Ve=st.convert(P.type),yt;P.isData3DTexture?(Ot.setTexture3D(P,0),yt=O.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ot.setTexture2DArray(P,0),yt=O.TEXTURE_2D_ARRAY):(Ot.setTexture2D(P,0),yt=O.TEXTURE_2D),ct.activeTexture(O.TEXTURE0),ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,P.flipY),ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ct.pixelStorei(O.UNPACK_ALIGNMENT,P.unpackAlignment);let je=ct.getParameter(O.UNPACK_ROW_LENGTH),ie=ct.getParameter(O.UNPACK_IMAGE_HEIGHT),On=ct.getParameter(O.UNPACK_SKIP_PIXELS),Ke=ct.getParameter(O.UNPACK_SKIP_ROWS),oa=ct.getParameter(O.UNPACK_SKIP_IMAGES);ct.pixelStorei(O.UNPACK_ROW_LENGTH,Ae.width),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ae.height),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,St),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Lt),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);let fn=w.isDataArrayTexture||w.isData3DTexture,Gn=P.isDataArrayTexture||P.isData3DTexture;if(w.isDepthTexture){let $t=Qt.get(w),Le=Qt.get(P),bi=Qt.get($t.__renderTarget),ue=Qt.get(Le.__renderTarget);ct.bindFramebuffer(O.READ_FRAMEBUFFER,bi.__webglFramebuffer),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Re=0;Re<It;Re++)fn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qt.get(w).__webglTexture,K,Xt+Re),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qt.get(P).__webglTexture,At,_e+Re)),O.blitFramebuffer(St,Lt,St+xt,Lt+ht,vt,Yt,vt+xt,Yt+ht,O.DEPTH_BUFFER_BIT,O.NEAREST);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||Qt.has(w)){let $t=Qt.get(w),Le=Qt.get(P);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Q),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let bi=0;bi<It;bi++)fn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$t.__webglTexture,K,Xt+bi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$t.__webglTexture,K),Gn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.__webglTexture,At,_e+bi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Le.__webglTexture,At),K!==0?O.blitFramebuffer(St,Lt,St+xt,Lt+ht,vt,Yt,vt+xt,Yt+ht,O.COLOR_BUFFER_BIT,O.NEAREST):Gn?O.copyTexSubImage3D(yt,At,vt,Yt,_e+bi,St,Lt,xt,ht):O.copyTexSubImage2D(yt,At,vt,Yt,St,Lt,xt,ht);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Gn?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(yt,At,vt,Yt,_e,xt,ht,It,le,Ve,Ae.data):P.isCompressedArrayTexture?O.compressedTexSubImage3D(yt,At,vt,Yt,_e,Ae.width,Ae.height,It,le,Ae.data):O.texSubImage3D(yt,At,vt,Yt,_e,xt,ht,It,le,Ve,Ae):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,At,vt,Yt,xt,ht,le,Ve,Ae.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,At,vt,Yt,Ae.width,Ae.height,le,Ae.data):O.texSubImage2D(O.TEXTURE_2D,At,vt,Yt,xt,ht,le,Ve,Ae);ct.pixelStorei(O.UNPACK_ROW_LENGTH,je),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,On),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Ke),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,oa),At===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&O.generateMipmap(yt),ct.unbindTexture()},this.initRenderTarget=function(w){Qt.get(w).__webglFramebuffer===void 0&&Ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ot.setTextureCube(w,0):w.isData3DTexture?Ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ot.setTexture2DArray(w,0):Ot.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){k=0,U=0,H=null,ct.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}}});var Zo,vu=Ie(()=>{Zo=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let i=this.workersResolve[t];if(i&&i(e),this.queue.length){let{resolve:n,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=n,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{let n=this._getIdleWorker();n!==-1?(this._initWorker(n),this.workerStatus|=1<<n,this.workersResolve[n]=i,this.workers[n].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}});function Bu(s){return new TextDecoder().decode(s)}function Mu(s){let t=new Uint8Array(s.buffer,s.byteOffset,ii.length);if(t[0]!==ii[0]||t[1]!==ii[1]||t[2]!==ii[2]||t[3]!==ii[3]||t[4]!==ii[4]||t[5]!==ii[5]||t[6]!==ii[6]||t[7]!==ii[7]||t[8]!==ii[8]||t[9]!==ii[9]||t[10]!==ii[10]||t[11]!==ii[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,n=new us(s,ii.length,i,!0);e.vkFormat=n._nextUint32(),e.typeSize=n._nextUint32(),e.pixelWidth=n._nextUint32(),e.pixelHeight=n._nextUint32(),e.pixelDepth=n._nextUint32(),e.layerCount=n._nextUint32(),e.faceCount=n._nextUint32(),e.levelCount=n._nextUint32(),e.supercompressionScheme=n._nextUint32();let r=n._nextUint32(),a=n._nextUint32(),o=n._nextUint32(),l=n._nextUint32(),c=n._nextUint64(),A=n._nextUint64(),h=3*Math.max(e.levelCount,1)*8,u=new us(s,ii.length+i,h,!0);for(let Z=0,nt=Math.max(e.levelCount,1);Z<nt;Z++)e.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let d=new us(s,r,a,!0);d._skip(4);let f=d._nextUint16(),I=d._nextUint16(),p=d._nextUint16(),g=d._nextUint16(),E={vendorId:f,descriptorType:I,versionNumber:p,colorModel:d._nextUint8(),colorPrimaries:d._nextUint8(),transferFunction:d._nextUint8(),flags:d._nextUint8(),texelBlockDimension:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],bytesPlane:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],samples:[]},y=(g/4-6)/4;for(let Z=0;Z<y;Z++){let nt={bitOffset:d._nextUint16(),bitLength:d._nextUint8(),channelType:d._nextUint8(),samplePosition:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&nt.channelType?(nt.sampleLower=d._nextInt32(),nt.sampleUpper=d._nextInt32()):(nt.sampleLower=d._nextUint32(),nt.sampleUpper=d._nextUint32()),E.samples[Z]=nt}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(E);let x=new us(s,o,l,!0);for(;x._offset<l;){let Z=x._nextUint32(),nt=x._scan(Z),Ct=Bu(nt);if(e.keyValue[Ct]=x._nextUint8Array(Z-nt.byteLength-1),Ct.match(/^ktx/i)){let q=Bu(e.keyValue[Ct]);e.keyValue[Ct]=q.substring(0,q.lastIndexOf("\0"))}x._skip(Z%4?4-Z%4:0)}if(A<=0)return e;let v=new us(s,c,A,!0),C=v._nextUint16(),m=v._nextUint16(),_=v._nextUint32(),S=v._nextUint32(),B=v._nextUint32(),b=v._nextUint32(),D=[];for(let Z=0,nt=Math.max(e.levelCount,1);Z<nt;Z++)D.push({imageFlags:v._nextUint32(),rgbSliceByteOffset:v._nextUint32(),rgbSliceByteLength:v._nextUint32(),alphaSliceByteOffset:v._nextUint32(),alphaSliceByteLength:v._nextUint32()});let T=c+v._offset,Q=T+_,F=Q+S,k=F+B,U=new Uint8Array(s.buffer,s.byteOffset+T,_),H=new Uint8Array(s.buffer,s.byteOffset+Q,S),G=new Uint8Array(s.buffer,s.byteOffset+F,B),Y=new Uint8Array(s.buffer,s.byteOffset+k,b);return e.globalData={endpointCount:C,selectorCount:m,imageDescs:D,endpointsData:U,selectorsData:H,tablesData:G,extendedData:Y},e}var us,ey,ii,Su=Ie(()=>{us=class{constructor(t,e,i,n){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=n,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let i=this._offset,n=0;for(;this._dataView.getUint8(this._offset)!==e&&n<t;)n++,this._offset++;return n<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,n)}},ey=new Uint8Array([0]),ii=[171,75,84,88,32,50,48,187,13,10,26,10]});var ea,he,ar,Ji,Yl,bu,wu,Tu=Ie(()=>{Yl={env:{emscripten_notify_memory_growth:s=>{ar=new Uint8Array(he.exports.memory.buffer),Ji=new DataView(ar.buffer)}}},bu=class{init(){return ea||(typeof fetch<"u"?ea=fetch(`data:application/wasm;base64,${wu}`).then(s=>s.arrayBuffer()).then(s=>WebAssembly.instantiate(s,Yl)).then(this._init):ea=WebAssembly.instantiate(Buffer.from(wu,"base64"),Yl).then(this._init),ea)}_init(s){he=s.instance,Yl.env.emscripten_notify_memory_growth(0)}decode(s,t=0){if(!he)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=s.byteLength,i=he.exports.malloc(e);if(ar.set(s,i),t===0&&(t=Number(he.exports.ZSTD_findDecompressedSize(i,e))),t===-1){he.exports.free(i);let o=[];for(let h of this.decodeStreaming([s]))o.push(h);if(o.length===1)return o[0];let l=o.reduce((h,u)=>h+u.byteLength,0),c=new Uint8Array(l),A=0;for(let h of o)c.set(h,A),A+=h.byteLength;return c}let n=he.exports.malloc(t),r=he.exports.ZSTD_decompress(n,t,i,e),a=ar.slice(n,n+r);return he.exports.free(i),he.exports.free(n),a}*decodeStreaming(s){if(!he)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=he.exports.ZSTD_DStreamInSize(),e=he.exports.malloc(t),i=he.exports.ZSTD_DStreamOutSize(),n=he.exports.malloc(i),r=he.exports.ZSTD_createDCtx(),a=4,o=4,l=he.exports.malloc(12),c=he.exports.malloc(12),A=0;for(let h of s){let u=he.exports.malloc(h.byteLength);for(ar.set(h,u),Ji.setInt32(l,u,!0),Ji.setInt32(l+a,h.byteLength,!0),Ji.setInt32(l+a+o,0,!0);Ji.getUint32(l+a+o,!0)<Ji.getUint32(l+a,!0);){Ji.setInt32(c,n,!0),Ji.setInt32(c+a,i,!0),Ji.setInt32(c+a+o,0,!0),A=he.exports.ZSTD_decompressStream(r,c,l);let d=Ji.getUint32(c+a+o,!0);yield ar.slice(n,n+d)}he.exports.free(u)}if(he.exports.ZSTD_freeDCtx(r),he.exports.free(e),he.exports.free(n),he.exports.free(l),he.exports.free(c),A!==0)throw new Error("Incomplete stream, more data expected.")}},wu="AGFzbQEAAAABpgEVYAF/AGADf39/AX9gA39/fwBgAX8Bf2AFf39/f38Bf2ACf38AYAABf2ACf38Bf2AEf39/fwF/YAd/f39/f39/AGAGf39/f39/AX9gB39/f39/f38Bf2AEf39/fwF+YAJ/fwF+YAF/AX5gDn9/f39/f39/f39/f39/AX9gCH9/f39/f39/AX9gCX9/f39/f39/fwF/YAN+f38BfmAFf39/f38AYAAAAicBA2Vudh9lbXNjcmlwdGVuX25vdGlmeV9tZW1vcnlfZ3Jvd3RoAAADPTwDAAMABgQLAQIHBwAICAkMBAQDBAIGAwEDAAgBDQEBAgMKBQAJAQoCDgAJDwICAhAREhMIBAcGBgEEABQEBQFwAQICBQcBAYICgIACBggBfwFBoJ8ECwepAg4GbWVtb3J5AgAPWlNURF9jcmVhdGVEQ3R4ABYNWlNURF9mcmVlREN0eAAZGVpTVERfZmluZERlY29tcHJlc3NlZFNpemUAHQ9aU1REX2RlY29tcHJlc3MANBJaU1REX0RTdHJlYW1JblNpemUANxNaU1REX0RTdHJlYW1PdXRTaXplADgVWlNURF9kZWNvbXByZXNzU3RyZWFtADkGbWFsbG9jAAEEZnJlZQACGV9faW5kaXJlY3RfZnVuY3Rpb25fdGFibGUBABlfZW1zY3JpcHRlbl9zdGFja19yZXN0b3JlAAQcZW1zY3JpcHRlbl9zdGFja19nZXRfY3VycmVudAAFIl9fY3hhX2luY3JlbWVudF9leGNlcHRpb25fcmVmY291bnQAOwkHAQBBAQsBPAwBCgrxtwM81ScBC38jAEEQayIKJAACQAJAAkACQAJAAkACQAJAAkACQCAAQfQBTQRAQagbKAIAIgRBECAAQQtqQfgDcSAAQQtJGyIGQQN2IgB2IgFBA3EEQAJAIAFBf3NBAXEgAGoiAkEDdCIBQdAbaiIAIAFB2BtqKAIAIgEoAggiBUYEQEGoGyAEQX4gAndxNgIADAELIAUgADYCDCAAIAU2AggLIAFBCGohACABIAJBA3QiAkEDcjYCBCABIAJqIgEgASgCBEEBcjYCBAwLCyAGQbAbKAIAIghNDQEgAQRAAkBBAiAAdCICQQAgAmtyIAEgAHRxaCIBQQN0IgBB0BtqIgIgAEHYG2ooAgAiACgCCCIFRgRAQagbIARBfiABd3EiBDYCAAwBCyAFIAI2AgwgAiAFNgIICyAAIAZBA3I2AgQgACAGaiIHIAFBA3QiASAGayIFQQFyNgIEIAAgAWogBTYCACAIBEAgCEF4cUHQG2ohAUG8GygCACECAn8gBEEBIAhBA3Z0IgNxRQRAQagbIAMgBHI2AgAgAQwBCyABKAIICyEDIAEgAjYCCCADIAI2AgwgAiABNgIMIAIgAzYCCAsgAEEIaiEAQbwbIAc2AgBBsBsgBTYCAAwLC0GsGygCACILRQ0BIAtoQQJ0QdgdaigCACICKAIEQXhxIAZrIQMgAiEBA0ACQCABKAIQIgBFBEAgASgCFCIARQ0BCyAAKAIEQXhxIAZrIgEgAyABIANJIgEbIQMgACACIAEbIQIgACEBDAELCyACKAIYIQkgAiACKAIMIgBHBEAgAigCCCIBIAA2AgwgACABNgIIDAoLIAIoAhQiAQR/IAJBFGoFIAIoAhAiAUUNAyACQRBqCyEFA0AgBSEHIAEiAEEUaiEFIAAoAhQiAQ0AIABBEGohBSAAKAIQIgENAAsgB0EANgIADAkLQX8hBiAAQb9/Sw0AIABBC2oiAUF4cSEGQawbKAIAIgdFDQBBHyEIQQAgBmshAyAAQfT//wdNBEAgBkEmIAFBCHZnIgBrdkEBcSAAQQF0a0E+aiEICwJAAkACQCAIQQJ0QdgdaigCACIBRQRAQQAhAAwBC0EAIQAgBkEZIAhBAXZrQQAgCEEfRxt0IQIDQAJAIAEoAgRBeHEgBmsiBCADTw0AIAEhBSAEIgMNAEEAIQMgASEADAMLIAAgASgCFCIEIAQgASACQR12QQRxaigCECIBRhsgACAEGyEAIAJBAXQhAiABDQALCyAAIAVyRQRAQQAhBUECIAh0IgBBACAAa3IgB3EiAEUNAyAAaEECdEHYHWooAgAhAAsgAEUNAQsDQCAAKAIEQXhxIAZrIgIgA0khASACIAMgARshAyAAIAUgARshBSAAKAIQIgEEfyABBSAAKAIUCyIADQALCyAFRQ0AIANBsBsoAgAgBmtPDQAgBSgCGCEIIAUgBSgCDCIARwRAIAUoAggiASAANgIMIAAgATYCCAwICyAFKAIUIgEEfyAFQRRqBSAFKAIQIgFFDQMgBUEQagshAgNAIAIhBCABIgBBFGohAiAAKAIUIgENACAAQRBqIQIgACgCECIBDQALIARBADYCAAwHCyAGQbAbKAIAIgVNBEBBvBsoAgAhAAJAIAUgBmsiAUEQTwRAIAAgBmoiAiABQQFyNgIEIAAgBWogATYCACAAIAZBA3I2AgQMAQsgACAFQQNyNgIEIAAgBWoiASABKAIEQQFyNgIEQQAhAkEAIQELQbAbIAE2AgBBvBsgAjYCACAAQQhqIQAMCQsgBkG0GygCACICSQRAQbQbIAIgBmsiATYCAEHAG0HAGygCACIAIAZqIgI2AgAgAiABQQFyNgIEIAAgBkEDcjYCBCAAQQhqIQAMCQtBACEAIAZBL2oiAwJ/QYAfKAIABEBBiB8oAgAMAQtBjB9CfzcCAEGEH0KAoICAgIAENwIAQYAfIApBDGpBcHFB2KrVqgVzNgIAQZQfQQA2AgBB5B5BADYCAEGAIAsiAWoiBEEAIAFrIgdxIgEgBk0NCEHgHigCACIFBEBB2B4oAgAiCCABaiIJIAhNIAUgCUlyDQkLAkBB5B4tAABBBHFFBEACQAJAAkACQEHAGygCACIFBEBB6B4hAANAIAAoAgAiCCAFTQRAIAUgCCAAKAIEakkNAwsgACgCCCIADQALC0EAEAMiAkF/Rg0DIAEhBEGEHygCACIAQQFrIgUgAnEEQCABIAJrIAIgBWpBACAAa3FqIQQLIAQgBk0NA0HgHigCACIABEBB2B4oAgAiBSAEaiIHIAVNIAAgB0lyDQQLIAQQAyIAIAJHDQEMBQsgBCACayAHcSIEEAMiAiAAKAIAIAAoAgRqRg0BIAIhAAsgAEF/Rg0BIAZBMGogBE0EQCAAIQIMBAtBiB8oAgAiAiADIARrakEAIAJrcSICEANBf0YNASACIARqIQQgACECDAMLIAJBf0cNAgtB5B5B5B4oAgBBBHI2AgALIAEQAyICQX9GQQAQAyIAQX9GciAAIAJNcg0FIAAgAmsiBCAGQShqTQ0FC0HYHkHYHigCACAEaiIANgIAQdweKAIAIABJBEBB3B4gADYCAAsCQEHAGygCACIDBEBB6B4hAANAIAIgACgCACIBIAAoAgQiBWpGDQIgACgCCCIADQALDAQLQbgbKAIAIgBBACAAIAJNG0UEQEG4GyACNgIAC0EAIQBB7B4gBDYCAEHoHiACNgIAQcgbQX82AgBBzBtBgB8oAgA2AgBB9B5BADYCAANAIABBA3QiAUHYG2ogAUHQG2oiBTYCACABQdwbaiAFNgIAIABBAWoiAEEgRw0AC0G0GyAEQShrIgBBeCACa0EHcSIBayIFNgIAQcAbIAEgAmoiATYCACABIAVBAXI2AgQgACACakEoNgIEQcQbQZAfKAIANgIADAQLIAIgA00gASADS3INAiAAKAIMQQhxDQIgACAEIAVqNgIEQcAbIANBeCADa0EHcSIAaiIBNgIAQbQbQbQbKAIAIARqIgIgAGsiADYCACABIABBAXI2AgQgAiADakEoNgIEQcQbQZAfKAIANgIADAMLQQAhAAwGC0EAIQAMBAtBuBsoAgAgAksEQEG4GyACNgIACyACIARqIQVB6B4hAAJAA0AgBSAAKAIAIgFHBEAgACgCCCIADQEMAgsLIAAtAAxBCHFFDQMLQegeIQADQAJAIAAoAgAiASADTQRAIAMgASAAKAIEaiIFSQ0BCyAAKAIIIQAMAQsLQbQbIARBKGsiAEF4IAJrQQdxIgFrIgc2AgBBwBsgASACaiIBNgIAIAEgB0EBcjYCBCAAIAJqQSg2AgRBxBtBkB8oAgA2AgAgAyAFQScgBWtBB3FqQS9rIgAgACADQRBqSRsiAUEbNgIEIAFB8B4pAgA3AhAgAUHoHikCADcCCEHwHiABQQhqNgIAQeweIAQ2AgBB6B4gAjYCAEH0HkEANgIAIAFBGGohAANAIABBBzYCBCAAQQhqIQIgAEEEaiEAIAIgBUkNAAsgASADRg0AIAEgASgCBEF+cTYCBCADIAEgA2siAkEBcjYCBCABIAI2AgACfyACQf8BTQRAIAJBeHFB0BtqIQACf0GoGygCACIBQQEgAkEDdnQiAnFFBEBBqBsgASACcjYCACAADAELIAAoAggLIQEgACADNgIIIAEgAzYCDEEMIQJBCAwBC0EfIQAgAkH///8HTQRAIAJBJiACQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgAyAANgIcIANCADcCECAAQQJ0QdgdaiEBAkACQEGsGygCACIFQQEgAHQiBHFFBEBBrBsgBCAFcjYCACABIAM2AgAMAQsgAkEZIABBAXZrQQAgAEEfRxt0IQAgASgCACEFA0AgBSIBKAIEQXhxIAJGDQIgAEEddiEFIABBAXQhACABIAVBBHFqIgQoAhAiBQ0ACyAEIAM2AhALIAMgATYCGEEIIQIgAyIBIQBBDAwBCyABKAIIIgAgAzYCDCABIAM2AgggAyAANgIIQQAhAEEYIQJBDAsgA2ogATYCACACIANqIAA2AgALQbQbKAIAIgAgBk0NAEG0GyAAIAZrIgE2AgBBwBtBwBsoAgAiACAGaiICNgIAIAIgAUEBcjYCBCAAIAZBA3I2AgQgAEEIaiEADAQLQaQbQTA2AgBBACEADAMLIAAgAjYCACAAIAAoAgQgBGo2AgQgAkF4IAJrQQdxaiIIIAZBA3I2AgQgAUF4IAFrQQdxaiIEIAYgCGoiA2shBwJAQcAbKAIAIARGBEBBwBsgAzYCAEG0G0G0GygCACAHaiIANgIAIAMgAEEBcjYCBAwBC0G8GygCACAERgRAQbwbIAM2AgBBsBtBsBsoAgAgB2oiADYCACADIABBAXI2AgQgACADaiAANgIADAELIAQoAgQiAEEDcUEBRgRAIABBeHEhCSAEKAIMIQICQCAAQf8BTQRAIAQoAggiASACRgRAQagbQagbKAIAQX4gAEEDdndxNgIADAILIAEgAjYCDCACIAE2AggMAQsgBCgCGCEGAkAgAiAERwRAIAQoAggiACACNgIMIAIgADYCCAwBCwJAIAQoAhQiAAR/IARBFGoFIAQoAhAiAEUNASAEQRBqCyEBA0AgASEFIAAiAkEUaiEBIAAoAhQiAA0AIAJBEGohASACKAIQIgANAAsgBUEANgIADAELQQAhAgsgBkUNAAJAIAQoAhwiAEECdEHYHWoiASgCACAERgRAIAEgAjYCACACDQFBrBtBrBsoAgBBfiAAd3E2AgAMAgsCQCAEIAYoAhBGBEAgBiACNgIQDAELIAYgAjYCFAsgAkUNAQsgAiAGNgIYIAQoAhAiAARAIAIgADYCECAAIAI2AhgLIAQoAhQiAEUNACACIAA2AhQgACACNgIYCyAHIAlqIQcgBCAJaiIEKAIEIQALIAQgAEF+cTYCBCADIAdBAXI2AgQgAyAHaiAHNgIAIAdB/wFNBEAgB0F4cUHQG2ohAAJ/QagbKAIAIgFBASAHQQN2dCICcUUEQEGoGyABIAJyNgIAIAAMAQsgACgCCAshASAAIAM2AgggASADNgIMIAMgADYCDCADIAE2AggMAQtBHyECIAdB////B00EQCAHQSYgB0EIdmciAGt2QQFxIABBAXRrQT5qIQILIAMgAjYCHCADQgA3AhAgAkECdEHYHWohAAJAAkBBrBsoAgAiAUEBIAJ0IgVxRQRAQawbIAEgBXI2AgAgACADNgIADAELIAdBGSACQQF2a0EAIAJBH0cbdCECIAAoAgAhAQNAIAEiACgCBEF4cSAHRg0CIAJBHXYhASACQQF0IQIgACABQQRxaiIFKAIQIgENAAsgBSADNgIQCyADIAA2AhggAyADNgIMIAMgAzYCCAwBCyAAKAIIIgEgAzYCDCAAIAM2AgggA0EANgIYIAMgADYCDCADIAE2AggLIAhBCGohAAwCCwJAIAhFDQACQCAFKAIcIgFBAnRB2B1qIgIoAgAgBUYEQCACIAA2AgAgAA0BQawbIAdBfiABd3EiBzYCAAwCCwJAIAUgCCgCEEYEQCAIIAA2AhAMAQsgCCAANgIUCyAARQ0BCyAAIAg2AhggBSgCECIBBEAgACABNgIQIAEgADYCGAsgBSgCFCIBRQ0AIAAgATYCFCABIAA2AhgLAkAgA0EPTQRAIAUgAyAGaiIAQQNyNgIEIAAgBWoiACAAKAIEQQFyNgIEDAELIAUgBkEDcjYCBCAFIAZqIgQgA0EBcjYCBCADIARqIAM2AgAgA0H/AU0EQCADQXhxQdAbaiEAAn9BqBsoAgAiAUEBIANBA3Z0IgJxRQRAQagbIAEgAnI2AgAgAAwBCyAAKAIICyEBIAAgBDYCCCABIAQ2AgwgBCAANgIMIAQgATYCCAwBC0EfIQAgA0H///8HTQRAIANBJiADQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgBCAANgIcIARCADcCECAAQQJ0QdgdaiEBAkACQCAHQQEgAHQiAnFFBEBBrBsgAiAHcjYCACABIAQ2AgAgBCABNgIYDAELIANBGSAAQQF2a0EAIABBH0cbdCEAIAEoAgAhAQNAIAEiAigCBEF4cSADRg0CIABBHXYhASAAQQF0IQAgAiABQQRxaiIHKAIQIgENAAsgByAENgIQIAQgAjYCGAsgBCAENgIMIAQgBDYCCAwBCyACKAIIIgAgBDYCDCACIAQ2AgggBEEANgIYIAQgAjYCDCAEIAA2AggLIAVBCGohAAwBCwJAIAlFDQACQCACKAIcIgFBAnRB2B1qIgUoAgAgAkYEQCAFIAA2AgAgAA0BQawbIAtBfiABd3E2AgAMAgsCQCACIAkoAhBGBEAgCSAANgIQDAELIAkgADYCFAsgAEUNAQsgACAJNgIYIAIoAhAiAQRAIAAgATYCECABIAA2AhgLIAIoAhQiAUUNACAAIAE2AhQgASAANgIYCwJAIANBD00EQCACIAMgBmoiAEEDcjYCBCAAIAJqIgAgACgCBEEBcjYCBAwBCyACIAZBA3I2AgQgAiAGaiIFIANBAXI2AgQgAyAFaiADNgIAIAgEQCAIQXhxQdAbaiEAQbwbKAIAIQECf0EBIAhBA3Z0IgcgBHFFBEBBqBsgBCAHcjYCACAADAELIAAoAggLIQQgACABNgIIIAQgATYCDCABIAA2AgwgASAENgIIC0G8GyAFNgIAQbAbIAM2AgALIAJBCGohAAsgCkEQaiQAIAAL3AsBCH8CQCAARQ0AIABBCGsiAyAAQQRrKAIAIgJBeHEiAGohBQJAIAJBAXENACACQQJxRQ0BIAMgAygCACIEayIDQbgbKAIASQ0BIAAgBGohAAJAAkACQEG8GygCACADRwRAIAMoAgwhASAEQf8BTQRAIAEgAygCCCICRw0CQagbQagbKAIAQX4gBEEDdndxNgIADAULIAMoAhghByABIANHBEAgAygCCCICIAE2AgwgASACNgIIDAQLIAMoAhQiAgR/IANBFGoFIAMoAhAiAkUNAyADQRBqCyEEA0AgBCEGIAIiAUEUaiEEIAEoAhQiAg0AIAFBEGohBCABKAIQIgINAAsgBkEANgIADAMLIAUoAgQiAkEDcUEDRw0DQbAbIAA2AgAgBSACQX5xNgIEIAMgAEEBcjYCBCAFIAA2AgAPCyACIAE2AgwgASACNgIIDAILQQAhAQsgB0UNAAJAIAMoAhwiBEECdEHYHWoiAigCACADRgRAIAIgATYCACABDQFBrBtBrBsoAgBBfiAEd3E2AgAMAgsCQCADIAcoAhBGBEAgByABNgIQDAELIAcgATYCFAsgAUUNAQsgASAHNgIYIAMoAhAiAgRAIAEgAjYCECACIAE2AhgLIAMoAhQiAkUNACABIAI2AhQgAiABNgIYCyADIAVPDQAgBSgCBCIEQQFxRQ0AAkACQAJAAkAgBEECcUUEQEHAGygCACAFRgRAQcAbIAM2AgBBtBtBtBsoAgAgAGoiADYCACADIABBAXI2AgQgA0G8GygCAEcNBkGwG0EANgIAQbwbQQA2AgAPC0G8GygCACIHIAVGBEBBvBsgAzYCAEGwG0GwGygCACAAaiIANgIAIAMgAEEBcjYCBCAAIANqIAA2AgAPCyAEQXhxIABqIQAgBSgCDCEBIARB/wFNBEAgBSgCCCICIAFGBEBBqBtBqBsoAgBBfiAEQQN2d3E2AgAMBQsgAiABNgIMIAEgAjYCCAwECyAFKAIYIQggASAFRwRAIAUoAggiAiABNgIMIAEgAjYCCAwDCyAFKAIUIgIEfyAFQRRqBSAFKAIQIgJFDQIgBUEQagshBANAIAQhBiACIgFBFGohBCABKAIUIgINACABQRBqIQQgASgCECICDQALIAZBADYCAAwCCyAFIARBfnE2AgQgAyAAQQFyNgIEIAAgA2ogADYCAAwDC0EAIQELIAhFDQACQCAFKAIcIgRBAnRB2B1qIgIoAgAgBUYEQCACIAE2AgAgAQ0BQawbQawbKAIAQX4gBHdxNgIADAILAkAgBSAIKAIQRgRAIAggATYCEAwBCyAIIAE2AhQLIAFFDQELIAEgCDYCGCAFKAIQIgIEQCABIAI2AhAgAiABNgIYCyAFKAIUIgJFDQAgASACNgIUIAIgATYCGAsgAyAAQQFyNgIEIAAgA2ogADYCACADIAdHDQBBsBsgADYCAA8LIABB/wFNBEAgAEF4cUHQG2ohAgJ/QagbKAIAIgRBASAAQQN2dCIAcUUEQEGoGyAAIARyNgIAIAIMAQsgAigCCAshACACIAM2AgggACADNgIMIAMgAjYCDCADIAA2AggPC0EfIQEgAEH///8HTQRAIABBJiAAQQh2ZyICa3ZBAXEgAkEBdGtBPmohAQsgAyABNgIcIANCADcCECABQQJ0QdgdaiEEAn8CQAJ/QawbKAIAIgZBASABdCICcUUEQEGsGyACIAZyNgIAIAQgAzYCAEEYIQFBCAwBCyAAQRkgAUEBdmtBACABQR9HG3QhASAEKAIAIQQDQCAEIgIoAgRBeHEgAEYNAiABQR12IQQgAUEBdCEBIAIgBEEEcWoiBigCECIEDQALIAYgAzYCEEEYIQEgAiEEQQgLIQAgAyICDAELIAIoAggiBCADNgIMIAIgAzYCCEEYIQBBCCEBQQALIQYgASADaiAENgIAIAMgAjYCDCAAIANqIAY2AgBByBtByBsoAgBBAWsiAEF/IAAbNgIACwtsAQJ/QaAbKAIAIgEgAEEHakF4cSICaiEAAkAgAkEAIAAgAU0bRQRAIAA/AEEQdE0NASAAPwBBEHRrQf//A2pBEHZAAEF/RgR/QQAFQQAQAEEBCw0BC0GkG0EwNgIAQX8PC0GgGyAANgIAIAELBgAgACQACwQAIwALuQUBDH8jAEEQayIMJAACQCAEQQdNBEAgDEIANwMIIAQEQCAMQQhqIAMgBPwKAAALQWwgACABIAIgDEEIakEIEAYiACAAIARLGyAAIABBiX9JGyEFDAELIAEoAgBBAWoiDkEBdCIIBEAgAEEAIAj8CwALIAMoAAAiBUEPcSIHQQpLBEBBVCEFDAELIAIgB0EFajYCACADIARqIgJBBGshCCACQQdrIQ0gB0EGaiEPQQQhBiAFQQR2IQVBICAHdCIJQQFyIQpBACECQQEhByADIQQDQAJAIAdBAXFFBEADQCAFQX9zQYCAgIB4cmgiB0EYSUUEQCACQSRqIQIgBCANTQR/IARBA2oFIAQgDWtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLIAYgB0EecSILakECaiEGIAdBAXZBA2wgAmogBSALdkEDcWoiAiAOTw0BAn8gBCANSyAGQQN2IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAQgCGtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQULIAUgCUEBa3EiByAJQQF0QQFrIgsgCmsiEEkEfyAPQQFrBSAFIAtxIgUgEEEAIAUgCU4bayEHIA8LIQUgACACQQF0aiAHQQFrIgs7AQAgAkEBaiECIAUgBmohBiAJQQEgB2sgCyAHQQBKGyAKaiIKSgRAIApBAkgNAUEgIApnIgVrIQ9BASAFQR9zdCEJCyACIA5PDQAgC0EARyEHAn8gBCANSyAGQQN1IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAYgBCAIa0EDdGpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLQWwhBSAKQQFHDQAgAiAOSwRAQVAhBQwBCyAGQSBKDQAgASACQQFrNgIAIAQgBkEHakEDdWogA2shBQsgDEEQaiQAIAULrRkCEX8BfiMAQTBrIgckAEG4fyEIAkAgBUUNACAELAAAIglB/wFxIQ0CQAJAIAlBAEgEQCANQf4Aa0EBdiIGIAVPDQMgDUH/AGsiCEH/AUsNAiAEQQFqIQRBACEFA0AgBSAITwRAIAYhDQwDBSAAIAVqIg0gBCAFQQF2aiIJLQAAQQR2OgAAIA0gCS0AAEEPcToAASAFQQJqIQUMAQsACwALIAUgDU0NAiAHQf8BNgIEIAYgB0EEaiAHQQhqIARBAWoiCiANEAYiBEGIf0sEQCAEIQgMAwtBVCEIIAcoAggiC0EGSw0CIAcoAgQiBUEBdCIMQQJqrUIBIAuthiIYQQQgC3QiCUEIaq18fEILfEL8//////////8Ag0LoAlYNAkFSIQggBUH/AUsNAkHoAiAJa60gBUEBaiIQQQF0rSAYfEIIfFQNAiANIARrIRQgBCAKaiEVIAwgBkGABGoiDCAJakEEaiIWakECaiERIAZBhARqIRcgBkGGBGohE0GAgAIgC3RBEHYhCEEAIQVBASEOQQEgC3QiCkEBayISIQQDQCAFIBBGRQRAAkAgBiAFQQF0Ig9qLwEAIglB//8DRgRAIBMgBEECdGogBToAACAEQQFrIQRBASEJDAELIA5BACAIIAnBShshDgsgDyAWaiAJOwEAIAVBAWohBQwBCwsgBiAOOwGCBCAGIAs7AYAEAkAgBCASRgRAQgAhGEEAIQlBACEIA0AgCSAQRgRAIApBA3YgCkEBdmpBA2oiBkEBdCEJQQAhBEEAIQgDQCAIIApPDQQgCCARaiEQQQAhBQNAIAVBAkZFBEAgEyAFIAZsIARqIBJxQQJ0aiAFIBBqLQAAOgAAIAVBAWohBQwBCwsgCEECaiEIIAQgCWogEnEhBAwACwAFIAYgCUEBdGouAQAhBCAIIBFqIg8gGDcAAEEIIQUDQCAEIAVMRQRAIAUgD2ogGDcAACAFQQhqIQUMAQsLIBhCgYKEiJCgwIABfCEYIAlBAWohCSAEIAhqIQgMAQsACwALIApBA3YgCkEBdmpBA2ohEUEAIQhBACEFA0AgCCAQRkUEQEEAIQkgBiAIQQF0ai4BACIPQQAgD0EAShshDwNAIAkgD0ZFBEAgEyAFQQJ0aiAIOgAAA0AgBSARaiAScSIFIARLDQALIAlBAWohCQwBCwsgCEEBaiEIDAELC0F/IQggBQ0DCyALQR9rIQhBACEFA0AgBSAKRkUEQCAWIBcgBUECdGoiBC0AAkEBdGoiBiAGLwEAIgZBAWo7AQAgBCAIIAZnaiIJOgADIAQgBiAJdCAKazsBACAFQQFqIQUMAQsLAkACQCAOQf//A3EEQCAHQRxqIgQgFSAUEAgiCEGIf0sNAiAHQRRqIAQgDBAJIAdBDGogBCAMEAkgBygCICIIQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAhBA3ZrIgU2AiQgCEEHcQwBCyAEIAcoAigiBUYNASAHIAQgBCAFayAIQQN2IgYgBCAGayAFSRsiBGsiBTYCJCAIIARBA3RrCyIINgIgIAcgBSgAADYCHAtBACEFA0ACQAJAIAhBIU8EQCAHQbAaNgIkDAELIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBDYCJEEBIQkgCEEHcQwBCyAEIAcoAigiBkYNASAHIAQgCEEDdiIJIAQgBmsgBCAJayAGTyIJGyIGayIENgIkIAggBkEDdGsLNgIgIAcgBCgAADYCHCAJRSAFQfsBS3INACAAIAVqIgggB0EUaiAHQRxqIgQQCjoAACAIIAdBDGogBBAKOgABAkAgBygCICIGQSFPBEAgB0GwGjYCJAwBCyAHKAIkIgQgBygCLE8EQCAHIAZBB3E2AiAgByAEIAZBA3ZrIgQ2AiQgByAEKAAANgIcDAMLIAQgBygCKCIJRg0AIAcgBiAEIAlrIAZBA3YiBiAEIAZrIgYgCUkbIgpBA3RrNgIgIAcgBCAKayIENgIkIAcgBCgAADYCHCAGIAlPDQILIAVBAnIhBQsgAEEBaiEMAn8CQANAQbp/IQggBUH9AUsNByAAIAVqIgogB0EUaiAHQRxqEAo6AAAgBSAMaiELIAcoAiAiBkEgSw0BAkAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIENgIkIAZBB3EMAQsgBCAHKAIoIglGDQEgByAEIAQgCWsgBkEDdiIOIAQgDmsgCUkbIglrIgQ2AiQgBiAJQQN0aws2AiAgByAEKAAANgIcCyAFQf0BRg0HIAsgB0EMaiAHQRxqEAo6AAAgBUECaiEFIAcoAiAiBkEgTQRAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgBkEDdmsiCDYCJCAGQQdxDAELIAQgBygCKCIIRg0CIAcgBCAEIAhrIAZBA3YiCSAEIAlrIAhJGyIEayIINgIkIAYgBEEDdGsLNgIgIAcgCCgAADYCHAwBCwsgB0GwGjYCJCAAIAVqIAdBFGogB0EcahAKOgAAIApBA2oMAQsgB0GwGjYCJCALIAdBDGogB0EcahAKOgAAIApBAmoLIABrIQgMBAsgCCAHQRRqIAdBHGoiBBAKOgACIAggB0EMaiAEEAo6AAMgBUEEaiEFIAcoAiAhCAwACwALIAdBHGoiBCAVIBQQCCIIQYh/Sw0BIAdBFGogBCAMEAkgB0EMaiAEIAwQCSAHKAIgIghBIEsNAAJAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBTYCJCAIQQdxDAELIAQgBygCKCIFRg0BIAcgBCAEIAVrIAhBA3YiBiAEIAZrIAVJGyIEayIFNgIkIAggBEEDdGsLIgg2AiAgByAFKAAANgIcC0EAIQUDQAJAAkAgCEEhTwRAIAdBsBo2AiQMAQsgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAIQQN2ayIENgIkQQEhCSAIQQdxDAELIAQgBygCKCIGRg0BIAcgBCAIQQN2IgkgBCAGayAEIAlrIAZPIgkbIgZrIgQ2AiQgCCAGQQN0aws2AiAgByAEKAAANgIcIAlFIAVB+wFLcg0AIAAgBWoiCCAHQRRqIAdBHGoiBBALOgAAIAggB0EMaiAEEAs6AAECQCAHKAIgIgZBIU8EQCAHQbAaNgIkDAELIAcoAiQiBCAHKAIsTwRAIAcgBkEHcTYCICAHIAQgBkEDdmsiBDYCJCAHIAQoAAA2AhwMAwsgBCAHKAIoIglGDQAgByAGIAQgCWsgBkEDdiIGIAQgBmsiBiAJSRsiCkEDdGs2AiAgByAEIAprIgQ2AiQgByAEKAAANgIcIAYgCU8NAgsgBUECciEFCyAAQQFqIQwCfwJAA0BBun8hCCAFQf0BSw0GIAAgBWoiCiAHQRRqIAdBHGoQCzoAACAFIAxqIQsgBygCICIGQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAZBA3ZrIgQ2AiQgBkEHcQwBCyAEIAcoAigiCUYNASAHIAQgBCAJayAGQQN2Ig4gBCAOayAJSRsiCWsiBDYCJCAGIAlBA3RrCzYCICAHIAQoAAA2AhwLIAVB/QFGDQYgCyAHQQxqIAdBHGoQCzoAACAFQQJqIQUgBygCICIGQSBNBEAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIINgIkIAZBB3EMAQsgBCAHKAIoIghGDQIgByAEIAQgCGsgBkEDdiIJIAQgCWsgCEkbIgRrIgg2AiQgBiAEQQN0aws2AiAgByAIKAAANgIcDAELCyAHQbAaNgIkIAAgBWogB0EUaiAHQRxqEAs6AAAgCkEDagwBCyAHQbAaNgIkIAsgB0EMaiAHQRxqEAs6AAAgCkECagsgAGshCAwDCyAIIAdBFGogB0EcaiIEEAs6AAIgCCAHQQxqIAQQCzoAAyAFQQRqIQUgBygCICEIDAALAAtBbCEICyAIQYh/Sw0CC0EAIQUgAUEAQTT8CwAgCCEGQQAhBANAIAUgBkcEQCAAIAVqIggtAAAiCUEMSw0CIAEgCUECdGoiCSAJKAIAQQFqNgIAIAVBAWohBUEBIAgtAAB0QQF1IARqIQQMAQsLQWwhCCAERQ0BIARnIgVBHHNBC0sNASADQSAgBWsiAzYCAEGAgICAeEEBIAN0IARrIgNnIgR2IANHDQEgACAGakEgIARrIgA6AAAgASAAQQJ0aiIAIAAoAgBBAWo2AgAgASgCBCIAQQJJIABBAXFyDQEgAiAGQQFqNgIAIA1BAWohCAwBC0FsIQgLIAdBMGokACAIC/UBAQF/IAJFBEAgAEIANwIAIABBADYCECAAQgA3AghBuH8PCyAAIAE2AgwgACABQQRqNgIQIAJBBE8EQCAAIAEgAmoiAUEEayIDNgIIIAAgAygAADYCACABQQFrLQAAIgEEQCAAQQggAWdBH3NrNgIEIAIPCyAAQQA2AgRBfw8LIAAgATYCCCAAIAEtAAAiAzYCAAJAAkACQCACQQJrDgIBAAILIAAgAS0AAkEQdCADciIDNgIACyAAIAEtAAFBCHQgA2o2AgALIAEgAmpBAWstAAAiAUUEQCAAQQA2AgRBbA8LIAAgAWcgAkEDdGtBCWo2AgQgAguuAQEEfyABIAIvAQAiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQRqNgIEC0wBBH8gACgCBCAAKAIAQQJ0aiICLQACIQMgAi8BACEEIAEgASgCBCIFIAItAAMiAmo2AgQgACAEIAEoAgAgBXRBACACa3ZqNgIAIAMLVgEEfyAAKAIEIAAoAgBBAnRqIgItAAIhAyACLwEAIQQgASACLQADIgIgASgCBGoiBTYCBCAAIAQgAkECdEGwGWooAgAgASgCAEEAIAVrdnFqNgIAIAMLLwEBfyAAIAAoAgQiAUEHcTYCBCAAIAAoAgggAUEDdmsiATYCCCAAIAEoAAA2AgALxQkCDX8CfiMAQRBrIgskACALQQA2AgwgC0EANgIIAn8CQCADQdQJaiIFIAMgC0EIaiALQQxqIAEgAiADQegAahAHIhBBiH9LDQAgCygCCCEIQQogACgCACIJQf8BcSIHIAdBCk8bQQFqIgQgCygCDCIBTwRAAkAgASAETw0AIAQgAWshAkEAIQEDQCABIAhGBEAgBCEBA0AgASACTQRAA0AgAkUNBSADIAJBAnRqQQA2AgAgAkEBayECDAALAAUgAyABQQJ0aiADIAEgAmtBAnRqKAIANgIAIAFBAWshAQwBCwALAAUgASAFaiIKIAJBACAKLQAAIgobIApqOgAAIAFBAWohAQwBCwALAAsgBCEBC0FUIAEgB0EBaksNARogAEEEaiEKIAAgCUH/gYB4cSABQRB0QYCA/AdxcjYCACABQQFqIQ4gA0E0aiEEQQAhAUEAIQIDQCACIA5GRQRAIAMgAkECdCIAaigCACEHIAAgBGogATYCACACQQFqIQIgASAHaiEBDAELCyADQdQHaiEHIAhBA2shAUEAIQADQAJAQQAhAiAAIAFOBEADQCAAIAhODQIgBCAAIAVqLQAAQQJ0aiIBIAEoAgAiAUEBajYCACABIAdqIAA6AAAgAEEBaiEADAALAAUDQCACQQRGRQRAIAQgBSAAIAJyIglqLQAAQQJ0aiIMIAwoAgAiDEEBajYCACAHIAxqIAk6AAAgAkEBaiECDAELCyAAQQRqIQAMAgsACwsgAygCACEIQQAhAEEBIQkDQCAJIA5GDQEgDiAJayEEIAMgCUECdGooAgAhBQJAAkACQAJAAkACQEEBIAl0QQF1IgxBAWsOCAABBAIEBAQDBAtBACECIAVBACAFQQBKGyEGIAAhAQNAIAIgBkYNBSAKIAFBAXRqIg0gByACIAhqai0AADoAASANIAQ6AAAgAkEBaiECIAFBAWohAQwACwALQQAhAiAFQQAgBUEAShshDSAAIQEDQCACIA1GDQQgCiABQQF0aiIGIAcgAiAIamotAAAiDzoAAyAGIAQ6AAIgBiAPOgABIAYgBDoAACACQQFqIQIgAUECaiEBDAALAAtBACECIAVBACAFQQBKGyEGIARB/wFxrSERIAAhAQNAIAIgBkYNAyAKIAFBAXRqIAcgAiAIamoxAABCCIYgEYRCgYCEgJCAwAB+NwAAIAJBAWohAiABQQRqIQEMAAsAC0EAIQIgBUEAIAVBAEobIQYgBEH/AXGtIREgACEBA0AgAiAGRg0CIAogAUEBdGoiBCAHIAIgCGpqMQAAQgiGIBGEQoGAhICQgMAAfiISNwAIIAQgEjcAACACQQFqIQIgAUEIaiEBDAALAAtBACEBIAVBACAFQQBKGyENIARB/wFxrSESIAAhBANAIAEgDUYNASAKIARBAXRqIQ8gByABIAhqajEAAEIIhiAShEKBgISAkIDAAH4hEUEAIQIDQCACIAxORQRAIA8gAkEBdGoiBiARNwAYIAYgETcAECAGIBE3AAggBiARNwAAIAJBEGohAgwBCwsgAUEBaiEBIAQgDGohBAwACwALIAlBAWohCSAFIAhqIQggBSAMbCAAaiEADAALAAsgEAshAiALQRBqJAAgAgu1CAIdfwF+IwBBEGsiDCQAIAAoAgAhBSADQfAEaiIHQQBB8AD8CwBBVCEEAkAgBUH/AXEiDUEMSw0AIANB4AdqIg4gByAMQQhqIAxBDGogASACIANB4AlqEAciFUGIf00EQCAMKAIMIgYgDUsNASADQagFaiEIIANBpAVqIQ8gAEEEaiESIAVBgICAeHEhFiAGQQFqIhAhBCAGIQIDQCAEIgFBAWshBCACIglBAWshAiAHIAlBAnRqKAIARQ0AC0EBIAEgAUEBTRshCkEAIQJBASEEA0AgBCAKRkUEQCAHIARBAnQiAWooAgAhCyABIAhqIAI2AgAgBEEBaiEEIAIgC2ohAgwBCwsgAyACNgKoBSAIIAlBAWoiE0ECdGogAjYCACADQeAFaiELQQAhBCAMKAIIIQEDQCABIARGRQRAIAggBCAOai0AAEECdGoiAiACKAIAIgJBAWo2AgAgAiALaiAEOgAAIARBAWohBAwBCwtBACEBIAhBADYCAEELIA0gBUH/AXFBDEYbIA0gBkEMSRsiCCAGQX9zaiECQQEhBANAIAQgCkZFBEAgByAEQQJ0IgZqKAIAIQUgAyAGaiABNgIAIAUgAiAEanQgAWohASAEQQFqIQQMAQsLIAggECAJayICa0EBaiEGIAIhAQNAIAEgBk9FBEAgAyABQTRsaiEHQQEhBANAIAQgCkZFBEAgByAEQQJ0IgVqIAMgBWooAgAgAXY2AgAgBEEBaiEEDAELCyABQQFqIQEMAQsLIBAgCGshFyAJQQAgCUEAShtBAWohGEEBIQkDQCAJIBhHBEAgECAJayEEIAMgCUECdCIBaigCACEHIAEgD2ooAgAhBiAPIAlBAWoiCUECdGooAgAhDiACIAggBGsiBU0EQCATIAQgF2oiAUEBIAFBAUoiGRsiASABIBNIGyEaIAMgBEE0bGoiGyABQQJ0aiEcIAQgEGohHSAEQRB0QYCAgAhqIR5BASAFdCIfQQJrISADQCAGIA5GDQMgEiAHQQJ0aiEFIAYgC2otAAAhFCABIQQgGQRAIBQgHnKtQoGAgIAQfiEhIBwoAgAhEUEAIQQCQAJAAkACQCAgDgMBAgACCyAFICE3AQgLIAUgITcBAAwBCwNAIAQgEU4NASAFIARBAnRqIgogITcBGCAKICE3ARAgCiAhNwEIIAogITcBACAEQQhqIQQMAAsACyABIQQLA0AgBCAaRkUEQCAdIARrIQogBSAbIARBAnQiEWooAgBBAnRqIAsgDyARaigCAGogCyAPIARBAWoiBEECdGooAgBqIAogCCAUQQIQDwwBCwsgBkEBaiEGIAcgH2ohBwwACwAFIBIgB0ECdGogBiALaiALIA5qIAQgCEEAQQEQDwwCCwALCyAAIAhBEHQgFnIgDXJBgAJyNgIACyAVIQQLIAxBEGokACAEC58DAgF+AX8CQAJAAkACQAJAAkBBASAEIANrdCIIQQFrDggAAQQCBAQEAwQLIAZBGHQgA0EQdGohAwNAIAEgAkYNBSAAIAEtAAAiBCAEQQh0IAVyIAZBAUYbIANyNgEAIAFBAWohASAAQQRqIQAMAAsACyAGQRh0IANBEHRqIQMDQCABIAJGDQQgACABLQAAIgQgBEEIdCAFciAGQQFGGyADciIENgEEIAAgBDYBACABQQFqIQEgAEEIaiEADAALAAsDQCABIAJGDQMgACABLQAAIAMgBSAGEBAiBzcBCCAAIAc3AQAgAUEBaiEBIABBEGohAAwACwALA0AgASACRg0CIAAgAS0AACADIAUgBhAQIgc3ARggACAHNwEQIAAgBzcBCCAAIAc3AQAgAUEBaiEBIABBIGohAAwACwALA0AgASACRg0BIAAgCEECdGohBCABLQAAIAMgBSAGEBAhBwNAIAAgBEZFBEAgACAHNwEYIAAgBzcBECAAIAc3AQggACAHNwEAIABBIGohAAwBCwsgAUEBaiEBIAQhAAwACwALCyYAIANBGHQgAUEQdGogACAAQQh0IAJyIANBAUYbcq1CgYCAgBB+C7sGAQp/IwBBIGsiBSQAIAQvAQIhCyAFQQxqIAIgAxAIIgNBiH9NBEAgBEEEaiEIIAAgAWohCQJAAkACQCABQQRPBEAgCUEDayENQQAgC2tBH3EhDCAFKAIUIQMgBSgCGCEHIAUoAhwhDiAFKAIMIQYgBSgCECEEA0AgBEEgSwRAQbAaIQMMBAsCQCADIA5PBEAgBEEHcSECIARBA3YhBkEBIQQMAQsgAyAHRg0EIAQgBEEDdiICIAMgB2sgAyACayAHTyIEGyIGQQN0ayECCyADIAZrIgMoAAAhBiAERSAAIA1Pcg0CIAggBiACdCAMdkEBdGoiBC0AACEKIAAgBC0AAToAACAIIAYgAiAKaiICdCAMdkEBdGoiBC0AACEKIAAgBC0AAToAASACIApqIQQgAEECaiEADAALAAsgBSgCECIEQSFPBEAgBUGwGjYCFAwDCyAFKAIUIgMgBSgCHE8EQCAFIARBB3EiAjYCECAFIAMgBEEDdmsiAzYCFCAFIAMoAAA2AgwgAiEEDAMLIAMgBSgCGCICRg0CIAUgBCADIAJrIARBA3YiBCADIARrIAJJGyICQQN0ayIENgIQIAUgAyACayICNgIUIAUgAigAADYCDAwCCyACIQQLIAUgBDYCECAFIAM2AhQgBSAGNgIMC0EAIAtrQR9xIQcDQAJAIARBIU8EQCAFQbAaNgIUDAELIAUCfyAFKAIUIgIgBSgCHE8EQCAFIAIgBEEDdmsiAzYCFEEBIQYgBEEHcQwBCyACIAUoAhgiA0YNASAFIAIgBEEDdiIGIAIgA2sgAiAGayADTyIGGyICayIDNgIUIAQgAkEDdGsLIgQ2AhAgBSADKAAAIgI2AgwgBkUgACAJT3INACAIIAIgBHQgB3ZBAXRqIgItAAEhAyAFIAQgAi0AAGo2AhAgACADOgAAIABBAWohACAFKAIQIQQMAQsLA0AgACAJT0UEQCAIIAUoAgwgBSgCECICdCAHdkEBdGoiAy0AASEEIAUgAiADLQAAajYCECAAIAQ6AAAgAEEBaiEADAELC0FsQWwgASAFKAIQQSBHGyAFKAIUIAUoAhhHGyEDCyAFQSBqJAAgAwv9IQEZfyMAQdAAayIFJABBbCEGAkAgAUEGSSADQQpJcg0AAkAgAyACLwAEIgcgAi8AACIKIAIvAAIiCWpqQQZqIgtJDQAgACABQQNqQQJ2IgxqIgggDGoiDSAMaiIMIAAgAWoiEUsNACAELwECIQ4gBUE8aiACQQZqIgIgChAIIgZBiH9LDQEgBUEoaiACIApqIgIgCRAIIgZBiH9LDQEgBUEUaiACIAlqIgIgBxAIIgZBiH9LDQEgBSACIAdqIAMgC2sQCCIGQYh/Sw0BIARBBGohCiARQQNrIRICQCARIAxrQQRJBEAgDCEDIA0hAiAIIQQMAQtBACAOa0EfcSEGQQAhCSAMIQMgDSECIAghBANAIAlBAXEgAyAST3INASAAIAogBSgCPCIJIAUoAkAiC3QgBnZBAnRqIgcvAQA7AAAgBy0AAiEQIActAAMhDyAEIAogBSgCKCITIAUoAiwiFHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEVIActAAMhFiACIAogBSgCFCIXIAUoAhgiGHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEZIActAAMhGiADIAogBSgCACIbIAUoAgQiHHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEdIActAAMhByAAIA9qIg8gCiAJIAsgEGoiCXQgBnZBAnRqIgAvAQA7AAAgBSAJIAAtAAJqNgJAIAAtAAMhCSAEIBZqIgQgCiATIBQgFWoiC3QgBnZBAnRqIgAvAQA7AAAgBSALIAAtAAJqNgIsIAAtAAMhCyACIBpqIgIgCiAXIBggGWoiEHQgBnZBAnRqIgAvAQA7AAAgBSAQIAAtAAJqNgIYIAAtAAMhECADIAdqIgcgCiAbIBwgHWoiAHQgBnZBAnRqIgMvAQA7AAAgBSAAIAMtAAJqNgIEIAkgD2ohACAEIAtqIQQgAiAQaiECIAcgAy0AA2ohAyAFQTxqEBMgBUEoahATciAFQRRqEBNyIAUQE3JBAEchCQwACwALIAAgCEsgBCANS3INAEFsIQYgAiAMSw0BAkACQCAIIABrIglBBE8EQCAIQQNrIRBBACAOa0EfcSELIAUoAkAhBgNAIAZBIU8EQCAFQbAaNgJEDAMLIAUCfyAFKAJEIgcgBSgCTE8EQCAFIAcgBkEDdmsiCTYCREEBIQcgBkEHcQwBCyAHIAUoAkgiCUYNAyAFIAcgBkEDdiIPIAcgCWsgByAPayAJTyIHGyIPayIJNgJEIAYgD0EDdGsLIgY2AkAgBSAJKAAAIgk2AjwgB0UgACAQT3INAiAAIAogCSAGdCALdkECdGoiBi8BADsAACAFIAUoAkAgBi0AAmoiBzYCQCAAIAYtAANqIgkgCiAFKAI8IAd0IAt2QQJ0aiIALwEAOwAAIAUgBSgCQCAALQACaiIGNgJAIAkgAC0AA2ohAAwACwALIAUoAkAiBkEhTwRAIAVBsBo2AkQMAgsgBSgCRCILIAUoAkxPBEAgBSAGQQdxIgc2AkAgBSALIAZBA3ZrIgY2AkQgBSAGKAAANgI8IAchBgwCCyALIAUoAkgiB0YNASAFIAYgCyAHayAGQQN2IgYgCyAGayAHSRsiB0EDdGsiBjYCQCAFIAsgB2siBzYCRCAFIAcoAAA2AjwMAQsgCCAAayEJCwJAIAlBAkkNACAIQQJrIQtBACAOa0EfcSEQA0ACQCAGQSFPBEAgBUGwGjYCRAwBCyAFAn8gBSgCRCIHIAUoAkxPBEAgBSAHIAZBA3ZrIgk2AkRBASEHIAZBB3EMAQsgByAFKAJIIglGDQEgBSAHIAZBA3YiDyAHIAlrIAcgD2sgCU8iBxsiD2siCTYCRCAGIA9BA3RrCyIGNgJAIAUgCSgAACIJNgI8IAdFIAAgC0tyDQAgACAKIAkgBnQgEHZBAnRqIgcvAQA7AAAgBSAFKAJAIActAAJqIgY2AkAgACAHLQADaiEADAELCwNAIAAgC0sNASAAIAogBSgCPCAGdCAQdkECdGoiBy8BADsAACAFIAUoAkAgBy0AAmoiBjYCQCAAIActAANqIQAMAAsACwJAIAAgCE8NACAAIAogBSgCPCAGdEEAIA5rdkECdGoiAC0AADoAACAFAn8gAC0AA0EBRgRAIAUoAkAgAC0AAmoMAQsgBSgCQCIIQR9LDQFBICAIIAAtAAJqIgAgAEEgTxsLNgJACwJAAkAgDSAEayIGQQRPBEAgDUEDayEJQQAgDmtBH3EhByAFKAIsIQADQCAAQSFPBEAgBUGwGjYCMAwDCyAFAn8gBSgCMCIIIAUoAjhPBEAgBSAIIABBA3ZrIgY2AjBBASEIIABBB3EMAQsgCCAFKAI0IgZGDQMgBSAIIABBA3YiCyAIIAZrIAggC2sgBk8iCBsiC2siBjYCMCAAIAtBA3RrCyIANgIsIAUgBigAACIGNgIoIAhFIAQgCU9yDQIgBCAKIAYgAHQgB3ZBAnRqIgAvAQA7AAAgBSAFKAIsIAAtAAJqIgg2AiwgBCAALQADaiIGIAogBSgCKCAIdCAHdkECdGoiBC8BADsAACAFIAUoAiwgBC0AAmoiADYCLCAGIAQtAANqIQQMAAsACyAFKAIsIgBBIU8EQCAFQbAaNgIwDAILIAUoAjAiByAFKAI4TwRAIAUgAEEHcSIINgIsIAUgByAAQQN2ayIANgIwIAUgACgAADYCKCAIIQAMAgsgByAFKAI0IghGDQEgBSAAIAcgCGsgAEEDdiIAIAcgAGsgCEkbIghBA3RrIgA2AiwgBSAHIAhrIgg2AjAgBSAIKAAANgIoDAELIA0gBGshBgsCQCAGQQJJDQAgDUECayEJQQAgDmtBH3EhCwNAAkAgAEEhTwRAIAVBsBo2AjAMAQsgBQJ/IAUoAjAiCCAFKAI4TwRAIAUgCCAAQQN2ayIGNgIwQQEhByAAQQdxDAELIAggBSgCNCIGRg0BIAUgCCAAQQN2IgcgCCAGayAIIAdrIAZPIgcbIghrIgY2AjAgACAIQQN0awsiADYCLCAFIAYoAAAiCDYCKCAHRSAEIAlLcg0AIAQgCiAIIAB0IAt2QQJ0aiIILwEAOwAAIAUgBSgCLCAILQACaiIANgIsIAQgCC0AA2ohBAwBCwsDQCAEIAlLDQEgBCAKIAUoAiggAHQgC3ZBAnRqIggvAQA7AAAgBSAFKAIsIAgtAAJqIgA2AiwgBCAILQADaiEEDAALAAsCQCAEIA1PDQAgBCAKIAUoAiggAHRBACAOa3ZBAnRqIgAtAAA6AAAgBQJ/IAAtAANBAUYEQCAFKAIsIAAtAAJqDAELIAUoAiwiBEEfSw0BQSAgBCAALQACaiIAIABBIE8bCzYCLAsCQAJAIAwgAmsiBkEETwRAIAxBA2shB0EAIA5rQR9xIQggBSgCGCEAA0AgAEEhTwRAIAVBsBo2AhwMAwsgBQJ/IAUoAhwiBCAFKAIkTwRAIAUgBCAAQQN2ayIGNgIcQQEhCSAAQQdxDAELIAQgBSgCICINRg0DIAUgBCAAQQN2IgYgBCANayAEIAZrIA1PIgkbIgRrIgY2AhwgACAEQQN0awsiADYCGCAFIAYoAAAiBDYCFCAJRSACIAdPcg0CIAIgCiAEIAB0IAh2QQJ0aiIALwEAOwAAIAUgBSgCGCAALQACaiIENgIYIAIgAC0AA2oiDSAKIAUoAhQgBHQgCHZBAnRqIgIvAQA7AAAgBSAFKAIYIAItAAJqIgA2AhggDSACLQADaiECDAALAAsgBSgCGCIAQSFPBEAgBUGwGjYCHAwCCyAFKAIcIgggBSgCJE8EQCAFIABBB3EiBDYCGCAFIAggAEEDdmsiADYCHCAFIAAoAAA2AhQgBCEADAILIAggBSgCICIERg0BIAUgACAIIARrIABBA3YiACAIIABrIARJGyIEQQN0ayIANgIYIAUgCCAEayIENgIcIAUgBCgAADYCFAwBCyAMIAJrIQYLAkAgBkECSQ0AIAxBAmshDUEAIA5rQR9xIQcDQAJAIABBIU8EQCAFQbAaNgIcDAELIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBjYCHEEBIQggAEEHcQwBCyAEIAUoAiAiCEYNASAFIAQgAEEDdiIGIAQgCGsgBCAGayAITyIIGyIEayIGNgIcIAAgBEEDdGsLIgA2AhggBSAGKAAAIgQ2AhQgCEUgAiANS3INACACIAogBCAAdCAHdkECdGoiBC8BADsAACAFIAUoAhggBC0AAmoiADYCGCACIAQtAANqIQIMAQsLA0AgAiANSw0BIAIgCiAFKAIUIAB0IAd2QQJ0aiIELwEAOwAAIAUgBSgCGCAELQACaiIANgIYIAIgBC0AA2ohAgwACwALAkAgAiAMTw0AIAIgCiAFKAIUIAB0QQAgDmt2QQJ0aiIALQAAOgAAIAUCfyAALQADQQFGBEAgBSgCGCAALQACagwBCyAFKAIYIgJBH0sNAUEgIAIgAC0AAmoiACAAQSBPGws2AhgLAkAgESADa0EETwRAQQAgDmtBH3EhBCAFKAIEIQADQCAAQSFPBEAgBUGwGjYCCAwDCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgY2AghBASECIABBB3EMAQsgAiAFKAIMIgxGDQMgBSACIABBA3YiCCACIAxrIAIgCGsgDE8iAhsiDGsiBjYCCCAAIAxBA3RrCyIANgIEIAUgBigAACIMNgIAIAJFIAMgEk9yDQIgAyAKIAwgAHQgBHZBAnRqIgAvAQA7AAAgBSAFKAIEIAAtAAJqIgI2AgQgAyAALQADaiIDIAogBSgCACACdCAEdkECdGoiAi8BADsAACAFIAUoAgQgAi0AAmoiADYCBCADIAItAANqIQMMAAsACyAFKAIEIgBBIU8EQCAFQbAaNgIIDAELIAUoAggiBCAFKAIQTwRAIAUgAEEHcSICNgIEIAUgBCAAQQN2ayIANgIIIAUgACgAADYCACACIQAMAQsgBCAFKAIMIgJGDQAgBSAAIAQgAmsgAEEDdiIAIAQgAGsgAkkbIgJBA3RrIgA2AgQgBSAEIAJrIgI2AgggBSACKAAANgIACwJAIBEgA2tBAkkNACARQQJrIQRBACAOa0EfcSEMA0ACQCAAQSFPBEAgBUGwGjYCCAwBCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgY2AghBASEJIABBB3EMAQsgAiAFKAIMIghGDQEgBSACIABBA3YiDSACIAhrIAIgDWsgCE8iCRsiAmsiBjYCCCAAIAJBA3RrCyIANgIEIAUgBigAACICNgIAIAlFIAMgBEtyDQAgAyAKIAIgAHQgDHZBAnRqIgIvAQA7AAAgBSAFKAIEIAItAAJqIgA2AgQgAyACLQADaiEDDAELCwNAIAMgBEsNASADIAogBSgCACAAdCAMdkECdGoiAi8BADsAACAFIAUoAgQgAi0AAmoiADYCBCADIAItAANqIQMMAAsACwJAIAMgEU8NACADIAogBSgCACAAdEEAIA5rdkECdGoiAi0AADoAACACLQADQQFGBEAgBSgCBCACLQACaiEADAELIAUoAgQiAEEfSw0AQSAgACACLQACaiIAIABBIE8bIQALQWxBbEFsQWxBbEFsQWxBbCABIABBIEcbIAUoAgggBSgCDEcbIAUoAhhBIEcbIAUoAhwgBSgCIEcbIAUoAixBIEcbIAUoAjAgBSgCNEcbIAUoAkBBIEcbIAUoAkQgBSgCSEcbIQYMAQtBbCEGCyAFQdAAaiQAIAYLGQAgACgCCCAAKAIQSQRAQQMPCyAAEAxBAAvzHAEWfyMAQdAAayIFJABBbCEIAkAgAUEGSSADQQpJcg0AAkAgAyACLwAEIgYgAi8AACIKIAIvAAIiCWpqQQZqIhJJDQAgACABQQNqQQJ2IgtqIgcgC2oiDiALaiILIAAgAWoiD0sNACAELwECIQwgBUE8aiACQQZqIgIgChAIIghBiH9LDQEgBUEoaiACIApqIgIgCRAIIghBiH9LDQEgBUEUaiACIAlqIgIgBhAIIghBiH9LDQEgBSACIAZqIAMgEmsQCCIIQYh/Sw0BIARBBGohCiAPQQNrIRICQCAPIAtrQQRJBEAgCyEDIA4hAiAHIQQMAQtBACAMa0EfcSEIQQAhBiALIQMgDiECIAchBANAIAZBAXEgAyAST3INASAKIAUoAjwiBiAFKAJAIgl0IAh2QQF0aiINLQAAIRAgACANLQABOgAAIAogBSgCKCINIAUoAiwiEXQgCHZBAXRqIhMtAAAhFSAEIBMtAAE6AAAgCiAFKAIUIhMgBSgCGCIWdCAIdkEBdGoiFC0AACEXIAIgFC0AAToAACAKIAUoAgAiFCAFKAIEIhh0IAh2QQF0aiIZLQAAIRogAyAZLQABOgAAIAogBiAJIBBqIgZ0IAh2QQF0aiIJLQABIRAgBSAGIAktAABqNgJAIAAgEDoAASAKIA0gESAVaiIGdCAIdkEBdGoiCS0AASENIAUgBiAJLQAAajYCLCAEIA06AAEgCiATIBYgF2oiBnQgCHZBAXRqIgktAAEhDSAFIAYgCS0AAGo2AhggAiANOgABIAogFCAYIBpqIgZ0IAh2QQF0aiIJLQABIQ0gBSAGIAktAABqNgIEIAMgDToAASADQQJqIQMgAkECaiECIARBAmohBCAAQQJqIQAgBUE8ahATIAVBKGoQE3IgBUEUahATciAFEBNyQQBHIQYMAAsACyAAIAdLIAQgDktyDQBBbCEIIAIgC0sNAQJAIAcgAGtBBE4EQCAHQQNrIRBBACAMa0EfcSENA0AgBSgCQCIGQSFPBEAgBUGwGjYCRAwDCyAFAn8gBSgCRCIIIAUoAkxPBEAgBSAIIAZBA3ZrIgg2AkRBASEJIAZBB3EMAQsgCCAFKAJIIglGDQMgBSAIIAZBA3YiESAIIAlrIAggEWsgCU8iCRsiEWsiCDYCRCAGIBFBA3RrCyIGNgJAIAUgCCgAACIINgI8IAlFIAAgEE9yDQIgCiAIIAZ0IA12QQF0aiIILQABIQkgBSAGIAgtAABqNgJAIAAgCToAACAKIAUoAjwgBSgCQCIGdCANdkEBdGoiCC0AASEJIAUgBiAILQAAajYCQCAAIAk6AAEgAEECaiEADAALAAsgBSgCQCIGQSFPBEAgBUGwGjYCRAwBCyAFKAJEIgkgBSgCTE8EQCAFIAZBB3EiCDYCQCAFIAkgBkEDdmsiBjYCRCAFIAYoAAA2AjwgCCEGDAELIAkgBSgCSCIIRg0AIAUgBiAJIAhrIAZBA3YiBiAJIAZrIAhJGyIIQQN0ayIGNgJAIAUgCSAIayIINgJEIAUgCCgAADYCPAtBACAMa0EfcSEIA0ACQCAGQSFPBEAgBUGwGjYCRAwBCyAFAn8gBSgCRCIJIAUoAkxPBEAgBSAJIAZBA3ZrIgw2AkRBASEJIAZBB3EMAQsgCSAFKAJIIgxGDQEgBSAJIAZBA3YiDSAJIAxrIAkgDWsgDE8iCRsiDWsiDDYCRCAGIA1BA3RrCyIGNgJAIAUgDCgAACIMNgI8IAlFIAAgB09yDQAgCiAMIAZ0IAh2QQF0aiIJLQABIQwgBSAGIAktAABqNgJAIAAgDDoAACAAQQFqIQAgBSgCQCEGDAELCwNAIAAgB09FBEAgCiAFKAI8IAUoAkAiBnQgCHZBAXRqIgktAAEhDCAFIAYgCS0AAGo2AkAgACAMOgAAIABBAWohAAwBCwsCQCAOIARrQQROBEAgDkEDayEJA0AgBSgCLCIAQSFPBEAgBUGwGjYCMAwDCyAFAn8gBSgCMCIHIAUoAjhPBEAgBSAHIABBA3ZrIgY2AjBBASEHIABBB3EMAQsgByAFKAI0IgZGDQMgBSAHIABBA3YiDCAHIAZrIAcgDGsgBk8iBxsiDGsiBjYCMCAAIAxBA3RrCyIANgIsIAUgBigAACIGNgIoIAdFIAQgCU9yDQIgCiAGIAB0IAh2QQF0aiIHLQABIQYgBSAAIActAABqNgIsIAQgBjoAACAKIAUoAiggBSgCLCIAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAEgBEECaiEEDAALAAsgBSgCLCIAQSFPBEAgBUGwGjYCMAwBCyAFKAIwIgYgBSgCOE8EQCAFIABBB3EiBzYCLCAFIAYgAEEDdmsiADYCMCAFIAAoAAA2AiggByEADAELIAYgBSgCNCIHRg0AIAUgACAGIAdrIABBA3YiACAGIABrIAdJGyIHQQN0ayIANgIsIAUgBiAHayIHNgIwIAUgBygAADYCKAsDQAJAIABBIU8EQCAFQbAaNgIwDAELIAUCfyAFKAIwIgcgBSgCOE8EQCAFIAcgAEEDdmsiBjYCMEEBIQcgAEEHcQwBCyAHIAUoAjQiBkYNASAFIAcgAEEDdiIJIAcgBmsgByAJayAGTyIHGyIJayIGNgIwIAAgCUEDdGsLIgA2AiwgBSAGKAAAIgY2AiggB0UgBCAOT3INACAKIAYgAHQgCHZBAXRqIgctAAEhBiAFIAAgBy0AAGo2AiwgBCAGOgAAIARBAWohBCAFKAIsIQAMAQsLA0AgBCAOT0UEQCAKIAUoAiggBSgCLCIAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAAgBEEBaiEEDAELCwJAIAsgAmtBBE4EQCALQQNrIQ4DQCAFKAIYIgBBIU8EQCAFQbAaNgIcDAMLIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBDYCHEEBIQYgAEEHcQwBCyAEIAUoAiAiB0YNAyAFIAQgAEEDdiIGIAQgB2sgBCAGayAHTyIGGyIHayIENgIcIAAgB0EDdGsLIgA2AhggBSAEKAAAIgQ2AhQgBkUgAiAOT3INAiAKIAQgAHQgCHZBAXRqIgQtAAEhByAFIAAgBC0AAGo2AhggAiAHOgAAIAogBSgCFCAFKAIYIgB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAASACQQJqIQIMAAsACyAFKAIYIgBBIU8EQCAFQbAaNgIcDAELIAUoAhwiByAFKAIkTwRAIAUgAEEHcSIENgIYIAUgByAAQQN2ayIANgIcIAUgACgAADYCFCAEIQAMAQsgByAFKAIgIgRGDQAgBSAAIAcgBGsgAEEDdiIAIAcgAGsgBEkbIgRBA3RrIgA2AhggBSAHIARrIgQ2AhwgBSAEKAAANgIUCwNAAkAgAEEhTwRAIAVBsBo2AhwMAQsgBQJ/IAUoAhwiBCAFKAIkTwRAIAUgBCAAQQN2ayIENgIcQQEhBiAAQQdxDAELIAQgBSgCICIHRg0BIAUgBCAAQQN2Ig4gBCAHayAEIA5rIAdPIgYbIgdrIgQ2AhwgACAHQQN0awsiADYCGCAFIAQoAAAiBDYCFCAGRSACIAtPcg0AIAogBCAAdCAIdkEBdGoiBC0AASEHIAUgACAELQAAajYCGCACIAc6AAAgAkEBaiECIAUoAhghAAwBCwsDQCACIAtPRQRAIAogBSgCFCAFKAIYIgB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAACACQQFqIQIMAQsLAkAgDyADa0EETgRAA0AgBSgCBCIAQSFPBEAgBUGwGjYCCAwDCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgQ2AghBASECIABBB3EMAQsgAiAFKAIMIgRGDQMgBSACIABBA3YiCyACIARrIAIgC2sgBE8iAhsiC2siBDYCCCAAIAtBA3RrCyIANgIEIAUgBCgAACIENgIAIAJFIAMgEk9yDQIgCiAEIAB0IAh2QQF0aiICLQABIQQgBSAAIAItAABqNgIEIAMgBDoAACAKIAUoAgAgBSgCBCIAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAEgA0ECaiEDDAALAAsgBSgCBCIAQSFPBEAgBUGwGjYCCAwBCyAFKAIIIgQgBSgCEE8EQCAFIABBB3EiAjYCBCAFIAQgAEEDdmsiADYCCCAFIAAoAAA2AgAgAiEADAELIAQgBSgCDCICRg0AIAUgACAEIAJrIABBA3YiACAEIABrIAJJGyICQQN0ayIANgIEIAUgBCACayICNgIIIAUgAigAADYCAAsDQAJAIABBIU8EQCAFQbAaNgIIDAELIAUCfyAFKAIIIgIgBSgCEE8EQCAFIAIgAEEDdmsiBDYCCEEBIQIgAEEHcQwBCyACIAUoAgwiBEYNASAFIAIgAEEDdiILIAIgBGsgAiALayAETyICGyILayIENgIIIAAgC0EDdGsLIgA2AgQgBSAEKAAAIgQ2AgAgAkUgAyAPT3INACAKIAQgAHQgCHZBAXRqIgItAAEhBCAFIAAgAi0AAGo2AgQgAyAEOgAAIANBAWohAyAFKAIEIQAMAQsLA0AgAyAPT0UEQCAKIAUoAgAgBSgCBCIAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAAgA0EBaiEDDAELC0FsQWxBbEFsQWxBbEFsQWwgASAFKAIEQSBHGyAFKAIIIAUoAgxHGyAFKAIYQSBHGyAFKAIcIAUoAiBHGyAFKAIsQSBHGyAFKAIwIAUoAjRHGyAFKAJAQSBHGyAFKAJEIAUoAkhHGyEIDAELQWwhCAsgBUHQAGokACAICxoAIAAEQCABBEAgAiAAIAERBQAPCyAAEAILCyoBAn8jAEEQayIAJAAgAEEANgIIIABCADcDACAAEBchASAAQRBqJAAgAQvWAQECfwJAIAAoAgAiAUUgACgCBEVzDQBBwOwFIAEgACgCCBAYIgFFDQAgASAAKQIANwL86gEgAUGE6wFqIAAoAgg2AgAgAUEANgKc6wEgAUEANgKQ6wEgAUEANgLU6wEgAUEANgLE6wEgAUIANwKk6wEgAUEANgK46QEgAUEANgK87AUgAUIANwK86wEgAUEANgKs6wEgAUIBNwKU6wEgAUIANwPo6wEgAUGBgIDAADYCzOsBIAFCADcC7OoBIAFBADYCuOsBIAFCADcDsOsBIAEhAgsgAgsVACABBEAgAiAAIAERBwAPCyAAEAELrgEBBH8CQCAARQ0AIAAoApDrAQRAQUAPCyAAKAKE6wEhAiAAKAKA6wEhASAAEBogACgCwOsBIAEgAhAVIABBADYCwOsBIAAoAqzrASIDBEACQAJAAkACQCADKAIAIgQEQCABRQ0CIAIgBCABEQUADAELIAFFDQILIAIgAyABEQUADAILIAQQAgsgAxACCyAAQQA2AqzrAQsgAQRAIAIgACABEQUADAELIAAQAgtBAAtSAQN/AkAgACgCmOsBIgFFDQAgASgCACABKAK01QEiAiABKAK41QEiAxAVIAIEQCADIAEgAhEFAAwBCyABEAILIABBADYCqOsBIABCADcDmOsBC5QFAgR/An4jAEEQayIGJAACQCABIAJFckUEQEF/IQQMAQsCQEEBQQUgAxsiBCACSwRAIAJFIANBAUZyDQIgBkGo6r5pNgIMIAJFIgBFBEAgBkEMaiABIAL8CgAACyAGKAIMQajqvmlGDQIgBkHQ1LTCATYCDCAARQRAIAZBDGogASAC/AoAAAsgBigCDEFwcUHQ1LTCAUYNAgwBCyAAQQBBMPwLAEEBIQUCQCADQQFGDQAgAyEFIAEoAAAiA0Go6r5pRg0AIANBcHFB0NS0wgFHDQFBCCEEIAJBCEkNAiAAQQE2AhQgASgAACECIABBCDYCGCAAIAJB0NS0wgFrNgIcIAAgATUABDcDAEEAIQQMAgsgAiABIAIgBRAcIgJJBEAgAiEEDAILIAAgAjYCGCABIARqIgVBAWstAAAiAkEIcQRAQXIhBAwCCyACQSBxIgNFBEAgBS0AACIFQacBSwRAQXAhBAwDCyAFQQdxrUIBIAVBA3ZBCmqthiIIQgOIfiAIfCEJIARBAWohBAsgAkEGdiEFIAJBAnYhBwJAAkACQAJAIAJBA3EiAkEBaw4DAAECAwsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAdBAXEhBwJ+AkACQAJAAkAgBUEBaw4DAQIDAAtCfyADRQ0DGiABIARqMQAADAMLIAEgBGozAABCgAJ8DAILIAEgBGo1AAAMAQsgASAEaikAAAshCCAAIAc2AiAgACACNgIcIAAgCDcDAEEAIQQgAEEANgIUIAAgCCAJIAMbIgg3AwggAEKAgAggCCAIQoCACFobPgIQDAELQXYhBAsgBkEQaiQAIAQLXwEBf0G4fyEDIAFBAUEFIAIbIgFPBH8gACABakEBay0AACIAQQNxQQJ0QcAaaigCACABaiAAQQR2QQxxQdAaaigCAGogAEEgcSIBRWogAUEFdiAAQcAASXFqBUG4fwsLzQECA38CfiMAQTBrIgMkAAJAA0AgAUEFTwRAAkAgACgAAEFwcUHQ1LTCAUYEQEJ+IQUgAUEISQ0EIAAoAAQiBEF3Sw0EIARBCGoiAiABSw0EIARBgX9JDQEMBAsgAyAAIAFBABAbIQJCfiADKQMAQgAgAygCFEEBRxsgAhsiBUJ9Vg0DIAUgBnwiBiAFVCECQn4hBSACDQMgACABQQAQHiICQYh/Sw0DCyABIAJrIQEgACACaiEADAELC0J+IAYgARshBQsgA0EwaiQAIAUL4gEBAn8jAEFAaiIDJAACQAJAIAFBCEkgAnINACAAKAAAQXBxQdDUtMIBRw0AQXJBuH8gACgABCIAQQhqIgIgASACSRsgAEF3SxshAgwBCyADQRBqIAAgASACEBsiAkGIf0sNAAJAIAINACABIAMoAigiAmshASAAIAJqIQQDQCAEIAEgA0EEahAfIgJBiH9LDQIgASACQQNqIgJJDQEgASACayEBIAIgBGohBCADKAIIRQ0ACyADKAIwBH8gAUEESQ0BIARBBGoFIAQLIABrIQIMAQtBuH8hAgsgA0FAayQAIAILZAEBf0G4fyEDAkAgAUEDSQ0AIAAtAAIhASACIAAvAAAiAEEBcTYCBCACIABBAXZBA3EiAzYCACACIAAgAUEQdHJBA3YiADYCCAJAAkAgA0EBaw4DAgEAAQtBbA8LIAAhAwsgAwtNAQF/AkAgAkUNACABIAAoAqzpASICRg0AIAAgAjYCuOkBIAAgATYCrOkBIAAoArDpASEDIAAgATYCsOkBIAAgASADIAJrajYCtOkBCwsyAAJAAkACQCAAKAKo6wFBAWoOAwIAAQALIAAQGkEADwsgAEEANgKo6wELIAAoApzrAQv4CgIXfwF+IwBBgAFrIgkkAAJ/IAVFBEBBAAwBCyAFKAIIIQ0gBSgCBAsiD0EARyANQQBHcSEXIABBrNABaiEYIABBoDBqIRkgAEG40AFqIRAgAEGYIGohGiANQQhrIRsgAEGo0ABqIRwgD0EIaiERIA0gD2ohDiAAQRBqIRIgAEGQ6gFqIRMgASEMAkACQAJAA0BBAUEFIAAoAuzqASIKGyELAkADQCAEIAtJDQECQCAEQQRJIApyDQAgAygAAEFwcUHQ1LTCAUcNAEG4fyEIIARBCEkNBiADKAAEIgdBd0sEQEFyIQgMBwsgBCAHQQhqIgZJDQYgB0GAf0sEQCAGIQgMBwsgBCAGayEEIAMgBmohAwwBCwsCQCAFBEAgACAFECMMAQsgABAkIBdFDQAgDyEHAkAgDUEISQ0AIAcoAABBt8jC4X5HDQAgACAHKAAENgKg6wFBYiEIIA1BCEYNBiAcIBEgGyASEA4iBkGIf0sNBiAJQR82AnwgCSAJQfwAaiIVIAlB+ABqIhYgBiARaiIGIA4gBmsQBiIHQYh/Sw0GIAkoAnwiCkEfSw0GIAkoAngiC0EJTw0GIBogCSAKQYAKQYALIAsgEBAlIAlBNDYCfCAJIBUgFiAGIAdqIgYgDiAGaxAGIgdBiH9LDQYgCSgCfCIKQTRLDQYgCSgCeCILQQpPDQYgGSAJIApBoAtBgA0gCyAQECUgCUEjNgJ8IAkgFSAWIAYgB2oiBiAOIAZrEAYiB0GIf0sNBiAJKAJ8IgpBI0sNBiAJKAJ4IgtBCk8NBiASIAkgCkHADUHQDiALIBAQJSAGIAdqIgZBDGoiByAOSw0GIA4gB2shCkEAIQcDQCAHQQNHBEAgBigAACILQQFrIApPDQggGCAHQQJ0aiALNgIAIAdBAWohByAGQQRqIQYMAQsLIAYgD2siBkGIf0sNBiAAQoGAgIAQNwOI6gEgBiAPaiEHCyAAIAAoAqzpASIGNgK46QEgACgCsOkBIQggACAHNgKw6QEgACAONgKs6QEgACAHIAggBmtqNgK06QELIAAgDCACECBBuH8hCCAEQQVBCSAAKALs6gEiBhtJDQQgA0EBQQUgBhsgBhAcIgdBiH9LBEAgByEGDAQLIAQgB0EDakkNBCAAIAMgBxAmIgZBiH9LDQMgACgCuOsBIgYEQCAAIAAoAtDpASIIIAYgBiAISxs2AtDpAQsgAiAMaiEKIAQgB2shBCADIAdqIQMgDCEHA0AgAyAEIAkQHyIIQYh/SwRAIAghBgwFCyAIIARBA2siC0sEQEG4fyEGDAULIANBA2oiAyAKIAMgCkkbIAogAyAHTxshBEFsIQYCQAJAAkACQAJAAkACQAJAIAkoAgAOAwECAAwLIAAgByAEIAdrIAMgCEEAECchBgwECyAIIAogB2tLDQkgB0UEQCAIDQIMBQsgCCIGRQ0FIAcgAyAG/AoAAAwFCyAJKAIIIgYgBCAHa0sNCCAHDQEgBkUNAwtBtn8hBgwICyAGRQ0AIAcgAy0AACAG/AsACyAGQYh/Sw0GDAELQQAhBgsgACgC9OoBBEAgEyAHIAYQKAsgCyAIayEEIAMgCGohAyAGIAdqIQcgCSgCBEUNAAsgACkDwOkBIh1Cf1EgHSAHIAxrrFFyRQRAQWwhCAwFCyAAKALg6QEEQEFqIQggBEEESQ0FIAAoAvDqAUUEQCADKAAAIBMQKadHDQYLIARBBGshBCADQQRqIQMLIAcgDGsiBkGJf08NAyACIAZrIQIgBiAMaiEMQQEhFAwBCwsgBARAQbh/IQgMAwsgDCABayEIDAILQbp/IQYLQbh/IAYgBkF2RhsgBiAUGyEICyAJQYABaiQAIAgL4gEBAX8gAQRAIAAgACgCuOkBIAEoAgQgASgCCGpHNgKk6wEgABAkIAAgASgCqNUBNgKg6wEgACABKAIEIgI2ArTpASAAIAI2ArDpASAAIAIgASgCCGoiAjYCrOkBIAAgAjYCuOkBIAEoAqzVAQRAIABCgYCAgBA3A4jqASAAIAFBpNAAajYCDCAAIAFBlCBqNgIIIAAgAUGcMGo2AgQgACABQQxqNgIAIAAgASgCqNABNgKs0AEgACABKAKs0AE2ArDQASAAIAEoArDQATYCtNABDwsgAEIANwOI6gEPCyAAECQLuAEAIABCADcCrOkBIABCADcD8OkBIABBjICA4AA2AqhQIABBADYCoOsBIABCADcDiOoBIABBATYClOsBIABCAzcDgOoBIABBtOkBakIANwIAIABB+OkBakIANwMAIABB9A4pAgA3AqzQASAAQbTQAWpB/A4oAgA2AgAgACAAQRBqNgIAIAAgAEGgMGo2AgQgACAAQZggajYCCCAAIABBqNAAajYCDCAAQQFBBSAAKALs6gEbNgK86QELnAUCCX8BfiAAQQxqIQ8gAkEBaiENQYCAAiAFdEEQdiEMQQAhAkEBIQdBASAFdCIKQQFrIg4hCQNAIAIgDUZFBEACQCABIAJBAXQiC2ovAQAiCEH//wNGBEAgDyAJQQN0aiACNgIAIAlBAWshCUEBIQgMAQsgB0EAIAwgCMFKGyEHCyAGIAtqIAg7AQAgAkEBaiECDAELCyAAIAU2AgQgACAHNgIAAkAgCSAORgRAIAZB6gBqIQxBACEJQQAhBwNAIAkgDUYEQCAKQQN2IApBAXZqQQNqIgFBAXQhCUEAIQhBACEHA0AgByAKTw0EIAcgDGohDUEAIQIDQCACQQJGRQRAIA8gASACbCAIaiAOcUEDdGogAiANai0AADYCACACQQFqIQIMAQsLIAdBAmohByAIIAlqIA5xIQgMAAsABSABIAlBAXRqLgEAIQggByAMaiILIBA3AABBCCECA0AgAiAITkUEQCACIAtqIBA3AAAgAkEIaiECDAELCyAQQoGChIiQoMCAAXwhECAJQQFqIQkgByAIaiEHDAELAAsACyAKQQN2IApBAXZqQQNqIQxBACEHQQAhCANAIAcgDUYNAUEAIQIgASAHQQF0ai4BACILQQAgC0EAShshCwNAIAIgC0ZFBEAgDyAIQQN0aiAHNgIAA0AgCCAMaiAOcSIIIAlLDQALIAJBAWohAgwBCwsgB0EBaiEHDAALAAsgAEEIaiEHIAVBH2shBUEAIQgDQCAIIApGRQRAIAYgByAIQQN0aiIAKAIEIgFBAXRqIgIgAi8BACICQQFqOwEAIAAgBSACZ2oiCToAAyAAIAIgCXQgCms7AQAgACABIARqLQAAOgACIAAgAyABQQJ0aigCADYCBCAIQQFqIQgMAQsLC+sBACAAQcDpAWogASACIAAoAuzqARAbIgFBiH9NBH8gAQRAQbh/DwsCQCAAKAKw6wFBAUcNACAAKAKs6wFFDQAgABAqCwJAIAAoAtzpASIBRQ0AIAAoAqDrASABRg0AQWAPCwJAIAAoAuDpAQRAIAAgACgC8OoBIgFFNgL06gEgAQ0BIABBkOoBakEAQdgA/AsAIABC+erQ0OfJoeThADcDsOoBIABCz9bTvtLHq9lCNwOg6gEgAELW64Lu6v2J9eAANwOY6gEMAQsgAEEANgL06gELIAAgACkD8OkBIAKtfDcD8OkBQQAFIAELC8WoAQIofwF+IwBB0AJrIgYkAAJAAkAgACgClOsBIgcEfyAAKALQ6QEFQYCACAsgBEkNAAJAIARBAkkNACADLQAAIg5BA3EhESAHBH8gACgC0OkBBUGAgAgLIQwCQAJAAkACQAJAAkACQAJAAkACQCARQQFrDgMDAQACCyAAKAKI6gENAEFiIQgMCwsgBEEFSQ0IQQMhByADKAAAIQgCfwJ/AkACQAJAIA5BAnZBA3EiDkECaw4CAQIACyAIQQ52Qf8HcSEKIAhBBHZB/wdxIQkgDkEARwwDCyAIQRJ2IQogCEEEdkH//wBxIQlBBAwBCyADLQAEQQp0IAhBFnZyIQogCEEEdkH//w9xIQlBBQshB0EBCyELQbp/IQggAUEBIAkbRQ0KIAkgDEsNCCAJQQZJIAtxBEBBaCEIDAsLIAcgCmoiDyAESw0IIAwgAiACIAxLGyIOIAlJDQogACABIAIgCSAFIA5BABArAkAgACgCpOsBRSAJQYEGSXINAEEAIQgDQCAIQYOAAUsNASAIQUBrIQgMAAsACyARQQNGBEAgAyAHaiEOIAAoAgwiBS0AAUEIdCEHIAAoAvzrASEIIAtFBEAgBwRAIAZB4AFqIA4gChAIIgxBiH9LDQkgBUEEaiEOIAggCWohDSAFLwECIRIgCUEETwRAIA1BA2shFkEAIBJrQR9xIRMgBigC6AEhBSAGKALsASEHIAYoAvABIRAgBigC4AEhCyAGKALkASEMA0AgDEEgSwRAQbAaIQUMCgsCQCAFIBBPBEAgDEEHcSEKIAxBA3YhC0EBIQwMAQsgBSAHRg0KIAwgDEEDdiIKIAUgB2sgBSAKayAHTyIMGyILQQN0ayEKCyAFIAtrIgUoAAAhCyAMRSAIIBZPcg0IIAggDiALIAp0IBN2QQJ0aiIMLwEAOwAAIAggDC0AA2oiCCAOIAsgCiAMLQACaiIMdCATdkECdGoiCi8BADsAACAIIAotAANqIQggDCAKLQACaiEMDAALAAsgBigC5AEiDEEhTwRAIAZBsBo2AugBDAkLIAYoAugBIgcgBigC8AFPBEAgBiAMQQdxIgU2AuQBIAYgByAMQQN2ayIHNgLoASAGIAcoAAA2AuABIAUhDAwJCyAHIAYoAuwBIgVGDQggBiAMIAcgBWsgDEEDdiIKIAcgCmsgBUkbIgVBA3RrIgw2AuQBIAYgByAFayIFNgLoASAGIAUoAAA2AuABDAgLIAggCSAOIAogBRARIQwMCAsgBwRAIAggCSAOIAogBRASIQwMCAsgCCAJIA4gCiAFEBQhDAwHCyAAQazVAWohDiADIAdqIQUgAEGo0ABqIQggACgC/OsBIQcgC0UEQCAIIAUgCiAOEA0iDEGIf0sNByAKIAxNDQMgByAJIAUgDGogCiAMayAIEBEhDAwHCyAJRQRAQbp/IQwMBwsgCkUEQEFsIQwMBwtBDyELIAlBCHYiDCAJIApLBH8gCkEEdCAJbgVBDwtBBHQiDUGMCGooAgBsIA1BiAhqKAIAaiILQQV2IAtqIA1BgAhqKAIAIA1BhAhqKAIAIAxsakkEQCAIIAUgCiAOEA4iDEGIf0sNByAKIAxNDQMgByAJIAUgDGogCiAMayAIEBIhDAwHCyAIIAUgCiAOEA0iDEGIf0sNBiAKIAxNDQIgByAJIAUgDGogCiAMayAIEBQhDAwGC0ECIQkCfwJAAkACQCAOQQJ2QQNxQQFrDgMBAAIAC0EBIQkgDkEDdgwCCyADLwAAQQR2DAELIARBAkYNCEEDIQkgAy8AACADLQACQRB0ckEEdgshEEG6fyEIIAFBASAQG0UNCSAMIBBJDQcgAiAQSQ0JIAAgASACIBAgBSAMIAIgAiAMSxtBARArIAQgCSAQaiIPQSBqSQRAIAQgD0kNCCADIAlqIQUgACgC/OsBIQgCQCAAKAKE7AFBAkYEQCAQQYCABGsiDgRAIAggBSAO/AoAAAsgAEGI7AFqIAUgDmpBgIAE/AoAAAwBCyAQRQ0AIAggBSAQ/AoAAAsgACAQNgKI6wEgACAAKAL86wE2AvjqAQwHCyAAQQA2AoTsASAAIBA2AojrASAAIAMgCWoiBTYC+OoBIAAgBSAQajYCgOwBDAYLAn8CQAJAAkAgDkECdkEDcUEBaw4DAQACAAsgDkEDdiEQQQEMAgsgBEECRg0IIAMvAABBBHYhEEECDAELIARBBEkNByADLwAAIAMtAAJBEHRyQQR2IRBBAwshCUG6fyEIIAFBASAQG0UNCCAMIBBJDQYgAiAQSQ0IIAAgASACIBAgBSAMIAIgAiAMSxtBARArIAMgCWoiDi0AACEFIAAoAvzrASEIAkAgACgChOwBQQJGBEAgEEGAgARrIgcEQCAIIAUgB/wLAAsgAEGI7AFqIA4tAABBgIAE/AsADAELIBBFDQAgCCAFIBD8CwALIAAgEDYCiOsBIAAgACgC/OsBNgL46gEgCUEBaiEPDAULQbh/IQwMAwsgCiEMCyAGIAw2AuQBIAYgBTYC6AEgBiALNgLgAQsCQCANIAhrQQJJDQAgDUECayEHQQAgEmtBH3EhCgNAAkAgDEEhTwRAIAZBsBo2AugBDAELIAYCfyAGKALoASIFIAYoAvABTwRAIAYgBSAMQQN2ayIFNgLoAUEBIRkgDEEHcQwBCyAFIAYoAuwBIgtGDQEgBiAFIAxBA3YiEyAFIAtrIAUgE2sgC08iGRsiC2siBTYC6AEgDCALQQN0awsiDDYC5AEgBiAFKAAAIgU2AuABIBlFIAcgCElyDQAgCCAOIAUgDHQgCnZBAnRqIgUvAQA7AAAgBiAGKALkASAFLQACaiIMNgLkASAIIAUtAANqIQgMAQsLA0AgByAISQ0BIAggDiAGKALgASAMdCAKdkECdGoiBS8BADsAACAGIAYoAuQBIAUtAAJqIgw2AuQBIAggBS0AA2ohCAwACwALAkAgCCANTw0AIAggDiAGKALgASAMdEEAIBJrdkECdGoiBS0AADoAACAFLQADQQFGBEAgBigC5AEgBS0AAmohDAwBCyAGKALkASIMQR9LDQBBICAMIAUtAAJqIgUgBUEgTxshDAtBbEFsIAkgDEEgRxsgBigC6AEgBigC7AFHGyEMCyAAKAKE7AFBAkYEQCAAQYjsAWogACgCgOwBQYCABGtBgIAE/AoAACAJQYCABGsiBQRAIAAoAvzrASIIQeD/A2ogCCAF/AoAAAsgACAAKAL86wFB4P8DajYC/OsBIAAgACgCgOwBQSBrNgKA7AELIAxBiH9LDQEgACAJNgKI6wEgAEEBNgKI6gEgACAAKAL86wE2AvjqASARQQJGBEAgACAAQajQAGo2AgwLIA8iCEGIf0sNAwsgACgClOsBBH8gACgC0OkBBUGAgAgLIQUgBCAPRg0BIAQgD2shDiAAKAK06QEhCyADIARqIQkgACgCpOsBIQcCfwJAAn8gAyAPaiIELQAAIgzAIgNBAE4EQCAEQQFqDAELIANBf0YEQCAOQQNJDQUgBEEDaiEDIAQvAAFBgP4BaiEMDAILIA5BAUYNBCAELQABIAxBCHRyQYCAAmshDCAEQQJqCyEDIAwNAEFsIQggAyAJRw0EQQAhDCAODAELQbh/IQggA0EBaiIKIAlLDQMgAy0AACIDQQNxDQEgAEEQaiAAIANBBnZBI0EJIAogCSAKa0HADUHQDkGADyAAKAKM6gEgByAMIABBrNUBaiINECwiCEGIf0sNASAAQZggaiAAQQhqIANBBHZBA3FBH0EIIAggCmoiCiAJIAprQYAKQYALQZATIAAoAozqASAAKAKk6wEgDCANECwiEUGIf0sNAUFsIQggAEGgMGogAEEEaiADQQJ2QQNxQTRBCSAKIBFqIgMgCSADa0GgC0GADUGgFSAAKAKM6gEgACgCpOsBIAwgDRAsIglBiH9LDQMgAyAJaiAEawsiCEGIf0sNAgJAIAFBAEcgAkEAR3FFIAxBAEpxDQACQAJAIAEgAiAFIAIgBUkbIgNBACADQQBKG2ogC2siA0H8//8fTQRAIAcgA0GBgIAISXIgDEEJSHINAiAGQeABaiAAKAIIIAwQLQwBCyAGQeABaiAAKAIIIAwQLSAGKALkAUEZSyEbIAcNAQsgBigC4AFBE0shBwsgDiAIayEDIAQgCGohBSAAQQA2AqTrASAAKAKE7AEhBAJAIAcEQAJ/IARBAUYEQCAAKAL86wEMAQsgASACQQAgAkEAShtqCyEVIAYgACgC+OoBIgg2AswCIAAoAoDsASESIAxFBEAgASECDAILIAAoArjpASEUIAAoArTpASEXIAAoArDpASEOIABBATYCjOoBIABBrNABaiEkIAZB1AFqIRxBACEEA0AgBEEDRkUEQCAcIARBAnQiAmogAiAkaigCADYCACAEQQFqIQQMAQsLQWwhCCAGQagBaiICIAUgAxAIQYh/Sw0FIAZBvAFqIAIgACgCABAuIAZBxAFqIAIgACgCCBAuIAZBzAFqIAIgACgCBBAuQQggDCAMQQhOGyIlQQAgJUEAShshGSAMQQFrISYgASAOayEdIAYoArABIQQgBigC2AEhByAGKALUASEPIAYoAqwBIQMgBigCtAEhCyAGKAK4ASEYIAYoAsgBIScgBigC0AEhKCAGKALAASEpIAYoAqgBIQIgBigCxAEhEyAGKALMASEWIAYoArwBIR8gG0UhKkEAIRADQCAPIREgECAZRgRAIAYgFjYCzAEgBiAfNgK8ASAGIAQ2ArABIAYgEzYCxAEgBiACNgKoASAAQZjsAWohEyAAQYjsBWohFiAAQYjsAWohGCAVQSBrIRogG0UhHyABIQIDQCAMIBlHBEAgBigCwAEgBigCvAFBA3RqIgMtAAIhCiAGKALQASAGKALMAUEDdGoiBC0AAiERIAYoAsgBIAYoAsQBQQN0aiIFLQADIQ8gBC0AAyEbIAMtAAMhHiAFLwEAISEgBC8BACEiIAMvAQAhIyAFKAIEIQ0gAygCBCEQIAQoAgQhCQJAIAUtAAIiA0ECTwRAAkAgHyADQRlJckUEQCANIAYoAqgBIg0gBigCrAEiBHRBBSADa3ZBBXRqIQsCQCADIARqQQVrIgRBIU8EQCAGQbAaNgKwAQwBCyAGKAKwASIFIAYoArgBTwRAIAYgBEEHcSIDNgKsASAGIAUgBEEDdmsiBDYCsAEgBiAEKAAAIg02AqgBIAMhBAwBCyAFIAYoArQBIgNGDQAgBiAEIAUgA2sgBEEDdiIEIAUgBGsgA0kbIgNBA3RrIgQ2AqwBIAYgBSADayIDNgKwASAGIAMoAAAiDTYCqAELIAYgBEEFaiIHNgKsASALIA0gBHRBG3ZqIQsMAQsgBiAGKAKsASIEIANqIgc2AqwBIAYoAqgBIAR0QQAgA2t2IA1qIQsgB0EhTwRAIAZBsBo2ArABDAELIAYoArABIgQgBigCuAFPBEAgBiAHQQdxIgM2AqwBIAYgBCAHQQN2ayIENgKwASAGIAQoAAA2AqgBIAMhBwwBCyAEIAYoArQBIgNGDQAgBiAHIAQgA2sgB0EDdiIFIAQgBWsgA0kbIgNBA3RrIgc2AqwBIAYgBCADayIDNgKwASAGIAMoAAA2AqgBCyAGKQLUASEuIAYgCzYC1AEgBiAuNwLYAQwBCyAQRSEEIANFBEAgHCAQQQBHQQJ0aigCACEDIAYgHCAEQQJ0aigCACILNgLUASAGIAM2AtgBIAYoAqwBIQcMAQsgBiAGKAKsASIDQQFqIgc2AqwBAkACQCAEIA1qIAYoAqgBIAN0QR92aiIDQQNGBEAgBigC1AFBAWsiA0F/IAMbIQsMAQsgHCADQQJ0aigCACIEQX8gBBshCyADQQFGDQELIAYgBigC2AE2AtwBCyAGIAYoAtQBNgLYASAGIAs2AtQBCyAKIBFqIQMCQCARRQRAIAchBAwBCyAGIAcgEWoiBDYCrAEgBigCqAEgB3RBACARa3YgCWohCQsCQCADQRRJDQAgBEEhTwRAIAZBsBo2ArABDAELIAYoArABIgUgBigCuAFPBEAgBiAEQQdxIgM2AqwBIAYgBSAEQQN2ayIENgKwASAGIAQoAAA2AqgBIAMhBAwBCyAFIAYoArQBIgNGDQAgBiAEIAUgA2sgBEEDdiIEIAUgBGsgA0kbIgNBA3RrIgQ2AqwBIAYgBSADayIDNgKwASAGIAMoAAA2AqgBCwJAIApFBEAgBCEDDAELIAYgBCAKaiIDNgKsASAGKAKoASAEdEEAIAprdiAQaiEQCwJAIANBIU8EQEGwGiEEIAZBsBo2ArABDAELIAYoArABIgQgBigCuAFPBEAgBiADQQdxIgU2AqwBIAYgBCADQQN2ayIENgKwASAGIAQoAAA2AqgBIAUhAwwBCyAEIAYoArQBIgVGDQAgBiAEIAQgBWsgA0EDdiIHIAQgB2sgBUkbIgVrIgQ2ArABIAYgAyAFQQN0ayIDNgKsASAGIAQoAAA2AqgBCwJAIBkgJkYNACAGIB5BAnRBsBlqKAIAIAYoAqgBIgVBACADIB5qIgNrdnEgI2o2ArwBIAYgG0ECdEGwGWooAgAgBUEAIAMgG2oiA2t2cSAiajYCzAECQCADQSFPBEBBsBohBCAGQbAaNgKwAQwBCyAGKAK4ASAETQRAIAYgA0EHcSIHNgKsASAGIAQgA0EDdmsiBDYCsAEgBiAEKAAAIgU2AqgBIAchAwwBCyAEIAYoArQBIgdGDQAgBiAEIAQgB2sgA0EDdiIFIAQgBWsgB0kbIgVrIgQ2ArABIAYgAyAFQQN0ayIDNgKsASAGIAQoAAAiBTYCqAELIAYgAyAPaiIDNgKsASAGIA9BAnRBsBlqKAIAIAVBACADa3ZxICFqNgLEASADQSFPBEAgBkGwGjYCsAEMAQsgBigCuAEgBE0EQCAGIANBB3E2AqwBIAYgBCADQQN2ayIDNgKwASAGIAMoAAA2AqgBDAELIAQgBigCtAEiBUYNACAGIAMgBCAFayADQQN2IgMgBCADayAFSRsiA0EDdGs2AqwBIAYgBCADayIDNgKwASAGIAMoAAA2AqgBCwJAAkAgACgChOwBQQJGBEAgBigCzAIiBSAGQeABaiAZQQdxQQxsaiIKKAIAIgRqIg0gACgCgOwBIgNLBEAgAyAFRwRAIAMgBWsiAyAVIAJrSw0LIAIgBSADEC8gCiAEIANrIgQ2AgAgAiADaiECCyAGIBg2AswCIABBADYChOwBAkACQAJAIARBgIAESg0AIAIgCigCBCIPIARqIgdqIBpLDQAgB0EgaiAVIAJrTQ0BCyAGIAooAgg2AoABIAYgCikCADcDeCACIBUgBkH4AGogBkHMAmogFiAOIBcgFBAwIQcMAQsgBCAYaiERIAIgBGohAyAKKAIIIQUgGCkAACEuIAIgGCkACDcACCACIC43AAACQCAEQRFJDQAgEykAACEuIAIgEykACDcAGCACIC43ABAgBEEQa0ERSA0AIAJBIGohBCATIQ0DQCANKQAQIS4gBCANKQAYNwAIIAQgLjcAACANKQAgIS4gBCANKQAoNwAYIAQgLjcAECANQSBqIQ0gBEEgaiIEIANJDQALCyADIAVrIQQgBiARNgLMAiADIA5rIAVJBEAgBSADIBdrSw0PIBQgFCAEIA5rIgRqIg0gD2pPBEAgD0UNAiADIA0gD/wKAAAMAgtBACAEayIRBEAgAyANIBH8CgAACyAEIA9qIQ8gAyAEayEDIA4hBAsgBUEQTwRAIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIA9BEUgNASADIA9qIQUgA0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwBCwJAIAVBB00EQCADIAQtAAA6AAAgAyAELQABOgABIAMgBC0AAjoAAiADIAQtAAM6AAMgAyAEIAVBAnQiBUHgGmooAgBqIgQoAAA2AAQgBCAFQYAbaigCAGshBAwBCyADIAQpAAA3AAALIA9BCUkNACADIA9qIQ0gA0EIaiIFIARBCGoiBGtBD0wEQANAIAUgBCkAADcAACAEQQhqIQQgBUEIaiIFIA1JDQAMAgsACyAEKQAAIS4gBSAEKQAINwAIIAUgLjcAACAPQRlIDQAgA0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyANSQ0ACwsgB0GIf0sEQCAHIQgMDgsgCiALNgIIIAogCTYCBCAKIBA2AgAgECAdaiEEIBYhEgwDCyANQSBrIQMCQAJAIA0gEksNACACIAooAgQiESAEaiIHaiADSw0AIAdBIGogFSACa00NAQsgBiAKKAIINgKQASAGIAopAgA3A4gBIAIgFSADIAZBiAFqIAZBzAJqIBIgDiAXIBQQMSEHDAILIAIgBGohAyAKKAIIIQogBSkAACEuIAIgBSkACDcACCACIC43AAACQCAEQRFJDQAgBSkAECEuIAIgBSkAGDcAGCACIC43ABAgBEEQa0ERSA0AIAVBEGohBCACQSBqIQUDQCAEKQAQIS4gBSAEKQAYNwAIIAUgLjcAACAEKQAgIS4gBSAEKQAoNwAYIAUgLjcAECAEQSBqIQQgBUEgaiIFIANJDQALCyADIAprIQQgBiANNgLMAiADIA5rIApJBEAgCiADIBdrSw0NIBQgFCAEIA5rIgRqIgUgEWpPBEAgEUUNAyADIAUgEfwKAAAMAwtBACAEayINBEAgAyAFIA38CgAACyAEIBFqIREgAyAEayEDIA4hBAsgCkEQTwRAIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIBFBEUgNAiADIBFqIQUgA0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwCCwJAIApBB00EQCADIAQtAAA6AAAgAyAELQABOgABIAMgBC0AAjoAAiADIAQtAAM6AAMgAyAEIApBAnQiBUHgGmooAgBqIgQoAAA2AAQgBCAFQYAbaigCAGshBAwBCyADIAQpAAA3AAALIBFBCUkNASADIBFqIQogA0EIaiIFIARBCGoiBGtBD0wEQANAIAUgBCkAADcAACAEQQhqIQQgBUEIaiIFIApJDQAMAwsACyAEKQAAIS4gBSAEKQAINwAIIAUgLjcAACARQRlIDQEgA0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAKSQ0ACwwBCwJAAkAgBigCzAIiBCAGQeABaiAZQQdxQQxsaiIFKAIAIg1qIhEgEksNACACIAUoAgQiCiANaiIHaiAaSw0AIAdBIGogFSACa00NAQsgBiAFKAIINgKgASAGIAUpAgA3A5gBIAIgFSAGQZgBaiAGQcwCaiASIA4gFyAUEDAhBwwBCyACIA1qIQMgBSgCCCEFIAQpAAAhLiACIAQpAAg3AAggAiAuNwAAAkAgDUERSQ0AIAQpABAhLiACIAQpABg3ABggAiAuNwAQIA1BEGtBEUgNACAEQRBqIQQgAkEgaiEPA0AgBCkAECEuIA8gBCkAGDcACCAPIC43AAAgBCkAICEuIA8gBCkAKDcAGCAPIC43ABAgBEEgaiEEIA9BIGoiDyADSQ0ACwsgAyAFayEEIAYgETYCzAIgAyAOayAFSQRAIAUgAyAXa0sNDCAUIBQgBCAOayIEaiINIApqTwRAIApFDQIgAyANIAr8CgAADAILQQAgBGsiEQRAIAMgDSAR/AoAAAsgBCAKaiEKIAMgBGshAyAOIQQLIAVBEE8EQCAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACAKQRFIDQEgAyAKaiEFIANBEGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgBUkNAAsMAQsCQCAFQQdNBEAgAyAELQAAOgAAIAMgBC0AAToAASADIAQtAAI6AAIgAyAELQADOgADIAMgBCAFQQJ0IgVB4BpqKAIAaiIEKAAANgAEIAQgBUGAG2ooAgBrIQQMAQsgAyAEKQAANwAACyAKQQlJDQAgAyAKaiENIANBCGoiBSAEQQhqIgRrQQ9MBEADQCAFIAQpAAA3AAAgBEEIaiEEIAVBCGoiBSANSQ0ADAILAAsgBCkAACEuIAUgBCkACDcACCAFIC43AAAgCkEZSA0AIANBGGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgDUkNAAsLIAdBiH9LBEAgByEIDAsLIAZB4AFqIBlBB3FBDGxqIgMgCzYCCCADIAk2AgQgAyAQNgIAIBAgHWohBAsgAiAHaiECIBlBAWohGSAEIAlqIR0MAQsLIAYoArABIAYoArQBRw0HIAYoAqwBQSBHDQcgDCAlayEQA0ACQCAMIBBMBEBBACEEA0AgBEEDRg0CICQgBEECdCIDaiADIBxqKAIANgIAIARBAWohBAwACwALIAZB4AFqIBBBB3FBDGxqIQQCfwJAIAAoAoTsAUECRgRAIAYoAswCIgUgBCgCACIDaiINIAAoAoDsASIHSwRAIAUgB0cEQCAHIAVrIgcgFSACa0sNCyACIAUgBxAvIAQgAyAHayIDNgIAIAIgB2ohAgsgBiAYNgLMAiAAQQA2AoTsAQJAAkACQCADQYCABEoNACACIAQoAgQiCyADaiIHaiAaSw0AIAdBIGogFSACa00NAQsgBiAEKAIINgJQIAYgBCkCADcDSCACIBUgBkHIAGogBkHMAmogFiAOIBcgFBAwIQcMAQsgAyAYaiEKIAIgA2ohCSAEKAIIIQUgGCkAACEuIAIgGCkACDcACCACIC43AAACQCADQRFJDQAgEykAACEuIAIgEykACDcAGCACIC43ABAgA0EQa0ERSA0AIAJBIGohBCATIQMDQCADKQAQIS4gBCADKQAYNwAIIAQgLjcAACADKQAgIS4gBCADKQAoNwAYIAQgLjcAECADQSBqIQMgBEEgaiIEIAlJDQALCyAJIAVrIQQgBiAKNgLMAiAJIA5rIAVJBEAgBSAJIBdrSw0PIBQgFCAEIA5rIgNqIgQgC2pPBEAgC0UNAiAJIAQgC/wKAAAMAgtBACADayIKBEAgCSAEIAr8CgAACyADIAtqIQsgCSADayEJIA4hBAsgBUEQTwRAIAQpAAAhLiAJIAQpAAg3AAggCSAuNwAAIAtBEUgNASAJIAtqIQUgCUEQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwBCwJAIAVBB00EQCAJIAQtAAA6AAAgCSAELQABOgABIAkgBC0AAjoAAiAJIAQtAAM6AAMgCSAEIAVBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyAJIAQpAAA3AAALIAtBCUkNACAJIAtqIQUgCUEIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAVJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACALQRlIDQAgCUEYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwsgB0GJf08EQCAHIQgMDgsgFiESIAIgB2oMAwsgDUEgayEHAkACQCANIBJLDQAgAiAEKAIEIg8gA2oiCWogB0sNACAJQSBqIBUgAmtNDQELIAYgBCgCCDYCYCAGIAQpAgA3A1ggAiAVIAcgBkHYAGogBkHMAmogEiAOIBcgFBAxIQkMAgsgAiADaiEHIAQoAgghCiAFKQAAIS4gAiAFKQAINwAIIAIgLjcAAAJAIANBEUkNACAFKQAQIS4gAiAFKQAYNwAYIAIgLjcAECADQRBrQRFIDQAgBUEQaiEEIAJBIGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAcgCmshBCAGIA02AswCIAcgDmsgCkkEQCAKIAcgF2tLDQ0gFCAUIAQgDmsiA2oiBCAPak8EQCAPRQ0DIAcgBCAP/AoAAAwDC0EAIANrIgUEQCAHIAQgBfwKAAALIAMgD2ohDyAHIANrIQcgDiEECyAKQRBPBEAgBCkAACEuIAcgBCkACDcACCAHIC43AAAgD0ERSA0CIAcgD2ohBSAHQRBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAVJDQALDAILAkAgCkEHTQRAIAcgBC0AADoAACAHIAQtAAE6AAEgByAELQACOgACIAcgBC0AAzoAAyAHIAQgCkECdCIDQeAaaigCAGoiBCgAADYABCAEIANBgBtqKAIAayEEDAELIAcgBCkAADcAAAsgD0EJSQ0BIAcgD2ohBSAHQQhqIgMgBEEIaiIEa0EPTARAA0AgAyAEKQAANwAAIARBCGohBCADQQhqIgMgBUkNAAwDCwALIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIA9BGUgNASAHQRhqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAVJDQALDAELAkACQCAGKALMAiIHIAQoAgAiCmoiDSASSw0AIAIgBCgCBCILIApqIglqIBpLDQAgCUEgaiAVIAJrTQ0BCyAGIAQoAgg2AnAgBiAEKQIANwNoIAIgFSAGQegAaiAGQcwCaiASIA4gFyAUEDAhCQwBCyACIApqIQMgBCgCCCEFIAcpAAAhLiACIAcpAAg3AAggAiAuNwAAAkAgCkERSQ0AIAcpABAhLiACIAcpABg3ABggAiAuNwAQIApBEGtBEUgNACAHQRBqIQQgAkEgaiEHA0AgBCkAECEuIAcgBCkAGDcACCAHIC43AAAgBCkAICEuIAcgBCkAKDcAGCAHIC43ABAgBEEgaiEEIAdBIGoiByADSQ0ACwsgAyAFayEEIAYgDTYCzAIgAyAOayAFSQRAIAUgAyAXa0sNDCAUIBQgBCAOayIEaiIHIAtqTwRAIAtFDQIgAyAHIAv8CgAADAILQQAgBGsiCgRAIAMgByAK/AoAAAsgBCALaiELIAMgBGshAyAOIQQLIAVBEE8EQCAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACALQRFIDQEgAyALaiEFIANBEGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgBUkNAAsMAQsCQCAFQQdNBEAgAyAELQAAOgAAIAMgBC0AAToAASADIAQtAAI6AAIgAyAELQADOgADIAMgBCAFQQJ0IgVB4BpqKAIAaiIEKAAANgAEIAQgBUGAG2ooAgBrIQQMAQsgAyAEKQAANwAACyALQQlJDQAgAyALaiEHIANBCGoiBSAEQQhqIgRrQQ9MBEADQCAFIAQpAAA3AAAgBEEIaiEEIAVBCGoiBSAHSQ0ADAILAAsgBCkAACEuIAUgBCkACDcACCAFIC43AAAgC0EZSA0AIANBGGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAlBiH9LBEAgCSEIDAsLIAIgCWoLIQIgEEEBaiEQDAELCyAAKAKE7AEhBCAGKALMAiEIDAMFICkgH0EDdGoiBS0AAiEaICggFkEDdGoiCS0AAiEeICcgE0EDdGoiDS0AAyEhIAktAAMhIiAFLQADISMgDS8BACErIAkvAQAhLCAFLwEAIS0gDSgCBCEPIAUoAgQhBSAJKAIEIQoCQAJAIA0tAAIiCUECTwRAIAIgA3QhICAqIAlBGUlyRQRAICBBBSAJa3ZBBXQgD2ohDwJAIAMgCWpBBWsiA0EgSwRAQbAaIQQMAQsgBCAYTwRAIAYgA0EHcSIJNgKsASAEIANBA3ZrIgQoAAAhAiAJIQMMAQsgBCALRg0AIAYgAyAEIAtrIANBA3YiAiAEIAJrIAtJGyICQQN0ayIDNgKsASAEIAJrIgQoAAAhAgsgBiADQQVqIg02AqwBIA8gAiADdEEbdmohDwwCCyAGIAMgCWoiDTYCrAEgIEEAIAlrdiAPaiEPIA1BIEsEQEGwGiEEDAILIAQgGE8EQCAGIA1BB3EiAzYCrAEgBCANQQN2ayIEKAAAIQIgAyENDAILIAQgC0YNASAGIA0gBCALayANQQN2IgIgBCACayALSRsiAkEDdGsiDTYCrAEgBCACayIEKAAAIQIMAQsgBUUhICAJRQRAIBwgIEECdGooAgAhDyAcIAVBAEdBAnRqKAIAIREgAyENDAILIAYgA0EBaiINNgKsASAPIAIgA3RBH3ZqICBqIgNBA0YEQCARQQFrIgNBfyADGyEPDAELIBwgA0ECdGooAgAiCUF/IAkbIQ8gA0EBRg0BCyAGIAc2AtwBCyAaIB5qIQMgBiAPNgLUASAGIBE2AtgBAkAgHkUEQCANIQkMAQsgBiANIB5qIgk2AqwBIAIgDXRBACAea3YgCmohCgsCQCADQRRJDQAgCUEgSwRAQbAaIQQMAQsgBCAYTwRAIAYgCUEHcSIDNgKsASAEIAlBA3ZrIgQoAAAhAiADIQkMAQsgBCALRg0AIAYgCSAEIAtrIAlBA3YiAiAEIAJrIAtJGyICQQN0ayIJNgKsASAEIAJrIgQoAAAhAgsCQCAaRQRAIAkhAwwBCyAGIAkgGmoiAzYCrAEgAiAJdEEAIBprdiAFaiEFCwJAIANBIEsEQEGwGiEEDAELIAQgGE8EQCAGIANBB3EiBzYCrAEgBCADQQN2ayIEKAAAIQIgByEDDAELIAQgC0YNACAGIAMgBCALayADQQN2IgIgBCACayALSRsiAkEDdGsiAzYCrAEgBCACayIEKAAAIQILAkAgECAmRg0AICNBAnRBsBlqKAIAIAJBACADICNqIgNrdnEhByAiQQJ0QbAZaigCACACQQAgAyAiaiIDa3ZxIQ0CQAJ/AkACQCADQSBLBEBBsBohBAwBCyAEIBhPBEAgBiADQQdxIgk2AqwBIAQgA0EDdmsMAwsgBCALRw0BCyADIQkMAgsgBiADIAQgC2sgA0EDdiICIAQgAmsgC0kbIgJBA3RrIgk2AqwBIAQgAmsLIgQoAAAhAgsgByAtaiEfIA0gLGohFiAGIAkgIWoiBzYCrAEgIUECdEGwGWooAgAgAkEAIAdrdnEgK2ohEwJ/AkACQCAHQSBLBEBBsBohBAwBCyAEIBhPBEAgBiAHQQdxIgM2AqwBIAQgB0EDdmsMAwsgBCALRw0BCyAHIQMMAgsgBiAHIAQgC2sgB0EDdiICIAQgAmsgC0kbIgJBA3RrIgM2AqwBIAQgAmsLIgQoAAAhAgsgBkHgAWogEEEMbGoiByAPNgIIIAcgCjYCBCAHIAU2AgAgEEEBaiEQIAUgHWogCmohHSARIQcMAQsACwALAn8CQAJAAkAgBA4DAQIAAgsgBiAAKAL46gEiCDYCzAJBACEEIAEgAkEAIAJBAEobaiENIAAoAoDsASERAn8CQCAMRQRAIAEhBQwBCyAAKAK46QEhDyAAKAK06QEhECAAKAKw6QEhDiAAQQE2AozqASAAQazQAWohFSAGQYwCaiESA0AgBEEDRkUEQCASIARBAnQiAmogAiAVaigCADYCACAEQQFqIQQMAQsLIAZB4AFqIgIgBSADEAhBiH9LDQcgBkH0AWogAiAAKAIAEC4gBkH8AWogAiAAKAIIEC4gBkGEAmogAiAAKAIEEC4gG0UhHCABIQUCQANAIAxFDQEgBigC+AEgBigC9AFBA3RqIgItAAIhCSAGKAKIAiAGKAKEAkEDdGoiBC0AAiEWIAYoAoACIAYoAvwBQQN0aiIILQADIRQgBC0AAyEXIAItAAMhGSAILwEAIRggBC8BACEdIAIvAQAhGiAIKAIEIQcgAigCBCEDIAQoAgQhAgJAIAgtAAIiBEECTwRAAkAgHCAEQRlJckUEQCAGKALgASITIAYoAuQBIgh0QQUgBGt2QQV0IAdqIQsCQCAEIAhqQQVrIgRBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIHIAYoAvABTwRAIAYgBEEHcSIINgLkASAGIAcgBEEDdmsiBDYC6AEgBiAEKAAAIhM2AuABIAghBAwBCyAHIAYoAuwBIghGDQAgBiAEIAcgCGsgBEEDdiIEIAcgBGsgCEkbIghBA3RrIgQ2AuQBIAYgByAIayIINgLoASAGIAgoAAAiEzYC4AELIAYgBEEFaiIKNgLkASALIBMgBHRBG3ZqIQsMAQsgBiAGKALkASIIIARqIgo2AuQBIAYoAuABIAh0QQAgBGt2IAdqIQsgCkEhTwRAIAZBsBo2AugBDAELIAYoAugBIgggBigC8AFPBEAgBiAKQQdxIgQ2AuQBIAYgCCAKQQN2ayIINgLoASAGIAgoAAA2AuABIAQhCgwBCyAIIAYoAuwBIgRGDQAgBiAKIAggBGsgCkEDdiIHIAggB2sgBEkbIgRBA3RrIgo2AuQBIAYgCCAEayIENgLoASAGIAQoAAA2AuABCyAGKQKMAiEuIAYgCzYCjAIgBiAuNwKQAgwBCyADRSEIIARFBEAgEiADQQBHQQJ0aigCACEEIAYgEiAIQQJ0aigCACILNgKMAiAGIAQ2ApACIAYoAuQBIQoMAQsgBiAGKALkASIEQQFqIgo2AuQBAkACQCAHIAhqIAYoAuABIAR0QR92aiIEQQNGBEAgBigCjAJBAWsiBEF/IAQbIQsMAQsgEiAEQQJ0aigCACIIQX8gCBshCyAEQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIAs2AowCCyAJIBZqIQgCQCAWRQRAIAohBAwBCyAGIAogFmoiBDYC5AEgBigC4AEgCnRBACAWa3YgAmohAgsCQCAIQRRJDQAgBEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgcgBigC8AFPBEAgBiAEQQdxIgg2AuQBIAYgByAEQQN2ayIENgLoASAGIAQoAAA2AuABIAghBAwBCyAHIAYoAuwBIghGDQAgBiAEIAcgCGsgBEEDdiIEIAcgBGsgCEkbIghBA3RrIgQ2AuQBIAYgByAIayIINgLoASAGIAgoAAA2AuABCwJAIAlFBEAgBCEIDAELIAYgBCAJaiIINgLkASAGKALgASAEdEEAIAlrdiADaiEDCwJAIAhBIU8EQEGwGiEEIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiAIQQdxIgc2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABIAchCAwBCyAEIAYoAuwBIgdGDQAgBiAEIAQgB2sgCEEDdiIJIAQgCWsgB0kbIgdrIgQ2AugBIAYgCCAHQQN0ayIINgLkASAGIAQoAAA2AuABCwJAIAxBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgdBACAIIBlqIghrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgB0EAIAggF2oiCGt2cSAdajYChAICQCAIQSFPBEBBsBohBCAGQbAaNgLoAQwBCyAGKALwASAETQRAIAYgCEEHcSIJNgLkASAGIAQgCEEDdmsiBDYC6AEgBiAEKAAAIgc2AuABIAkhCAwBCyAEIAYoAuwBIglGDQAgBiAEIAQgCWsgCEEDdiIHIAQgB2sgCUkbIgdrIgQ2AugBIAYgCCAHQQN0ayIINgLkASAGIAQoAAAiBzYC4AELIAYgCCAUaiIINgLkASAGIBRBAnRBsBlqKAIAIAdBACAIa3ZxIBhqNgL8ASAIQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgBE0EQCAGIAhBB3E2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABDAELIAQgBigC7AEiB0YNACAGIAggBCAHayAIQQN2IgggBCAIayAHSRsiCEEDdGs2AuQBIAYgBCAIayIENgLoASAGIAQoAAA2AuABCyAGKALMAiIEIANqIgkgACgCgOwBIgdNBEAgCUEgayEHIAYgAzYCqAEgBiACNgKsASAGIAs2ArABAkACQAJAIAkgEUsNACAFIAIgA2oiCGogB0sNACAIQSBqIA0gBWtNDQELIAZBQGsgBigCsAE2AgAgBiAGKQOoATcDOCAFIA0gByAGQThqIAZBzAJqIBEgDiAQIA8QMSEIDAELIAMgBWohByAEKQAAIS4gBSAEKQAINwAIIAUgLjcAAAJAIANBEUkNACAEKQAQIS4gBSAEKQAYNwAYIAUgLjcAECADQRBrQRFIDQAgBEEQaiEEIAVBIGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAcgC2shBCAGIAk2AswCIAcgDmsgC0kEQCALIAcgEGtLDQwgDyAPIAQgDmsiA2oiBCACak8EQCACRQ0CIAcgBCAC/AoAAAwCC0EAIANrIgkEQCAHIAQgCfwKAAALIAYgAiADaiICNgKsASAHIANrIQcgDiEECyALQRBPBEAgBCkAACEuIAcgBCkACDcACCAHIC43AAAgAkERSA0BIAIgB2ohAiAHQRBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAJJDQALDAELAkAgC0EHTQRAIAcgBC0AADoAACAHIAQtAAE6AAEgByAELQACOgACIAcgBC0AAzoAAyAHIAQgC0ECdCIDQeAaaigCAGoiBCgAADYABCAEIANBgBtqKAIAayEEDAELIAcgBCkAADcAAAsgAkEJSQ0AIAIgB2ohCSAHQQhqIgMgBEEIaiIEa0EPTARAA0AgAyAEKQAANwAAIARBCGohBCADQQhqIgMgCUkNAAwCCwALIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIAJBGUgNACAHQRhqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAlJDQALCyAIQYh/Sw0MIAxBAWshDCAFIAhqIQUMAQsLIAxBAEwNCCAEIAdHBEBBun8hCCAHIARrIgcgDSAFa0sNCyAFIAQgBxAvIAUgB2ohBSADIAdrIQMLIAYgAEGI7AFqIgQ2AswCIABBADYChOwBIABBiOwFaiERIAYgAzYCqAEgBiACNgKsASAGIAs2ArABAkACQAJAIANBgIAESg0AIAUgAiADaiIIaiANQSBrSw0AIAhBIGogDSAFa00NAQsgBiAGKAKwATYCMCAGIAYpA6gBNwMoIAUgDSAGQShqIAZBzAJqIBEgDiAQIA8QMCEIDAELIAMgBGohCSADIAVqIQcgBCkAACEuIAUgBCkACDcACCAFIC43AAACQCADQRFJDQAgACkAmOwBIS4gBSAAQaDsAWopAAA3ABggBSAuNwAQIANBEGtBEUgNACAAQZjsAWohBCAFQSBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAdJDQALCyAHIAtrIQQgBiAJNgLMAiAHIA5rIAtJBEAgCyAHIBBrSw0KIA8gDyAEIA5rIgNqIgQgAmpPBEAgAkUNAiAHIAQgAvwKAAAMAgtBACADayIJBEAgByAEIAn8CgAACyAGIAIgA2oiAjYCrAEgByADayEHIA4hBAsgC0EQTwRAIAQpAAAhLiAHIAQpAAg3AAggByAuNwAAIAJBEUgNASACIAdqIQIgB0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyACSQ0ACwwBCwJAIAtBB00EQCAHIAQtAAA6AAAgByAELQABOgABIAcgBC0AAjoAAiAHIAQtAAM6AAMgByAEIAtBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyAHIAQpAAA3AAALIAJBCUkNACACIAdqIQkgB0EIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAlJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACACQRlIDQAgB0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAJSQ0ACwsgCEGIf0sNCiAFIAhqIQUgDEEBayIKRQ0AIA1BIGshHCAbRSEYA0AgBigC+AEgBigC9AFBA3RqIgItAAIhCSAGKAKIAiAGKAKEAkEDdGoiBC0AAiETIAYoAoACIAYoAvwBQQN0aiIILQADIRQgBC0AAyEXIAItAAMhGSAILwEAIRsgBC8BACEdIAIvAQAhGiAIKAIEIQcgAigCBCEDIAQoAgQhDAJAIAgtAAIiAkECTwRAAkAgGCACQRlJckUEQCAGKALgASIWIAYoAuQBIgR0QQUgAmt2QQV0IAdqIQcCQCACIARqQQVrIgRBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIIIAYoAvABTwRAIAYgBEEHcSICNgLkASAGIAggBEEDdmsiBDYC6AEgBiAEKAAAIhY2AuABIAIhBAwBCyAIIAYoAuwBIgJGDQAgBiAEIAggAmsgBEEDdiIEIAggBGsgAkkbIgJBA3RrIgQ2AuQBIAYgCCACayICNgLoASAGIAIoAAAiFjYC4AELIAYgBEEFaiILNgLkASAHIBYgBHRBG3ZqIQcMAQsgBiAGKALkASIEIAJqIgs2AuQBIAYoAuABIAR0QQAgAmt2IAdqIQcgC0EhTwRAIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiALQQdxIgI2AuQBIAYgBCALQQN2ayIENgLoASAGIAQoAAA2AuABIAIhCwwBCyAEIAYoAuwBIgJGDQAgBiALIAQgAmsgC0EDdiIIIAQgCGsgAkkbIgJBA3RrIgs2AuQBIAYgBCACayICNgLoASAGIAIoAAA2AuABCyAGKQKMAiEuIAYgBzYCjAIgBiAuNwKQAgwBCyADRSEEIAJFBEAgEiADQQBHQQJ0aigCACECIAYgEiAEQQJ0aigCACIHNgKMAiAGIAI2ApACIAYoAuQBIQsMAQsgBiAGKALkASICQQFqIgs2AuQBAkACQCAEIAdqIAYoAuABIAJ0QR92aiICQQNGBEAgBigCjAJBAWsiAkF/IAIbIQcMAQsgEiACQQJ0aigCACIEQX8gBBshByACQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIAc2AowCCyAJIBNqIQICQCATRQRAIAshBAwBCyAGIAsgE2oiBDYC5AEgBigC4AEgC3RBACATa3YgDGohDAsCQCACQRRJDQAgBEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgggBigC8AFPBEAgBiAEQQdxIgI2AuQBIAYgCCAEQQN2ayIENgLoASAGIAQoAAA2AuABIAIhBAwBCyAIIAYoAuwBIgJGDQAgBiAEIAggAmsgBEEDdiIEIAggBGsgAkkbIgJBA3RrIgQ2AuQBIAYgCCACayICNgLoASAGIAIoAAA2AuABCwJAIAlFBEAgBCEIDAELIAYgBCAJaiIINgLkASAGKALgASAEdEEAIAlrdiADaiEDCwJAIAhBIU8EQEGwGiEEIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiAIQQdxIgI2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABIAIhCAwBCyAEIAYoAuwBIgJGDQAgBiAEIAQgAmsgCEEDdiIJIAQgCWsgAkkbIgJrIgQ2AugBIAYgCCACQQN0ayIINgLkASAGIAQoAAA2AuABCwJAIApBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgJBACAIIBlqIghrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgAkEAIAggF2oiCGt2cSAdajYChAICQCAIQSFPBEBBsBohBCAGQbAaNgLoAQwBCyAGKALwASAETQRAIAYgCEEHcSIJNgLkASAGIAQgCEEDdmsiBDYC6AEgBiAEKAAAIgI2AuABIAkhCAwBCyAEIAYoAuwBIglGDQAgBiAEIAQgCWsgCEEDdiICIAQgAmsgCUkbIgJrIgQ2AugBIAYgCCACQQN0ayIINgLkASAGIAQoAAAiAjYC4AELIAYgCCAUaiIINgLkASAGIBRBAnRBsBlqKAIAIAJBACAIa3ZxIBtqNgL8ASAIQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgBE0EQCAGIAhBB3E2AuQBIAYgBCAIQQN2ayICNgLoASAGIAIoAAA2AuABDAELIAQgBigC7AEiAkYNACAGIAggBCACayAIQQN2IgggBCAIayACSRsiAkEDdGs2AuQBIAYgBCACayICNgLoASAGIAIoAAA2AuABCyAGIAM2AqgBIAYgDDYCrAEgBiAHNgKwAQJAAkACQCAGKALMAiIEIANqIgkgEUsNACAFIAMgDGoiCGogHEsNACAIQSBqIA0gBWtNDQELIAYgBigCsAE2AiAgBiAGKQOoATcDGCAFIA0gBkEYaiAGQcwCaiARIA4gECAPEDAhCAwBCyADIAVqIQIgBCkAACEuIAUgBCkACDcACCAFIC43AAACQCADQRFJDQAgBCkAECEuIAUgBCkAGDcAGCAFIC43ABAgA0EQa0ERSA0AIARBEGohBCAFQSBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAJJDQALCyACIAdrIQQgBiAJNgLMAiACIA5rIAdJBEAgByACIBBrSw0LIA8gDyAEIA5rIgNqIgQgDGpPBEAgDEUNAiACIAQgDPwKAAAMAgtBACADayIJBEAgAiAEIAn8CgAACyAGIAMgDGoiDDYCrAEgDiEEIAIgA2shAgsgB0EQTwRAIAQpAAAhLiACIAQpAAg3AAggAiAuNwAAIAxBEUgNASACIAxqIQcgAkEQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAHSQ0ACwwBCwJAIAdBB00EQCACIAQtAAA6AAAgAiAELQABOgABIAIgBC0AAjoAAiACIAQtAAM6AAMgAiAEIAdBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyACIAQpAAA3AAALIAxBCUkNACACIAxqIQcgAkEIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAdJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACAMQRlIDQAgAkEYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAHSQ0ACwsgCEGIf0sNCyAFIAhqIQUgCkEBayIKDQALCyAGKALoASAGKALsAUcNB0FsIQggBigC5AFBIEcNCUEAIQQDQCAEQQNGRQRAIBUgBEECdCICaiACIBJqKAIANgIAIARBAWohBAwBCwsgBigCzAIiCCAAKAKE7AFBAkcNARoLIBEgCGsiAiANIAVrSw0FQQAhAyAFBEAgAgRAIAUgCCAC/AoAAAsgAiAFaiEDCyAAQQA2AoTsASAAQYjsBWohESADIQUgAEGI7AFqCyEIIBEgCGsiACANIAVrSw0EIAUEfyAABEAgBSAIIAD8CgAACyAAIAVqBUEACyABayEIDAcLIAEgAkEAIAJBAEobagwBCyAAKAL86wELIQkgBiAAKAL46gEiBDYCzAIgBCAAKAKI6wFqIQ8CQCAMRQRAIAEhAgwBCyAAKAK46QEhEiAAKAK06QEhFiAAKAKw6QEhDiAAQQE2AozqASAAQazQAWohFSAGQYwCaiENQQAhBANAIARBA0ZFBEAgDSAEQQJ0IgJqIAIgFWooAgA2AgAgBEEBaiEEDAELC0FsIQggBkHgAWoiAiAFIAMQCEGIf0sNBSAGQfQBaiACIAAoAgAQLiAGQfwBaiACIAAoAggQLiAGQYQCaiACIAAoAgQQLiAJQSBrIRwgG0UhGCABIQIDQCAMBEAgBigC+AEgBigC9AFBA3RqIgAtAAIhCyAGKAKIAiAGKAKEAkEDdGoiAy0AAiERIAYoAoACIAYoAvwBQQN0aiIFLQADIRQgAy0AAyEXIAAtAAMhGSAFLwEAIRsgAy8BACEdIAAvAQAhGiAFKAIEIQcgACgCBCEEIAMoAgQhAwJAIAUtAAIiAEECTwRAAkAgGCAAQRlJckUEQCAGKALgASITIAYoAuQBIgV0QQUgAGt2QQV0IAdqIRACQCAAIAVqQQVrIgBBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIHIAYoAvABTwRAIAYgAEEHcSIFNgLkASAGIAcgAEEDdmsiADYC6AEgBiAAKAAAIhM2AuABIAUhAAwBCyAHIAYoAuwBIgVGDQAgBiAAIAcgBWsgAEEDdiIAIAcgAGsgBUkbIgVBA3RrIgA2AuQBIAYgByAFayIFNgLoASAGIAUoAAAiEzYC4AELIAYgAEEFaiIKNgLkASAQIBMgAHRBG3ZqIRAMAQsgBiAGKALkASIFIABqIgo2AuQBIAYoAuABIAV0QQAgAGt2IAdqIRAgCkEhTwRAIAZBsBo2AugBDAELIAYoAugBIgUgBigC8AFPBEAgBiAKQQdxIgA2AuQBIAYgBSAKQQN2ayIFNgLoASAGIAUoAAA2AuABIAAhCgwBCyAFIAYoAuwBIgBGDQAgBiAKIAUgAGsgCkEDdiIHIAUgB2sgAEkbIgBBA3RrIgo2AuQBIAYgBSAAayIANgLoASAGIAAoAAA2AuABCyAGKQKMAiEuIAYgEDYCjAIgBiAuNwKQAgwBCyAERSEFIABFBEAgDSAEQQBHQQJ0aigCACEAIAYgDSAFQQJ0aigCACIQNgKMAiAGIAA2ApACIAYoAuQBIQoMAQsgBiAGKALkASIAQQFqIgo2AuQBAkACQCAFIAdqIAYoAuABIAB0QR92aiIAQQNGBEAgBigCjAJBAWsiAEF/IAAbIRAMAQsgDSAAQQJ0aigCACIFQX8gBRshECAAQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIBA2AowCCyALIBFqIQUCQCARRQRAIAohAAwBCyAGIAogEWoiADYC5AEgBigC4AEgCnRBACARa3YgA2ohAwsCQCAFQRRJDQAgAEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgcgBigC8AFPBEAgBiAAQQdxIgU2AuQBIAYgByAAQQN2ayIANgLoASAGIAAoAAA2AuABIAUhAAwBCyAHIAYoAuwBIgVGDQAgBiAAIAcgBWsgAEEDdiIAIAcgAGsgBUkbIgVBA3RrIgA2AuQBIAYgByAFayIFNgLoASAGIAUoAAA2AuABCwJAIAtFBEAgACEFDAELIAYgACALaiIFNgLkASAGKALgASAAdEEAIAtrdiAEaiEECwJAIAVBIU8EQEGwGiEAIAZBsBo2AugBDAELIAYoAugBIgAgBigC8AFPBEAgBiAFQQdxIgc2AuQBIAYgACAFQQN2ayIANgLoASAGIAAoAAA2AuABIAchBQwBCyAAIAYoAuwBIgdGDQAgBiAAIAAgB2sgBUEDdiIKIAAgCmsgB0kbIgdrIgA2AugBIAYgBSAHQQN0ayIFNgLkASAGIAAoAAA2AuABCwJAIAxBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgtBACAFIBlqIgVrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgC0EAIAUgF2oiBWt2cSAdajYChAICQCAFQSFPBEBBsBohACAGQbAaNgLoAQwBCyAGKALwASAATQRAIAYgBUEHcSIHNgLkASAGIAAgBUEDdmsiADYC6AEgBiAAKAAAIgs2AuABIAchBQwBCyAAIAYoAuwBIgdGDQAgBiAAIAAgB2sgBUEDdiIKIAAgCmsgB0kbIgdrIgA2AugBIAYgBSAHQQN0ayIFNgLkASAGIAAoAAAiCzYC4AELIAYgBSAUaiIFNgLkASAGIBRBAnRBsBlqKAIAIAtBACAFa3ZxIBtqNgL8ASAFQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgAE0EQCAGIAVBB3E2AuQBIAYgACAFQQN2ayIANgLoASAGIAAoAAA2AuABDAELIAAgBigC7AEiB0YNACAGIAUgACAHayAFQQN2IgUgACAFayAHSRsiBUEDdGs2AuQBIAYgACAFayIANgLoASAGIAAoAAA2AuABCyAGIAQ2AqgBIAYgAzYCrAEgBiAQNgKwAQJAAkACQCAGKALMAiIAIARqIgcgD0sNACACIAMgBGoiC2ogHEsNACALQSBqIAkgAmtNDQELIAYgBigCsAE2AhAgBiAGKQOoATcDCCACIAkgBkEIaiAGQcwCaiAPIA4gFiASEDAhCwwBCyACIARqIQUgACkAACEuIAIgACkACDcACCACIC43AAACQCAEQRFJDQAgACkAECEuIAIgACkAGDcAGCACIC43ABAgBEEQa0ERSA0AIABBEGohACACQSBqIQQDQCAAKQAQIS4gBCAAKQAYNwAIIAQgLjcAACAAKQAgIS4gBCAAKQAoNwAYIAQgLjcAECAAQSBqIQAgBEEgaiIEIAVJDQALCyAFIBBrIQAgBiAHNgLMAiAFIA5rIBBJBEAgECAFIBZrSw0JIBIgEiAAIA5rIgBqIgQgA2pPBEAgA0UNAiAFIAQgA/wKAAAMAgtBACAAayIHBEAgBSAEIAf8CgAACyAGIAAgA2oiAzYCrAEgBSAAayEFIA4hAAsgEEEQTwRAIAApAAAhLiAFIAApAAg3AAggBSAuNwAAIANBEUgNASADIAVqIQMgBUEQaiEEA0AgACkAECEuIAQgACkAGDcACCAEIC43AAAgACkAICEuIAQgACkAKDcAGCAEIC43ABAgAEEgaiEAIARBIGoiBCADSQ0ACwwBCwJAIBBBB00EQCAFIAAtAAA6AAAgBSAALQABOgABIAUgAC0AAjoAAiAFIAAtAAM6AAMgBSAAIBBBAnQiBEHgGmooAgBqIgAoAAA2AAQgACAEQYAbaigCAGshAAwBCyAFIAApAAA3AAALIANBCUkNACADIAVqIQcgBUEIaiIEIABBCGoiAGtBD0wEQANAIAQgACkAADcAACAAQQhqIQAgBEEIaiIEIAdJDQAMAgsACyAAKQAAIS4gBCAAKQAINwAIIAQgLjcAACADQRlIDQAgBUEYaiEEA0AgACkAECEuIAQgACkAGDcACCAEIC43AAAgACkAICEuIAQgACkAKDcAGCAEIC43ABAgAEEgaiEAIARBIGoiBCAHSQ0ACwsgC0GIf0sEQCALIQgMCAUgDEEBayEMIAIgC2ohAgwCCwALCyAGKALoASAGKALsAUcNBSAGKALkAUEgRw0FQQAhAANAIABBA0ZFBEAgFSAAQQJ0IgNqIAMgDWooAgA2AgAgAEEBaiEADAELCyAGKALMAiEEC0G6fyEIIA8gBGsiACAJIAJrSw0EIAIEfyAABEAgAiAEIAD8CgAACyAAIAJqBUEACyABayEIDAQLIARBAkYEQCASIAhrIgMgFSACa0sNASACBH8gAwRAIAIgCCAD/AoAAAsgAiADagVBAAshAiAAQYjsBWohEiAAQYjsAWohCAsgEiAIayIAIBUgAmtLDQAgAgR/IAAEQCACIAggAPwKAAALIAAgAmoFQQALIAFrIQgMAwtBun8hCAwCC0FsIQgMAQtBuH8hCAsgBkHQAmokACAIC7sEAgJ/BH4CQCABRQ0AIAAgACkDACACrXw3AwAgACgCSCIDIAJqQR9NBEAgAgRAIAAgA2pBKGogASAC/AoAAAsgACAAKAJIIAJqNgJIDwsgASACaiECIAMEQEEgIANrIgQEQCAAQShqIANqIAEgBPwKAAALIAAoAkghAyAAQQA2AkggACAAKQMIIAApAChCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AwggACAAKQMQIAApADBCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AxAgACAAKQMYIAApADhCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AxggACAAKQMgIAApAEBCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AyAgASADa0EgaiEBCyACIAFBIGpPBEAgAkEgayEDIAApAyAhBSAAKQMYIQYgACkDECEHIAApAwghCANAIAAgASkAAELP1tO+0ser2UJ+IAh8Qh+JQoeVr6+Ytt6bnn9+Igg3AwggACABKQAIQs/W077Sx6vZQn4gB3xCH4lCh5Wvr5i23puef34iBzcDECAAIAEpABBCz9bTvtLHq9lCfiAGfEIfiUKHla+vmLbem55/fiIGNwMYIAAgASkAGELP1tO+0ser2UJ+IAV8Qh+JQoeVr6+Ytt6bnn9+IgU3AyAgAUEgaiIBIANNDQALCyABIAJPDQAgAiABayICBEAgAEEoaiABIAL8CgAACyAAIAI2AkgLC7YCAQV+An4gACkDACICQiBaBEAgACkDECIBQgeJIAApAwgiA0IBiXwgACkDGCIEQgyJfCAAKQMgIgVCEol8IANCz9bTvtLHq9lCfkIfiUKHla+vmLbem55/foVCh5Wvr5i23puef35CnaO16oOxjYr6AH0gAULP1tO+0ser2UJ+Qh+JQoeVr6+Ytt6bnn9+hUKHla+vmLbem55/fkKdo7Xqg7GNivoAfSAEQs/W077Sx6vZQn5CH4lCh5Wvr5i23puef36FQoeVr6+Ytt6bnn9+Qp2jteqDsY2K+gB9IAVCz9bTvtLHq9lCfkIfiUKHla+vmLbem55/foVCh5Wvr5i23puef35CnaO16oOxjYr6AH0MAQsgACkDGELFz9my8eW66id8CyEBIAEgAnwgAEEoaiACpxAyC74BAQd/IwBBEGsiAyQAAkAgACgCnOsBRQ0AIAAoAqzrASIBKAIEIQIgAyAAKALc6QEiBDYCDCACQQFrIgVCyc/ZsvHluuonIANBDGpBBBAyp3EhAiABKAIAIQYDQCAEIAYgAkECdGooAgAiAQR/IAEoAqjVAQVBAAsiB0cEQCACIAVxQQFqIQIgBw0BCwsgAUUNACAAEBogAEF/NgKo6wEgACABNgKc6wEgACAAKALc6QE2AqDrAQsgA0EQaiQAC7IBAQF/IAACfyAEIAIgACgClOsBBH8gACgC0OkBBUGAgAgLIgcgA2pBQGtNckUEQCAAIAEgB2pBIGoiATYC/OsBIAEgA2ohA0EBDAELIANBgIAETQRAIAAgAEGI7AFqIgE2AvzrASABIANqIQNBAAwBCyAAIAEgBWoiASADayICQeD/A2oiBCACIAYbNgL86wEgAyAEakGAgARrIAEgBhshA0ECCzYChOwBIAAgAzYCgOwBC68CAQF/IwBBgAFrIg4kACAOIAM2AnwCQAJAAkACQAJAAkAgAkEBaw4DAAMCAQsgBkUEQEG4fyEKDAULIAMgBS0AACICSQ0DIAIgCGotAAAhAyAHIAJBAnRqKAIAIQIgAEEAOgALIABCADcCACAAIAI2AgwgACADOgAKIABBADsBCCABIAA2AgBBASEKDAQLIAEgCTYCAEEAIQoMAwsgCkUNAUEAIQogC0UgDEEZSXINAkEIIAR0QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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"});var Ru,Du,ay,Qu=Ie(()=>{ei();Ru="display-p3",Du="display-p3-linear",ay={...Wt.spaces[be],outputColorSpaceConfig:{drawingBufferColorSpace:be,toneMappingMode:"extended"}}});async function yE(s){let{vkFormat:t}=s;if(Xl[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);ds[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;s.supercompressionScheme===2&&(Jl||(Jl=new Promise((a,o)=>{let l=new bu;l.init().then(()=>a(l),o)})),e=await Jl);let i=[];for(let a=0;a<s.levels.length;a++){let o=Math.max(1,s.pixelWidth>>a),l=Math.max(1,s.pixelHeight>>a),c=s.pixelDepth?Math.max(1,s.pixelDepth>>a):0,A=s.levels[a],h;if(s.supercompressionScheme===0)h=A.levelData;else if(s.supercompressionScheme===2)h=e.decode(A.levelData,A.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;ds[t]===xe?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):ds[t]===ye||ds[t]===cn?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):ds[t]===Ks||ds[t]===Ys?u=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=h,i.push({data:u,width:o,height:l,depth:c})}let n=s.levelCount===0||i.length>1,r;if(_E.has(Xl[t]))r=s.pixelDepth===0?new xi(i[0].data,s.pixelWidth,s.pixelHeight):new En(i[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth),r.mipmaps=i,r.minFilter=n?Vs:re,r.magFilter=re,r.generateMipmaps=s.levelCount===0,r.normalized=xE.has(t);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(s.faceCount===6){let a=[];for(let o=0;o<6;o++){let l=[];for(let c of i){let A=c.data.length/6;l.push({data:c.data.subarray(o*A,(o+1)*A),width:c.width,height:c.height})}a.push({mipmaps:l,width:s.pixelWidth,height:s.pixelHeight})}r=new Ps(a)}else r=new _n(i,s.pixelWidth,s.pixelHeight);r.minFilter=n?De:ee,r.magFilter=ee}return r.type=ds[t],r.format=Xl[t],r.colorSpace=yd(s),r.needsUpdate=!0,r}function yd(s){let t=s.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?be:sn:t.colorPrimaries===10?t.transferFunction===2?Ru:Du:t.colorPrimaries===0?ti:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),ti)}var EE,CE,Wl,ql,Jl,un,_E,xE,Xl,ds,vd=Ie(()=>{ei();vu();Su();Tu();Qu();EE=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),CE=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),Wl=new WeakMap,ql=0,un=class s extends jn{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Zo,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new $n(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new $n(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let i,n;this.transcoderPath===""?(i=t.loadAsync(CE),n=e.loadAsync(EE)):(t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([i,n]).then(([r,a])=>{let o=s.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(s.EngineFormat),"let _EngineType = "+JSON.stringify(s.EngineType),"let _TranscoderFormat = "+JSON.stringify(s.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(s.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let c=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),c})}),ql>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),ql++}return this.transcoderPending}load(t,e,i,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new $n(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,a=>{this.parse(a,e,n)},i,n)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Wl.has(t))return Wl.get(t).promise.then(e).catch(i);this._createTexture(t).then(n=>e?e(n):null).catch(i)}_createTextureFrom(t,e){let{type:i,error:n,data:{faces:r,width:a,height:o,format:l,type:c,dfdFlags:A}}=t;if(i==="error")return Promise.reject(n);let h;if(e.faceCount===6)h=new Ps(r,l,c);else{let u=r[0].mipmaps;h=e.layerCount>1?new Rr(u,a,o,e.layerCount,l,c):new _n(u,a,o,l,c)}return h.minFilter=r[0].mipmaps.length===1?ee:De,h.magFilter=ee,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=yd(e),h.premultiplyAlpha=!!(A&1),h}async _createTexture(t,e={}){let i=Mu(new Uint8Array(t)),n=i.vkFormat===1000066e3&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===0||n&&!this.workerConfig.astcHDRSupported))return yE(i);let a=e,o=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(l=>this._createTextureFrom(l.data,i));return Wl.set(t,{promise:o}),o}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),ql--}};un.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};un.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};un.EngineFormat={RGBAFormat:Be,RGBA_ASTC_4x4_Format:hn,RGB_BPTC_UNSIGNED_Format:js,RGBA_BPTC_Format:Qn,RGBA_ETC2_EAC_Format:os,RGBA_PVRTC_4BPPV1_Format:Rn,RGBA_S3TC_DXT5_Format:An,RGB_ETC1_Format:qs,RGB_ETC2_Format:as,RGB_PVRTC_4BPPV1_Format:Ws,RGBA_S3TC_DXT1_Format:ln};un.EngineType={UnsignedByteType:Mt,HalfFloatType:ye,FloatType:xe};un.BasisWorker=function(){let s,t,e,i=_EngineFormat,n=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(f){let I=f.data;switch(I.type){case"init":s=I.config,o(I.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:g,width:E,height:y,hasAlpha:x,format:v,type:C,dfdFlags:m}=l(I.buffer);self.postMessage({type:"transcode",id:I.id,data:{faces:p,width:E,height:y,hasAlpha:x,format:v,type:C,dfdFlags:m}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:I.id,error:p.message})}});break}});function o(f){t=new Promise(I=>{e={wasmBinary:f,onRuntimeInitialized:I},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(f){let I=new e.KTX2File(new Uint8Array(f));function p(){I.close(),I.delete()}if(!I.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(I.isUASTC())g=a.UASTC;else if(I.isETC1S())g=a.ETC1S;else if(I.isHDR())g=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let E=I.getWidth(),y=I.getHeight(),x=I.getLayers()||1,v=I.getLevels(),C=I.getFaces(),m=I.getHasAlpha(),_=I.getDFDFlags(),{transcoderFormat:S,engineFormat:B,engineType:b}=h(g,E,y,m);if(!E||!y||!v)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!I.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let D=[],T=[];for(let Q=0;Q<C;Q++){let F=[];for(let k=0;k<v;k++){let U=[],H,G;for(let Z=0;Z<x;Z++){let nt=I.getImageLevelInfo(k,Z,Q);Q===0&&k===0&&Z===0&&(nt.origWidth%4!==0||nt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),v>1?(H=nt.origWidth,G=nt.origHeight):(H=nt.width,G=nt.height);let Ct=new Uint8Array(I.getImageTranscodedSizeInBytes(k,Z,0,S)),q=I.transcodeImage(Ct,k,Z,Q,S,0,-1,-1);if(b===n.HalfFloatType&&(Ct=new Uint16Array(Ct.buffer,Ct.byteOffset,Ct.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!q)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");U.push(Ct)}let Y=d(U);F.push({data:Y,width:H,height:G}),T.push(Y.buffer)}D.push({mipmaps:F,width:E,height:y,format:B,type:b})}return p(),{faces:D,buffers:T,width:E,height:y,hasAlpha:m,dfdFlags:_,format:B,type:b}}let c=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[n.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[n.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[n.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[n.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[n.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[n.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[n.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[n.UnsignedByteType,n.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[n.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],A={[a.ETC1S]:c.filter(f=>f.basisFormat.includes(a.ETC1S)).sort((f,I)=>f.priorityETC1S-I.priorityETC1S),[a.UASTC]:c.filter(f=>f.basisFormat.includes(a.UASTC)).sort((f,I)=>f.priorityUASTC-I.priorityUASTC),[a.UASTC_HDR]:c.filter(f=>f.basisFormat.includes(a.UASTC_HDR)).sort((f,I)=>f.priorityHDR-I.priorityHDR)};function h(f,I,p,g){let E=A[f];for(let y=0;y<E.length;y++){let x=E[y];if(x.if&&!s[x.if]||!x.basisFormat.includes(f)||g&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(u(I)&&u(p)))continue;let v=x.transcoderFormat[g?1:0],C=x.engineFormat[g?1:0],m=x.engineType[0];return{transcoderFormat:v,engineFormat:C,engineType:m}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(f){return f<=2?!0:(f&f-1)===0&&f!==0}function d(f){if(f.length===1)return f[0];let I=0;for(let E=0;E<f.length;E++){let y=f[E];I+=y.byteLength}let p=new Uint8Array(I),g=0;for(let E=0;E<f.length;E++){let y=f[E];p.set(y,g),g+=y.byteLength}return p}};_E=new Set([Be,ss,Xe,ri]),xE=new Set([91]),Xl={109:Be,103:Xe,100:ri,97:Be,83:Xe,76:ri,91:Be,43:Be,37:Be,22:Xe,16:Xe,15:ri,9:ri,123:ss,122:ss,152:os,148:as,153:Js,154:Xs,155:cs,156:Zs,1000066e3:hn,158:hn,157:hn,1000066004:Dn,166:Dn,165:Dn,134:ln,133:ln,132:Tn,131:Tn,138:An,137:An,140:tr,139:$s,142:er,141:ls,146:Qn,145:Qn,1000054005:Rn,1000054001:Rn,1000054004:rs,1000054e3:rs},ds={109:xe,103:xe,100:xe,97:ye,83:ye,76:ye,91:cn,43:Mt,37:Mt,22:Mt,16:Mt,15:Mt,9:Mt,123:Ks,122:Ys,152:Mt,148:Mt,153:Mt,154:Mt,155:Mt,156:Mt,1000066e3:ye,158:Mt,157:Mt,1000066004:ye,166:Mt,165:Mt,134:Mt,133:Mt,132:Mt,131:Mt,138:Mt,137:Mt,140:Mt,139:Mt,142:Mt,141:Mt,146:Mt,145:Mt,1000054005:Mt,1000054001:Mt,1000054004:Mt,1000054e3:Mt}});var $l,Bd,Md=Ie(()=>{$l=`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray; precision highp sampler2DShadow; precision highp samplerCube;
#define PI 3.14159265
#define sat(x) clamp(x, 0., 1.)
uniform float uTime; uniform vec3 uCam, uSun, uSunC; uniform mat4 uSM[2]; uniform sampler2DShadow uS0, uS1; uniform vec4 uSTx; uniform sampler2D uNoise, uAO; uniform vec4 uAOb; uniform samplerCube uEnv; uniform vec4 uFog; uniform vec3 uWind; uniform float uIn;
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 skyG(vec3 d){ float y = max(d.y, 0.); vec3 c = mix(vec3(.60, .81, 1.02), vec3(.115, .325, .84), 1. - exp(-y * 2.9)); float s = max(dot(d, uSun), 0.); c = mix(c, vec3(.86, .93, 1.0), .55 * exp(-y * 14.)); c += vec3(1., .92, .76) * (.16 * pow(s, 6.) + .42 * pow(s, 60.)); return c * 1.12; }
vec2 aoT(vec3 P){ vec2 t = (P.xz - uAOb.xy) * uAOb.zw; vec2 a = textureLod(uAO, vec2(t.x, t.y), 0.).rg; return vec2(.22 + .78 * a.r, a.g); }
vec3 amb(vec3 N, float ao, float bn){ vec3 up = vec3(.50, .70, 1.02), sd = vec3(.72, .80, .90); vec3 c = mix(sd, up, sat(N.y)) * (N.y < 0. ? 1. + N.y * .8 : 1.) * ao; c += vec3(.62, .60, .46) * (bn * .66 + .24) * (.5 - .5 * N.y) * (.35 + .65 * ao) * 1.15; return c * 1.02; }
float shd(sampler2DShadow s, vec3 p, float tx, float k){
  #ifdef LOWSH
    return texture(s, p);
  #else
    float a = 0., r = h12(FC.xy) * 6.2832; vec2 d = vec2(cos(r), sin(r)) * tx * k; a += texture(s, vec3(p.xy + d * .35, p.z)); a += texture(s, vec3(p.xy + vec2(-d.y, d.x) * .8, p.z)); a += texture(s, vec3(p.xy - d * 1.1, p.z)); a += texture(s, vec3(p.xy + vec2(d.y, -d.x) * 1.4, p.z)); a += texture(s, vec3(p.xy + d.yx * .6, p.z)); return a * .2;
  #endif
}
float shadow(vec3 P, vec3 N){ vec3 b = (uSM[1] * vec4(P + N * .32 + uSun * .10, 1.)).xyz, a = (uSM[0] * vec4(P + N * .035, 1.)).xyz, e = abs(a - .5); float m = max(e.x, e.y), n = 1.; float k = smoothstep(.42, .49, m); if (e.z > .5) k = 1.; if (k < 1.) n = shd(uS0, a, uSTx.x, 1.5); if (k <= 0.) return n; vec3 f = abs(b - .5); float w = max(f.x, f.y) > .498 || f.z > .5 ? 1. : shd(uS1, b, uSTx.y, 1.3); return mix(n, w, k); }
float ggx(float nh, float a){ float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d + 1e-7); }
vec2 envBRDF(float r, float nv){ vec4 c0 = vec4(-1., -.0275, -.572, .022), c1 = vec4(1., .0425, 1.04, -.04), q = r * c0 + c1; float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
vec3 env(vec3 R, float rough){ return textureLod(uEnv, R, rough * 6.).rgb; }
vec3 lit(vec3 P, vec3 N, vec3 V, vec3 alb, float rough, float metal, float ao, float bn, float sh, float inn){
  vec3 F0 = mix(vec3(.04), alb, metal), dif = alb * (1. - metal); float nl = sat(dot(N, uSun)), nv = sat(dot(N, V)) + 1e-3; vec3 H = normalize(uSun + V); float a = max(rough * rough, .015), nh = sat(dot(N, H)), k = a * .5, vs = .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)); vec3 F = F0 + (1. - F0) * pow(1. - sat(dot(V, H)), 5.);
  vec3 r = dif * (uSunC * nl * sh + amb(N, ao, bn) * (1. - inn * .72) + vec3(1.0, .90, .76) * inn * (.62 + .10 * N.y)); r += min(vec3(8.), uSunC * PI * nl * sh * ggx(nh, a) * vs * F);
  vec2 ab = envBRDF(rough, nv); float so = sat(pow(nv + ao, 1.4) - 1. + ao); r += env(reflect(-V, N), rough) * (F0 * ab.x + ab.y) * so * (1. - inn * .6); return r; }
vec3 fog(vec3 c, vec3 P){ vec3 D = P - uCam; float L = length(D); D /= L; float t = 1. - exp(-L * uFog.x); vec3 f = skyG(normalize(vec3(D.x, max(D.y, 0.) + .035, D.z))); return mix(c, f, t * uFog.y); }
`,Bd="vec3 bump(vec3 N, vec3 P, vec2 uv, vec2 nn){ vec3 dx = dFdx(P), dy = dFdy(P); vec2 ux = dFdx(uv), uy = dFdy(uv); float det = ux.x * uy.y - ux.y * uy.x; if (abs(det) < 1e-14) return N; vec3 T = (dx * uy.y - dy * ux.y) * sign(det); T /= length(T) + 1e-12; T -= N * dot(N, T); T /= length(T) + 1e-9; vec3 B = (dy * ux.x - dx * uy.x) * sign(det); B /= length(B) + 1e-12; return normalize(T * nn.x + B * nn.y + N * sqrt(max(.1, 1. - dot(nn, nn)))); }"});var vE,ce,tA,$o,jo,eA,Sd=Ie(()=>{ei();vd();Md();vE="out vec2 vT; void main(){ vT = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",ce=s=>({value:s}),tA=class{constructor(){this.g=new se,this.g.setAttribute("position",new Zt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new Pt(this.g),this.m.frustumCulled=!1,this.s=new rn,this.s.add(this.m),this.s.matrixWorldAutoUpdate=!1,this.c=new ts}mat(t,e,i={}){return new ui({glslVersion:ir,vertexShader:vE,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D; in vec2 vT; layout(location=0) out vec4 o;
`+t,uniforms:e,depthTest:!1,depthWrite:!1,...i})}draw(t,e,i,n=0,r=0){this.m.material=e,t.setRenderTarget(i,n,r),t.render(this.s,this.c)}},$o={ultra:{px:1,msaa:4,sm:[2048,4096],sr:46,l0:30,l1:95,grass:1,gr:34,det:260,env:1,cloud:1,det2:1},high:{px:1,msaa:4,sm:[2048,4096],sr:40,l0:20,l1:68,grass:.6,gr:27,det:200,env:1,cloud:1,det2:1},mid:{px:.85,msaa:2,sm:[1536,4096],sr:34,l0:11,l1:42,grass:.32,gr:20,det:140,env:1,cloud:.7,det2:1},low:{px:.72,msaa:0,sm:[1024,2048],sr:28,l0:5,l1:27,grass:.14,gr:15,det:95,env:0,cloud:.5,det2:0,low:1}},jo=class{constructor(t,e,i="high"){this.base=e,this.cv=t;let n=this.gl=new qo({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});n.autoClear=!1,n.outputColorSpace=sn,n.toneMapping=Bi,n.info.autoReset=!1;let r=n.getContext();if(!r.getExtension("EXT_color_buffer_float")&&!r.getExtension("EXT_color_buffer_half_float"))throw new Error("\uC774 \uBE0C\uB77C\uC6B0\uC800\uB294 \uD544\uC694\uD55C \uADF8\uB798\uD53D \uAE30\uB2A5\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4");this.scene=new rn,this.ss=new rn,this.sf=new rn,this.bg=new rn;for(let u of[this.scene,this.ss,this.sf,this.bg])u.matrixWorldAutoUpdate=!1;this.cam=new qe(62,1.78,.12,1500),this.cbg=new qe(62,1.78,40,3e4),this.quad=new tA,this.kt=new un().setTranscoderPath(e+"lib/basis/").detectSupport(n),this.pre=[],this.t=0,this.frame=0,this.Q={...$o[i]},this.qn=i,this.sun=new L(.58,.81,0),this.shc=null,this.maxA=Math.min(8,n.capabilities.getMaxAnisotropy());let a=256,o=new Uint8Array(a*a*4),l=(()=>{let u=7;return()=>((u=Math.imul(u^u>>>15,2246822519)+2654435769|0)>>>0)/4294967296})(),c=[8,16,32,64].map(u=>Float32Array.from({length:u*u*3},l)),A=(u,d,f,I,p)=>{let g=0,E=.5,y=0;for(let x=f;x<I;x++){let v=8<<x,C=u/a*v,m=d/a*v,_=C|0,S=m|0,B=C-_,b=m-S,D=B*B*(3-2*B),T=b*b*(3-2*b),Q=c[x],F=(k,U)=>Q[(U%v*v+k%v)*3+p];g+=E*((F(_,S)*(1-D)+F(_+1,S)*D)*(1-T)+(F(_,S+1)*(1-D)+F(_+1,S+1)*D)*T),y+=E,E*=.5}return g/y};for(let u=0;u<a;u++)for(let d=0;d<a;d++){let f=(u*a+d)*4;o[f]=A(d,u,0,4,0)*255,o[f+1]=A(d,u,1,4,1)*255,o[f+2]=A(d,u,0,3,2)*255,o[f+3]=l()*255}let h=new xi(o,a,a);h.wrapS=h.wrapT=Ci,h.minFilter=De,h.magFilter=ee,h.generateMipmaps=!0,h.needsUpdate=!0,this.U={uTime:ce(0),uCam:ce(new L),uSun:ce(this.sun),uSunC:ce(new L(2.62,2.42,2.06)),uNoise:ce(h),uSM:ce([new te,new te]),uS0:ce(null),uS1:ce(null),uSTx:ce(new zt),uAO:ce(null),uAOb:ce(new zt),uEnv:ce(null),uFog:ce(new zt(3e-4,.74,0,0)),uWind:ce(new L(.8,.35,1)),uIn:ce(0),uPl:ce(new zt)},this.sc=[0,1].map(()=>{let u=new ks(-1,1,1,-1,0,1);return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u}),this.mkShadow(),this.mkEnv(),this.post=new eA(n,this.quad,this.U)}mkShadow(){this.srt?.forEach(t=>{t.depthTexture.dispose(),t.dispose()}),this.srt=this.Q.sm.map(t=>{let e=new yi(t,t,si);return e.compareFunction=Zr,e.minFilter=e.magFilter=ee,new Pe(t,t,{format:ri,type:Mt,depthTexture:e,minFilter:re,magFilter:re})}),this.U.uS0.value=this.srt[0].depthTexture,this.U.uS1.value=this.srt[1].depthTexture,this.U.uSTx.value.set(1/this.Q.sm[0],1/this.Q.sm[1],0,0),this.farOk=!1}mkEnv(){this.crt=new hs(128,{type:ye,generateMipmaps:!0,minFilter:De,magFilter:ee,depthBuffer:!0}),this.U.uEnv.value=this.crt.texture,this.dummyEnv=new qn(Array.from({length:6},()=>{let e=document.createElement("canvas");e.width=e.height=4;let i=e.getContext("2d");return i.fillStyle="#9cc4ee",i.fillRect(0,0,4,4),e})),this.dummyEnv.needsUpdate=!0,this.cc=new Sn(1,1500,this.crt),this.envAt=null,this.envF=-1}mat(t,e,i={},n={}){return new ui({glslVersion:ir,vertexShader:`#define FC vec4(0.)
`+$l+t,fragmentShader:`#define FC gl_FragCoord
`+$l+Bd+e,uniforms:{...this.U,...i},defines:{...this.Q.low?{LOWSH:1}:{},...n.defines||{}},...Object.fromEntries(Object.entries(n).filter(r=>r[0]!=="defines"))})}smat(t,e,i={},n={}){return this.mat(t,e||"void main(){}",i,{side:ae,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.8,polygonOffsetUnits:3,...n})}add(t,e=this.scene,i={}){return t.frustumCulled=!!i.cull,t.matrixAutoUpdate=!1,i.order&&(t.renderOrder=i.order),e.add(t),t}async tex(t,e,i=4,n=!1){let r=await(await fetch(this.base+"assets/tex/"+t)).arrayBuffer(),a=await new Promise((o,l)=>this.kt.parse(r,o,l));return a.wrapS=a.wrapT=n?li:Ci,a.minFilter=De,a.magFilter=ee,a.anisotropy=Math.min(i,this.maxA,this.Q.low?2:8),a.colorSpace=e?be:ti,a.needsUpdate=!0,a}async img(t,e={}){let i=await createImageBitmap(await(await fetch(this.base+"assets/"+t)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),n=new Ue(i);return n.flipY=!1,n.minFilter=e.mip?De:ee,n.magFilter=ee,n.generateMipmaps=!!e.mip,n.anisotropy=e.mip?this.maxA:1,n.colorSpace=ti,n.needsUpdate=!0,n}size(t,e,i=1){let n=this.Q.px*i;this.w=t,this.h=e,this.rw=Math.max(2,Math.round(t*n)),this.rh=Math.max(2,Math.round(e*n)),this.gl.setPixelRatio(1),this.gl.setSize(this.rw,this.rh,!1);for(let r of[this.cam,this.cbg])r.aspect=t/e,r.updateProjectionMatrix();this.post.size(this.rw,this.rh,this.Q.msaa)}casc(t,e,i,n=170,r=60){let a=this.sc[t],o=this.sun,l=a.matrixWorld;l.lookAt(o,new L,new L(0,1,0));let c=new te().extractRotation(l),A=c.clone().transpose(),h=i.clone().applyMatrix4(A),u=2*e/this.Q.sm[t];h.x=Math.floor(h.x/u)*u,h.y=Math.floor(h.y/u)*u,h.applyMatrix4(c).addScaledVector(o,n),l.setPosition(h),a.matrix.copy(l),a.left=-e,a.right=e,a.top=e,a.bottom=-e,a.near=1,a.far=n+r,a.updateProjectionMatrix(),a.matrixWorldInverse.copy(l).invert(),this.U.uSM.value[t].makeTranslation(.5,.5,.5).multiply(new te().makeScale(.5,.5,.5)).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse)}farShadow(){this.casc(1,640,new L(20,30,-40),900,900);let{gl:t}=this;t.setRenderTarget(this.srt[1]),t.clear(!1,!0,!1),this.onFar?.(!0),t.render(this.sf,this.sc[1]),this.onFar?.(!1),this.farOk=!0}envStep(t,e=!1){let{gl:i,cc:n,crt:r}=this;if(this.envF<0){if(this.envAt&&this.envAt.distanceTo(t)<22&&!e)return;this.envAt=t.clone(),this.envF=0,n.position.copy(t),n.updateMatrixWorld(!0),n.coordinateSystem!==i.coordinateSystem&&(n.coordinateSystem=i.coordinateSystem,n.updateCoordinateSystem()),n.updateMatrixWorld(!0)}let a=this.U.uEnv.value,o=this.U.uCam.value.clone();this.U.uEnv.value=this.dummyEnv,this.U.uCam.value.copy(this.envAt),this.onEnv?.(!0);do{let l=n.children[this.envF];r.texture.generateMipmaps=this.envF===5,i.setRenderTarget(r,this.envF),i.setClearColor(0,1),i.clear(!0,!0,!1),l.near=20,l.far=3e4,l.updateProjectionMatrix(),i.render(this.bg,l),i.clear(!1,!0,!1),l.near=.5,l.far=1400,l.updateProjectionMatrix(),i.render(this.scene,l),this.envF++}while(e&&this.envF<6);i.setRenderTarget(null),this.onEnv?.(!1),this.U.uEnv.value=a,this.U.uCam.value.copy(o),this.envF>=6&&(this.envF=-1)}render(t){let{gl:e,cam:i,cbg:n,U:r}=this;this.t+=t,this.frame++,r.uTime.value=this.t,i.updateMatrixWorld(),r.uCam.value.setFromMatrixPosition(i.matrixWorld),e.info.reset(),this.farOk||this.farShadow();let a=new L(0,0,-1).transformDirection(i.matrixWorld);a.y=0,a.normalize();let o=(this.shc||r.uCam.value).clone();this.casc(0,this.Q.sr,o.addScaledVector(a,this.Q.sr*.62));for(let l of this.pre)l(this);this.envP&&this.envStep(this.envP),!this.Q.low||this.frame%2||t===0?(e.setRenderTarget(this.srt[0]),e.clear(!1,!0,!1),e.render(this.ss,this.sc[0]),this.sm0=r.uSM.value[0].clone()):this.sm0&&r.uSM.value[0].copy(this.sm0),n.fov=i.fov,n.updateProjectionMatrix(),n.position.setFromMatrixPosition(i.matrixWorld),n.quaternion.setFromRotationMatrix(i.matrixWorld),n.updateMatrixWorld(),e.setRenderTarget(this.post.rt.main),e.setClearColor(0,1),e.clear(!0,!0,!1),e.render(this.bg,n),e.clear(!1,!0,!1),e.render(this.scene,i),this.post.run(i,this.sun)}},eA=class{constructor(t,e,i){this.gl=t,this.q=e,this.tx=ce(new pt),this.src=ce(null),this.dep=ce(null),this.blm=ce(null),this.ao=ce(null),this.amt=ce(.85),this.fx={exp:ce(.8),fade:ce(0),sat:ce(1.02),vig:ce(.35),dof:ce(0)},this.aoP=ce(new zt),this.pre=e.mat("uniform sampler2D uSrc; uniform vec2 uTx; vec3 g(vec2 t){ vec3 c = min(texture(uSrc, t).rgb, vec3(30.)); if (!(c.r + c.g + c.b >= 0.)) c = vec3(0.); return c / (1. + max(c.r, max(c.g, c.b)) * .25); } void main(){ vec3 c = (g(vT + uTx * vec2(-1., -1.)) + g(vT + uTx * vec2(1., -1.)) + g(vT + uTx * vec2(-1., 1.)) + g(vT + uTx * vec2(1., 1.))) * .25; c = c / max(1e-4, 1. - max(c.r, max(c.g, c.b)) * .25); o = vec4(c, 1.); }",{uSrc:this.src,uTx:this.tx}),this.down=e.mat("uniform sampler2D uSrc; uniform vec2 uTx; void main(){ vec3 a = texture(uSrc, vT).rgb * .25; a += (texture(uSrc, vT + uTx * vec2(-1., -1.)).rgb + texture(uSrc, vT + uTx * vec2(1., -1.)).rgb + texture(uSrc, vT + uTx * vec2(-1., 1.)).rgb + texture(uSrc, vT + uTx).rgb) * .125; a += (texture(uSrc, vT + uTx * vec2(-2., 0.)).rgb + texture(uSrc, vT + uTx * vec2(2., 0.)).rgb + texture(uSrc, vT + uTx * vec2(0., 2.)).rgb + texture(uSrc, vT + uTx * vec2(0., -2.)).rgb) * .0625; o = vec4(a, 1.); }",{uSrc:this.src,uTx:this.tx}),this.up=e.mat("uniform sampler2D uSrc; uniform vec2 uTx; uniform float uAmt; void main(){ vec3 a = texture(uSrc, vT).rgb * .25; vec4 k = vec4(uTx, -uTx.x, 0.); a += (texture(uSrc, vT + k.xw).rgb + texture(uSrc, vT - k.xw).rgb + texture(uSrc, vT + k.wy).rgb + texture(uSrc, vT - k.wy).rgb) * .125 + (texture(uSrc, vT + k.xy).rgb + texture(uSrc, vT - k.xy).rgb + texture(uSrc, vT + k.zy).rgb + texture(uSrc, vT - k.zy).rgb) * .0625; o = vec4(a * uAmt, 1.); }",{uSrc:this.src,uTx:this.tx,uAmt:this.amt},{transparent:!0,blending:Co,blendSrc:Wr,blendDst:Wr}),this.gt=e.mat(`uniform sampler2D uDep; uniform vec2 uTx; uniform vec4 uP; float z(vec2 t){ float d = textureLod(uDep, t, 0.).r; return uP.z / (d * uP.w - 1.0 + 1e-7); } float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      vec3 pos(vec2 t){ float d = -z(t); return vec3((t * 2. - 1.) * uP.xy * d, -d); }
      void main(){ float d0 = textureLod(uDep, vT, 0.).r; if (d0 > .99999) { o = vec4(1.); return; } vec3 p = pos(vT), px = pos(vT + vec2(uTx.x, 0.)) - p, mx = p - pos(vT - vec2(uTx.x, 0.)), py = pos(vT + vec2(0., uTx.y)) - p, my = p - pos(vT - vec2(0., uTx.y)); px = abs(px.z) < abs(mx.z) ? px : mx; py = abs(py.z) < abs(my.z) ? py : my; vec3 n = normalize(cross(px, py)); float L = -p.z; if (L > 90.) { o = vec4(1.); return; } float r = .55 + L * .012, a = h(gl_FragCoord.xy) * 6.283, s = 0.; for (int i = 0; i < 10; i++) { float f = (float(i) + .5) / 10., t = a + float(i) * 2.4; vec2 q = vT + vec2(cos(t), sin(t)) * f * r / (uP.xy * 2. * L); vec3 e = pos(q) - p; float l2 = dot(e, e); s += max(0., dot(e, n) - .012 * L * .12 - .01) / (l2 + .06) * step(l2, r * r * 1.6); } o = vec4(vec3(max(0., 1. - s * .115 * r * 1.6)), 1.); }`,{uDep:this.dep,uTx:this.tx,uP:this.aoP}),this.gb=e.mat("uniform sampler2D uSrc; uniform vec2 uTx; void main(){ float s = 0.; for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) s += texture(uSrc, vT + (vec2(x, y) - .5) * uTx).r; o = vec4(vec3(s / 16.), 1.); }",{uSrc:this.src,uTx:this.tx});let n=this.fx;this.fin=e.mat(`uniform sampler2D uSrc, uBlm, uAo; uniform float uExp, uFade, uSat, uVig, uTime; uniform vec2 uTx;
      vec3 tone(vec3 c){ float s = min(c.r, min(c.g, c.b)), k = s < .08 ? s - 6.25 * s * s : .04; c -= k; float p = max(c.r, max(c.g, c.b)); const float a = .72, d = 1. - a; if (p < a) return c; float n = 1. - d * d / (p + d - a); c *= n / p; float g = 1. - 1. / (.13 * (p - n) + 1.); return mix(c, vec3(n), g); }
      float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){ vec2 c = vT - .5; float r2 = dot(c, c); vec3 s = texture(uSrc, vT).rgb * texture(uAo, vT).r, b = texture(uBlm, vT).rgb; s = mix(s, b, .045) + max(b - 1.1, 0.) * .05; s *= uExp * (1. - r2 * uVig); s = tone(s); float l = dot(s, vec3(.2126, .7152, .0722)); float mx = max(s.r, max(s.g, s.b)), mn = min(s.r, min(s.g, s.b)); s = mix(vec3(l), s, uSat + .10 * (1. - (mx - mn) / (mx + 1e-3))); float gk = max(0., s.g - max(s.r, s.b)); s += vec3(.10, -.10, .16) * gk; float yk = max(0., min(s.r, s.g) - s.b); s.b += yk * .07; s = clamp(s, 0., 1.); s = mix(s * 12.92, 1.055 * pow(s, vec3(1. / 2.4)) - .055, step(.0031308, s)); s = mix(s, s * s * (3. - 2. * s), .16); s = mix(s, vec3(1.), uFade); s += (h2(gl_FragCoord.xy + fract(uTime) * 311.) - .5) * .007; o = vec4(s, dot(s, vec3(.299, .587, .114))); }`,{uSrc:this.src,uBlm:this.blm,uAo:this.ao,uTx:this.tx,uExp:n.exp,uFade:n.fade,uSat:n.sat,uVig:n.vig,uTime:i.uTime}),this.fxaa=e.mat(`uniform sampler2D uSrc; uniform vec2 uTx; void main(){ vec4 m = texture(uSrc, vT); float nw = textureOffset(uSrc, vT, ivec2(-1, 1)).a, ne = textureOffset(uSrc, vT, ivec2(1, 1)).a, sw = textureOffset(uSrc, vT, ivec2(-1, -1)).a, se = textureOffset(uSrc, vT, ivec2(1, -1)).a; float lo = min(m.a, min(min(nw, ne), min(sw, se))), hi = max(m.a, max(max(nw, ne), max(sw, se))); if (hi - lo < max(.04, hi * .14)) { vec3 b = (textureOffset(uSrc, vT, ivec2(1, 0)).rgb + textureOffset(uSrc, vT, ivec2(-1, 0)).rgb + textureOffset(uSrc, vT, ivec2(0, 1)).rgb + textureOffset(uSrc, vT, ivec2(0, -1)).rgb) * .25; o = vec4(clamp(m.rgb + (m.rgb - b) * .20, 0., 1.), 1.); return; }
      vec2 d = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se)); float rd = max((nw + ne + sw + se) * .03125, .0078125), rc = 1. / (min(abs(d.x), abs(d.y)) + rd); d = clamp(d * rc, -8., 8.) * uTx; vec4 a = .5 * (texture(uSrc, vT + d * (1. / 3. - .5)) + texture(uSrc, vT + d * (2. / 3. - .5))), b = a * .5 + .25 * (texture(uSrc, vT + d * -.5) + texture(uSrc, vT + d * .5)); o = vec4((b.a < lo || b.a > hi) ? a.rgb : b.rgb, 1.); }`,{uSrc:this.src,uTx:this.tx}),this.rt={};let r=new xi(new Uint8Array([255,255,255,255]),1,1);r.needsUpdate=!0,this.white=r}size(t,e,i){let n=(c,A,h={})=>new Pe(Math.max(1,c|0),Math.max(1,A|0),{type:ye,minFilter:ee,magFilter:ee,depthBuffer:!1,...h});for(let c in this.rt){let A=this.rt[c];Array.isArray(A)?A.forEach(h=>h.dispose()):A.dispose()}let r=new yi(t,e,si);r.minFilter=r.magFilter=re,this.w=t,this.h=e;let a=this.rt={main:n(t,e,{depthBuffer:!0,depthTexture:r,samples:i}),a:n(t/2,e/2,{type:Mt}),a2:n(t/2,e/2,{type:Mt}),ldr:n(t,e,{type:Mt}),b:[]},o=t>>1,l=e>>1;for(let c=0;c<6&&l>6;c++)a.b.push(n(o,l)),o>>=1,l>>=1}run(t){let{gl:e,q:i,rt:n}=this,r=this.w,a=this.h;if(this.dep.value=n.main.depthTexture,this.noAO)this.ao.value=this.white;else{let o=t.near,l=t.far,c=Math.tan(t.fov*Math.PI/360);this.aoP.value.set(c*t.aspect,c,o*1,(l-o)/l),this.tx.value.set(2/r,2/a),i.draw(e,this.gt,n.a),this.src.value=n.a.texture,i.draw(e,this.gb,n.a2),this.ao.value=n.a2.texture}this.src.value=n.main.texture,this.tx.value.set(1/r,1/a),i.draw(e,this.pre,n.b[0]);for(let o=1;o<n.b.length;o++)this.src.value=n.b[o-1].texture,this.tx.value.set(1/n.b[o-1].width,1/n.b[o-1].height),i.draw(e,this.down,n.b[o]);for(let o=n.b.length-1;o>0;o--)this.src.value=n.b[o].texture,this.tx.value.set(1/n.b[o].width,1/n.b[o].height),i.draw(e,this.up,n.b[o-1]);this.blm.value=n.b[0].texture,this.src.value=n.main.texture,this.tx.value.set(1/r,1/a),i.draw(e,this.fin,n.ldr),this.src.value=n.ldr.texture,i.draw(e,this.fxaa,null)}}});var tc,wd=Ie(()=>{ei();tc=class{constructor(t,e){this.E=t;let i=64,n=new Uint8Array(i*i*i*2),r=(()=>{let I=11;return()=>((I=Math.imul(I^I>>>15,2246822519)+2654435769|0)>>>0)/4294967296})(),a=[4,8,16].map(I=>({g:I,p:Float32Array.from({length:I*I*I*3},r)})),o=[4,8,16].map(I=>({g:I,p:Float32Array.from({length:I*I*I},r)})),l=(I,p,g,E)=>{let y=E.g,x=I*y,v=p*y,C=g*y,m=x|0,_=v|0,S=C|0,B=9;for(let b=-1;b<2;b++)for(let D=-1;D<2;D++)for(let T=-1;T<2;T++){let Q=m+b,F=_+D,k=S+T,U=(((k+y)%y*y+(F+y)%y)*y+(Q+y)%y)*3,H=Q+E.p[U]-x,G=F+E.p[U+1]-v,Y=k+E.p[U+2]-C,Z=H*H+G*G+Y*Y;Z<B&&(B=Z)}return Math.max(0,1-Math.sqrt(B))},c=(I,p,g,E)=>{let y=E.g,x=I*y,v=p*y,C=g*y,m=x|0,_=v|0,S=C|0,B=k=>k*k*(3-2*k),b=B(x-m),D=B(v-_),T=B(C-S),Q=(k,U,H)=>E.p[((S+H)%y*y+(_+U)%y)*y+(m+k)%y],F=(k,U,H)=>k+(U-k)*H;return F(F(F(Q(0,0,0),Q(1,0,0),b),F(Q(0,1,0),Q(1,1,0),b),D),F(F(Q(0,0,1),Q(1,0,1),b),F(Q(0,1,1),Q(1,1,1),b),D),T)},A=0;for(let I=0;I<i;I++)for(let p=0;p<i;p++)for(let g=0;g<i;g++){let E=g/i,y=p/i,x=I/i,v=c(E,y,x,o[0])*.55+c(E,y,x,o[1])*.3+c(E,y,x,o[2])*.15,C=l(E,y,x,a[0]),m=l(E,y,x,a[1]),_=l(E,y,x,a[2]);n[A++]=Math.min(1,v*.55+C*.45)*255,n[A++]=Math.min(1,m*.62+_*.38)*255}let h=this.t3=new En(n,i,i,i);h.format=Xe,h.type=Mt,h.wrapS=h.wrapT=h.wrapR=Ci,h.minFilter=h.magFilter=ee,h.unpackAlignment=1,h.needsUpdate=!0;let u=t.Q.low?1536:3072,d=u/4|0;this.rt=new Pe(u,d,{type:Mt,format:Be,minFilter:De,magFilter:ee,generateMipmaps:!0,depthBuffer:!1}),this.rt.texture.wrapS=Ci,this.rt.texture.anisotropy=2,this.cm=t.quad.mat(`uniform sampler3D uT; uniform vec3 uSun; uniform vec2 uR; uniform float uSt;
      float den(vec3 p, float lo){ float h = (p.y - 1150.) / 1500.; if (h < 0. || h > 1.) return 0.; vec3 q = p * vec3(.00010, .00014, .00010); float c = textureLod(uT, vec3(p.x * .000052 + .31, .37, p.z * .000052 + .12), 0.).r * .7 + textureLod(uT, vec3(p.x * .00014, .71, p.z * .00014), 0.).r * .3; float b = textureLod(uT, q * 2.6, 0.).r; float pr = smoothstep(0., .10, h) * (1. - smoothstep(.15 + c * .55, .35 + c * .75, h)); float x = (b * .55 + c * .75 - .645) * pr * 3.2; if (x <= 0. || lo > .5) return max(x, 0.); float e = textureLod(uT, q * 9.5, 0.).g * .62 + textureLod(uT, q * 27., 0.).g * .38; return max(0., x - (1. - e) * .42 * (1. - x * .4)); }
      float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){ float az = (vT.x - .5) * 6.2831853, y = vT.y * vT.y, r = sqrt(max(0., 1. - y * y)); vec3 d = vec3(sin(az) * r, max(y, .012), cos(az) * r); float t0 = 1150. / d.y, t1 = min(2650. / d.y, t0 + 14000.); const int N = 56; float st = (t1 - t0) / float(N), t = t0 + st * h2(gl_FragCoord.xy), T = 1.; vec3 L = vec3(0.); float mu = dot(d, uSun);
        float ph = mix(.75, 1.9, pow(max(mu, 0.), 8.)); for (int i = 0; i < N; i++, t += st) { if (T < .02) break; vec3 p = d * t; float x = den(p, 0.); if (x <= .001) continue; float od = 0.; for (int j = 1; j < 6; j++) { float s = 45. * float(j * j) * .55; od += den(p + uSun * s, float(j > 3)) * (30. + 34. * float(j)); } float h = clamp((p.y - 1150.) / 1300., 0., 1.); float li = exp(-od * .0062) * .82 + .30 * exp(-od * .0016); vec3 c = vec3(1.0, .965, .90) * li * 1.02 * ph * (1. - .35 * exp(-x * 5.)) + mix(vec3(.52, .62, .78), vec3(.70, .82, 1.0), h) * .46; float a = 1. - exp(-x * st * .0105); L += T * a * c; T *= 1. - a; }
        float A = 1. - T; float hz = smoothstep(.02, .16, y); vec3 C = A > .001 ? L / A : vec3(1.); o = vec4(C / 1.7, A * hz); }`,{uT:{value:h},uSun:{value:t.sun},uR:{value:new pt(u,d)},uSt:{value:0}});let f=new Zn(2e4,48,32);this.U={uCl:{value:this.rt.texture},uRot:{value:0}},this.m=t.add(new Pt(f,t.mat("out vec3 vD; void main(){ vD = position; vec4 q = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = q.xyww; }",`uniform sampler2D uCl; uniform float uRot; in vec3 vD; layout(location=0) out vec4 o;
      void main(){ vec3 d = normalize(vD); vec3 c = skyG(d); float s = dot(d, uSun); c += vec3(1., .95, .85) * (smoothstep(.99985, .99997, s) * 24. + 1.2 * pow(max(s, 0.), 900.)); if (d.y > 0.) { float az = atan(d.x, d.z) / 6.2831853 + .5 + uRot; vec2 uv = vec2(az, sqrt(d.y)), dx = dFdx(uv), dy = dFdy(uv); if (abs(dx.x) > .5) dx.x -= sign(dx.x); if (abs(dy.x) > .5) dy.x -= sign(dy.x); vec4 q = textureGrad(uCl, uv, dx, dy); vec3 k = q.rgb * 1.7 * 1.02; k = mix(k, skyG(vec3(d.x, d.y * .5, d.z)), exp(-d.y * 9.) * .75); c = mix(c, k, q.a); } else c = mix(skyG(vec3(d.x, 0., d.z)), vec3(.56, .70, .74), smoothstep(0., .2, -d.y)); o = vec4(c, 1.); }`,this.U,{side:He,depthTest:!1,depthWrite:!1})),t.bg,{order:-10})}bake(){let{gl:t,quad:e}=this.E,i=this.rt.width,n=this.rt.height;t.setRenderTarget(this.rt),t.setScissorTest(!1),e.draw(t,this.cm,this.rt),t.setRenderTarget(null),this.cm.dispose(),this.t3.dispose()}tick(t){this.U.uRot.value+=t*16e-5}}});async function dn(s,t){let i=(await fetch(s)).body.pipeThrough(new DecompressionStream("gzip")),n=await new Response(i).arrayBuffer();return t?.(),n}var iA,BE,ME,SE,ec,or=Ie(()=>{ei();iA="uniform float uSc; in vec4 aC, aM; out vec3 vP, vN; out vec2 vU; out vec4 vC; flat out vec4 vM; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vec3 q = mat3(modelMatrix) * normal; vN = q / max(length(q), 1e-4); vU = uv * 32.; vC = vec4(aC.rgb * aC.rgb, aC.a); vM = aM; gl_Position = projectionMatrix * viewMatrix * w; }",BE=`uniform sampler2DArray uGA, uGN, uFA, uFN; in vec3 vP, vN; in vec2 vU; in vec4 vC; flat in vec4 vM; layout(location=0) out vec4 o;
const float TS[16] = float[16](2., 2., 2., 2., 4., 2.4, 3., 2.4, 2., 2., 2., 2., 2., 2., 2.4, 2.);
float n3(vec3 p){ vec3 w = abs(vN); w /= w.x + w.y + w.z; return texture(uNoise, p.zy).r * w.x + texture(uNoise, p.xz).r * w.y + texture(uNoise, p.xy).r * w.z; }
// \uC720\uB9AC\uCC3D \uC548\uCABD: \uBC29 \uD558\uB098\uB97C \uC0C1\uC790\uB85C \uBCF4\uACE0 \uC2DC\uC120\uC774 \uB2FF\uB294 \uBCBD\uC744 \uC5B4\uB9BC\uD55C\uB2E4
vec3 room(vec2 uv, vec3 V, vec3 N, vec2 sz){ vec3 T = normalize(cross(vec3(0., 1., 0.), N)); vec3 d = -vec3(dot(V, T), V.y, dot(V, N)); vec2 c = uv * sz, id = floor(c), f = fract(c); vec3 p = vec3(f * 2. - 1., 0.), e = vec3(d.x, d.y, d.z * .75) ; vec3 t = (sign(e) - p) / (e + 1e-5); t.z = 1. / max(-e.z, .05) * .9; float r = h12(id + 3.7), m = min(min(abs(t.x), abs(t.y)), t.z); vec3 h = p + e * m; vec3 col = mix(vec3(.55, .50, .43), vec3(.62, .62, .60), r); if (m == t.y) col = e.y > 0. ? vec3(.72, .70, .66) : vec3(.42, .30, .20); col *= .40 * exp(-m * .75) + .05; if (h12(id + 9.1) > .86) col += vec3(.55, .42, .24) * .35 * exp(-m * .4); return col; }
void main(){ vec3 V = normalize(uCam - vP), N = vN / max(length(vN), 1e-4); if (!gl_FrontFacing && vM.w < 4.5) N = -N; int L = int(vM.x + .5); float fl = floor(vM.w + .5), rough = vM.y / 255., met = vM.z / 255., ao = vC.a, inn = 0.; vec3 alb = vC.rgb; float D = distance(uCam, vP); vec3 em = vec3(0.); vec2 bnao = aoT(vec3(vP.x + vN.x * 6., 0., vP.z + vN.z * 6.)); float bn = bnao.g; vec2 dn = vec2(0.); vec2 uv = vU;
  if (fl == 5.) { ao = aoT(vP).r; uv = vP.xz / TS[min(L, 15)]; }
  vec2 dx = dFdx(uv), dy = dFdy(uv); float gls = 0.;
  if (fl == 6.) { float a = n3(vP * .19), b = n3(vP * .61 + 3.1), c = n3(vP * 2.1); float cr = smoothstep(.46, .54, a * .5 + b * .5); alb *= mix(vec3(.40, .41, .42), vec3(.86, .85, .82), a * .45 + b * .35 + c * .35) * (.55 + .55 * smoothstep(.30, .55, b)); float ms = smoothstep(.55, .75, N.y + (a - .5) * .9) * smoothstep(.42, .60, b); alb = mix(alb, vec3(.24, .38, .10) * (.7 + c * .7), ms * .75); rough = .82; vec3 g = vec3(n3(vP * .61 + vec3(3.14, 3.1, 3.1)) - b, n3(vP * .61 + vec3(3.1, 3.14, 3.1)) - b, n3(vP * .61 + vec3(3.1, 3.1, 3.14)) - b) * 14. + vec3(n3(vP * 2.1 + vec3(.03, 0., 0.)) - c, n3(vP * 2.1 + vec3(0., .03, 0.)) - c, n3(vP * 2.1 + vec3(0., 0., .03)) - c) * 5.; N = normalize(N - (g - N * dot(g, N)) * .55); }
  else if (L < 16) { vec4 a = textureGrad(uGA, vec3(uv, float(L)), dx, dy), n = textureGrad(uGN, vec3(uv, float(L)), dx, dy); float g1 = texture(uNoise, vP.xz * .013).r, g2 = texture(uNoise, vP.xz * .09).g; alb *= a.rgb; if (L == 0 || L == 15 || L == 12) alb *= vec3(.95, .82, 1.05) * mix(vec3(.80, .90, .70), vec3(1.18, 1.10, .96), sat(g1 * 1.4 - .2)) * (.86 + .28 * g2); else if (L == 6) alb = alb * vec3(1.55, 1.50, 1.42) + .012; else if (L == 8) alb = mix(vec3(dot(alb, vec3(.3, .55, .15))), alb, .56) * 1.45; else alb *= .90 + .20 * g1; if (L == 5) alb *= .80; else if (L == 13) alb = mix(vec3(dot(alb, vec3(.3, .6, .1))), alb, .72) * .92; dn = (n.xy * 2. - 1.) * (fl == 5. ? 1. : .8); rough = n.z; ao *= mix(1., n.w, .8); }
  else if (L < 40) { float k = float(L - 16); vec4 a = textureGrad(uFA, vec3(uv, k), dx, dy), n = textureGrad(uFN, vec3(uv, k), dx, dy); alb *= a.rgb; dn = (n.xy * 2. - 1.); rough = n.z; ao *= mix(1., n.w, .85); gls = smoothstep(.35, .75, 1. - a.a); }
  if (fl == 5.) { vec3 T = vec3(1., 0., 0.); N = normalize(N + vec3(dn.x, 0., dn.y) * .85); } else if (L < 40 && fl != 6.) N = bump(N, vP, uv, dn * vec2(1., 1.));
  if (fl == 7.) { inn = 1.; ao = max(ao, .8); } if (fl == 4.) em = alb * 2.6;
  float sh = shadow(vP, normalize(vN) * (gl_FrontFacing ? 1. : -1.));
  #ifdef PEEL
  #endif
  vec3 c;
  if (gls > .01) { vec3 g = normalize(vN); float wv = texture(uNoise, vP.xy * .05 + vP.zy * .05).r - .5; vec3 Ng = normalize(g + vec3(wv, wv * .6, -wv) * .022); vec3 R = reflect(-V, Ng); float fr = .07 + .93 * pow(1. - sat(dot(V, Ng)), 5.); vec3 rf = env(R, .02); vec3 bk = room(uv, V, g, L == 31 || L == 35 ? vec2(8., 4.) : vec2(4., L == 34 ? 1. : L == 32 ? 2. : 4.)); vec3 dirt = alb * 1.35 * (amb(g, ao, bn) + uSunC * sat(dot(g, uSun)) * sh * .5); float tint = L == 31 ? .5 : .34; vec3 q = bk * (.5 + ao) * mix(vec3(1.), alb * 4., .5) + dirt * tint + rf * (fr + .10) * mix(.35, 1., ao); float nh = pow(sat(dot(R, uSun)), 900.); q += uSunC * nh * 26. * sh; c = q; if (gls < .99) c = mix(lit(vP, N, V, alb, rough, met, ao, bn, sh, inn), c, gls); }
  else c = lit(vP, N, V, alb, rough, met, ao, bn, sh, inn);
  c += em; if (!(c.r + c.g + c.b >= 0.)) c = alb * .5; o = vec4(fog(c, vP), 1.); }`,ME="in vec3 vP, vN; in vec2 vU; in vec4 vC; flat in vec4 vM; layout(location=0) out vec4 o; void main(){ vec3 V = normalize(uCam - vP), N = normalize(vN); if (dot(N, V) < 0.) N = -N; float fr = .045 + .955 * pow(1. - sat(dot(V, N)), 5.); vec3 R = reflect(-V, N), rf = env(R, .02); float sh = shadow(vP, N); vec3 c = rf * fr * mix(.45, 1., vC.a) + uSunC * pow(sat(dot(R, uSun)), 700.) * 20. * sh; float a = sat(fr + .10); c += vC.rgb * .06; o = vec4(fog(c / max(a, .01), vP), a); }",SE="uniform sampler2D uSg; in vec3 vP, vN; in vec2 vU; in vec4 vC; flat in vec4 vM; layout(location=0) out vec4 o; void main(){ float a = texture(uSg, vU * .125).r; if (a < .04) discard; vec3 V = normalize(uCam - vP), N = normalize(vN); float sh = shadow(vP, N); vec2 g = aoT(vP); vec3 c = lit(vP, N, V, vC.rgb, .5, 0., .9, g.g, sh, 0.); if (vM.w > 3.5) c = vC.rgb * 2.; o = vec4(fog(c, vP), a); }",ec=class s{static async load(t,e){let[i,n]=await Promise.all([fetch(t.base+"assets/world.json").then(I=>I.json()),dn(t.base+"assets/world.bin",()=>e?.("world"))]),r=new s;r.E=t,r.J=i,r.b=n;let a=(I,p,g,E)=>t.tex(I,p,g,E).then(y=>(e?.(I),y)),[o,l,c,A,h,u]=await Promise.all([a("g_a.ktx2",1,8),a("g_n.ktx2",0,4),a("f_a.ktx2",1,8),a("f_n.ktx2",0,4),t.img("tex/sign.png",{mip:1}),t.img("ao.png")]);r.surf=new Uint8Array(n,i.surf.d[0],i.surf.d[1]),r.hgt=new Uint16Array(n,i.h.d[0],i.h.d[1]);let d=i.surf;t.U.uAO.value=u,t.U.uAOb.value.set(d.x0,-(d.y0+d.h*d.s),1/(d.w*d.s),1/(d.h*d.s)),u.flipY=!1;let f={uSc:{value:i.sc},uGA:{value:o},uGN:{value:l},uFA:{value:c},uFN:{value:A},uSg:{value:h}};r.u=f,r.mat=t.mat(iA,BE,f,{side:ae}),r.mg=t.mat(iA,ME,f,{side:ae,transparent:!0,depthWrite:!1}),r.ms=t.mat(iA,SE,f,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),r.shm=t.smat("void main(){ gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }","void main(){}"),r.ch={A:[],D:[],G:[],S:[]};for(let I of i.chunks){let p=new se,g=(m,_,S,B)=>new Zt(new m(n,I[_][0],I[_][1]),S,B);p.setAttribute("position",g(Int16Array,"p",4,!0)),p.setAttribute("normal",g(Int8Array,"n",4,!0)),p.setAttribute("uv",g(Int16Array,"u",2,!0)),p.setAttribute("aC",g(Uint8Array,"c",4,!0)),p.setAttribute("aM",g(Uint8Array,"m",4,!1)),p.setIndex(g(I.l?Uint32Array:Uint16Array,"i",1,!1));let E=I.b,y=i.sc,x=new L((E[0]+E[3])/2-I.o[0],(E[1]+E[4])/2-I.o[1],(E[2]+E[5])/2-I.o[2]).divideScalar(y),v=Math.hypot(E[3]-E[0],E[4]-E[1],E[5]-E[2])/2/y;p.boundingSphere=new Ui(x,v),p.boundingBox=new _i(new L(-1,-1,-1),new L(1,1,1));let C=new Pt(p,I.t==="G"?r.mg:I.t==="S"?r.ms:r.mat);if(C.position.set(...I.o),C.scale.setScalar(y),C.updateMatrix(),C.matrixWorld.copy(C.matrix),C.matrixWorldNeedsUpdate=!1,t.add(C,t.scene,{cull:1,order:I.t==="S"?3:I.t==="G"?6:0}),C.userData.c=[(E[0]+E[3])/2,(E[1]+E[4])/2,(E[2]+E[5])/2],r.ch[I.t].push(C),I.t==="A"||I.t==="D"){let m=new Pt(p,r.shm);m.matrix.copy(C.matrix),m.matrixWorld.copy(C.matrix),t.add(m,t.ss,{cull:1}),C.userData.sh=m;let _=new Pt(p,r.shm);_.matrix.copy(C.matrix),_.matrixWorld.copy(C.matrix),t.add(_,t.sf,{cull:0})}}return r}tick(t){let e=t.U.uCam.value,i=t.Q.det*(1+Math.max(0,e.y-60)*.01);for(let n of["D","G","S"])for(let r of this.ch[n]){let a=r.userData.c,o=Math.hypot(a[0]-e.x,a[2]-e.z);r.visible=o<(n==="S"?460:n==="G"?i*1.4:i)+45}}env(t){for(let e of["D","G","S"])for(let i of this.ch[e])t?(i.userData.v=i.visible,i.visible=!1):i.visible=i.userData.v}h(t,e){let i=this.J.h,n=-e,r=Math.min(Math.max((t-i.x0)/i.s,0),i.w-1.001),a=Math.min(Math.max((n-i.y0)/i.s,0),i.h-1.001),o=r|0,l=a|0,c=r-o,A=a-l,h=this.hgt,u=l*i.w+o;return((h[u]*(1-c)+h[u+1]*c)*(1-A)+(h[u+i.w]*(1-c)+h[u+i.w+1]*c)*A)/500}kind(t,e){let i=this.J.surf,n=(t-i.x0)/i.s|0,r=(-e-i.y0)/i.s|0;return n<0||r<0||n>=i.w||r>=i.h?255:this.surf[r*i.w+n]}}});var Rd,bd,wE,Dd,bE,TE,Td,RE,DE,ic,Qd=Ie(()=>{ei();or();Rd=`const vec3 TB[20] = vec3[20](vec3(1.02,1.06,.92), vec3(1.,1.04,.95), vec3(1.08,1.08,.9), vec3(.92,1.,.88), vec3(1.05,1.05,.95), vec3(1.,1.,1.), vec3(1.,1.,1.), vec3(1.,1.,1.), vec3(1.02,1.05,1.), vec3(1.,1.02,1.), vec3(1.05,1.05,1.), vec3(1.05,1.05,1.), vec3(1.,1.,1.), vec3(1.), vec3(1.), vec3(1.), vec3(1.), vec3(1.), vec3(1.), vec3(1.));
vec3 tnt(int s, float t, vec3 c){ vec3 k = TB[s] * mix(vec3(.90, .94, .86), vec3(1.12, 1.07, 1.0), t); if ((s == 4 || s == 5) && t > .66) { float l = dot(c, vec3(.3, .6, .1)); c = mix(vec3(l), l * vec3(1.62, .46, .40), .86); } if (s == 17) { float f = smoothstep(.02, .20, c.b - c.g * .72); vec3 q = t < .3 ? vec3(.50, .66, 1.25) : t < .55 ? vec3(1.15, .62, .95) : t < .8 ? vec3(1.02, 1.02, 1.06) : vec3(.82, .66, 1.2); float l = max(c.r, max(c.g, c.b)); c = mix(c, l * q, f); } if (s == 18) { float f = smoothstep(.03, .16, c.r - c.g); float l = max(c.r, max(c.g, c.b)); vec3 q = t < .4 ? vec3(1., .16, .24) : t < .7 ? vec3(1.05, .48, .62) : t < .85 ? vec3(1.05, .95, .82) : vec3(1.05, .72, .28); c = mix(c, l * q, f); } return c * k; }`,bd="uniform float uSc; in vec4 aK, iA, iB; out vec3 vP, vN; out vec2 vU; out vec4 vK; flat out vec3 vI; void main(){ int s = int(iB.x * 255. + .5); float r = iB.y * 6.2831853, c = cos(r), z = sin(r); mat3 R = mat3(c, 0., -z, 0., 1., 0., z, 0., c); vec3 p = R * (position * uSc) * iA.w; float hh = p.y; float w = uTime * 1.3 + iA.x * .12 + iA.z * .09; float g = (.5 + .5 * sin(w * .37)) * uWind.z; p.xz += uWind.xy * (sin(w) * .012 + .010) * hh * hh * .05 * g; if (aK.x > .9) { float a = w * 3.1 + position.x * 9. + position.y * 7.; p += vec3(sin(a), cos(a * 1.3), sin(a * .8 + 1.)) * .016 * (.5 + g) * iA.w; } vP = p + iA.xyz; vN = R * normal; vU = uv * 8.; vK = aK; vI = vec3(float(s), iB.z, iB.w); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",wE="uniform vec4 uPl; void near(vec3 p){ vec3 d = uPl.xyz - uCam; float t = sat(dot(p - uCam, d) / max(dot(d, d), 1e-3)); float r = uPl.w > .5 ? distance(p, uCam + d * t) : 9.; r = min(r, distance(p, uCam) * .55); if (r < .75 && h12(floor(gl_FragCoord.xy) + 7.) > smoothstep(.35, .75, r)) discard; }",Dd="void fade(float w){ if (w > .004) { float f = w * 255., h = h12(floor(gl_FragCoord.xy)); if (f < 127.5) { if (h > f / 127.) discard; } else if (h < (f - 128.) / 127.) discard; } }",bE=`uniform sampler2D uLA, uLN; in vec3 vP, vN; in vec2 vU; in vec4 vK; flat in vec3 vI; layout(location=0) out vec4 o; ${Rd}${Dd}${wE}
void main(){ fade(vI.z); near(vP); vec3 V = normalize(uCam - vP), N = normalize(vN); vec2 bg = aoT(vP); int s = int(vI.x + .5); vec3 alb; float ao = vK.y * mix(bg.r, 1., sat((vP.y - uCam.y + 2.) * .05) * .4), back = 0., rough = .55, al = 1.;
  if (vK.x > .9) { vec4 t = texture(uLA, vU); vec2 sz = vec2(textureSize(uLA, 0)); vec2 q = vU * sz; float lod = max(0., .5 * log2(max(dot(dFdx(q), dFdx(q)), dot(dFdy(q), dFdy(q))))); al = t.a * (1. + lod * .22); 
  #ifdef A2C
    al = (al - .42) / max(fwidth(al), .0001) + .5; if (al < .05) discard; al = sat(al);
  #else
    if (al < .42) discard; al = 1.;
  #endif
    alb = tnt(s, vI.y, t.rgb) * (.80 + .40 * vK.z); vec2 n = texture(uLN, vU).xy * 2. - 1.; vec3 G = N; if (dot(N, V) < -.25) N = normalize(N + V * .6); N = normalize(N + (dFdx(vP) * n.x * dFdx(vU.x) + dFdy(vP) * n.y * dFdy(vU.y)) * 0. + vec3(n.x, n.y * .5, -n.x) * .35); back = 1.; }
  else if (vK.x > .4) { alb = vec3(.035, .075, .018); rough = 1.; }
  else { float a = texture(uNoise, vU * vec2(.9, .35)).g, b = texture(uNoise, vU * vec2(2.3, .6) + .3).r; alb = (s >= 8 && s <= 10 ? mix(vec3(.15, .095, .065), vec3(.38, .26, .18), a) : mix(vec3(.13, .11, .09), vec3(.36, .31, .26), a)) * (.6 + .7 * b); rough = .9; ao = min(1., ao * 1.2); }
  float sh = shadow(vP, back > .5 ? uSun : N); vec3 c;
  if (back > .5) { float nl = dot(N, uSun); float d = sat(nl * .62 + .38); vec3 su = uSunC * sh * mix(.55, 1., vK.y); c = alb * (su * d + amb(N, ao, bg.g) * 1.12); float tr = sat(-nl * .6 + .4) * (.45 + 1.5 * pow(sat(dot(-V, uSun)), 4.)); c += alb * vec3(1.02, 1.05, .50) * su * tr * .62; vec3 H = normalize(uSun + V); c += uSunC * sh * pow(sat(dot(N, H)), 24.) * .045 * vK.y; }
  else c = lit(vP, N, V, alb, rough, 0., ao, bg.g, sh, 0.);
  o = vec4(fog(c, vP), al); }`,TE="uniform sampler2D uLA; in vec2 vU; in vec4 vK; void main(){ if (vK.x > .9 && texture(uLA, vU).a < .38) discard; }",Td=`uniform float uSunV; uniform vec2 uGr; in vec4 iA, iB, iC; out vec3 vP; out vec4 vU2; out vec2 vF; flat out vec3 vI; flat out vec2 vR; void main(){ int s = int(iB.x * 255. + .5); float rot = iB.y * 6.2831853, R = iC.x * iA.w, H = iC.y * iA.w; vec3 O = iA.xyz; vec3 d = uSunV > .5 ? uSun * 400. : uCam - (O + vec3(0., H * .5, 0.)); float hd = length(d.xz) + 1e-4, el = atan(d.y, hd); vec2 dir = d.xz / hd; vec3 rt = vec3(dir.y, 0., -dir.x); float top = step(.42, el), e = .80; vec3 up = top > .5 ? vec3(-dir.x * sin(e), cos(e), -dir.y * sin(e)) : vec3(0., 1., 0.); float hy = top > .5 ? (H * .5 * cos(e) + R * sin(e)) * 1.03 : H * .515; vec2 q = position.xy; vec3 p = O + vec3(0., H * .5, 0.) + rt * q.x * R + up * q.y * hy; if (uSunV < .5) p += normalize(d) * R * .3;
  float a = (atan(dir.x, dir.y) - rot) / 6.2831853 * 8.; float f0 = floor(a), fr = a - f0; float c0 = mod(f0, 8.) + top * 8., c1 = mod(f0 + 1., 8.) + top * 8.; vec2 t = q * .5 + .5; t = clamp(t, .004, .996); t.y = 1. - t.y; float row = iB.x * 255.; vU2 = vec4((c0 + t.x) / 16., (row + t.y) / uGr.x, (c1 + t.x) / 16., (row + t.y) / uGr.x); vF = vec2(smoothstep(.25, .75, fr), t.y); vP = p; vI = vec3(float(s), iB.z, iB.w); vR = vec2(cos(rot), sin(rot)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,RE=`uniform sampler2D uIA, uIN; in vec3 vP; in vec4 vU2; in vec2 vF; flat in vec3 vI; flat in vec2 vR; layout(location=0) out vec4 o; ${Rd}${Dd}
void main(){ fade(vI.z); vec4 a = texture(uIA, vU2.xy), b = texture(uIA, vU2.zw), t = mix(a, b, vF.x); float al = t.a;
  #ifdef A2C
    al = (al - .40) / max(fwidth(al), .0001) + .5; if (al < .05) discard; al = sat(al);
  #else
    if (al < .40) discard; al = 1.;
  #endif
  vec3 n = mix(texture(uIN, vU2.xy).xyz, texture(uIN, vU2.zw).xyz, vF.x) * 2. - 1.; vec3 N = vec3(n.x, n.z, -n.y); N = normalize(vec3(N.x * vR.x + N.z * vR.y, N.y, -N.x * vR.y + N.z * vR.x)); vec3 V = normalize(uCam - vP); vec2 bg = aoT(vP); vec3 alb = tnt(int(vI.x + .5), vI.y, t.rgb) * 1.42; float sh = shadow(vP + uSun * 1.8, uSun); float nl = dot(N, uSun); vec3 su = uSunC * sh; vec3 c = alb * (su * sat(nl * .62 + .38) + amb(N, mix(bg.r, 1., .15), bg.g) * 1.12) + alb * vec3(1.02, 1.05, .50) * su * sat(-nl * .6 + .4) * (.30 + pow(sat(dot(-V, uSun)), 4.)) * .8; o = vec4(fog(c, vP), al); }`,DE="uniform sampler2D uIA; in vec4 vU2; in vec2 vF; flat in vec3 vI; void main(){ if (texture(uIA, vU2.xy).a < .42) discard; }",ic=class s{static async load(t,e,i){let[n,r,a,o,l,c,A]=await Promise.all([fetch(t.base+"assets/veg.json").then(C=>C.json()),dn(t.base+"assets/veg.bin",()=>i?.("veg")),...[["leaf_a.ktx2",1,8],["leaf_n.ktx2",0,2],["imp_a.ktx2",1,2],["imp_n.ktx2",0,1],["herb_a.ktx2",1,4]].map(C=>t.tex(...C,!0).then(m=>(i?.(C[0]),m)))]),h=new s;h.E=t,h.W=e,h.J=n;let u=h.n=n.inst.n;h.P=new Float32Array(r,n.inst.p[0],n.inst.p[1]),h.R=new Uint8Array(r,n.inst.r[0],n.inst.r[1]),a.wrapS=a.wrapT=Ci;let d=t.Q.msaa>0,f=d?{A2C:1}:{},I={uLA:{value:a},uLN:{value:o}},p=t.Q.low?[[24,260],[70,420]]:[[150,1500],[420,3600]];h.T=[],n.sp.forEach((C,m)=>{let _=m<14;C.lod.forEach((S,B)=>{let b=new ni,D=(U,H,G,Y)=>new Zt(new U(r,S[H][0],S[H][1]),G,Y);b.setAttribute("position",D(Int16Array,"p",4,!0)),b.setAttribute("normal",D(Int8Array,"n",4,!0)),b.setAttribute("uv",D(Int16Array,"u",2,!0)),b.setAttribute("aK",D(Uint8Array,"k",4,!0)),b.setIndex(D(S.l?Uint32Array:Uint16Array,"i",1));let T=U=>{let H=new ni;for(let Z in b.attributes)H.setAttribute(Z,b.attributes[Z]);H.setIndex(b.index);let G=new Oe(new Float32Array(U*4),4),Y=new Oe(new Uint8Array(U*4),4,!0);return G.setUsage(jr),Y.setUsage(jr),H.setAttribute("iA",G),H.setAttribute("iB",Y),H.instanceCount=0,{g:H,A:G,B:Y,n:0,cap:U}},Q=p[_?0:1][B],F=T(Q),k={...I,uSc:{value:S.s}};if(F.m=t.add(new Pt(F.g,t.mat(bd,bE,k,{side:ae,defines:f,alphaToCoverage:d})),t.scene,{order:1}),h.T.push(F),F.k=m,F.l=B,B===1){let U=T(_?420:1500);U.m=t.add(new Pt(U.g,t.smat(bd,TE,k)),t.ss),(h.S??=[])[m]=U}})});let g=C=>{let m=new ni;m.setAttribute("position",new Zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),m.setIndex([0,1,2,0,2,3]);let _=new Oe(new Float32Array(C*4),4),S=new Oe(new Uint8Array(C*4),4,!0),B=new Oe(new Float32Array(C*2),2);for(let b of[_,S,B])b.setUsage(jr);return m.setAttribute("iA",_),m.setAttribute("iB",S),m.setAttribute("iC",B),m.instanceCount=0,{g:m,A:_,B:S,C:B,n:0,cap:C}},E={uIA:{value:l},uIN:{value:c},uGr:{value:new pt(n.imp.n,0)},uSunV:{value:0}};h.I=g(u),h.I.m=t.add(new Pt(h.I.g,t.mat(Td,RE,E,{side:ae,defines:f,alphaToCoverage:d})),t.scene,{order:1});let y=[];for(let C=0;C<u;C++)h.R[C*4]<14&&y.push(C);let x=g(y.length);y.forEach((C,m)=>{x.A.array.set(h.P.subarray(C*4,C*4+4),m*4),x.B.array.set(h.R.subarray(C*4,C*4+4),m*4),x.B.array[m*4+3]=0;let _=n.sp[h.R[C*4]];x.C.array[m*2]=_.r,x.C.array[m*2+1]=_.h}),x.g.instanceCount=y.length,t.add(new Pt(x.g,t.smat(Td,DE,{...E,uSunV:{value:1}})),t.sf),h.trees=y;let v=new Map;for(let C=0;C<u;C++){let m=h.P[C*4],_=h.P[C*4+2],S=Math.floor(m/32)+","+Math.floor(_/32),B=v.get(S);B||v.set(S,B={i:[],x:(Math.floor(m/32)+.5)*32,z:(Math.floor(_/32)+.5)*32,lo:1e9,hi:-1e9}),B.i.push(C),B.lo=Math.min(B.lo,h.P[C*4+1]),B.hi=Math.max(B.hi,h.P[C*4+1]+18)}return h.C=[...v.values()],h.last=null,h.grass(A),h}put(t,e,i){if(t.n>=t.cap)return;let n=t.n++*4,r=e*4;if(t.A.array[n]=this.P[r],t.A.array[n+1]=this.P[r+1],t.A.array[n+2]=this.P[r+2],t.A.array[n+3]=this.P[r+3],t.B.array[n]=this.R[r],t.B.array[n+1]=this.R[r+1],t.B.array[n+2]=this.R[r+2],t.B.array[n+3]=i,t.C){let a=this.J.sp[this.R[r]];t.C.array[t.n*2-2]=a.r,t.C.array[t.n*2-1]=a.h}}tick(t){let e=t.cam,i=t.U.uCam.value,n=e.quaternion,r=this.last;if(r&&r.fov===e.fov&&r.p.distanceToSquared(i)<.09&&Math.abs(r.q.dot(n))>.99995)return;this.last={p:i.clone(),q:n.clone(),fov:e.fov};let a=new te().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),o=new an().setFromProjectionMatrix(a),l=t.Q,c=new _i,{T:A,I:h,S:u,P:d,R:f}=this;for(let E of A)E.n=0;h.n=0;for(let E of u)E.n=0;let I=t.sc[0],p=new L().setFromMatrixPosition(I.matrixWorld).addScaledVector(t.sun,-170),g=l.sr;for(let E of this.C){let y=Math.max(0,Math.abs(E.x-i.x)-16),x=Math.max(0,Math.abs(E.z-i.z)-16),v=Math.hypot(y,x);c.min.set(E.x-21,E.lo-1,E.z-21),c.max.set(E.x+21,E.hi,E.z+21);let C=o.intersectsBox(c),m=Math.abs(E.x-p.x)<g+34&&Math.abs(E.z-p.z)<g+34;if(!(!C&&!m))for(let _ of E.i){let S=_*4,B=d[S]-i.x,b=d[S+1]-i.y,D=d[S+2]-i.z,T=f[S],Q=T<14,F=Math.sqrt(B*B+D*D+b*b*.5);if(m){let Z=d[S]-p.x,nt=d[S+2]-p.z;Z*Z+nt*nt<(g+(Q?9:1))**2&&(Q||F<26)&&this.put(u[T],_,0)}if(!C)continue;let k=T===3?2.2:1,U=(Q?l.l0:l.l0*.55)*k,H=(Q?l.l1:l.l1*.62)*k,G=U*.16,Y=H*.12;if(F<U&&this.put(A[T*2],_,F>U-G?1+126*(U-F)/G:0),F>U-G&&F<H&&this.put(A[T*2+1],_,F<U?128+127*(U-F)/G:F>H-Y?1+126*(H-F)/Y:0),F>H-Y){if(!Q&&F>(t.Q.low?90:190))continue;this.put(h,_,F<H?128+127*(H-F)/Y:0)}}}for(let E of[...A,h,...u])if(E.g.instanceCount=E.n,E.m.visible=E.n>0,E.n)for(let y of[E.A,E.B,E.C])y&&(y.clearUpdateRanges(),y.addUpdateRange(0,E.n*y.itemSize),y.needsUpdate=!0)}env(t){for(let e of this.T)t?(e.v=e.m.visible,e.m.visible=!1):e.m.visible=e.v;if(this.gm)for(let e of this.gm)e.visible=!t}grass(t){let{E:e,W:i}=this,n=i.J.surf,r=new xi(i.surf,n.w,n.h,ri,Mt);r.unpackAlignment=1,r.needsUpdate=!0;let a=i.J.h,o=new Float32Array(i.hgt.length);for(let g=0;g<o.length;g++)o[g]=i.hgt[g]/500;let l=new xi(o,a.w,a.h,ri,xe);l.needsUpdate=!0;let c={uSf:{value:r},uHt:{value:l},uSb:{value:new zt(n.x0,n.y0,n.s,n.h)},uHb:{value:new zt(a.x0,a.y0,a.s,0)},uHA:{value:t},uR:{value:e.Q.gr},uGc:{value:new L}};this.gu=c;let A="uniform sampler2D uSf, uHt, uHA; uniform vec4 uSb, uHb; uniform float uR; uniform vec3 uGc; float hh(vec2 p){ vec2 q = (vec2(p.x, -p.y) - uHb.xy) / uHb.z; ivec2 i = ivec2(floor(q)); vec2 f = q - floor(q); return mix(mix(texelFetch(uHt, i, 0).r, texelFetch(uHt, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(uHt, i + ivec2(0, 1), 0).r, texelFetch(uHt, i + 1, 0).r, f.x), f.y); } int kd(vec2 p){ vec2 q = (vec2(p.x, -p.y) - uSb.xy) / uSb.z; return int(texelFetch(uSf, ivec2(floor(q)), 0).r * 255. + .5); }",h=(g,E,y,x,v)=>{let C=new ni;for(let S in g)S!=="i"&&C.setAttribute(S,new Zt(g[S][0],g[S][1]));C.setIndex(g.i);let m=new Float32Array(E*4);for(let S=0;S<E*4;S++)m[S]=Math.random();C.setAttribute("iR",new Oe(m,4)),C.instanceCount=E;let _=e.add(new Pt(C,e.mat(A+y,A+x,c,{side:ae,...v})),e.scene,{order:1});return(this.gm??=[]).push(_),_},u=[],d=[],f=[];for(let g=0;g<5;g++){let E=g*2.4,y=Math.cos(E)*.035*g*.7,x=Math.sin(E)*.035*g*.7,v=.0065,C=Math.cos(E),m=Math.sin(E),_=u.length/3;for(let[S,B]of[[0,1],[0,-1],[.55,.75],[.55,-.75],[1,0]])u.push(y+C*v*B-m*S*S*.022,S,x+m*v*B+C*S*S*.022),d.push(g);f.push(_,_+1,_+2,_+1,_+3,_+2,_+2,_+3,_+4)}let I=e.Q.grass;h({position:[new Float32Array(u),3],aB:[new Float32Array(d),1],i:f},Math.round(95e3*I),"in vec4 iR; in float aB; out vec3 vP; out vec4 vC; void main(){ float S = uR * 2.; vec2 p = iR.xy * S; p += floor((uGc.xz - p) / S + .5) * S; float d = distance(p, uGc.xz) / uR; int k = kd(p); float ok = (k == 0 ? 1. : k == 15 ? .85 : k == 12 ? .5 : 0.) * step(d, 1.); float far = smoothstep(1., .72, d); if (ok < iR.z * .9 + .05 || far <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; } float a = iR.w * 6.283, c = cos(a), s = sin(a); float H = (k == 0 ? .062 : .10) * (.65 + .7 * iR.z) * far * (.75 + .5 * texture(uNoise, p * .05).r); vec3 q = position; q.xz *= 1.5 + d * 1.8; q.xz = mat2(c, s, -s, c) * q.xz; float w = uTime * 1.8 + p.x * .5 + p.y * .3; q.xz += uWind.xy * sin(w) * .02 * q.y; vP = vec3(p.x, hh(p) + .165 + q.y * H, p.y) + vec3(q.x, 0., q.z); vC = vec4(iR.z, position.y, d, float(k)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }","in vec3 vP; in vec4 vC; layout(location=0) out vec4 o; void main(){ vec2 g = aoT(vP); float g1 = texture(uNoise, vP.xz * .013).r; vec3 a = mix(vec3(.12, .24, .05), vec3(.31, .45, .13), vC.y) * (.8 + .4 * vC.x) * mix(vec3(.80, .92, .70), vec3(1.15, 1.06, .96), sat(g1 * 1.4 - .2)); if (vC.w > 14.) a *= vec3(.8, .88, .8); float sh = shadow(vP + vec3(0., .05, 0.), vec3(0., 1., 0.)); vec3 V = normalize(uCam - vP); vec3 c = a * (uSunC * sh * (.62 + .30 * vC.y + .5 * pow(sat(dot(-V, uSun)), 4.) * vC.y) + amb(vec3(0., 1., 0.), g.r * (.5 + .5 * vC.y), g.g)); o = vec4(fog(c, vP), 1.); }",{});let p=e.Q.msaa>0;h({position:[new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0,0,0,-1,0,0,1,0,1,1,0,1,-1]),3],uv:[new Float32Array([0,1,1,1,1,0,0,0,0,1,1,1,1,0,0,0]),2],i:[0,1,2,0,2,3,4,5,6,4,6,7]},Math.round(5200*I),"in vec4 iR; out vec3 vP; out vec2 vU; out vec3 vC; void main(){ float R = uR * 1.55, S = R * 2.; vec2 p = iR.xy * S; p += floor((uGc.xz - p) / S + .5) * S; float d = distance(p, uGc.xz) / R; int k = kd(p); vec4 n = texture(uNoise, p * .0061), m = texture(uNoise, p * .021 + .4); float cl = smoothstep(.50, .60, m.r); float ok = (k == 15 ? cl * .95 + .10 : k == 1 ? .85 : k == 12 ? .2 : 0.) * step(d, 1.); if (ok < iR.z) { gl_Position = vec4(2., 2., 2., 1.); return; } float t = fract(n.r * 6.3 + n.b * 3.1); float c = k == 12 ? 5. + floor(iR.w * 2.99) : cl < .3 ? 6. + step(.5, iR.w) : floor(t * 7.99); float far = smoothstep(1., .75, d); float H = (c > 4.5 ? .42 : .50) * (.75 + .5 * iR.w) * far; float a = iR.w * 40., cc = cos(a), s = sin(a); vec3 q = position; q.x *= .5; q.z *= .5; q.xz = mat2(cc, s, -s, cc) * q.xz * H * .95; float w = uTime * 1.5 + p.x * .6 + p.y * .4; q.xz += uWind.xy * sin(w) * .05 * position.y * H; vP = vec3(p.x + q.x, hh(p) + .15 + position.y * H, p.y + q.z); vU = (vec2(mod(c, 4.), floor(c / 4.)) + clamp(uv, .01, .99)) / vec2(4., 2.); vC = vec3(position.y, iR.w, 0.); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",`in vec3 vP; in vec2 vU; in vec3 vC; layout(location=0) out vec4 o; void main(){ vec4 t = texture(uHA, vU); float al = t.a;
      #ifdef A2C
        al = (al - .38) / max(fwidth(al), .0001) + .5; if (al < .05) discard; al = sat(al);
      #else
        if (al < .38) discard; al = 1.;
      #endif
      vec2 g = aoT(vP); float sh = shadow(vP, vec3(0., 1., 0.)); vec3 V = normalize(uCam - vP); vec3 c = t.rgb * (.88 + .24 * vC.y) * (uSunC * sh * (.55 + .30 * vC.x + .5 * pow(sat(dot(-V, uSun)), 4.)) + amb(vec3(0., 1., 0.), g.r * (.45 + .55 * vC.x), g.g) * 1.05); o = vec4(fog(c, vP), al); }`,{alphaToCoverage:p,defines:p?{A2C:1}:{}})}gc(t,e){this.gu.uGc.value.copy(t)}}});var nc,Nd=Ie(()=>{ei();nc=class{constructor(t,e){this.E=t;let i=[],n=[],r=[],a=0;for(let l of e.water){for(let c of l.v)i.push(c[0],c[1],c[2]),n.push(c[3],l.k==="black"?1:0,l.flow);for(let c of l.f)r.push(c[0]+a,c[1]+a,c[2]+a);a+=l.v.length}let o=new se;o.setAttribute("position",new jt(i,3)),o.setAttribute("aD",new jt(n,3)),o.setIndex(r),this.jets=e.jet,this.falls=e.fall,this.m=t.add(new Pt(o,t.mat("in vec3 aD; out vec3 vP; out vec3 vD; void main(){ vP = position; vD = aD; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",`in vec3 vP; in vec3 vD; uniform vec4 uRip[4]; layout(location=0) out vec4 o;
      vec2 wv(vec2 p, float t){ return (texture(uNoise, p * .11 + vec2(t * .010, t * .007)).rg + texture(uNoise, p * .23 - vec2(t * .013, -t * .011)).gr + texture(uNoise, p * .61 + vec2(-t * .021, t * .017)).rg * .7) / 2.7 - .48; }
      void main(){ vec3 V = normalize(uCam - vP); float t = uTime * (1. + vD.z * 1.6); float e = .035, k = vD.y > .5 ? .35 : 1.; vec2 w = wv(vP.xz, t) * k; vec3 N = normalize(vec3(w.x * .34, 1., w.y * .34)); for (int i = 0; i < 4; i++) { if (uRip[i].w <= 0.) continue; vec2 d = vP.xz - uRip[i].xy; float r = length(d), a = uTime - uRip[i].z; float q = sin((r - a * 1.6) * 16.) * exp(-abs(r - a * 1.6) * 3.) * exp(-a * 1.6) * uRip[i].w; N.xz += d / (r + .01) * q * .35; } N = normalize(N); float D = distance(uCam, vP); N = normalize(mix(N, vec3(0., 1., 0.), smoothstep(20., 120., D) * .7)); float nv = max(dot(N, V), 0.), fr = .025 + .975 * pow(1. - nv, 5.); vec3 R = reflect(-V, N); R.y = abs(R.y); vec3 rf = env(R, .03); float sh = shadow(vP, vec3(0., 1., 0.)); vec2 g = aoT(vP); vec3 sp = uSunC * pow(max(dot(R, uSun), 0.), 380.) * 22. * sh; float dp = vD.x; vec3 body = mix(vec3(.19, .27, .20), vec3(.075, .185, .165), sat(dp * 2.)) * (uSunC * sh * .45 + amb(vec3(0., 1., 0.), g.r, g.g)); float ba = vD.y > .5 ? .10 : sat(.20 + dp * 1.5) * .80;
        float ca = texture(uNoise, vP.xz * .55 + w * .8 + vec2(uTime * .02, 0.)).r * texture(uNoise, vP.xz * .47 - w * .8 - vec2(0., uTime * .017)).g; vec3 cau = uSunC * sh * smoothstep(.30, .46, ca) * .07 * (1. - vD.y) * (1. - smoothstep(8., 40., D)); float a = sat(ba + fr); vec3 c = (body * ba + rf * fr) / max(a, .02) + sp + cau; float fo = vD.y < .5 ? smoothstep(.10, .0, dp) * smoothstep(.45, .62, texture(uNoise, vP.xz * .9 + uTime * .03).g) * .25 : 0.; c = mix(c, vec3(.95) * (uSunC * sh * .5 + .5), fo); o = vec4(fog(c, vP), max(a, fo)); }`,{uRip:this.rip={value:[0,1,2,3].map(()=>new zt)}},{transparent:!0,depthWrite:!1,side:ae})),t.scene,{order:4}),this.ri=0;{let l=[],c=[],A=[],h=0;for(let d of e.fall){let f=d.p.map(v=>new L(...v)),I=f[f.length-1],p=new L().subVectors(I,f[0]);p.y=0,p.length()<.02&&p.set(0,0,1),p.normalize();let g=new L(p.z,0,-p.x),E=[];for(let v=0;v<f.length-1;v++){let C=Math.max(2,Math.ceil(f[v].distanceTo(f[v+1])/.12));for(let m=0;m<C;m++)E.push(f[v].clone().lerp(f[v+1],m/C))}E.push(I);let y=0,x=9;for(let v of[0,1]){let C=h;E.forEach((m,_)=>{_&&(y+=m.distanceTo(E[_-1]));for(let S=0;S<=x;S++){let B=S/x-.5,b=(v?.1:.02)+.05*Math.sin(S*2.1+_*.4);l.push(m.x+g.x*B*d.w*(1+.2*_/E.length)+p.x*b,m.y+.02,m.z+g.z*B*d.w*(1+.2*_/E.length)+p.z*b),c.push(S/x,y,v),h++}if(_)for(let S=0;S<x;S++){let B=C+(_-1)*(x+1)+S;A.push(B,B+1,B+x+1,B+1,B+x+2,B+x+1)}}),y=0}}let u=new se;u.setAttribute("position",new jt(l,3)),u.setAttribute("aU",new jt(c,3)),u.setIndex(A),t.add(new Pt(u,t.mat("in vec3 aU; out vec3 vP, vU; void main(){ vP = position; vU = aU; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }","in vec3 vP, vU; layout(location=0) out vec4 o; void main(){ float t = uTime * (1.5 + vU.z * .4); vec2 p = vec2(vP.x + vP.z, vU.y); float a = texture(uNoise, vec2(p.x * .62 + vU.z * .37, p.y * .09 - t * .16)).g, b = texture(uNoise, vec2(p.x * 1.7, p.y * .21 - t * .34) + .4).r; float e = smoothstep(0., .14, vU.x) * smoothstep(1., .86, vU.x); float k = smoothstep(.40 - .10 * e, .66, a * .6 + b * .5) * e; float sh = shadow(vP, vec3(0., 1., 0.)); vec2 g = aoT(vP); vec3 A = amb(vec3(0., 1., 0.), max(g.r, .6), g.g); A = mix(vec3(dot(A, vec3(.25, .5, .25))), A, .38) * 1.45; vec3 c = vec3(.93, .97, 1.) * (uSunC * sh * .42 + A) * (.82 + .3 * a); o = vec4(fog(c, vP), sat(k * .85 + e * .10) * smoothstep(.5, 2.6, distance(vP, uCam))); }",{},{transparent:!0,depthWrite:!1,side:ae})),t.scene,{order:5})}{let l=e.jet.length*90+e.fall.length*46,c=new Float32Array(l*4),A=new Float32Array(l*4),h=0;for(let d of e.jet)for(let f=0;f<90;f++,h++)c.set([d[0],d[1],d[2],d[3]],h*4),A.set([Math.random(),Math.random(),Math.random(),d[4]*1.6],h*4);for(let d of e.fall){let f=d.p[d.p.length-1];for(let I=0;I<46;I++,h++)c.set([f[0]+(Math.random()-.5)*d.w*.5,f[1],f[2]+(Math.random()-.5)*d.w*.5,.28+.22*Math.random()],h*4),A.set([Math.random(),Math.random(),Math.random(),-d.w*.35],h*4)}let u=new se;u.setAttribute("position",new Zt(new Float32Array(l*3),3)),u.setAttribute("aA",new Zt(c,4)),u.setAttribute("aB",new Zt(A,4)),t.add(new Tr(u,t.mat("in vec4 aA, aB; out float vA; out vec3 vP; uniform float uPx; void main(){ float H = aA.w * (.75 + .3 * aB.y), T = 2. * sqrt(2. * H / 9.8), t = fract(uTime / T + aB.x), s = t * T; float a = aB.z * 6.283, r = abs(aB.w); vec3 p = aA.xyz + vec3(cos(a) * r * s * .75, sqrt(2. * 9.8 * H) * s - 4.9 * s * s, sin(a) * r * s * .75); vP = p; vA = (1. - t * .5) * (aB.w < 0. ? .32 : .62); vec4 q = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q; gl_PointSize = clamp((aB.w < 0. ? .11 : .055 + .05 * t) * uPx / -q.z, 1., 26.); if (-q.z > 90.) gl_Position.z = 9e9; }","in float vA; in vec3 vP; layout(location=0) out vec4 o; void main(){ vec2 d = gl_PointCoord - .5; float r = dot(d, d) * 4.; if (r > 1.) discard; float sh = shadow(vP, vec3(0., 1., 0.)); vec3 c = vec3(.92, .97, 1.) * (uSunC * sh * .45 + .55); o = vec4(fog(c, vP), vA * (1. - r)); }",{uPx:this.px={value:900}},{transparent:!0,depthWrite:!1})),t.scene,{order:5})}}ripple(t,e,i=1){this.rip.value[this.ri++&3].set(t,e,this.E.U.uTime.value,i)}tick(t){this.px.value=t.rh*.5/Math.tan(t.cam.fov*Math.PI/360)}}});var sc,Fd=Ie(()=>{ei();or();sc=class s{static async load(t,e){let[i,n,r]=await Promise.all([fetch(t.base+"assets/city.json").then(y=>y.json()),dn(t.base+"assets/city.bin",()=>e?.("city")),t.img("city.webp",{mip:1})]),a=new s,o=i.n,l=new Int16Array(n,0,o*o),c=new Float32Array(o*o*3),A=new Float32Array(o*o*2),h=[],u=y=>Math.sign(y)*(Math.abs(y)*.12+Math.abs(y)**2.6*.88)*i.R;for(let y=0,x=0;y<o;y++)for(let v=0;v<o;v++,x++)if(c.set([u(v/(o-1)*2-1),l[x]/10,-u(y/(o-1)*2-1)],x*3),A.set([v/(o-1),1-y/(o-1)],x*2),v&&y){let C=x-o-1;h.push(C,C+1,x,C,x,x-1)}let d=new se;d.setAttribute("position",new Zt(c,3)),d.setAttribute("uv",new Zt(A,2)),d.setIndex(h),d.computeVertexNormals(),t.add(new Pt(d,t.mat("out vec3 vP, vN; out vec2 vU; void main(){ vP = position; vN = normal; vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }","uniform sampler2D uC; in vec3 vP, vN; in vec2 vU; layout(location=0) out vec4 o; void main(){ vec4 a = texture(uC, vU); vec3 c = a.rgb * a.rgb * mix(vec3(.62), vec3(1.), sat((a.g - max(a.r, a.b)) * 8.)); vec3 N = normalize(vN), V = normalize(uCam - vP); float gr = sat((a.g - max(a.r, a.b)) * 8.); float n1 = texture(uNoise, vP.xz * .0021).g, n2 = texture(uNoise, vP.xz * .013).r; c *= mix(1., .55 + .9 * n1, gr * .8) * (.8 + .4 * n2); N = normalize(N + vec3(n2 - .5, 0., n1 - .5) * gr * .9); vec3 r = c * (uSunC * sat(dot(N, uSun)) * mix(.62, .85, gr) + amb(N, .85, .5)); if (a.a < .5) { vec3 R = reflect(-V, vec3(0., 1., 0.)); r = mix(vec3(.10, .24, .30) * 1.6, skyG(normalize(R + vec3(0., .05, 0.))), .30 + .6 * pow(1. - sat(V.y), 4.)); } o = vec4(fog(r, vP), 1.); }",{uC:{value:r}})),t.bg,{order:-5});let f=new Float32Array(n,i.bo,i.m*8),I=Math.min(i.m,t.Q.low?9e3:t.Q.msaa<4?18e3:4e4),p=new vi(1,1,1),g=new ni;g.index=p.index,g.setAttribute("position",p.attributes.position),g.setAttribute("normal",p.attributes.normal);let E=new Kr(f,8);g.setAttribute("aA",new Wn(E,4,0)),g.setAttribute("aB",new Wn(E,4,4)),g.instanceCount=I,t.add(new Pt(g,t.mat("in vec4 aA, aB; out vec3 vP, vN; out vec2 vU; flat out float vK; flat out float vS; void main(){ float c = cos(aB.z), s = sin(aB.z); vec3 l = position * vec3(aA.w, 1., aB.x); vec3 p = vec3(l.x * c - l.z * -s, 0., 0.); p.x = l.x * c + l.z * s; p.z = -l.x * s + l.z * c; p.y = aA.z + (position.y + .5) * aB.y; p += vec3(aA.x, 0., -aA.y); vP = p; vN = vec3(normal.x * c + normal.z * s, normal.y, -normal.x * s + normal.z * c); vU = vec2(abs(normal.x) > .5 ? l.z : l.x, (position.y + .5) * aB.y); vK = aB.w; vS = abs(normal.x); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",`in vec3 vP, vN; in vec2 vU; flat in float vK; flat in float vS; layout(location=0) out vec4 o; void main(){ float r = fract(vK * 17.31), ty = step(1., vK); vec3 N = normalize(vN), V = normalize(uCam - vP); vec3 c = ty < .5 ? mix(vec3(.80, .80, .78), vec3(.74, .72, .66), r) : r < .3 ? vec3(.62, .55, .47) : r < .5 ? vec3(.55, .36, .27) : r < .75 ? vec3(.70, .68, .63) : vec3(.58, .60, .62); float w = 0.;
      if (N.y > .5) c = r < .4 ? vec3(.34, .46, .33) : vec3(.52, .52, .50); else { vec2 p = vec2(vU.x / (ty < .5 ? 3.9 : 3.1), vU.y / 2.9), f = fwidth(p); vec2 q = abs(fract(p) - .5); float a = smoothstep(.5, 0., max(f.x, f.y) - .35); float k = step(q.x, .36) * step(q.y, .29) * (ty < .5 && vS > .5 ? .25 : 1.); w = mix(.40 * (ty < .5 && vS > .5 ? .3 : 1.), k, a); if (ty < .5 && vS > .5) c = mix(c, r < .5 ? vec3(.45, .55, .66) : vec3(.70, .58, .46), .45); }
      float ao = mix(.5, 1., sat(vU.y / 16.)) ; c *= c * .85 + .12; vec3 l = c * (uSunC * sat(dot(N, uSun)) + amb(N, ao, .45)); vec3 g = mix(vec3(.05, .08, .10), skyG(reflect(-V, N)) * .55, .30 + .5 * pow(1. - sat(dot(N, V)), 3.)); o = vec4(fog(mix(l, g, w * .85), vP), 1.); }`)),t.bg,{order:-4});{let y=[],x=[],v=[],C=[],[S,B,b]=i.lotte;for(let T=0;T<=48;T++){let Q=T/48,F=36*(1-.1*Q-.52*Q**2.4);for(let k=0;k<=40;k++){let U=k/40*Math.PI*2,H=Math.cos(U),G=Math.sin(U),Y=Math.pow(Math.abs(H)**3.4+Math.abs(G)**3.4,-1/3.4),Z=Q>.88?Math.min(1,Math.abs(Math.sin(U-.7))*5):1;y.push(S+H*Y*F,b+Q*555*(Z<1?.97+.03*Z:1),B+G*Y*F);let nt=Math.sign(H)*Math.abs(H)**2.4,Ct=Math.sign(G)*Math.abs(G)**2.4,q=Math.hypot(nt,Ct);if(x.push(nt/q,.1,Ct/q),v.push(k/40*60,Q*555),k&&T){let rt=T*41+k;C.push(rt-40-2,rt-1,rt,rt-40-2,rt,rt-40-1)}}}let D=new se;D.setAttribute("position",new jt(y,3)),D.setAttribute("normal",new jt(x,3)),D.setAttribute("uv",new jt(v,2)),D.setIndex(C),t.add(new Pt(D,t.mat("out vec3 vP, vN; out vec2 vU; void main(){ vP = position; vN = normal; vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }","in vec3 vP, vN; in vec2 vU; layout(location=0) out vec4 o; void main(){ vec3 N = normalize(vN), V = normalize(uCam - vP); vec3 R = reflect(-V, N); vec3 c = skyG(vec3(R.x, abs(R.y) + .1, R.z)) * .55 + vec3(.42, .50, .56) * (uSunC * sat(dot(N, uSun)) * .5 + .30); float f = abs(fract(vU.x) - .5); c *= .86 + .14 * smoothstep(.40, .48, f); float b = fract(vU.y / 37.); c *= 1. - .16 * smoothstep(.93, .97, b); if (vU.y > 488.) c = mix(c, vec3(.78, .84, .88) * 1.2, .35); o = vec4(fog(c, vP), 1.); }",{},{side:ae})),t.bg,{order:-3}),a.lotte=[S,b,B]}{let y=new Ai(3,6,130,8),x=new Ai(15,10,26,12),v=new Ai(.8,2,100,6),[C,m]=i.nam,_=t.mat("out vec3 vP, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }","in vec3 vP, vN; layout(location=0) out vec4 o; void main(){ vec3 N = normalize(vN); o = vec4(fog(vec3(.7) * (uSunC * sat(dot(N, uSun)) + amb(N, 1., .5)), vP), 1.); }");for(let[S,B]of[[y,300],[x,372],[v,430]]){let b=new Pt(S,_);b.position.set(C,B,m),b.updateMatrix(),b.matrixWorld.copy(b.matrix),t.add(b,t.bg,{order:-3})}}return a}}});var cr,Ld,QE,fs,Ud,rc,NE,lr,Fn,Ln,nA,Pd=Ie(()=>{ei();or();cr=22,Ld="in vec4 aB, aW, aM; uniform vec4 uB[66]; uniform float uSc; out vec3 vP, vN; out vec2 vU; flat out vec3 vL; void main(){ vec4 p = vec4(position * uSc, 1.); vec3 q = vec3(0.), n = vec3(0.); for (int i = 0; i < 4; i++) { float w = aW[i]; if (w <= 0.) continue; int b = int(aB[i] + .5) * 3; q += w * vec3(dot(uB[b], p), dot(uB[b + 1], p), dot(uB[b + 2], p)); n += w * vec3(dot(uB[b].xyz, normal), dot(uB[b + 1].xyz, normal), dot(uB[b + 2].xyz, normal)); } vP = q; vN = n; vU = uv * 4.; vL = aM.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }",QE=`uniform sampler2DArray uCA, uCN; uniform vec4 uTn; in vec3 vP, vN; in vec2 vU; flat in vec3 vL; layout(location=0) out vec4 o;
vec3 hue(vec3 c, float a){ const vec3 k = vec3(.57735); float s = sin(a), q = cos(a); return c * q + cross(k, c) * s + k * dot(k, c) * (1. - q); }
void main(){ vec4 a = texture(uCA, vec3(vU, vL.x)); if (vL.y > .5) { float f = max(abs(dFdx(a.a)) + abs(dFdy(a.a)), .02); if (a.a < .45) discard; } vec3 V = normalize(uCam - vP), N = vN / (length(vN) + 1e-5); if (!gl_FrontFacing) N = -N; vec3 G = N; vec3 c = a.rgb; float mx = max(c.r, max(c.g, c.b)), sk = step(c.b, c.g) * step(c.g, c.r) * smoothstep(.10, .16, c.r) * smoothstep(.18, .30, (c.r - c.b) / (mx + 1e-3)); float hd = vL.z; if (hd < .5) { c = mix(max(hue(c, uTn.x), 0.) * uTn.y + uTn.z * .05, c, sk); } vec3 nm = texture(uCN, vec3(vU, vL.x)).xyz * 2. - 1.; c = mix(c, mix(vec3(dot(c, vec3(.3, .5, .2))), c, .80) * 1.12, sk); N = bump(N, vP, vU, nm.xy * mix(.7, .35, hd)); vec2 g = aoT(vP); float inn = uTn.w, ao = max(g.r, inn * .85); float sh = shadow(vP, G); float r = mix(.72, .48, sk); vec3 l = lit(vP, N, V, c, r, 0., ao, g.g, sh, inn); float nl = dot(N, uSun); l += c * vec3(1., .42, .25) * sk * uSunC * sh * .10 * smoothstep(-.35, .15, nl) * (1. - smoothstep(.15, .7, nl)); l += c * .10 * pow(1. - sat(dot(N, V)), 3.) * amb(N, ao, g.g) * 3.; if (!(l.r + l.g + l.b >= 0.)) l = c * .4; o = vec4(fog(l, vP), 1.); }`,fs=(s,t,e)=>{let i=t[0],n=t[1],r=t[2],a=t[3],o=e[0],l=e[1],c=e[2],A=e[3];return s[0]=a*o+i*A+n*c-r*l,s[1]=a*l-i*c+n*A+r*o,s[2]=a*c+i*l-n*o+r*A,s[3]=a*A-i*o-n*l-r*c,s},Ud=(s,t,e,i,n)=>{let r=t[0],a=t[1],o=t[2],l=t[3],c=2*(a*n-o*i),A=2*(o*e-r*n),h=2*(r*i-a*e);return s[0]=e+l*c+a*h-o*A,s[1]=i+l*A+o*c-r*h,s[2]=n+l*h+r*A-a*c,s},rc=class s{static async load(t,e){let[i,n,r,a]=await Promise.all([fetch(t.base+"assets/char.json").then(l=>l.json()),dn(t.base+"assets/char.bin",()=>e?.("char")),t.tex("char_a.ktx2",1,4),t.tex("char_n.ktx2",0,2)]),o=new s;o.E=t,o.J=i,o.b=n,o.u={uCA:{value:r},uCN:{value:a}},o.bi=Object.fromEntries(i.bones.map((l,c)=>[l,c])),o.list=[];for(let l in i.clips)for(let c in i.clips[l]){let A=i.clips[l][c];A.v=new Int16Array(n,A.d[0],A.d[1]),A.len=(A.f-1)/A.r}for(let l of i.av)l.inv=l.r.map(c=>[-c[0],-c[1],-c[2],c[3]]),l.geo=l.lod.map(c=>{let A=new se,h=(u,d,f,I)=>new Zt(new u(n,d[0],d[1]),f,I);return A.setAttribute("position",h(Int16Array,c.p,4,!0)),A.setAttribute("normal",h(Int8Array,c.nn,4,!0)),A.setAttribute("uv",h(Int16Array,c.u,2,!0)),A.setAttribute("aB",h(Uint8Array,c.b,4,!1)),A.setAttribute("aW",h(Uint8Array,c.w,4,!0)),A.setAttribute("aM",h(Uint8Array,c.m,4,!1)),A.setIndex(h(Uint16Array,c.i,1,!1)),A});return o}make(t,e={}){let i=new nA(this,this.J.av.find(n=>n.n===t)||this.J.av[t],e);return this.list.push(i),i}drop(t){t.m.removeFromParent(),t.s.removeFromParent(),t.m.material.dispose(),t.s.material.dispose(),this.list.splice(this.list.indexOf(t),1)}},NE=[0,0,0,1],lr=[0,0,0,1],Fn=[0,0,0],Ln=[0,0,0,1],nA=class{constructor(t,e,i){this.K=t,this.a=e,this.cl=t.J.clips[e.g];let n=t.E;this.p=[0,0,0],this.yaw=0,this.sc=i.s||1,this.B=Array.from({length:66},()=>new zt);let r=this.u={...t.u,uB:{value:this.B},uSc:{value:e.s},uTn:{value:new zt(i.hue||0,i.lum||1,i.add||0,0)}};this.m=n.add(new Pt(e.geo[0],n.mat(Ld,QE,r,{side:ae})),n.scene,{order:1}),this.s=n.add(new Pt(e.geo[0],n.smat(Ld.replace("gl_Position =","vP += 0.; gl_Position ="),"in vec2 vU; void main(){}",r)),n.ss),this.q=new Float32Array(cr*4),this.r=[0,.9,0],this.R=Array.from({length:cr},()=>[0,0,0,1]),this.P=Array.from({length:cr},()=>[0,0,0]),this.L=[],this.look=0,this.lp=0,this.lean=0,this.pit=0,this.play(i.clip||"idle",0),this.lod=0,this.vis=!0}play(t,e=.22,i=1,n=!1){let r=this.cl[t]||this.cl.idle,a=this.L[this.L.length-1];if(a&&a.c===r)return a.sp=i,a;let o={c:r,n:t,t:n&&a?a.t/a.c.len%1*r.len:r.sp?0:Math.random()*r.len,sp:i,w:e?0:1,f:e};return this.L.push(o),e||(this.L=[o]),this.L.length>3&&this.L.shift(),o}phase(){let t=this.L[this.L.length-1];return t.t/t.c.len%1}samp(t,e,i,n){e%=t.len;let r=e*t.r,a=Math.min(t.f-2,r|0),o=r-a,l=4+cr*4,c=t.v,A=a*l,h=A+l,u=this.a.P[0][1]/(this.a.g==="m"?.9:.92)/4096;for(let f=0;f<3;f++){let I=(c[A+f]*(1-o)+c[h+f]*o)*u;this.r[f]=n?I:this.r[f]*(1-i)+I*i}let d=this.q;for(let f=0,I=0;f<cr;f++,I+=4){let p=A+4+I,g=h+4+I,E=c[p]*c[g]+c[p+1]*c[g+1]+c[p+2]*c[g+2]+c[p+3]*c[g+3]<0?-o:o,y=c[p]*(1-o)+c[g]*E,x=c[p+1]*(1-o)+c[g+1]*E,v=c[p+2]*(1-o)+c[g+2]*E,C=c[p+3]*(1-o)+c[g+3]*E;if(n)d[I]=y,d[I+1]=x,d[I+2]=v,d[I+3]=C;else{let _=d[I]*y+d[I+1]*x+d[I+2]*v+d[I+3]*C<0?-i:i,S=1-i;d[I]=d[I]*S+y*_,d[I+1]=d[I+1]*S+x*_,d[I+2]=d[I+2]*S+v*_,d[I+3]=d[I+3]*S+C*_}let m=1/(Math.hypot(d[I],d[I+1],d[I+2],d[I+3])||1);d[I]*=m,d[I+1]*=m,d[I+2]*=m,d[I+3]*=m}}update(t){this.kt>0&&(this.kt-=t);let e=this.L;for(let n of e)n.t+=t*n.sp,n.w=n.f?Math.min(1,n.w+t/n.f):1;let i=e[e.length-1];i.w>=1&&e.length>1&&(this.L=[i]),this.L.forEach((n,r)=>this.samp(n.c,Math.max(0,n.t),r?n.w*n.w*(3-2*n.w):1,r===0)),this.solve()}solve(){let{R:t,P:e,q:i,a:n,K:r,sc:a}=this,o=r.J.par,l=null;if(this.fl>.01||this.kt>0){l={};let c=Math.sin(this.yaw),A=Math.cos(this.yaw),h=(this.fl||0)*(1.02+.16*Math.sin(this.ft=(this.ft||0)+.07));if(h>.01&&(l[7]=[c,0,A,h],l[11]=[c,0,A,-h],l[14]=[c,0,A,h*.1],l[18]=[c,0,A,-h*.1]),this.kt>0){let u=1-this.kt/.32,d=u<.3?-.5*u/.3:-.5+1.75*Math.sin((u-.3)/.7*Math.PI)**.8;l[18]=[A,0,-c,-d]}}if(Ln[0]=Ln[2]=0,Ln[1]=Math.sin(this.yaw/2),Ln[3]=Math.cos(this.yaw/2),this.lean||this.pit){let c=Math.cos(this.lean/2),A=Math.sin(this.lean/2),h=Math.cos(this.pit/2),u=Math.sin(this.pit/2);fs(Ln,Ln.slice(),[u*c,u*A*-1,h*A,h*c])}Ud(Fn,Ln,this.r[0]*a,this.r[1]*a,this.r[2]*a),e[0][0]=this.p[0]+Fn[0],e[0][1]=this.p[1]+Fn[1],e[0][2]=this.p[2]+Fn[2];for(let c=0,A=0;c<cr;c++,A+=4){lr[0]=i[A],lr[1]=i[A+1],lr[2]=i[A+2],lr[3]=i[A+3];let h=o[c];if(h<0)fs(t[c],Ln,lr);else{fs(t[c],t[h],lr);let Q=n.off[c];Ud(Fn,t[h],Q[0]*a,Q[1]*a,Q[2]*a),e[c][0]=e[h][0]+Fn[0],e[c][1]=e[h][1]+Fn[1],e[c][2]=e[h][2]+Fn[2]}let u=l&&l[c];if(u){let Q=Math.sin(u[3]/2);t[c]=fs([],[u[0]*Q,u[1]*Q,u[2]*Q,Math.cos(u[3]/2)],t[c])}if((c===4||c===5)&&(this.look||this.lp)){let Q=this.look*.5,F=Math.sin(Q/2),k=Math.cos(Q/2),U=fs([],[0,F,0,k],t[c]);if(this.lp){let H=this.yaw+this.look,G=Math.cos(H),Y=-Math.sin(H),Z=Math.sin(-this.lp*.25),nt=Math.cos(this.lp*.25);U=fs([],[G*Z,0,Y*Z,nt],U)}t[c]=U}let d=fs(NE,t[c],n.inv[c]),f=d[0],I=d[1],p=d[2],g=d[3],E=n.P[c],y=this.B,x=c*3,v=(1-2*(I*I+p*p))*a,C=2*(f*I-g*p)*a,m=2*(f*p+g*I)*a,_=2*(f*I+g*p)*a,S=(1-2*(f*f+p*p))*a,B=2*(I*p-g*f)*a,b=2*(f*p-g*I)*a,D=2*(I*p+g*f)*a,T=(1-2*(f*f+I*I))*a;y[x].set(v,C,m,e[c][0]-(v*E[0]+C*E[1]+m*E[2])),y[x+1].set(_,S,B,e[c][1]-(_*E[0]+S*E[1]+B*E[2])),y[x+2].set(b,D,T,e[c][2]-(b*E[0]+D*E[1]+T*E[2]))}}show(t,e=t){this.m.visible=t,this.s.visible=e,this.vis=t||e}setLod(t){t!==this.lod&&(this.lod=t,this.m.geometry=this.s.geometry=this.a.geo[t])}bone(t){return this.P[this.K.bi[t]]}}});var FE,Ar,ac,Od=Ie(()=>{FE={0:.17,1:.19,12:.17,15:.17,6:0,11:-.24,13:.12,14:.1,16:.02,18:0,40:.12,255:.02},Ar=8,ac=class{constructor(t,e,i){this.W=t,this.g=new Map,this.B=t.J.col.map(([n,r,a,o,l,c,A])=>{let h=l*Math.PI/180;return{x:n,z:-r,hw:a/2,hd:o/2,c:Math.cos(h),s:Math.sin(h),a:c,b:A}});for(let n of this.B)this.put(n,Math.abs(n.hw*n.c)+Math.abs(n.hd*n.s),Math.abs(n.hw*n.s)+Math.abs(n.hd*n.c),0);this.T=[];for(let n=0;n<e.n;n++){let r=e.R[n*4];if(r>13)continue;let a=e.P[n*4+3],o=e.J.sp[r].n,l={x:e.P[n*4],z:e.P[n*4+2],r:o==="dang"?.75*a:/bam|bamb/.test(o)?.05:.15*a,a:e.P[n*4+1],b:e.P[n*4+1]+4*a};this.T.push(l),this.put(l,l.r,l.r,1)}this.bd=i.bound.map(([n,r])=>[n,-r]),this.dyn=[]}put(t,e,i,n){for(let r=Math.floor((t.x-e-.5)/Ar);r<=Math.floor((t.x+e+.5)/Ar);r++)for(let a=Math.floor((t.z-i-.5)/Ar);a<=Math.floor((t.z+i+.5)/Ar);a++){let o=r*4096+a,l=this.g.get(o);l||this.g.set(o,l=[[],[]]),l[n].push(t)}}cell(t,e){return this.g.get(Math.floor(t/Ar)*4096+Math.floor(e/Ar))}ground(t,e){let i=this.W.kind(t,e),n=FE[i];return this.W.h(t,e)+(n===void 0?.12:n)}loc(t,e,i){let n=e-t.x,r=-(i-t.z);return[n*t.c+r*t.s,-n*t.s+r*t.c]}floor(t,e,i,n=.48,r=.16){let a=this.ground(t,e),o=this.cell(t,e);if(o)for(let l of o[0]){if(l.b>i+n||l.b<=a)continue;let[c,A]=this.loc(l,t,e);Math.abs(c)<l.hw+r&&Math.abs(A)<l.hd+r&&(a=l.b)}return a}push(t,e,i=1.7,n=.48){let r=!1;for(let a=0;a<3;a++){let o=this.cell(t[0],t[2]),l=!1,c=(A,h,u)=>{if(u<=t[1]+n||h>=t[1]+i)return;let[d,f]=this.loc(A,t[0],t[2]),I=Math.max(-A.hw,Math.min(A.hw,d)),p=Math.max(-A.hd,Math.min(A.hd,f)),g=d-I,E=f-p,y=Math.hypot(g,E),x,v;if(y>1e-6){if(y>=e)return;x=g/y*(e-y),v=E/y*(e-y)}else{let C=A.hw-Math.abs(d),m=A.hd-Math.abs(f);C<m?(x=(d<0?-1:1)*(C+e),v=0):(x=0,v=(f<0?-1:1)*(m+e))}t[0]+=x*A.c-v*A.s,t[2]-=x*A.s+v*A.c,l=!0};if(o){for(let A of o[0])c(A,A.a,A.b);for(let A of o[1]){if(A.b<t[1]||A.a>t[1]+i)continue;let h=t[0]-A.x,u=t[2]-A.z,d=Math.hypot(h,u),f=A.r+e;if(d<f){let I=d>1e-5?(f-d)/d:1;t[0]+=h*I,t[2]+=u*I,l=!0}}}for(let A of this.dyn)c(A,A.a,A.b);if(!l)break;r=!0}return r}ceil(t,e,i){let n=1e9,r=this.cell(t,e);if(r)for(let a of r[0]){if(a.a<i||a.a>=n)continue;let[o,l]=this.loc(a,t,e);Math.abs(o)<a.hw&&Math.abs(l)<a.hd&&(n=a.a)}return n}inside(t,e){let i=this.bd,n=!1;for(let r=0,a=i.length-1;r<i.length;a=r++)i[r][1]>e!=i[a][1]>e&&t<(i[a][0]-i[r][0])*(e-i[r][1])/(i[a][1]-i[r][1])+i[r][0]&&(n=!n);return n}clamp(t){if(this.inside(t[0],t[2]))return!1;let e=this.bd,i=1e9,n=0,r=0;for(let a=0,o=e.length-1;a<e.length;o=a++){let l=e[o][0],c=e[o][1],A=e[a][0]-l,h=e[a][1]-c,u=Math.max(0,Math.min(1,((t[0]-l)*A+(t[2]-c)*h)/(A*A+h*h))),d=l+A*u,f=c+h*u,I=Math.hypot(t[0]-d,t[2]-f);I<i&&(i=I,n=d,r=f)}return t[0]=n,t[2]=r,!0}ray(t,e,i){for(let n=.3;n<i;n+=.14){let r=t[0]+e[0]*n,a=t[1]+e[1]*n,o=t[2]+e[2]*n;if(a<this.ground(r,o)+.22)return Math.max(.25,n-.14);let l=this.cell(r,o);if(l)for(let c of l[0]){if(a<c.a-.15||a>c.b+.15||c.b-c.a<.25&&c.hw<.4)continue;let[A,h]=this.loc(c,r,o);if(Math.abs(A)<c.hw+.18&&Math.abs(h)<c.hd+.18)return Math.max(.25,n-.2)}}return i}}});var oc,Gd=Ie(()=>{oc=class{constructor(t){this.el=t,this.k={},this.dx=this.dy=0,this.wheel=0,this.on=!1,this.hit=new Set,this.touch=!1,this.mv=[0,0],this.st=null,this.lk=null,this.lock=!1,this.th=this.tq=!1,this.sens=1,addEventListener("keydown",n=>{n.ctrlKey||n.metaKey||n.altKey&&n.code!=="AltLeft"||(/^(Space|Arrow|Tab)/.test(n.code)&&this.on&&n.preventDefault(),n.repeat||this.hit.add(n.code),this.k[n.code]=1)}),addEventListener("keyup",n=>{delete this.k[n.code]}),addEventListener("blur",()=>{this.k={}}),t.addEventListener("mousedown",n=>{if(!(!this.on||this.touch)&&(this.drag=!0,this.lock&&n.button===0&&(this.mk=!0),!document.pointerLockElement))try{t.requestPointerLock?.()?.catch?.(()=>{})}catch{}}),addEventListener("mouseup",()=>{this.drag=!1}),document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===t;this.lock&&!n&&this.onUnlock?.(),this.lock=n}),addEventListener("mousemove",n=>{!this.on||!(this.lock||this.drag)||Math.abs(n.movementX)>400||(this.dx+=n.movementX,this.dy+=n.movementY)}),t.addEventListener("wheel",n=>{this.on&&(this.wheel+=Math.sign(n.deltaY),n.preventDefault())},{passive:!1}),t.addEventListener("contextmenu",n=>n.preventDefault());let e=(n,r)=>{if(this.on){n.preventDefault();for(let a of n.changedTouches)r(a)}};t.addEventListener("touchstart",n=>{this.touch||(this.touch=!0,this.onTouch?.()),e(n,r=>{r.clientX<innerWidth*.42&&!this.st?this.st={id:r.identifier,x:r.clientX,y:r.clientY}:this.lk||(this.lk={id:r.identifier,x:r.clientX,y:r.clientY})})},{passive:!1}),t.addEventListener("touchmove",n=>e(n,r=>{if(this.st?.id===r.identifier){let a=r.clientX-this.st.x,o=r.clientY-this.st.y,l=Math.hypot(a,o),c=58;l>c*1.35&&(this.st.x+=a*(1-c*1.35/l),this.st.y+=o*(1-c*1.35/l)),this.mv=[Math.max(-1.35,Math.min(1.35,a/c)),Math.max(-1.35,Math.min(1.35,o/c))]}else this.lk?.id===r.identifier&&(this.dx+=(r.clientX-this.lk.x)*2.1,this.dy+=(r.clientY-this.lk.y)*2.1,this.lk.x=r.clientX,this.lk.y=r.clientY)}),{passive:!1});let i=n=>{for(let r of n.changedTouches)this.st?.id===r.identifier&&(this.st=null,this.mv=[0,0]),this.lk?.id===r.identifier&&(this.lk=null)};t.addEventListener("touchend",i),t.addEventListener("touchcancel",i)}set(t){this.on=t,this.hit.clear(),this.dx=this.dy=this.wheel=0,this.mv=[0,0],this.st=this.lk=null,this.drag=this.th=this.tq=this.mk=!1,!t&&document.pointerLockElement&&(this.lock=!1,document.exitPointerLock())}take(t){let e=this.hit.has(t);return this.hit.delete(t),e}pad(){let t=navigator.getGamepads?.()[0];if(!t)return null;let e=o=>Math.abs(o)<.16?0:o,i=t.buttons.map(o=>o.pressed),n=this.pb||[],r=o=>i[o]&&!n[o],a={x:e(t.axes[0]),y:e(t.axes[1]),lx:e(t.axes[2]),ly:e(t.axes[3]),run:i[7]||i[5]||i[10],jump:r(0),jh:i[0],slow:i[4]||i[6],kick:r(1),act:r(2),view:r(3),map:r(8)||r(9)};return this.pb=i,a}read(t){let e=this.k,i=this.pad(),n=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),r=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0),a=!!(e.ShiftLeft||e.ShiftRight),o=this.dx*.0022*this.sens,l=this.dy*.0022*this.sens;this.dx=this.dy=0;let c=Math.min(1,Math.hypot(n,r));if(c){let h=Math.hypot(n,r);n/=h,r/=h}if(this.st||this.mv[0]||this.mv[1]){let h=Math.hypot(...this.mv);h>.12&&(n=this.mv[0]/h,r=-this.mv[1]/h,c=Math.min(1,h),a=h>1.18)}if(i){let h=Math.hypot(i.x,i.y);h>.1&&(n=i.x/h,r=-i.y/h,c=Math.min(1,h)),a||=i.run,o+=i.lx*t*2.9,l+=i.ly*t*2.1}let A={x:n,y:r,m:c,run:a,lx:o,ly:l,slow:!!(e.KeyQ||e.KeyZ||this.tq||i?.slow),jh:!!(e.Space||this.th||i?.jh),kick:this.take("KeyF")||this.mk||i?.kick,jump:this.take("Space")||this.tj||i?.jump,act:this.take("KeyE")||this.ta||i?.act,view:this.take("KeyV")||this.take("KeyC")||this.tv||i?.view,map:this.take("KeyM")||this.take("Tab")||this.tm||i?.map,wheel:this.wheel};return this.tj=this.ta=this.tv=this.tm=this.mk=!1,this.wheel=0,A}}});var cc,LE,ia,Un,lc,kd=Ie(()=>{cc=Math.PI*2,LE=200,ia=s=>((s+Math.PI)%cc+cc)%cc-Math.PI,Un=(s,t,e)=>Math.max(t,Math.min(e,s)),lc=class{constructor(t,e){this.g=t,this.p=[2.2,0,13],this.v=[0,0,0],this.yaw=2.6,this.cy=.42,this.cp=-.04,this.view=3,this.dist=3.5,this.cd=3.5,this.gr=!0,this.air=0,this.idle=0,this.seat=null,this.zone=0,this.fov=62,this.sy=null,this.fp=0,this.set(e)}set(t){this.b&&this.g.K.drop(this.b),this.name=t,this.b=this.g.K.make(t,{clip:"idle"}),this.eye=this.b.a.g==="m"?1.68:1.58}place(t,e,i=null,n=null){let r=this.g.phys;this.p=[t,n??r.ground(t,e),e],n===null&&(this.p[1]=r.floor(t,e,this.p[1],.6)),this.v=[0,0,0],this.sy=this.p[1],this.gr=!0,this.seat=null,i!==null&&(this.cy=i,this.yaw=i+Math.PI)}sit(t){this.seat=t,this.v=[0,0,0],this.back=this.p.slice(),this.p=[t.x+Math.sin(t.a)*.04,t.y,t.z+Math.cos(t.a)*.04],this.yaw=t.a,this.sy=this.p[1],this.b.play(this.b.a.g==="m"&&t.k!==1?"sitr":"sit",.35),this.g.snd.step(8,.4)}stand(){let t=this.seat;this.seat=null;for(let e of[.75,-.8]){let i=t.x+Math.sin(t.a)*e,n=t.z+Math.cos(t.a)*e,r=[i,t.y,n];if(this.g.phys.push(r,.3),Math.hypot(r[0]-i,r[2]-n)<.35){this.p=r;return}}this.p=this.back}update(t,e){let{phys:i,snd:n}=this.g,r=this.p,a=this.v,o=this.b;this.cy=ia(this.cy-e.lx),this.cp=Un(this.cp-e.ly,-1.35,1.25),e.wheel&&(this.dist=Un(this.dist*(1+e.wheel*.12),1.7,9)),e.view&&(this.view=this.view===3?1:3,this.g.save());let l=-Math.sin(this.cy),c=-Math.cos(this.cy),A=-c,h=l,u=l*e.y+A*e.x,d=c*e.y+h*e.x,f=e.m>.05;if(this.seat)if(this.fl=o.fl=0,f||e.jump)this.stand(),o.play("idle",.25);else{this.idle=0,o.p=r,o.yaw=this.yaw,o.lean=o.pit=0,this.heads(t),o.update(t);return}let I=i.W.kind(r[0],r[2]),p=(I===11||I===14)&&Math.abs(r[1]-i.ground(r[0],r[2]))<.2,g=!this.gr&&(this.js>0||this.air>.8),E=this.g.bonus||1,y=f?g?(e.run?12:7.5)*E*Math.max(.5,e.m):e.slow||e.m<.5?1.7:(e.run?8.2:4.5)*E:0;p&&I===11&&(y*=.62),this.in&&(y=Math.min(y,e.run?4.6:2.2));let x=this.gr?10:g?3:2.6,v=Math.min(1,t*x);a[0]+=(u*y-a[0])*v,a[2]+=(d*y-a[2])*v;let C=Math.hypot(a[0],a[2]);if(this.ht=e.jh?(this.ht||0)+t:0,this.jt=Math.max(0,(this.jt||0)-t),this.gr&&(this.js=0),e.jump&&this.gr)a[1]=4.7,this.gr=!1,this.air=.13,this.js=0,this.jt=.1,n.jump();else if(!this.gr&&!this.in&&!this.jt&&(e.jump||this.ht>.42)){this.js=Math.min(9,(this.js||0)+1),this.jt=this.ht>.42?.3:.07;let T=Un((LE-r[1])/12,0,1);a[1]=Math.max(a[1],(4.6+this.js*.55)*T),n.hop(this.js),T<.05&&this.g.top?.()}let m=Math.max(1,Math.ceil(Math.max(C,Math.abs(a[1]))*t/.1)),_=t/m;for(let T=0;T<m;T++){r[0]+=a[0]*_,r[2]+=a[2]*_;let Q=r[0],F=r[2];if(i.push(r,.3)){let U=r[0]-Q,H=r[2]-F,G=Math.hypot(U,H);if(G>1e-6){let Y=(a[0]*U+a[2]*H)/G;Y<0&&(a[0]-=U/G*Y,a[2]-=H/G*Y)}}!this.in&&i.clamp(r)&&this.g.edge();let k=i.floor(r[0],r[2],r[1]);if(this.gr&&(r[1]-k>.5?(this.gr=!1,a[1]=0,this.air=0):r[1]=k),!this.gr){a[1]=Math.max(e.slow?-16:-3.1,a[1]-(e.slow?26:a[1]>0?13.5:9.5)*_);let U=i.ceil(r[0],r[2],r[1]+1.2);if(r[1]+=a[1]*_,r[1]+1.78>U&&a[1]>0&&(a[1]=0,r[1]=U-1.78),r[1]<=k&&a[1]<=0){let H=-a[1];r[1]=k,this.gr=!0,a[1]=0,this.air>1&&this.g.landed?.(r),this.air>.16&&(n.step(I,Math.min(1.3,.5+H*.1)),this.land=Math.min(.12,H*.016))}}}this.air=this.gr?0:this.air+t;for(let T of this.g.tramp)this.gr&&Math.hypot(r[0]-T[0],r[2]-T[2])<T[3]-.1&&(a[1]=e.jh?8.4:5.8,this.js=0,this.jt=.3,this.ht=0,this.gr=!1,this.air=.13,n.boing());if(f&&C>.3)this.yaw+=ia(Math.atan2(a[0],a[2])-this.yaw)*Math.min(1,t*11);else if(this.view===1){let T=ia(this.cy+Math.PI-this.yaw);Math.abs(T)>.9&&(this.yaw+=T*Math.min(1,t*6))}let S="idle",B=1;this.fl=(this.fl||0)+((g&&!this.gr?1:0)-(this.fl||0))*Math.min(1,t*5),o.fl=this.fl,this.kt&&(o.kt=this.kt,this.kt=0),!this.gr&&this.air>.14?(S=g?"idle":"sprint",B=g?1:.28):C>.35&&(S=C<2.3?"walk":C<5.9?"run":"sprint",B=C/o.cl[S].sp,S==="run"&&(B=Math.min(B,1.5))),S==="idle"?(this.idle+=t,this.idle>9&&this.idle<11.2?S="look":this.idle>24&&(this.idle=0)):this.idle=0;let b=o.cl[S]?.sp&&o.cl[o.L[o.L.length-1].n]?.sp;o.play(S,S==="idle"?.28:.2,B,!!b);let D=ia(this.yaw-(this.py??this.yaw))/Math.max(t,.004);if(this.py=this.yaw,o.lean+=(Un(-D*C*.006,-.16,.16)-o.lean)*Math.min(1,t*6),o.pit+=((this.gr?C*.009:g?C*.035:0)-o.pit)*Math.min(1,t*6),this.gr&&C>.5){let T=o.phase(),Q=Math.floor(T*2+.15)%2;Q!==this.ft&&(this.ft=Q,n.step(p?99:I,S==="walk"?.45:S==="run"?.75:1),p&&this.g.water.ripple(r[0],r[2],.7+C*.08))}this.sy===null||Math.abs(this.sy-r[1])>.7||!this.gr?this.sy=r[1]:this.sy+=(r[1]-this.sy)*Math.min(1,t*13),this.land=Math.max(0,(this.land||0)-t*.5),o.p=[r[0],this.sy-this.land*.6,r[2]],o.yaw=this.yaw,this.heads(t),o.update(t),this.s=C}heads(t){let e=this.b,i=ia(this.cy+Math.PI-this.yaw),n=Math.abs(i)<1.9&&this.view===3?Un(i,-1,1):0,r=Math.min(1,t*5);e.look+=(n-e.look)*r,e.lp+=((n?Un(this.cp,-.4,.4):0)-e.lp)*r}camera(t,e){let i=this.p,n=this.sy??i[1],r=this.s||0,a=Math.cos(this.cp),o=[-Math.sin(this.cy)*a,Math.sin(this.cp),-Math.cos(this.cy)*a],l=!!this.seat;this.fov+=((this.view===1?68:60)+Un((r-4.6)*2.2,0,7)-this.fov)*Math.min(1,t*5),this.eh=(this.eh??this.eye)+((l?1.22:this.eye)-(this.eh??this.eye))*Math.min(1,t*6);let c,A,h;if(this.view===1){this.fp=1;let d=this.b.phase()*cc*2,f=this.gr&&r>.4?Math.min(1,r/5):0;h=n+this.eh+Math.sin(d)*.022*f-(this.land||0);let I=.1;c=i[0]-Math.sin(this.cy)*I,A=i[2]-Math.cos(this.cy)*I}else{this.fp=0;let d=[i[0],n+this.eh+.06,i[2]],f=[-o[0],-o[1],-o[2]],I=this.g.phys.ray(d,f,this.dist+(this.fl||0)*1.7);this.cd=I<this.cd?I:this.cd+(I-this.cd)*Math.min(1,t*4);let p=this.cd;c=d[0]+f[0]*p,h=d[1]+f[1]*p,A=d[2]+f[2]*p;let g=Un((p-1)/2.5,0,1)*.52;c+=Math.cos(this.cy)*g,A-=Math.sin(this.cy)*g}let u=this.view===3&&this.cd>.75;this.b.show(u,!0),e.position.set(c,h,A),e.rotation.set(this.cp,this.cy,0,"YXZ"),Math.abs(e.fov-this.fov)>.02&&(e.fov=this.fov,e.updateProjectionMatrix()),e.updateMatrixWorld(!0)}}});var Hd,Fe,Ac,zd,na,hc,Vd=Ie(()=>{ei();or();Hd=s=>((s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,Fe=Math.random,Ac=s=>s[Fe()*s.length|0],zd=s=>{let t=[0];for(let e=1;e<s.length;e++)t.push(t[e-1]+Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]));return{p:s,L:t,len:t[t.length-1]}},na=(s,t)=>{t=Math.max(0,Math.min(s.len,t));let e=0,i=s.L.length-1;for(;i-e>1;){let A=e+i>>1;s.L[A]<=t?e=A:i=A}let n=(t-s.L[e])/(s.L[i]-s.L[e]||1),r=s.p[e],a=s.p[i],o=a[0]-r[0],l=a[1]-r[1],c=Math.hypot(o,l)||1;return[r[0]+o*n,r[1]+l*n,o/c,l/c]},hc=class{constructor(t){this.g=t;let{K:e,J:i,W:n}=t,r=t.E.Q.low;this.path=i.paths.map(f=>({...zd(f.p),w:f.w})).filter(f=>f.len>40),this.N=[];let a=e.J.av.map(f=>f.n).filter(f=>f!=="Female_Adult_05"&&f!=="Male_Adult_09"),o=(f={})=>{let I=Ac(a);return e.make(I,{s:.95+Fe()*.08,hue:Fe()<.5?0:(Fe()-.5)*2.4,lum:.9+Fe()*.5,add:Fe()<.3?.6:.1,...f})},l=f=>(this.N.push(f),f),c=r?9:17;for(let f=0;f<c;f++){let I=f%6===5,p=l({t:"w",b:o({clip:I?"run":"walk"}),jog:I,sp:I?2.9+Fe()*.5:1.05+Fe()*.35});!I&&f%5===1&&l({t:"f",b:o({clip:"walk"}),w:p}),this.drop(p,!0)}let A=n.J.ex.seat,h=(f,I,p,g)=>A.filter(E=>Math.hypot(E[0]-f,E[1]-I)<p&&(g===void 0||E[4]===g)),u=[h(-5,9,12,1),h(-5,9,12,2),h(-5,9,12,1),h(221,108,9,1),h(62,280,10,1),h(253,-56,9,2),h(-47,-104,9),h(0,206,8),h(206,118,6),h(-5,0,24).filter(f=>f[4]===void 0)];for(let f of r?u.slice(0,4):u){let I=Ac(f);if(!I||this.N.some(g=>g.s===I))continue;let p=o({clip:"sit",s:1});p.p=[I[0]+Math.sin(I[3])*.04,I[2],-I[1]+Math.cos(I[3])*.04],p.yaw=I[3],l({t:"s",b:p,s:I}),I.used=1}let d=[[-9,-4,"talk"],[12,11,"text"],[198,108,"talk"],[-49,-99.5,"text"],[70,340,"talk"],[357,133,"talk"],[-263,80,"talk"],[147,-68,"phone"],[-120,24,"phone"],[2,190,"text"]];for(let[f,I,p]of r?d.slice(0,4):d){let g=-I,E=t.phys.floor(f,g,t.phys.ground(f,g),.6),y=Fe()*6.28,x=(v,C,m,_)=>{let S=o({clip:_});S.p=[f+v,E,g+C],S.yaw=m,l({t:"t",b:S})};p==="talk"?(x(Math.sin(y)*.55,Math.cos(y)*.55,y+Math.PI,"talk"),x(-Math.sin(y)*.55,-Math.cos(y)*.55,y,Fe()<.5?"talk2":"idle")):x(0,0,y,p)}this.C=[],this.road=i.roads.map(f=>({...f,...zd(f.p),ln:f.l}))}drop(t,e){let i=this.g.pl?.p||[0,0,0];for(let n=0;n<24;n++){let r=Ac(this.path),a=4+Fe()*(r.len-8),o=na(r,a),l=Math.hypot(o[0]-i[0],-o[1]-i[2]);if(l>(e?14:70)&&l<150||n===23){t.l=r,t.s=a,t.d=Fe()<.5?1:-1,t.o=Math.min(r.w*.28,1.5)+(Fe()-.5)*.5,t.lat=t.o,t.y=null;return}}}async cars(){let t=this.g.E,e=this.g.W,[i,n]=await Promise.all([fetch(t.base+"assets/car.json").then(a=>a.json()),dn(t.base+"assets/car.bin")]);this.mod=i.map(a=>{let o=new se,l=(c,A,h,u)=>new Zt(new c(n,A[0],A[1]),h,u);return o.setAttribute("position",l(Int16Array,a.p,4,!0)),o.setAttribute("normal",l(Int8Array,a.nn,4,!0)),o.setAttribute("uv",l(Int16Array,a.u,2,!0)),o.setAttribute("aC",l(Uint8Array,a.c,4,!0)),o.setAttribute("aM",l(Uint8Array,a.m,4,!1)),o.setIndex(l(Uint16Array,a.i,1,!1)),o.boundingSphere=new Ui(new L(0,.15,0),1),{...a,g:o}});let r=t.Q.low?8:18;for(let a=0;a<r;a++){let o=a%7===6?7+(a/7|0)%2:a%9===4?9:Fe()*7|0,l=this.mod[o],c={m:t.add(new Pt(l.g,e.mat),t.scene,{cull:1}),h:t.add(new Pt(l.g,e.shm),t.ss,{cull:1}),k:l,bus:o>6,v:0,i:a,box:{x:0,z:0,hw:l.l/2+.05,hd:o>6?1.3:.95,c:1,s:0,a:0,b:0}};this.C.push(c),this.spawn(c,!0)}}spawn(t,e){let i=this.g.pl?.p||[0,0,0];t.on=!1;for(let n=0;n<30;n++){let r=Fe()<.55?this.road.find(h=>h.n==="mid"):Ac(this.road);if(t.bus&&r.l<3)continue;let a=Fe()*r.len,o=na(r,a),l=Math.hypot(o[0]-i[0],-o[1]-i[2]);if(l<(e?25:150)||l>300)continue;let c=Fe()<.5?1:-1,A=Fe()*r.l|0;if(!this.C.some(h=>h!==t&&h.on&&h.r===r&&h.dir===c&&h.ln===A&&Math.abs(h.s-a)<16)){Object.assign(t,{r,s:a,dir:c,ln:A,on:!0,top:(r.l>3?13:9.5)*(.85+Fe()*.3),v:8});return}}}update(t){let e=this.g,i=e.pl.p,n=e.E.U.uCam.value,r=e.phys,a=this.f=(this.f||0)+1,o=0;for(let c of this.N){let A=c.b;if(o++,c.t==="w"){let p=c.l,g=Math.hypot(A.p[0]-i[0],A.p[2]-i[2]),E=na(p,c.s),y=E[2]*c.d,x=E[3]*c.d,v=i[0]-A.p[0],C=v*y+-(i[2]-A.p[2])*x,m=v*x- -(i[2]-A.p[2])*y,_=c.sp,S=c.o;g<3.2&&C>0&&Math.abs(m)<1.1&&Math.abs(i[1]-A.p[1])<1.5&&(S+=m>0?-1.1:1.1,g<1.15&&(_=0)),c.v=(c.v??_)+(_-(c.v??_))*Math.min(1,t*5),c.lat+=(Math.max(-p.w/2+.4,Math.min(p.w/2-.4,S))-c.lat)*Math.min(1,t*1.6),c.s+=c.v*c.d*t,(c.s<3||c.s>p.len-3||g>175)&&(this.drop(c),E=na(c.l,c.s));let B=E[0]+E[3]*c.d*c.lat,b=E[1]-E[2]*c.d*c.lat,D=r.floor(B,-b,c.y??r.ground(B,-b),.5);c.y=c.y===null||Math.abs(c.y-D)>1?D:c.y+(D-c.y)*Math.min(1,t*8),A.p[0]=B,A.p[1]=c.y,A.p[2]=-b,A.yaw+=Hd(Math.atan2(E[2]*c.d,-E[3]*c.d)-A.yaw)*Math.min(1,t*5);let T=c.v<.2?"idle":c.jog?"run":"walk";A.play(T,.25,T==="idle"?1:c.v/A.cl[T].sp)}else if(c.t==="f"){let p=c.w.b,g=-Math.cos(p.yaw)*.72,E=Math.sin(p.yaw)*.72;A.p[0]=p.p[0]+g,A.p[2]=p.p[2]+E,A.p[1]=r.floor(A.p[0],A.p[2],p.p[1],.4),A.yaw=p.yaw;let y=p.L[p.L.length-1];A.play(y.n==="idle"?"idle":"walk",.25,y.n==="idle"?1:(c.w.v||1.2)/A.cl.walk.sp)}let h=Math.hypot(A.p[0]-n.x,A.p[1]-n.y,A.p[2]-n.z),u=h<165;if(A.vis!==u&&A.show(u),!u)continue;A.s.visible=h<45,A.setLod(h>13?1:0);let d=Math.hypot(A.p[0]-i[0],A.p[2]-i[2]),f=0;if(d<4.5&&d>.4){let p=Hd(Math.atan2(i[0]-A.p[0],i[2]-A.p[2])-A.yaw);Math.abs(p)<1.5&&(f=Math.max(-1,Math.min(1,p)))}A.look+=(f-A.look)*Math.min(1,t*3);let I=h>60?4:h>26?2:1;A.acc=(A.acc||0)+t,(a+o)%I===0&&(A.update(A.acc),A.acc=0)}r.dyn.length=0;let l=1e9;for(let c of this.C){if(!c.on&&(this.spawn(c),!c.on)){c.m.visible=c.h.visible=!1;continue}let A=c.r,h=na(A,c.s),u=h[2]*c.dir,d=h[3]*c.dir,f=A.w/2/A.l,I=f*(c.ln+.5)-.1,p=h[0]+d*I,g=h[1]-u*I,E=Math.hypot(p-i[0],-g-i[2]);if(c.s<4||c.s>A.len-4||E>330){c.on=!1;continue}let y=60;for(let Ct of this.C)if(Ct!==c&&Ct.on&&Ct.px!==void 0){let q=Ct.px-p,rt=Ct.py-g,Et=q*u+rt*d,Tt=Math.abs(q*d-rt*u);Et>0&&Et<45&&Tt<1.7&&(Ct.r===A?Ct.dir===c.dir:Ct.i<c.i)&&(y=Math.min(y,Et-(c.k.l+Ct.k.l)/2))}if(i[1]<e.W.h(p,-g)+3){let Ct=i[0]-p,q=-i[2]-g,rt=Ct*u+q*d,Et=Math.abs(Ct*d-q*u);rt>0&&rt<40&&Et<2.1&&(y=Math.min(y,rt-c.k.l/2-1.2))}let x=Math.min(c.top,Math.sqrt(Math.max(0,y-2.2)*2*3.6));c.v+=Math.max(-9*t,Math.min(2.2*t,x-c.v)),y<2&&(c.v=Math.max(0,c.v-12*t)),c.s+=c.v*c.dir*t,c.px=p,c.py=g;let v=c.k.l*.32,C=e.W.h(p+u*v,-(g+d*v)),m=e.W.h(p-u*v,-(g-d*v)),_=(C-m)/(2*v),S=c.m.matrixWorld,B=c.k.s,b=Math.hypot(1,_),D=u/b,T=_/b,Q=-d/b,F=-T*u,k=1/b,U=T*d,H=T*U-Q*k,G=Q*F-D*U,Y=D*k-T*F;S.set(D*B,F*B,H*B,p,T*B,k*B,G*B,(m+C)/2,Q*B,U*B,Y*B,-g,0,0,0,1),c.h.matrixWorld.copy(S),c.m.visible=!0,c.h.visible=E<60;let Z=c.box;Z.x=p,Z.z=-g,Z.c=u,Z.s=d,Z.a=(m+C)/2-.5,Z.b=Z.a+(c.bus?3.5:2),E<14&&r.dyn.push(Z);let nt=E/(.3+c.v/9);nt<l&&(l=nt,this.nc=[p,-g,E,c.v])}this.C.length||(this.nc=null)}}});var uc,Kd=Ie(()=>{uc=class{constructor(t){this.g=t,this.on=!0,this.vol=.8}start(){if(this.c){this.c.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,i=this.m=e.createGain();i.gain.value=this.on?this.vol:0;let n=e.createDynamicsCompressor();n.threshold.value=-14,i.connect(n),n.connect(e.destination);let r=e.sampleRate*4,a=this.w=e.createBuffer(1,r,e.sampleRate),o=this.br=e.createBuffer(1,r,e.sampleRate),l=0,c=a.getChannelData(0),A=o.getChannelData(0);for(let u=0;u<r;u++)c[u]=Math.random()*2-1,l=(l+c[u]*.02)/1.02,A[u]=l*3.5;for(let u=0;u<4e3;u++){let d=u/4e3;A[u]=A[u]*d+A[r-4e3+u]*(1-d)}let h=(u,d,f,I,p,g=1)=>{let E=e.createBufferSource();E.buffer=u,E.loop=!0,E.playbackRate.value=g;let y=e.createBiquadFilter();y.type=I,y.frequency.value=d,y.Q.value=f;let x=e.createGain();x.gain.value=p;let v=e.createStereoPanner?e.createStereoPanner():null;return E.connect(y),y.connect(x),v?(x.connect(v),v.connect(i)):x.connect(i),E.start(0,Math.random()*3),{s:E,F:y,G:x,P:v}};this.wind=h(o,420,.4,"lowpass",.1),this.leaf=h(a,4200,.5,"bandpass",.006),this.w1=h(a,900,.6,"bandpass",0),this.w2=h(a,2600,.8,"bandpass",0,.8),this.city=h(o,170,.5,"lowpass",.16,.7),this.car=h(a,700,.5,"bandpass",0,.6),this.bt=1.5,this.t=0}mute(t){this.on=!t,this.c&&this.m.gain.setTargetAtTime(t?0:this.vol,this.c.currentTime,.05)}burst(t,e,i,n,r="bandpass",a=0,o=null){let l=this.c;if(!l)return;let c=l.currentTime,A=l.createBufferSource();A.buffer=o||this.w;let h=l.createBiquadFilter(),u=l.createGain();h.type=r,h.frequency.value=t,h.Q.value=e,u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(i,c+.004),u.gain.exponentialRampToValueAtTime(4e-4,c+n),A.connect(h),h.connect(u),this.out(u,a),A.start(c,Math.random()*3,n+.05)}out(t,e=0){if(e&&this.c.createStereoPanner){let i=this.c.createStereoPanner();i.pan.value=Math.max(-1,Math.min(1,e)),t.connect(i),i.connect(this.m)}else t.connect(this.m)}tone(t,e,i,n,r="sine",a=0,o=0){let l=this.c;if(!l)return;let c=l.currentTime+a,A=l.createOscillator(),h=l.createGain();A.type=r,A.frequency.setValueAtTime(t,c),A.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+i),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(n,c+Math.min(.012,i*.3)),h.gain.exponentialRampToValueAtTime(3e-4,c+i),A.connect(h),this.out(h,o),A.start(c),A.stop(c+i+.03)}step(t,e=1){if(!this.c)return;let i=.88+Math.random()*.24;if(t===99||t===11){this.burst(900*i,.7,.16*e,.22),this.burst(2600*i,.8,.07*e,.3);return}t===0||t===1||t===12||t===15||t===13?(this.burst(1500*i,.5,.055*e,.13),this.burst(5200*i,.6,.02*e,.16),this.tone(95*i,50,.06,.06*e)):t===8?(this.tone(190*i,120,.09,.16*e,"triangle"),this.burst(800*i,1.2,.07*e,.06)):t===9||t===10?(this.tone(110*i,60,.07,.1*e),this.burst(600*i,.7,.05*e,.08)):(this.burst(1900*i,.9,.075*e,.055),this.tone(140*i,70,.05,.09*e))}hop(t){this.tone(300+t*38,470+t*55,.13,.05,"sine"),this.burst(900+t*90,.6,.05,.16)}pop(){this.burst(1800,.8,.22,.07),this.tone(620,180,.07,.12,"triangle")}ball(t,e){e<.02||(t===2?(this.tone(210,120,.12,.22*e,"sine"),this.burst(800,.7,.1*e,.09)):t===1?(this.tone(135,70,.14,.34*e,"sine"),this.burst(420,.9,.12*e,.07)):(this.tone(165,70,.1,.3*e,"triangle"),this.burst(1100,.6,.16*e,.06)))}goal(t){if(t){this.chime(!1);for(let e=0;e<9;e++)this.burst(700+Math.random()*1300,.5,.05,.5+Math.random()*.6)}else this.tone(392,330,.3,.08,"triangle"),this.tone(330,262,.4,.08,"triangle",.22)}nut(t){this.tone(880+t*60,1320+t*90,.12,.1,"sine"),this.tone(1760,1758,.3,.05,"sine",.07)}jump(){this.burst(700,.6,.05,.16)}boing(){this.tone(130,330,.28,.22,"triangle")}click(){this.tone(880,1100,.06,.05,"triangle")}chime(t){(t?[523,659,784,1047,1319,1568]:[659,988,1319]).forEach((i,n)=>{this.tone(i,i*.999,.9,.11,"sine",n*.11),this.tone(i*4,i*4,.16,.025,"sine",n*.11)})}ding(){this.tone(1175,1174,.8,.09),this.tone(880,879,1.1,.08,"sine",.28)}bird(){let t=Math.random()*1.6-.8,e=.01+Math.random()*.026,i=Math.random();if(i<.38){let n=2+Math.random()*5|0;for(let r=0;r<n;r++)this.tone(4300+Math.random()*700,3300+Math.random()*500,.07,e,"sine",r*(.12+Math.random()*.05),t)}else if(i<.66){let n=3900+Math.random()*600,r=2+Math.random()*3|0;for(let a=0;a<r;a++)this.tone(n*1.28,n*1.25,.09,e,"sine",a*.27,t),this.tone(n,n*.97,.12,e,"sine",a*.27+.11,t)}else if(i<.86){let n=3+Math.random()*3|0;for(let r=0;r<n;r++)this.tone(2200+Math.random()*300,2900+Math.random()*300,.06,e*.9,"triangle",r*.15,t),this.tone(2900,2100,.08,e*.9,"triangle",r*.15+.06,t)}else{let n=4+Math.random()*4|0;for(let r=0;r<n;r++)this.tone(1250,980,.06,e*.55,"sawtooth",r*.105,t),this.tone(2450,1900,.05,e*.3,"sawtooth",r*.105,t)}}tick(t){let e=this.c;if(!e||e.state!=="running"||(this.t+=t,(this.bt-=t)<0&&(this.bt=.5+Math.random()*2.6,this.g.pl.in||this.bird()),(this.u=(this.u||0)+t)<.1))return;this.u=0;let{pl:i,water:n,life:r,E:a}=this.g,o=i.p,l=e.currentTime,c=(E,y,x=.2)=>E.setTargetAtTime(y,l,x),A=i.cy,h=(E,y)=>{let x=E-o[0],v=y-o[2],C=Math.hypot(x,v)||1;return(x*Math.cos(A)-v*Math.sin(A))/C*.75},u=0,d=0;for(let E of n.falls){let y=E.p[E.p.length-1],x=Math.hypot(y[0]-o[0],y[2]-o[2]),v=Math.min(1,E.w*.8)/(1+x*x*.025);d+=h(y[0],y[2])*v,u+=v}for(let E of n.jets){let y=Math.hypot(E[0]-o[0],E[2]-o[2]),x=.22/(1+y*y*.05);d+=h(E[0],E[2])*x,u+=x}let f=i.in?.15:1,I=Math.min(1,u)*f;c(this.w1.G.gain,I*.13),c(this.w2.G.gain,I*.055),this.w1.P&&u>.001&&(c(this.w1.P.pan,d/u),c(this.w2.P.pan,d/u));let p=.7+.3*Math.sin(this.t*.31)+.25*Math.sin(this.t*.83+1);c(this.wind.G.gain,.09*p*(i.in?.5:1)+Math.min(.05,(i.s||0)*.006),.5),c(this.leaf.G.gain,.007*p*f,.5),c(this.city.G.gain,.13*(i.in?.5:1),.5);let g=r?.nc;g?(c(this.car.G.gain,Math.min(.11,1.6/(6+g[2]*g[2]*.08)*Math.min(1,g[3]/8))*f,.12),this.car.P&&c(this.car.P.pan,h(g[0],g[1]),.12),c(this.car.F.frequency,420+g[3]*40,.1)):c(this.car.G.gain,0)}}});function Wd(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new se;l.morphTargetsRelative=o;let c=0;for(let A=0;A<s.length;++A){let h=s[A],u=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[f].length!==s[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,A),c+=f}}if(e){let A=0,h=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let f=0;f<d.count;++f)h.push(d.getX(f)+A);A+=s[u].attributes.position.count}l.setIndex(h)}for(let A in r){let h=Yd(r[A]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;l.setAttribute(A,h)}for(let A in a){let h=a[A][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[A]=[];for(let u=0;u<h;++u){let d=[];for(let I=0;I<a[A].length;++I)d.push(a[A][I][u]);let f=Yd(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;l.morphAttributes[A].push(f)}}}return l}function Yd(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let A=s[c];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=A.normalized),i!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=A.isInterleavedBufferAttribute?xe:A.gpuType;if(n===-1&&(n=h),n!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let a=new t(r),o=new Zt(a,e,i),l=0;for(let c=0;c<s.length;++c){let A=s[c];if(A.isInterleavedBufferAttribute){let h=l/e;for(let u=0,d=A.count;u<d;u++)for(let f=0;f<e;f++){let I=A.getComponent(u,f);o.setComponent(u+h,f,I)}}else a.set(A.array,l);l+=A.count*e}return n!==void 0&&(o.gpuType=n),o}var UE,Ny,qd=Ie(()=>{ei();UE=new Float64Array(1),Ny=new Int32Array(UE.buffer)});var sA,hr,PE,ps,sa,dc,Jd,Xd,OE,GE,kE,ve,fc,Zd,pc,rA=Ie(()=>{ei();qd();sA=s=>document.querySelector(s),hr=Math.PI*2,PE=s=>((s+Math.PI)%hr+hr)%hr-Math.PI,ps=Math.random,sa=s=>Wd(s.map(([t,e,i=[0,0,0],n=[0,0,0],r=[1,1,1]])=>{let a=t.index?t.toNonIndexed():t.clone();a.deleteAttribute("uv"),a.applyMatrix4(new te().compose(new L(...i),new Je().setFromEuler(new Fi(...n)),new L(...r)));let o=new qt(e),l=a.attributes.position.count,c=new Float32Array(l*3);for(let A=0;A<l;A++)c.set([o.r,o.g,o.b],A*3);return a.setAttribute("aC",new Zt(c,3)),a})),dc=s=>s.map(([t,e])=>new pt(t,e)),Jd=`in vec3 aC; uniform float uSpin, uBob, uMin;
#ifdef INST
in vec4 aI; in vec4 aK;
#endif
out vec3 vP, vN, vC; void main(){ vec3 p = position, n = normal; vC = aC; mat4 M = modelMatrix;
#ifdef INST
  float a = uTime * uSpin + aK.w * 6.28, c = cos(a), s = sin(a); mat3 r = mat3(c, 0., -s, 0., 1., 0., s, 0., c); p = r * p; n = r * n; float d = distance(uCam, aI.xyz); p *= aI.w * clamp(d / uMin, 1., 3.4); p += aI.xyz + vec3(0., sin(uTime * 1.7 + aK.w * 40.) * uBob, 0.); vC *= aK.rgb; M = mat4(1.);
#endif
  vec4 w = M * vec4(p, 1.); vP = w.xyz; vN = mat3(M) * n; gl_Position = projectionMatrix * viewMatrix * w; }`,Xd="uniform float uEm; in vec3 vP, vN, vC; layout(location=0) out vec4 o; void main(){ vec3 N = normalize(vN), V = normalize(uCam - vP); if (dot(N, V) < 0.) N = -N; vec2 g = aoT(vP); vec3 c = lit(vP, N, V, vC, .42, 0., max(g.r, .6), g.g, shadow(vP, N), 0.) + vC * uEm; o = vec4(fog(c, vP), 1.); }",OE="in vec4 aI; in float aK; out vec2 vU; flat out float vK; void main(){ vec3 q = aI.xyz; float d = distance(uCam, q); float s = aI.w * clamp(d / 11., 1., 9.); q.y += sin(uTime * 2.4 + aK) * .05 + s * .5; vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), U = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vU = vec2((position.x + .5 + aK) / 4., position.y + .5); vK = aK; gl_Position = projectionMatrix * viewMatrix * vec4(q + (R * position.x + U * position.y) * s, 1.); }",GE="uniform sampler2D uTx; in vec2 vU; layout(location=0) out vec4 o; void main(){ vec4 a = texture(uTx, vU); if (a.a < .03) discard; o = vec4(a.rgb * a.rgb * 1.25, a.a); }",kE="in vec4 aI; in vec3 aK; uniform vec3 uO; uniform float uT; out vec3 vC; void main(){ float t = max(0., uTime - uT); vec3 v = aI.xyz, p = uO + v * (1. - exp(-1.6 * t)) / 1.1 + vec3(0., -1.1 * t * t * .55, 0.); float a = t * (5. + aI.w * 6.) + aI.w * 30.; vec3 q = vec3(position.x * cos(a), position.y, position.x * sin(a)); float b = a * .7; q = vec3(q.x, q.y * cos(b) - q.z * sin(b), q.y * sin(b) + q.z * cos(b)); vC = aK; gl_Position = t > 4.2 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(p + q * .13, 1.); }",ve=[{id:"letter",n:"\uD3B8\uC9C0 \uB124 \uD1B5",at:[10.5,-4],who:"\uD3B8\uC9C0\uB97C \uB4E0 \uC774\uC6C3",m:"Female_Adult_03",c:"text",ask:"\uB124 \uB2E8\uC9C0\uC5D0 \uD769\uC5B4\uC838 \uC0AC\uB294 \uCE5C\uAD6C\uB4E4\uC5D0\uAC8C \uBCF4\uB0BC \uD3B8\uC9C0\uC608\uC694. \uC21C\uC11C\uB294 \uC0C1\uAD00\uC5C6\uC73C\uB2C8 \uD55C \uD1B5\uC529 \uC804\uD574 \uC8FC\uC2DC\uACA0\uC5B4\uC694?",ing:"\uC544\uC9C1 \uC804\uD560 \uD3B8\uC9C0\uAC00 \uB0A8\uC558\uC5B4\uC694. \uC9C0\uB3C4\uC5D0 \uCE5C\uAD6C\uB4E4\uC774 \uC788\uB294 \uACF3\uC744 \uD45C\uC2DC\uD574 \uB450\uC5C8\uC5B4\uC694.",end:"\uB124 \uCE5C\uAD6C\uC5D0\uAC8C\uC11C \uBAA8\uB450 \uC798 \uBC1B\uC558\uB2E4\uACE0 \uC5F0\uB77D\uC774 \uC654\uC5B4\uC694. \uACE0\uB9C8\uC6CC\uC694!",fin:"\uB124 \uB2E8\uC9C0\uC758 \uCE5C\uAD6C\uB4E4\uC5D0\uAC8C \uD3B8\uC9C0\uB97C \uBAA8\uB450 \uC804\uD588\uC2B5\uB2C8\uB2E4.",to:[{n:"1\uB2E8\uC9C0 \uCE5C\uAD6C",at:[7,199.5],m:"Male_Adult_04",s:"\uD3B8\uC9C0\uB124\uC694! \uC5EC\uAE30\uAE4C\uC9C0 \uC640 \uC8FC\uC154\uC11C \uACE0\uB9D9\uC2B5\uB2C8\uB2E4."},{n:"2\uB2E8\uC9C0 \uCE5C\uAD6C",at:[-38,-97],m:"Female_Adult_12",s:"\uAE30\uB2E4\uB9AC\uB358 \uC18C\uC2DD\uC774\uC5D0\uC694. \uC798 \uBC1B\uC558\uC5B4\uC694."},{n:"3\uB2E8\uC9C0 \uCE5C\uAD6C",at:[7,-184],m:"Male_Adult_07",s:"\uC548 \uADF8\uB798\uB3C4 \uAD81\uAE08\uD588\uB294\uB370, \uACE0\uB9C8\uC6CC\uC694."},{n:"4\uB2E8\uC9C0 \uCE5C\uAD6C",at:[213,98],m:"Female_Adult_04",s:"\uAE38 \uAC74\uB108\uAE4C\uC9C0 \uC640 \uC8FC\uC168\uB124\uC694. \uACE0\uB9D9\uC2B5\uB2C8\uB2E4!"}]},{id:"kite",n:"\uC625\uC0C1\uC5D0 \uAC78\uB9B0 \uC5F0",at:[33,-74],who:"\uC5F0\uC744 \uB0A0\uB9AC\uB358 \uC774\uC6C3",m:"Male_Adult_10",c:"look",ask:"\uC5F0\uC774 \uBC14\uB78C\uC744 \uD0C0\uACE0 207\uB3D9 \uC625\uC0C1\uAE4C\uC9C0 \uC62C\uB77C\uAC00 \uBC84\uB838\uC5B4\uC694. \uC810\uD504\uB97C \uC774\uC5B4\uC11C \uD558\uBA74 \uC62C\uB77C\uAC08 \uC218 \uC788\uC744 \uD150\uB370, \uAC00\uC838\uB2E4\uC8FC\uC2DC\uACA0\uC5B4\uC694?",ing:"\uC5F0\uC740 207\uB3D9 \uC625\uC0C1\uC5D0 \uC788\uC5B4\uC694. \uBC14\uB85C \uC800\uAE30 \uBCF4\uC774\uB294 \uAC74\uBB3C\uC774\uC5D0\uC694.",end:"\uC640, \uC815\uB9D0 \uAC00\uC838\uC624\uC168\uB124\uC694! \uC774\uBC88\uC5D0\uB294 \uC904\uC744 \uB2E8\uB2E8\uD788 \uBB36\uC744\uAC8C\uC694.",fin:"207\uB3D9 \uC625\uC0C1\uC5D0\uC11C \uC5F0\uC744 \uCC3E\uC544 \uC8FC\uC5C8\uC2B5\uB2C8\uB2E4.",roof:"207"},{id:"box",n:"419\uB3D9 \uD0DD\uBC30",at:[110,-57.5],who:"\uD0DD\uBC30\uB97C \uC798\uBABB \uBC1B\uC740 \uC774\uC6C3",m:"Female_Adult_05",c:"idle",ask:"419\uB3D9\uC73C\uB85C \uAC08 \uD0DD\uBC30\uAC00 \uC800\uD76C \uC9D1\uC73C\uB85C \uC654\uC5B4\uC694. \uC721\uAD50\uB97C \uAC74\uB108\uB3C4 \uB418\uACE0, \uB2E4\uB978 \uAE38\uB85C \uAC00\uC154\uB3C4 \uB3FC\uC694. 419\uB3D9 \uC55E \uC774\uC6C3\uC5D0\uAC8C \uC804\uD574 \uC8FC\uC2DC\uACA0\uC5B4\uC694?",ing:"419\uB3D9\uC740 \uC721\uAD50 \uAC74\uB108 4\uB2E8\uC9C0\uC5D0 \uC788\uC5B4\uC694.",end:"\uB355\uBD84\uC5D0 \uC798 \uB3C4\uCC29\uD588\uB300\uC694. \uACE0\uB9C8\uC6CC\uC694!",fin:"419\uB3D9\uAE4C\uC9C0 \uD0DD\uBC30\uB97C \uC804\uD588\uC2B5\uB2C8\uB2E4.",to:[{n:"419\uB3D9 \uC774\uC6C3",at:[184,5],m:"Male_Adult_18",s:"\uC81C \uD0DD\uBC30\uAC00 \uADF8\uCABD\uC73C\uB85C \uAC14\uAD70\uC694. \uAC00\uC838\uB2E4\uC8FC\uC154\uC11C \uACE0\uB9D9\uC2B5\uB2C8\uB2E4!"}]},{id:"hat",n:"\uBC14\uB78C\uC5D0 \uB0A0\uC544\uAC04 \uBAA8\uC790",at:[55,268],who:"\uBAA8\uC790\uB97C \uB193\uCE5C \uC774\uC6C3",m:"Female_Adult_04",c:"look",ask:"\uBC29\uAE08 \uBD84 \uBC14\uB78C\uC5D0 \uBAA8\uC790\uAC00 \uB0A0\uC544\uAC14\uC5B4\uC694. \uB2E4\uAC00\uAC00\uBA74 \uB610 \uB0A0\uC544\uAC00 \uBC84\uB9AC\uB294\uB370, \uC7A1\uC544 \uC8FC\uC2E4 \uC218 \uC788\uC744\uAE4C\uC694?",ing:"\uBAA8\uC790\uAC00 \uC544\uC9C1 \uC774 \uADFC\uCC98\uC5D0\uC11C \uAD74\uB7EC\uB2E4\uB2C8\uACE0 \uC788\uC744 \uAC70\uC608\uC694.",end:"\uC774 \uBAA8\uC790\uC608\uC694! \uB6F0\uC5B4\uB2E4\uB2C8\uB290\uB77C \uD798\uB4DC\uC168\uC8E0. \uACE0\uB9C8\uC6CC\uC694.",fin:"\uBC14\uB78C\uBCF4\uB2E4 \uBE68\uB9AC \uB2EC\uB824 \uBAA8\uC790\uB97C \uC7A1\uC558\uC2B5\uB2C8\uB2E4."},{id:"goal",n:"\uD48B\uC0B4 \uC138 \uACE8",at:[-112.7,23.6],who:"\uD48B\uC0B4\uC7A5 \uC55E \uC774\uC6C3",m:"Male_Adult_09",c:"talk",ask:"\uD55C \uC0AC\uB78C\uC774 \uBAA8\uC790\uB77C\uC11C \uACBD\uAE30\uB97C \uBABB \uD558\uACE0 \uC788\uC5B4\uC694. \uB4E4\uC5B4\uAC00\uC11C \uB3D9\uCABD \uACE8\uB300\uC5D0 \uC138 \uACE8\uB9CC \uB123\uC5B4 \uC8FC\uC2DC\uACA0\uC5B4\uC694?",ing:"\uB3D9\uCABD \uACE8\uB300\uC608\uC694. \uB2EC\uB9AC\uBA74\uC11C \uCC28\uBA74 \uACF5\uC774 \uB354 \uC138\uAC8C \uB098\uAC00\uC694.",end:"\uC798 \uBD24\uC5B4\uC694! \uC5B8\uC81C\uB4E0 \uB610 \uC624\uC138\uC694.",fin:"\uD48B\uC0B4\uC7A5\uC5D0\uC11C \uC138 \uACE8\uC744 \uB123\uC5C8\uC2B5\uB2C8\uB2E4."},{id:"balloon",n:"\uD558\uB298\uC758 \uD48D\uC120 \uC5F4 \uAC1C",at:[-243,62],who:"\uD48D\uC120\uC744 \uB193\uCE5C \uC774\uC6C3",m:"Male_Adult_04",c:"look",ask:"\uC794\uCE58\uC5D0 \uC4F8 \uD48D\uC120 \uC5F4 \uAC1C\uAC00 \uC794\uB514 \uACF5\uC6D0 \uC704\uB85C \uB0A0\uC544\uAC00 \uBC84\uB838\uC5B4\uC694. \uB0A0\uC544\uC62C\uB77C \uB2FF\uAC70\uB098 \uACF5\uC744 \uCC28\uC11C \uB9DE\uD788\uBA74 \uD130\uC9C0\uB2C8, \uC0C8\uB4E4\uC774 \uC0BC\uD0A4\uC9C0 \uC54A\uAC8C \uCE58\uC6CC \uC8FC\uC2DC\uACA0\uC5B4\uC694?",ing:"\uB0AE\uC740 \uAC83\uB3C4 \uC788\uACE0 \uB192\uC740 \uAC83\uB3C4 \uC788\uC5B4\uC694. \uC810\uD504\uB97C \uC774\uC5B4\uC11C \uD558\uBA74 \uB2FF\uC744 \uAC70\uC608\uC694.",end:"\uD558\uB298\uC774 \uAE68\uB057\uD574\uC84C\uB124\uC694. \uACE0\uB9C8\uC6CC\uC694!",fin:"\uC794\uB514 \uACF5\uC6D0 \uC704\uC758 \uD48D\uC120\uC744 \uBAA8\uB450 \uCE58\uC6E0\uC2B5\uB2C8\uB2E4."}],fc=[[-263,74,4],[-270,60,7],[-252,84,9],[-280,82,13],[-256,58,17],[-268,92,21],[-284,66,26],[-247,72,31],[-262,70,38],[-272,78,46]],Zd=["#e4483a","#ffc21f","#2f8fe0","#ff8a3a","#58b84a","#e65f9d","#7a5fd0","#e4483a","#2f8fe0","#ffc21f"],pc=class{constructor(t,e){this.g=t,this.S=e,e.nut||=[],e.qs||={},e.qd||={},e.roof||=[];let{E:i,J:n,phys:r,W:a,life:o}=t,l=this.icons();this.track=e.qt||null,this.at=0;let c=b=>({uSpin:{value:b.spin||0},uBob:{value:b.bob||0},uMin:{value:b.min||1e3},uEm:{value:b.em||0}});this.one=i.mat(Jd,Xd,c({em:.1}),{side:ae}),this.inst=(b,D,T)=>{let Q=new ni;for(let G of["position","normal","aC"])Q.setAttribute(G,b.attributes[G]);let F=new Float32Array(D.length*4),k=new Float32Array(D.length*4);D.forEach((G,Y)=>{let Z=new qt(G.c||"#fff");F.set([...G.p,G.s??1],Y*4),k.set([Z.r,Z.g,Z.b,Y*.618%1],Y*4)});let U=new Oe(F,4);return Q.setAttribute("aI",U),Q.setAttribute("aK",new Oe(k,4)),Q.instanceCount=D.length,{m:i.add(new Pt(Q,i.mat(Jd,Xd,c(T),{side:ae,defines:{INST:1}})),i.scene,{}),a:U,L:D,hide:(G,Y=!0)=>{U.array[G*4+3]=Y?0:D[G].s??1,U.needsUpdate=!0}}};let A=(b,D)=>r.floor(b,D,1e3,0);this.nuts=n.acorn.map(([b,D,T])=>{let Q=-D,F=T==="r"?A(b,Q):T>0?a.h(b,Q)+T:r.floor(b,Q,r.ground(b,Q),.6);return{p:[b,F+.62,Q],s:1}}),this.nu=this.inst(sa([[new yn(dc([[0,-.3],[.035,-.285],[.1,-.23],[.155,-.13],[.17,-.02],[.165,.05]]),18),"#d08a3a"],[new yn(dc([[.19,.02],[.205,.06],[.19,.13],[.13,.2],[.05,.235],[0,.24]]),18),"#6b4425"],[new Ai(.018,.026,.1,7),"#4d3019",[0,.28,0],[0,0,.25]]]),this.nuts,{spin:1.5,bob:.09,min:20,em:.22});for(let b of e.nut)this.nu.hide(b);this.bl=this.inst(sa([[new yn(dc([[0,-.44],[.06,-.4],[.2,-.24],[.31,-.02],[.33,.14],[.27,.32],[.14,.43],[0,.46]]),22),"#ffffff"],[new Fr(.045,.07,8),"#ffffff",[0,-.45,0]],[new Ai(.006,.006,1.1,4),"#d8d8d8",[0,-1.02,0]]]),fc.map(([b,D,T],Q)=>({p:[b,a.h(b,-D)+T,-D],s:1.7,c:Zd[Q]})),{spin:.4,bob:.35,min:60,em:.1});let h=b=>{let D=i.add(new Pt(b,this.one),i.scene,{}),T=i.add(new Pt(b,a.shm),i.ss,{});return D.visible=T.visible=!1,{m:D,h:T,set(Q,F,k=0,U=0,H=1){D.matrixWorld.compose(new L(...Q),new Je().setFromEuler(new Fi(k,F,U,"YXZ")),new L(H,H,H)),T.matrixWorld.copy(D.matrixWorld),D.visible=T.visible=!0},hide(){D.visible=T.visible=!1}}},u=new xn;u.moveTo(0,.62),u.lineTo(.42,.12),u.lineTo(0,-.62),u.lineTo(-.42,.12),u.closePath();let d=new xn;d.moveTo(0,.62),d.lineTo(.42,.12),d.lineTo(0,.12),d.closePath();let f=new xn;f.moveTo(0,.12),f.lineTo(-.42,.12),f.lineTo(0,-.62),f.closePath(),this.kite=h(sa([[new Xn(u),"#e8443a"],[new Xn(d),"#ffc62e",[0,0,.006]],[new Xn(f),"#2f8fe0",[0,0,.006]],[new Ai(.01,.01,1.24,5),"#7a5a38",[0,0,-.01]],...[0,1,2,3].map(b=>[new on(.16,.09),b%2?"#ffc62e":"#2f8fe0",[Math.sin(b*1.7)*.05,-.78-b*.19,0],[0,0,b*.9]])])),this.box=h(sa([[new vi(.42,.3,.32),"#c79a62"],[new vi(.07,.304,.324),"#e9dcc0"],[new vi(.15,.1,.005),"#ffffff",[.1,.04,.163]]])),this.hat=h(sa([[new yn(dc([[.3,0],[.29,.012],[.15,.02],[.145,.1],[.12,.15],[.05,.17],[0,.172]]),26),"#f1d79a"],[new Ai(.152,.152,.035,26,1,!0),"#d8453b",[0,.045,0]]]));let I=(b,D)=>t.K.make(b,{clip:D||"idle",hue:0,lum:1.1,add:.1}),p=(b,D)=>{let T=this.free(...b.at),Q=I(b.m,b.c);Q.p=T,Q.yaw=Math.atan2(-T[0],-T[2]),Q.yaw0=Q.yaw;let F={t:"t",b:Q,who:D};o.N.push(F),b.x=T[0],b.z=T[2],b.h=T[1],b.npc=F};this.T=[];for(let b of ve){p(b,b),this.T.push(b);for(let[D,T]of(b.to||[]).entries())T.q=b,T.i=D,p(T,T)}let g=ve[1],[E,y]=n.dong[g.roof];this.kp=[E,A(E,-y)+.5,-y],this.hp=null,this.hn=0;let x=this.mk=new ni,v=new on(1,1);x.setAttribute("position",v.attributes.position),x.setIndex(v.index),x.setAttribute("aI",new Oe(new Float32Array(64),4)),x.setAttribute("aK",new Oe(new Float32Array(16),1)),x.instanceCount=0,this.mm=i.add(new Pt(x,i.mat(OE,GE,{uTx:{value:l}},{transparent:!0,depthWrite:!1})),i.scene,{order:7});let C=new ni,m=new on(1,.6);C.setAttribute("position",m.attributes.position),C.setIndex(m.index);let _=150,S=new Float32Array(_*4),B=new Float32Array(_*3);for(let b=0;b<_;b++){let D=ps()*hr,T=1+ps()*3.6;S.set([Math.cos(D)*T,3.6+ps()*5.2,Math.sin(D)*T,ps()],b*4);let Q=new qt(Zd[b%7]);B.set([Q.r*1.5,Q.g*1.5,Q.b*1.5],b*3)}C.setAttribute("aI",new Oe(S,4)),C.setAttribute("aK",new Oe(B,3)),C.instanceCount=_,this.cu={uO:{value:new L},uT:{value:-99}},this.cm=i.add(new Pt(C,i.mat(kE,"in vec3 vC; layout(location=0) out vec4 o; void main(){ o = vec4(vC, 1.); }",this.cu,{side:ae})),i.scene,{}),this.ce=0,this.speed(),this.done===ve.length&&this.gather(),this.calm(e.calm)}icons(){let t=document.createElement("canvas");t.width=512,t.height=128;let e=t.getContext("2d");[["#ffc21f","#3a2a00","!"],["#1f8f4e","#fff","\u2193"],["#e4482f","#fff","\u2605"],["#2f7fd0","#fff","\u2026"]].forEach(([n,r,a],o)=>{let l=o*128+64;e.beginPath(),e.moveTo(l-17,92),e.lineTo(l,122),e.lineTo(l+17,92),e.closePath(),e.fillStyle=n,e.fill(),e.beginPath(),e.arc(l,54,46,0,7),e.fill(),e.lineWidth=6,e.strokeStyle="#fff",e.stroke(),e.fillStyle=r,e.font="800 62px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(a,l,57)});let i=new Dr(t);return i.generateMipmaps=!0,i.minFilter=De,i.flipY=!0,i}free(t,e,i=7){let{phys:n,W:r}=this.g,a=-e;for(let o=0;o<420;o++){let l=o*2.399,c=Math.sqrt(o/420)*i,A=t+Math.cos(l)*c,h=a+Math.sin(l)*c,u=r.kind(A,h);if(u===11||u===14||u===6||u===40||u===0&&o<200||u===1||u===15)continue;let d=n.ground(A,h),f=[A,d,h];if(!(n.push(f,.45)||n.ceil(A,h,d+.5)<d+2.4||Math.abs(n.floor(A,h,d,.6)-d)>.05))return[A,d,h]}return[t,n.ground(t,a),a]}st(t){return this.S.qs[t.id]||0}get done(){return ve.filter(t=>this.st(t)===9).length}speed(){this.g.bonus=1+Math.floor(this.S.nut.length/10)*.06,this.g.balls&&(this.g.balls.gold.value=this.S.nut.length>=this.nuts.length?1:0)}calm(t){this.off=!!t;let e=!t;if(this.nu.m.visible=this.mm.visible=e,t){for(let i of[this.kite,this.box,this.hat])i.hide();this.bl.m.visible=!1,sA("#say").classList.remove("on")}this.g.balls?.show(e),this.g.balls?.match?.show(e)}say(t,e,i=8){let n=sA("#say");n.children[0].textContent=t,n.children[1].textContent=e;let r=sA("#hud");n.classList.add("on"),r.classList.add("sy"),clearTimeout(this.sy),this.sy=setTimeout(()=>{n.classList.remove("on"),r.classList.remove("sy")},i*1e3)}confetti(t){this.cu.uO.value.set(t[0],t[1]+1.2,t[2]),this.cu.uT.value=this.g.E.t,this.ce=this.g.E.t+4.3,this.cm.visible=!0}save(){this.S.qt=this.track,this.g.save(),this.g.map.dirty=!0}finish(t){this.S.qs[t.id]=9,this.track===t.id&&(this.track=ve.find(n=>{let r=this.st(n);return r>0&&r<9})?.id||null);let e=this.done,i=e===ve.length;this.g.snd.chime(i),this.confetti(this.g.pl.p),this.g.banner(`\uC774\uC6C3 \uBD80\uD0C1 ${e} / ${ve.length}`,t.n,t.fin,6),this.g.bq=performance.now()+5e3,i&&(setTimeout(()=>this.g.banner("\uBD80\uD0C1\uC744 \uBAA8\uB450 \uB4E4\uC5B4\uC8FC\uC5C8\uC2B5\uB2C8\uB2E4","\uC774\uC6C3\uB4E4\uC774 \uAE30\uB2E4\uB9BD\uB2C8\uB2E4","\uB3C4\uC6C0\uC744 \uBC1B\uC740 \uC774\uC6C3\uB4E4\uC774 \uB2F9\uC0B0\uB098\uBB34 \uB9C8\uB2F9\uC5D0 \uBAA8\uC600\uC2B5\uB2C8\uB2E4.",10),6500),this.gather()),this.save()}gather(){ve.forEach((t,e)=>{let i=e/ve.length*hr+.4,n=this.free(4.5+Math.cos(i)*5.6,-3+Math.sin(i)*5.6,4),r=t.npc.b;r.p=n,r.yaw0=Math.atan2(4.5-n[0],3-n[2]),r.yaw=r.yaw0,t.x=n[0],t.z=n[2],t.h=n[1]})}near(t){if(this.off)return null;let e=null,i=2.6,n=[...ve,...ve.flatMap(r=>r.to||[])];for(let r of n){let a=Math.hypot(r.x-t[0],r.z-t[2]);a<i&&Math.abs(r.h-t[1])<1.6&&(i=a,e=r)}if(!e)return null;if(e.q){let r=e.q,a=this.st(r),o=this.S.qd[r.id]||[];return a===1&&!o.includes(e.i)?{t:r.id==="letter"?"\uD3B8\uC9C0 \uC804\uD558\uAE30":"\uD0DD\uBC30 \uC804\uD558\uAE30",f:()=>this.give(e)}:{t:"\uC778\uC0AC\uD558\uAE30",f:()=>this.say(e.n,a===9||o.includes(e.i)?e.s:"\uC548\uB155\uD558\uC138\uC694. \uC88B\uC740 \uC544\uCE68\uC774\uC5D0\uC694.",4)}}return{t:this.st(e)?"\uC774\uC57C\uAE30\uD558\uAE30":"\uC774\uC57C\uAE30 \uB4E3\uAE30",f:()=>this.talk(e)}}talk(t){let e=this.st(t);t.npc.b.play("talk",.3),t.npc.tk=4,e?e===2?(this.say(t.who,t.end,7),this.finish(t)):e===9?this.say(t.who,t.end,6):(this.track=t.id,this.say(t.who,t.ing,7),this.save()):(this.S.qs[t.id]=1,this.track=t.id,this.say(t.who,t.ask,11),this.g.snd.ding(),t.id==="hat"&&(this.hn=0,this.hop(!0)),this.save())}give(t){let e=t.q,i=this.S.qd[e.id]||=[];i.push(t.i),t.npc.b.play("talk",.3),t.npc.tk=4,this.say(t.n,t.s,6),this.g.snd.chime(!1),i.length>=e.to.length?this.finish(e):(this.g.tip(`\uD3B8\uC9C0 ${i.length} / ${e.to.length}`,3),this.save())}goal(){let t=ve[4];if(this.st(t)!==1)return;(this.S.qd.goal=(this.S.qd.goal||0)+1)>=3&&setTimeout(()=>this.finish(t),2600),this.save()}hop(t){let e=ve[3],i=this.g.pl.p,n=this.g.phys,r=t?[e.x,e.h,e.z]:this.hp,a=null,o=-1e9;for(let l=0;l<60;l++){let c=ps()*hr,A=13+ps()*7,h=r[0]+Math.cos(c)*A,u=r[2]+Math.sin(c)*A,d=this.free(h,-u,3),f=Math.hypot(d[0]-i[0],d[2]-i[2])-Math.max(0,Math.hypot(d[0]-e.x,d[2]-e.z)-45)*2-Math.abs(d[1]-e.h)*4+ps()*5-(()=>{let I=r[0]-d[0],p=r[2]-d[2],g=Math.hypot(I,p)||1;return n.ray([d[0],d[1]+.8,d[2]],[I/g,(r[1]-d[1])/g,p/g],g-.3)<g-.4?40:0})();f>o&&(o=f,a=d)}this.ha=r.slice(),this.hb=[a[0],a[1]+.04,a[2]],this.hp=this.ha.slice(),this.ht=0,t||this.g.snd.burst(520,.5,.14,.7)}goalOf(){let t=ve.find(l=>l.id===this.track),e=t?this.st(t):0;if(!t||this.off||!e||e===9)return null;let i=this.g.pl.p,n=this.S.qd,r={x:t.x,z:t.z,t:t.who};if(e===2)return r;if(t.to){let l=null,c=1e9;for(let A of t.to)if(!(n[t.id]||[]).includes(A.i)){let h=Math.hypot(A.x-i[0],A.z-i[2]);h<c&&(c=h,l=A)}return l&&{x:l.x,z:l.z,t:l.n+(t.to.length>1?` \xB7 \uD3B8\uC9C0 ${(n[t.id]||[]).length} / ${t.to.length}`:"")}}if(t.id==="kite")return{x:this.kp[0],z:this.kp[2],t:"207\uB3D9 \uC625\uC0C1\uC758 \uC5F0"};if(t.id==="hat")return this.hp&&{x:this.hp[0],z:this.hp[2],t:"\uB0A0\uC544\uAC04 \uBAA8\uC790"};if(t.id==="goal")return{x:this.g.balls.match?.cx??-114,z:-45,t:`\uD48B\uC0B4\uC7A5 \xB7 ${n.goal||0} / 3\uACE8`};let a=null,o=1e9;for(let[l,c]of this.bl.L.entries())if(!(n.balloon||[]).includes(l)){let A=Math.hypot(c.p[0]-i[0],c.p[1]-i[1],c.p[2]-i[2]);A<o&&(o=A,a=c)}return a&&{x:a.p[0],z:a.p[2],t:`\uD48D\uC120 ${(n.balloon||[]).length} / ${fc.length} \xB7 \uB192\uC774 ${Math.round(a.p[1]-this.g.W.h(a.p[0],a.p[2]))}m`}}status(t){let e=this.st(t),i=this.S.qd;return e===9?"\uB05D\uB0C4":e?e===2?"\uC774\uC6C3\uC5D0\uAC8C \uB3CC\uC544\uAC00\uAE30":t.id==="letter"?`${(i.letter||[]).length} / 4\uD1B5`:t.id==="goal"?`${i.goal||0} / 3\uACE8`:t.id==="balloon"?`${(i.balloon||[]).length} / 10\uAC1C`:"\uD558\uB294 \uC911":"\uC544\uC9C1 \uB4E3\uC9C0 \uC54A\uC74C"}landed(t){if(this.off)return;let{J:e,W:i}=this.g,n=t[0],r=-t[2];if(!(t[1]-i.h(t[0],t[2])<14))for(let a in e.dbox){let[o,l,c,A]=e.dbox[a];if(n>o-.5&&n<c+.5&&r>l-.5&&r<A+.5){if(this.S.roof.includes(a))return;this.S.roof.push(a),this.g.snd.chime(!1),this.g.tip(`${a}\uB3D9 \uC625\uC0C1\uC5D0 \uC62C\uB790\uC2B5\uB2C8\uB2E4 \xB7 \uC625\uC0C1 ${this.S.roof.length} / ${Object.keys(e.dbox).length}`,4),this.save();return}}}update(t){let{g:e,S:i}=this,{pl:n,E:r,balls:a}=e;if(this.cm.visible&&r.t>this.ce&&(this.cm.visible=!1),this.off)return;let o=n.p,l=r.U.uCam.value,c=i.qd,A=[o[0],o[1]+.9,o[2]];if(!n.seat)for(let _=0;_<this.nuts.length;_++){let S=this.nuts[_].p;if(!(Math.abs(S[0]-o[0])>1.6||Math.abs(S[2]-o[2])>1.6||this.nu.a.array[_*4+3]===0)&&Math.hypot(S[0]-A[0],(S[1]-A[1])*.8,S[2]-A[2])<1.45){this.nu.hide(_),i.nut.push(_);let B=i.nut.length,b=this.nuts.length;e.snd.nut(B%10),this.speed(),B===b?(this.confetti(o),e.snd.chime(!0),e.banner(`\uB3C4\uD1A0\uB9AC ${B} / ${b}`,"\uB3C4\uD1A0\uB9AC\uB97C \uBAA8\uB450 \uBAA8\uC558\uC2B5\uB2C8\uB2E4","\uB2E8\uC9C0\uC758 \uCD95\uAD6C\uACF5\uC774 \uBAA8\uB450 \uAE08\uC0C9\uC73C\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.",9)):B%10===0?(this.confetti(o),e.snd.chime(!1),e.banner(`\uB3C4\uD1A0\uB9AC ${B} / ${b}`,"\uB354 \uBE68\uB77C\uC84C\uC2B5\uB2C8\uB2E4",`\uB2EC\uB9AC\uAE30\uC640 \uACF5\uC911 \uC774\uB3D9\uC774 \uCC98\uC74C\uBCF4\uB2E4 ${Math.round((e.bonus-1)*100)}% \uBE68\uB77C\uC84C\uC2B5\uB2C8\uB2E4.`,5)):e.tip(`\uB3C4\uD1A0\uB9AC ${B} / ${b}`,2),this.save()}}for(let _ of this.all||=[...ve,...ve.flatMap(S=>S.to||[])]){let S=_.npc.b,B=o[0]-_.x,b=o[2]-_.z,D=Math.hypot(B,b),T=D<4&&D>.3?Math.atan2(B,b):S.yaw0;S.vis&&(S.yaw+=PE(T-S.yaw)*Math.min(1,t*3)),_.npc.tk&&(_.npc.tk-=t)<=0&&(_.npc.tk=0,S.play("idle",.4))}let h=r.t,[u,d,f,I,,p]=ve,g=(_,S,B)=>{let b=n.b.bone("Spine2"),D=Math.sin(n.yaw),T=Math.cos(n.yaw);_.set([b[0]+D*B,b[1]+S,b[2]+T*B],n.yaw+(B<0?Math.PI:0),B<0?.12:0),(n.view===1||n.cd<.75)&&(_.m.visible=!1)},E=this.st(d);E===1?(this.kite.set(this.kp,.7+Math.sin(h*.9)*.15,-1+Math.sin(h*2.1)*.07),Math.hypot(o[0]-this.kp[0],o[1]-this.kp[1]+.5,o[2]-this.kp[2])<2.2&&(i.qs.kite=2,e.snd.chime(!1),e.tip("\uC5F0\uC744 \uCC3E\uC558\uC2B5\uB2C8\uB2E4. \uC5F0\uC744 \uB0A0\uB9AC\uB358 \uC774\uC6C3\uC5D0\uAC8C \uAC00\uC838\uB2E4\uC8FC\uC138\uC694",5),this.save())):E===2?g(this.kite,.02,-.24):this.kite.hide(),this.st(f)===1?g(this.box,-.12,.34):this.box.hide();let y=this.st(I);if(y===1)if(this.hp||(this.hn=0,this.hop(!0)),this.ht<1){this.ht=Math.min(1,this.ht+t/1.5);let _=this.ht,S=_*_*(3-2*_);for(let B=0;B<3;B++)this.hp[B]=this.ha[B]+(this.hb[B]-this.ha[B])*S;this.hp[1]+=Math.sin(_*Math.PI)*4.2,this.hat.set(this.hp,_*14,Math.sin(_*9)*.5*(1-_),Math.cos(_*8)*.5*(1-_))}else this.hat.set(this.hp,1.2,.06,.1*Math.sin(h*3)),Math.hypot(o[0]-this.hp[0],o[2]-this.hp[2])<(this.hn<3?3.2:1.3)&&Math.abs(o[1]-this.hp[1])<2.5&&(this.hn<3?(this.hn++,this.hop(),e.tip(["\uBC14\uB78C\uC774 \uBAA8\uC790\uB97C \uB610 \uB0A0\uB838\uC2B5\uB2C8\uB2E4","\uD55C \uBC88 \uB354 \uB0A0\uC544\uAC14\uC2B5\uB2C8\uB2E4","\uBC14\uB78C\uC774 \uC7A6\uC544\uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4"][this.hn-1],2.5)):(i.qs.hat=2,e.snd.chime(!1),e.tip("\uBAA8\uC790\uB97C \uC7A1\uC558\uC2B5\uB2C8\uB2E4. \uBAA8\uC790\uB97C \uB193\uCE5C \uC774\uC6C3\uC5D0\uAC8C \uB3CC\uB824\uC8FC\uC138\uC694",5),this.save()));else y===2?g(this.hat,.1,-.22):this.hat.hide();let x=this.st(p)===1;if(this.bl.m.visible=x,x){let _=c.balloon||=[];if(!this.bi){this.bi=1;for(let S of _)this.bl.hide(S)}for(let[S,B]of this.bl.L.entries()){if(_.includes(S))continue;let b=B.p,D=Math.hypot(b[0]-A[0],b[1]-A[1],b[2]-A[2])<1.7;if(a)for(let T of a.L)Math.hypot(b[0]-T.p[0],b[1]-T.p[1],b[2]-T.p[2])<.85+T.r&&(D=!0);D&&(_.push(S),this.bl.hide(S),e.snd.pop(),_.length>=fc.length?this.finish(p):(e.tip(`\uD48D\uC120 ${_.length} / ${fc.length}`,2),this.save()))}}let v=0,C=this.mk.attributes,m=(_,S,B,b,D=.62)=>{v>15||(C.aI.array.set([_,S,B,D],v*4),C.aK.array[v++]=b)};this.dots=[];for(let _ of ve){let S=this.st(_);if((!S||S===2)&&(m(_.x,_.h+2,_.z,S?1:0),this.dots.push([_.x,-_.z,S?"#1f8f4e":"#ffc21f",S?"\u2193":"!"])),S===1&&_.to)for(let B of _.to)(c[_.id]||[]).includes(B.i)||(m(B.x,B.h+2,B.z,1),this.dots.push([B.x,-B.z,"#1f8f4e","\u2193"]))}E===1&&(m(this.kp[0],this.kp[1]+.9,this.kp[2],2,.9),this.dots.push([this.kp[0],-this.kp[2],"#e4482f","\u2605"])),y===1&&this.hp&&(m(this.hp[0],this.hp[1]+.5,this.hp[2],2,.5),this.dots.push([this.hp[0],-this.hp[2],"#e4482f","\u2605"])),this.st(ve[4])===1&&a?.match&&this.dots.push([a.match.cx,-a.match.cy,"#e4482f","\u2605"]),this.mk.instanceCount=v,C.aI.needsUpdate=C.aK.needsUpdate=!0,this.mm.visible=v>0}}});var ze,gc,HE,jd,mc,$d=Ie(()=>{rA();ze=s=>document.querySelector(s),gc=15.83,HE=["\uBD81","\uBD81\uB3D9","\uB3D9","\uB0A8\uB3D9","\uB0A8","\uB0A8\uC11C","\uC11C","\uBD81\uC11C"],jd=matchMedia("(prefers-reduced-motion:reduce)").matches,mc=class{constructor(t){this.g=t,this.z=1,this.o=[0,0],this.sel=null}async load(){try{this.im=await createImageBitmap(await(await fetch("assets/map.webp")).blob())}catch{let o=new Image;o.src="assets/map.webp",await o.decode(),this.im=o}let t=ze("#mm"),e=new Map,i=0,n=0;t.addEventListener("pointerdown",o=>{e.set(o.pointerId,[o.clientX,o.clientY]),i=0;try{t.setPointerCapture(o.pointerId)}catch{}}),t.addEventListener("pointermove",o=>{let l=e.get(o.pointerId);if(!l)return;let c=o.clientX-l[0],A=o.clientY-l[1];if(i+=Math.abs(c)+Math.abs(A),l[0]=o.clientX,l[1]=o.clientY,e.size===1)this.o[0]+=c,this.o[1]+=A;else{let[h,u]=[...e.values()],d=Math.hypot(h[0]-u[0],h[1]-u[1]);n&&this.zoom(d/n,(h[0]+u[0])/2,(h[1]+u[1])/2),n=d}this.dirty=!0});let r=o=>{e.delete(o.pointerId),n=0,i<7&&o.type==="pointerup"&&this.tap(o.clientX,o.clientY)};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("wheel",o=>{o.preventDefault(),this.zoom(o.deltaY<0?1.18:1/1.18,o.clientX,o.clientY)},{passive:!1}),this.dirty=!0,addEventListener("resize",()=>this.dirty=!0),ze("#mh").onclick=()=>this.center(),ze("#ma").onclick=()=>{this.z=1,this.o=[0,0],this.dirty=!0};let a=o=>()=>{let l=t.getBoundingClientRect();this.zoom(o,l.left+l.width/2,l.top+l.height/2)};ze("#mp").onclick=a(1.4),ze("#mn").onclick=a(1/1.4)}zoom(t,e,i){let n=ze("#mm").getBoundingClientRect(),r=Math.max(.9,Math.min(6,this.z*t));t=r/this.z;let a=e-n.left-n.width/2,o=i-n.top-n.height/2;this.o[0]=a-(a-this.o[0])*t,this.o[1]=o-(o-this.o[1])*t,this.z=r,this.dirty=!0}px(t,e){let[i,n,r,a]=this.g.J.map,o=this.im;return[(t-i)/(r-i)*o.width,(a-e)/(a-n)*o.height]}dir(){let t=((-this.g.pl.cy*180/Math.PI+gc)%360+360)%360;return HE[Math.round(t/45)%8]}where(){let{J:t,S:e,pl:i}=this.g;if(i.in)return"301\uB3D9 35\uCE35 \uB77C\uC6B4\uC9C0";let n=i.p[0],r=-i.p[2],a=i.p[1]-this.g.W.h(i.p[0],i.p[2]);if(a>9){for(let p in t.dbox){let[g,E,y,x]=t.dbox[p];if(i.gr&&n>g&&n<y&&r>E&&r<x)return this.near=p,`${p}\uB3D9 \uC625\uC0C1`}let f=null,I=1e9;for(let p in t.dong){let g=Math.hypot(t.dong[p][0]-n,t.dong[p][1]-r);g<I&&(I=g,f=p)}return this.near=f,i.gr?`${f}\uB3D9 \uADFC\uCC98 \uC9C0\uBD95 \uC704`:`\uB192\uC774 ${Math.round(a)}m \xB7 ${f}\uB3D9`}let o=null,l=1e9;for(let f of t.spots)if(e.found.includes(f.id)&&f.id!=="sky"&&Math.hypot(f.x-n,f.y-r)<Math.min(f.r,11))return f.n;for(let f in t.dbox){let[I,p,g,E]=t.dbox[f],y=Math.max(I-n,0,n-g),x=Math.max(p-r,0,r-E),v=Math.hypot(y,x);v<l&&(l=v,o=[f,y,x,n<I,r<p])}if(this.near=o?.[0],!o||l>45)return n>120&&n<152?"\uBA85\uC77C\uB85C":r>455?"\uB454\uCD0C\uB3D9\uC5ED \uCABD \uD070\uAE38":n<-330?"\uC591\uC7AC\uB300\uB85C":"\uB2E8\uC9C0 \uC548";let[c,A,h,u,d]=o;return l<.3?`${c}\uB3D9 1\uCE35 \uD544\uB85C\uD2F0`:`${c}\uB3D9 ${A>h?u?"\uC11C\uCABD":"\uB3D9\uCABD":d?"\uB0A8\uCABD":"\uBD81\uCABD"}`}mini(){if(!this.im)return;let{pl:t,J:e,S:i,tgt:n}=this.g,r=ze("#mc"),a=r.getContext("2d"),o=r.clientWidth||196,l=Math.min(2.5,devicePixelRatio||1),c=Math.round(o*l);r.width!==c&&(r.width=r.height=c);let A=o/2,h=o<150?17:21,u=A-h,d=t.in?[-279,t.p[2]]:[t.p[0],t.p[2]],[f,I]=this.px(d[0],-d[1]),p=o<150?.82:1.02,g=i.north?0:t.cy,E=Math.cos(g)*p,y=Math.sin(g)*p,x=(S,B)=>[(S-f)*E-(B-I)*y,(S-f)*y+(B-I)*E];a.setTransform(l,0,0,l,A*l,A*l),a.clearRect(-A,-A,o,o),a.save(),a.beginPath(),a.arc(0,0,u+1,0,7),a.clip(),a.fillStyle="#dfe3dc",a.fillRect(-A,-A,o,o),a.save(),a.rotate(g),a.scale(p,p),a.drawImage(this.im,-f,-I),a.restore(),a.textAlign="center",a.textBaseline="middle",a.lineJoin="round";for(let S in e.dong){let[B,b]=x(...this.px(...e.dong[S]));if(Math.hypot(B,b)>u-10)continue;let D=S===this.near;a.font=`800 ${D?13:11}px system-ui,sans-serif`,a.lineWidth=3,a.strokeStyle="#fff",a.strokeText(S,B,b),a.fillStyle=D?"#b3261e":"#3c5246",a.fillText(S,B,b)}for(let S of e.spots){let B=i.found.includes(S.id),[b,D]=x(...this.px(S.x,S.y)),T=Math.hypot(b,D),Q=T>u-8;Q&&S!==n||(Q&&(b*=(u-8)/T,D*=(u-8)/T),a.beginPath(),a.arc(b,D,S===n?6.5:4.5,0,7),a.fillStyle=B?"#1f7a45":S===n?"#ffc83d":"#fff",a.fill(),a.lineWidth=1.6,a.strokeStyle=B?"#fff":"#17301f",a.stroke())}let v=this.g.quest;if(v&&!v.off){a.fillStyle="#a8621f",a.strokeStyle="#fff",a.lineWidth=1.2,v.nuts.forEach((S,B)=>{if(i.nut.includes(B))return;let[b,D]=x(...this.px(S.p[0],-S.p[2]));Math.hypot(b,D)>u-6||(a.beginPath(),a.arc(b,D,3.1,0,7),a.fill(),a.stroke())});for(let[S,B,b,D]of v.dots||[]){let[T,Q]=x(...this.px(S,B)),F=Math.hypot(T,Q);if(F>u-9){if(D==="!")continue;T*=(u-9)/F,Q*=(u-9)/F}this.pin(a,T,Q,7.5,b,D)}}a.rotate(g-t.cy),this.me(a,o<150?11:13,o<150?40:56),a.restore(),a.textAlign="center",a.textBaseline="middle",a.lineWidth=h,a.strokeStyle="#ffffff",a.beginPath(),a.arc(0,0,A-h/2,0,7),a.stroke(),a.lineWidth=1,a.strokeStyle="#17301f30",a.beginPath(),a.arc(0,0,u,0,7),a.stroke();let C=g-gc*Math.PI/180;for(let S=0;S<24;S++){let B=C+S*Math.PI/12;S%6!==0&&(a.beginPath(),a.moveTo(Math.sin(B)*(u+2),-Math.cos(B)*(u+2)),a.lineTo(Math.sin(B)*(u+(S%3?5:8)),-Math.cos(B)*(u+(S%3?5:8))),a.strokeStyle="#17301f70",a.lineWidth=1.4,a.stroke())}["\uBD81","\uB3D9","\uB0A8","\uC11C"].forEach((S,B)=>{let b=C+B*Math.PI/2,D=A-h/2-.5,T=Math.sin(b)*D,Q=-Math.cos(b)*D;B||(a.beginPath(),a.arc(T,Q,h/2-.5,0,7),a.fillStyle="#d9372a",a.fill()),a.font=`800 ${B?12:13}px system-ui,sans-serif`,a.fillStyle=B?"#17301f":"#fff",a.fillText(S,T,Q+.5)}),ze("#cnt").textContent=`\uCC3E\uC740 \uACF3 ${i.found.length} / ${e.spots.length}`;let m=this.where(),_=this.dir()+"\uCABD";if(m!==this.lw||_!==this.lz){this.lw=m,this.lz=_;let S=ze("#loc").children;S[0].textContent=m,S[1].textContent=_+"\uC744 \uBCF4\uB294 \uC911"}}pin(t,e,i,n,r,a){t.beginPath(),t.arc(e,i,n,0,7),t.fillStyle=r,t.fill(),t.lineWidth=1.8,t.strokeStyle="#fff",t.stroke(),t.fillStyle=a==="!"?"#3a2a00":"#fff",t.font=`800 ${Math.round(n*1.45)}px system-ui,sans-serif`,t.fillText(a,e,i+.5)}me(t,e,i){let n=t.createRadialGradient(0,0,e*.6,0,0,i);if(n.addColorStop(0,"#e4482fb0"),n.addColorStop(1,"#e4482f00"),t.beginPath(),t.moveTo(0,0),t.arc(0,0,i,-Math.PI/2-.56,-Math.PI/2+.56),t.closePath(),t.fillStyle=n,t.fill(),!jd){let r=performance.now()/1500%1;t.beginPath(),t.arc(0,0,e*(1.15+r*1.3),0,7),t.lineWidth=2.5,t.strokeStyle=`rgba(228,72,47,${(.75*(1-r)).toFixed(3)})`,t.stroke()}t.beginPath(),t.arc(0,0,e*1.22,0,7),t.fillStyle="#fff",t.shadowColor="#0008",t.shadowBlur=6,t.fill(),t.shadowBlur=0,t.shadowColor="transparent",t.lineWidth=2.5,t.strokeStyle="#e4482f",t.stroke(),t.beginPath(),t.moveTo(0,-e*.95),t.lineTo(e*.66,e*.66),t.lineTo(0,e*.3),t.lineTo(-e*.66,e*.66),t.closePath(),t.fillStyle="#e4482f",t.fill()}setTab(t){this.tab=t,this.list(),this.pick(null)}open(){this.center(),this.list(),this.dirty=!0,this.pick(this.g.aim||null)}center(t=2.4){if(this.z=t,this.o=[0,0],this.im){let{pl:e}=this.g,i=this.view(),[n,r]=this.px(e.in?-279:e.p[0],-e.p[2]),a=this.im;this.o=[-(n-a.width/2)*i.k,-(r-a.height/2)*i.k]}this.dirty=!0}list(){let{J:t,S:e,pl:i,quest:n}=this.g,r=ze("#ml"),a=this.tab==="ask"&&!n.off;ze("#mcnt").textContent=`${e.found.length} / ${t.spots.length}`,ze("#qcnt").textContent=`${n.done} / ${ve.length}`,ze("#rec").textContent=n.off?"\uC0B0\uCC45\uB9CC \uD558\uAE30\uB97C \uCF1C \uB450\uC5C8\uC2B5\uB2C8\uB2E4.":`\uB3C4\uD1A0\uB9AC ${e.nut.length} / ${n.nuts.length} \xB7 \uC625\uC0C1 ${e.roof.length} / ${Object.keys(t.dbox).length}`;for(let o of document.querySelectorAll("[data-tab]"))o.setAttribute("aria-selected",o.dataset.tab===(a?"ask":"spot")),o.disabled=n.off&&o.dataset.tab==="ask";if(a){r.replaceChildren(...ve.map(o=>{let l=document.createElement("li"),c=n.st(o),A=document.createElement("button"),h=document.createElement("i"),u=document.createElement("span"),d=document.createElement("span");return l.dataset.id="q-"+o.id,l.className=c===9?"f":"",h.textContent=c===9?"\u2713":c?"\u2193":"!",u.className="nm",u.textContent=c?o.n:o.who,d.textContent=c?n.status(o):Math.round(Math.hypot(o.x-i.p[0],o.z-i.p[2]))+"m",A.append(h,u,d),A.onclick=()=>this.ask(o),l.append(A),l}));return}r.replaceChildren(...t.spots.map((o,l)=>{let c=document.createElement("li"),A=e.found.includes(o.id),h=document.createElement("button");c.className=A?"f":"",c.dataset.id=o.id;let u=document.createElement("i");u.textContent=l+1;let d=document.createElement("span");d.className="nm",d.textContent=A?o.n:"\uC544\uC9C1 \uCC3E\uC9C0 \uBABB\uD55C \uACF3";let f=document.createElement("span");return f.textContent=Math.round(Math.hypot(o.x-i.p[0],o.y+i.p[2]))+"m",h.append(u,d,f),h.onclick=()=>this.pick(o.id),c.append(h),c}))}ask(t){let e=this.g.quest,i=e.st(t),n=ze("#det"),r=document.createElement("b"),a=document.createElement("div");n.replaceChildren();for(let o of document.querySelectorAll("#ml li"))o.classList.toggle("sel",o.dataset.id==="q-"+t.id);if(r.textContent=i?t.n:t.who,a.textContent=i===9?t.fin:i?t.ask:"\uAC00\uAE4C\uC774 \uAC00\uC11C \uC774\uC57C\uAE30\uB97C \uB4E4\uC5B4 \uBCF4\uC138\uC694. \uC9C0\uB3C4\uC5D0 \uB178\uB780 \uD45C\uC2DC\uAC00 \uC788\uC2B5\uB2C8\uB2E4.",n.append(r,a),i&&i<9){let o=document.createElement("div"),l=document.createElement("button");o.className="row",l.textContent=e.track===t.id?"\uC548\uB0B4\uD558\uB294 \uC911":"\uC774 \uBD80\uD0C1\uC73C\uB85C \uC548\uB0B4\uBC1B\uAE30",l.onclick=()=>{this.g.aim=null,e.track=t.id,e.save(),this.g.play()},o.append(l),n.append(o)}}pick(t){this.sel=t;let e=this.g,i=e.J.spots.find(A=>A.id===t),n=ze("#det");n.replaceChildren();for(let A of document.querySelectorAll("#ml li"))A.classList.toggle("sel",A.dataset.id===t);if(this.dirty=!0,!i){n.textContent=this.tab==="ask"?"\uC774\uC6C3\uC744 \uB204\uB974\uBA74 \uC790\uC138\uD55C \uB0B4\uC6A9\uC774 \uB098\uC635\uB2C8\uB2E4. \uB178\uB780 \uD45C\uC2DC\uB294 \uC544\uC9C1 \uC774\uC57C\uAE30\uB97C \uB4E3\uC9C0 \uC54A\uC740 \uC774\uC6C3\uC785\uB2C8\uB2E4.":"\uBC88\uD638\uB97C \uB204\uB974\uBA74 \uC790\uC138\uD55C \uB0B4\uC6A9\uC774 \uB098\uC635\uB2C8\uB2E4. \uD770 \uC810\uC740 \uC544\uC9C1 \uCC3E\uC9C0 \uBABB\uD55C \uACF3\uC785\uB2C8\uB2E4.";return}let r=e.S.found.includes(t),a=document.createElement("b"),o=document.createElement("div"),l=document.createElement("div");a.textContent=r?i.n:"\uC544\uC9C1 \uCC3E\uC9C0 \uBABB\uD55C \uACF3",o.textContent=r?i.t:"\uAC00\uAE4C\uC774 \uAC00\uBA74 \uC774\uB984\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.",l.className="row";let c=(A,h)=>{let u=document.createElement("button");u.textContent=A,u.onclick=h,l.append(u)};c(e.aim===t?"\uBAA9\uD45C \uD574\uC81C":"\uBAA9\uD45C\uB85C \uC815\uD558\uAE30",()=>{e.aim=e.aim===t?null:t,this.pick(t),e.aim&&e.play()}),r&&!e.pl.in&&c("\uC774\uB3D9\uD558\uAE30",()=>{e.play(),e.go(()=>this.warp(i))}),n.append(a,o,l)}warp(t){let{pl:e,phys:i,W:n}=this.g;if(e.in=!1,t.id==="sky"){let o=n.J.ex.lounge.door;e.place(o[0],o[1]-1.5,0);return}if(t.v){let o=t.v[0],l=-t.v[1],c=Math.atan2(-(t.x-o),-(-t.y-l)),A=i.ground(o,l);if(t.v[2]){let h=A;for(let u=3;u<12&&h<A+2;u+=.25)h=i.floor(o,l,A+u,.1,0);e.place(o,l,-1.57,h)}else e.place(o,l,c),i.push(e.p,.32);return}let r=null,a=1e9;for(let o=0;o<260;o++){let l=o*2.399,c=1.5+Math.sqrt(o/260)*(t.r+6),A=t.x+Math.cos(l)*c,h=-t.y+Math.sin(l)*c,u=n.kind(A,h);if(u===40||u===11||u===14||u===6)continue;let d=[A,i.ground(A,h),h];if(i.push(d,.5)||i.ceil(A,h,d[1]+.5)<d[1]+3||!i.inside(A,h))continue;let f=Math.abs(c-Math.min(9,t.r*.8))+(u===0||u===1||u===12||u===15?3:0);f<a&&(a=f,r=[A,h])}r&&e.place(r[0],r[1],Math.atan2(-(t.x-r[0]),-(-t.y-r[1])))}view(){let t=ze("#mm"),e=t.getBoundingClientRect(),i=this.im,n=Math.min(e.width/i.width,e.height/i.height)*this.z;return{r:e,k:n,x:e.width/2+this.o[0]-i.width*n/2,y:e.height/2+this.o[1]-i.height*n/2}}tap(t,e){if(!this.im)return;let i=this.view(),n=26,r=null;for(let a of this.g.J.spots){let[o,l]=this.px(a.x,a.y),c=Math.hypot(i.r.left+i.x+o*i.k-t,i.r.top+i.y+l*i.k-e);c<n&&(n=c,r=a.id)}r&&(this.pick(r),document.querySelector(`#ml [data-id=${r}]`)?.scrollIntoView({block:"nearest"}))}tick(){if(!this.dirty||!this.im)return;this.dirty=!1;let t=ze("#mm"),e=Math.min(2,devicePixelRatio||1),i=this.view(),n=Math.round(i.r.width*e),r=Math.round(i.r.height*e);(t.width!==n||t.height!==r)&&(t.width=n,t.height=r);let a=t.getContext("2d"),{J:o,S:l,pl:c,aim:A}=this.g;a.setTransform(e,0,0,e,0,0),a.fillStyle="#dfe3dc",a.fillRect(0,0,i.r.width,i.r.height),a.imageSmoothingQuality="high",a.drawImage(this.im,i.x,i.y,this.im.width*i.k,this.im.height*i.k);let h=(x,v)=>{let C=this.px(x,v);return[i.x+C[0]*i.k,i.y+C[1]*i.k]};if(a.textAlign="center",a.textBaseline="middle",i.k>.5){a.font=`600 ${Math.min(15,9*Math.max(1,i.k))}px system-ui,sans-serif`,a.fillStyle="#3c5246";for(let x in o.dong){let[v,C]=h(...o.dong[x]);a.fillText(x,v,C)}}o.spots.forEach((x,v)=>{let[C,m]=h(x.x,x.y),_=l.found.includes(x.id),S=x.id===this.sel,B=S?14:11;a.beginPath(),a.arc(C,m,B,0,7),a.fillStyle=_?"#1f7a45":x.id===A?"#ffc83d":"#fff",a.fill(),a.lineWidth=S?4:2,a.strokeStyle=S?"#ffc83d":_?"#fff":"#17301f",a.stroke(),a.fillStyle=_?"#fff":"#17301f",a.font="700 11px system-ui,sans-serif",a.fillText(v+1,C,m+.5)});let u=this.g.quest;if(u&&!u.off){for(let x of l.roof){let[v,C]=h(...o.dong[x]);a.beginPath(),a.arc(v,C-14,4,0,7),a.fillStyle="#e4482f",a.fill(),a.lineWidth=1.5,a.strokeStyle="#fff",a.stroke()}for(let[x,v,C,m]of u.dots||[])this.pin(a,...h(x,v),11,C,m)}let[d,f]=h(c.in?-279:c.p[0],-c.p[2]);a.save(),a.translate(d,f),a.rotate(-c.cy),this.me(a,16,92),a.restore();let I="\uB0B4 \uC704\uCE58 \xB7 "+this.where();a.font="800 13px system-ui,sans-serif";let p=a.measureText(I).width+20,g=Math.cos(c.cy)<0,E=f+(g?-38:38),y=Math.max(p/2+6,Math.min(i.r.width-p/2-6,d));a.beginPath(),a.roundRect(y-p/2,E-13,p,26,13),a.fillStyle="#e4482f",a.fill(),a.lineWidth=2,a.strokeStyle="#fff",a.stroke(),a.fillStyle="#fff",a.fillText(I,y,E+.5),a.save(),a.translate(44,46),a.beginPath(),a.arc(0,0,30,0,7),a.fillStyle="#ffffffee",a.fill(),a.lineWidth=1.5,a.strokeStyle="#17301f40",a.stroke(),["\uBD81","\uB3D9","\uB0A8","\uC11C"].forEach((x,v)=>{let C=-gc*Math.PI/180+v*Math.PI/2;a.font=`800 ${v?11:13}px system-ui,sans-serif`,a.fillStyle=v?"#17301f":"#d9372a",a.fillText(x,Math.sin(C)*20,-Math.cos(C)*20)}),a.rotate(-gc*Math.PI/180),a.beginPath(),a.moveTo(0,-11),a.lineTo(5,0),a.lineTo(-5,0),a.closePath(),a.fillStyle="#d9372a",a.fill(),a.beginPath(),a.moveTo(0,11),a.lineTo(5,0),a.lineTo(-5,0),a.closePath(),a.fillStyle="#9fb0a5",a.fill(),a.restore(),jd||(this.dirty=!0)}}});var ur,aA,ef,Mi,zE,VE,tf,Ic,Ec,nf=Ie(()=>{ei();ur=(s,t,e)=>Math.max(t,Math.min(e,s)),aA=Math.PI*2,ef=s=>((s+Math.PI)%aA+aA)%aA-Math.PI,Mi=Math.random,zE="out vec3 vP, vN, vO; void main(){ vO = position; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",VE=`in vec3 vP, vN, vO; layout(location=0) out vec4 o; uniform float uGold;
void tr(inout vec2 b, float v){ if (v > b.x) { b.y = b.x; b.x = v; } else if (v > b.y) b.y = v; }
void main(){ vec3 p = normalize(vO), a = abs(p), N = normalize(vN), V = normalize(uCam - vP), c; float rg = .38, mt = 0.;
#if KIND == 0
  const float g = 1.618034; vec2 h = vec2(-1.), f = vec2(-1.); const float P = 1. / (1.902113 * 2.32744), H = 1. / (1.7320508 * 2.26728);
  tr(f, a.y + g * a.z); tr(f, a.z + g * a.x); tr(f, a.x + g * a.y); tr(f, -a.y + g * a.z); tr(f, -a.z + g * a.x); tr(f, -a.x + g * a.y); f *= P;
  tr(h, a.x + a.y + a.z); tr(h, -a.x + a.y + a.z); tr(h, a.x - a.y + a.z); tr(h, a.x + a.y - a.z); tr(h, a.y / g + a.z * g); tr(h, a.z / g + a.x * g); tr(h, a.x / g + a.y * g); tr(h, -a.y / g + a.z * g); tr(h, -a.z / g + a.x * g); tr(h, -a.x / g + a.y * g); h *= H;
  float k = f.x - h.x, e = fwidth(k) + 1e-5, sm = k > 0. ? k : min(-k, h.x - h.y); c = mix(vec3(.80, .81, .82), mix(vec3(.022, .024, .03), vec3(.75, .10, .06), uGold), smoothstep(-e, e, k)); c = mix(c, mix(vec3(.86, .52, .10), vec3(.95, .74, .25), smoothstep(-e, e, k)), uGold); mt = uGold * .85; rg = mix(.38, .2, uGold); c *= mix(.45, 1., smoothstep(0., .012 + e, sm));
#elif KIND == 1
  float d = min(min(a.x, a.y), abs(abs(p.x) - .62 - .12 * p.y * p.y)), e = fwidth(d); c = mix(vec3(.015), vec3(.72, .22, .045) * (.85 + .3 * texture(uNoise, vO.xy * 9. + vO.z * 5.).r), smoothstep(.018 - e, .03 + e, d)); rg = .62;
#else
  float s = floor((atan(p.z, p.x) / 6.2831853 + .5) * 6.); c = s < 1. ? vec3(.90, .16, .12) : s < 2. ? vec3(.88) : s < 3. ? vec3(.98, .70, .06) : s < 4. ? vec3(.88) : s < 5. ? vec3(.06, .38, .80) : vec3(.88); c = mix(c, vec3(.88), step(.93, a.y)); rg = .3;
#endif
  vec2 g2 = aoT(vP); float sh = shadow(vP, N); o = vec4(fog(lit(vP, N, V, c, rg, mt, max(g2.r, .55), g2.g, sh, 0.), vP), 1.); }`,tf=[{r:.15,e:.62,g:9.8,dr:.1},{r:.15,e:.74,g:9.8,dr:.06},{r:.34,e:.72,g:3.4,dr:.75}],Ic=class{constructor(t,e){this.g=t;let i=t.E;this.on=!0,this.geo=new Zn(1,36,24),this.gold={value:0},this.mt=tf.map((n,r)=>i.mat(zE,VE,{uGold:this.gold},{defines:{KIND:r}})),this.L=e.map(([n,r,a])=>{let o={...tf[n],k:n,p:[r,0,-a],v:[0,0,0],w:new Je,home:[r,-a],idle:0,far:0,t:0,m:i.add(new Pt(this.geo,this.mt[n]),i.scene,{cull:1}),h:i.add(new Pt(this.geo,t.W.shm),i.ss,{cull:1})};return this.back(o),o}),this.goals=t.W.J.ex.goal||[],this.hoops=t.W.J.ex.hoop||[],this.b0=this.L[0],this.hint=0}back(t){let e=this.g.phys;t.p[0]=t.home[0],t.p[2]=t.home[1],t.p[1]=e.floor(t.p[0],t.p[2],e.ground(t.p[0],t.p[2]),.6)+t.r,t.v=[0,0,0],t.idle=t.far=0,t.own=null,this.put(t)}put(t){let e=t.m.matrixWorld;e.makeRotationFromQuaternion(t.w);let i=e.elements,n=t.r;for(let r=0;r<11;r++)i[r]*=n;i[12]=t.p[0],i[13]=t.p[1],i[14]=t.p[2],t.h.matrixWorld.copy(e)}show(t){this.on=t;for(let e of this.L)e.m.visible=e.h.visible=t}hit(t,e,i,n,r,a,o){let l=t.v;t.p[0]+=e*r,t.p[1]+=i*r,t.p[2]+=n*r;let c=l[0]*e+l[1]*i+l[2]*n;if(c<0){let A=(1+(c<-.8?a:0))*c;if(l[0]-=e*A,l[1]-=i*A,l[2]-=n*A,c<-1.4){let h=Math.hypot(t.p[0]-this.g.pl.p[0],t.p[2]-this.g.pl.p[2]);this.g.snd.ball(t.k,Math.min(1,-c/12)/(1+h*.09))}}return c}step(t,e){let{phys:i,W:n}=this.g,r=t.p,a=t.v;t.gr=!1;let o=Math.hypot(...a),l=Math.max(1,Math.ceil(o*e/(t.r*.7))),c=e/l;for(let h=0;h<l;h++){a[1]-=t.g*c;let u=Math.exp(-t.dr*c);a[0]*=u,a[1]*=u,a[2]*=u;let d=r[0],f=r[2];r[0]+=a[0]*c,r[1]+=a[1]*c,r[2]+=a[2]*c;let I=n.kind(r[0],r[2]),p=i.ground(r[0],r[2]),g=I===11;g&&(p+=.16);let E=p-(r[1]-t.r);if(E>0)if(E>.3&&Math.hypot(a[0],a[2])*c*.6<E)r[0]=d,r[2]=f,a[0]*=-.45,a[2]*=-.45;else{let C=-(n.h(r[0]+.7,r[2])-n.h(r[0]-.7,r[2]))/1.4,m=-(n.h(r[0],r[2]+.7)-n.h(r[0],r[2]-.7))/(2*.7),_=Math.hypot(C,1,m);this.hit(t,C/_,1/_,m/_,0,g?.1:I<2||I===12||I===15?t.e*.62:t.e),r[1]=Math.max(r[1],p+t.r),t.gr=!0,t.kd=I,g&&(a[0]*=1-1.6*c,a[2]*=1-1.6*c)}let y=i.cell(r[0],r[2]),x=v=>{if(r[1]-t.r>v.b||r[1]+t.r<v.a)return;let[C,m]=i.loc(v,r[0],r[2]),_=ur(C,-v.hw,v.hw),S=ur(m,-v.hd,v.hd),B=ur(r[1],v.a,v.b),b=C-_,D=m-S,T=r[1]-B,Q=Math.hypot(b,D,T);if(Q>=t.r)return;let F,k,U,H;if(Q>1e-5)F=b/Q,k=D/Q,U=T/Q,H=t.r-Q;else{let G=v.hw-Math.abs(C),Y=v.hd-Math.abs(m),Z=v.b-r[1];F=k=U=0,Z<G&&Z<Y?(U=1,H=Z+t.r):G<Y?(F=C<0?-1:1,H=G+t.r):(k=m<0?-1:1,H=Y+t.r)}this.hit(t,F*v.c-k*v.s,U,-(F*v.s+k*v.c),H,t.e*.85),U>.7&&(t.gr=!0,t.kd=5)};if(y){for(let v of y[0])x(v);for(let v of y[1]){if(r[1]<v.a||r[1]>v.b)continue;let C=r[0]-v.x,m=r[2]-v.z,_=Math.hypot(C,m),S=v.r+t.r;_<S&&_>1e-5&&this.hit(t,C/_,0,m/_,S-_,.5)}}for(let v of i.dyn)x(v);for(let v of this.hoops){let C=r[0]-v[0],m=r[2]-v[2],_=Math.hypot(C,m),S=r[1]-v[1];if(!(Math.abs(S)>.4||_>.7)){if(t.k!==2){let B=_-.25,b=Math.hypot(B,S);if(b<t.r*.72&&b>1e-4){let D=B/b*(_>1e-4?C/_:1),T=B/b*(_>1e-4?m/_:0);this.hit(t,D,S/b,T,t.r*.72-b,.45)}}t.py>v[1]&&r[1]<=v[1]&&_<.24&&a[1]<0&&(a[0]*=.25,a[2]*=.25,a[1]*=.6,t.own==="me"&&this.g.onHoop?.(t))}}t.py=r[1]}if(t.gr){let h=Math.hypot(a[0],a[2]),u=(t.kd===13?.75:t.kd<2||t.kd===12||t.kd===15?1.7:.55)+h*.1,d=Math.max(0,1-u*e/(h+1e-6));a[0]*=d,a[2]*=d}let A=Math.hypot(a[0],a[2]);if(A>.02){let h=new Je().setFromAxisAngle(new L(a[2]/A,0,-a[0]/A),A*e/t.r*(t.gr?1:.55));t.w.premultiply(h).normalize()}}clear(t,e,i){let n=this.g.phys,r=n.cell(e,i);if(r)for(let a of r[0]){if(t.p[1]-t.r>a.b||t.p[1]+t.r<a.a)continue;let[o,l]=n.loc(a,e,i);if(Math.abs(o)<a.hw+.05&&Math.abs(l)<a.hd+.05)return!1}return!0}touch(t,e,i){let n=e.p,r=t.p[0]-n[0],a=t.p[2]-n[2],o=Math.hypot(r,a),l=t.p[1]-n[1],c=e.s||0;if(l<-.3||l>2||o>2.4)return;let A=c>.4?e.v[0]/c:-Math.sin(e.cy),h=c>.4?e.v[2]/c:-Math.cos(e.cy),u=.3+t.r;if(o<u){let d=o>1e-4?r/o:A,f=o>1e-4?a/o:h;for(let I=0;I<3;I++){let p=t.p[0]+d*(u-o)/3,g=t.p[2]+f*(u-o)/3;if(!this.clear(t,p,g))break;t.p[0]=p,t.p[2]=g}if(c>.4){let I=A*.8+d*.2,p=h*.8+f*.2,g=Math.hypot(I,p);I/=g,p/=g;let E=c*1.1+.8;t.v[0]*I+t.v[2]*p<E&&(t.v[0]=I*E,t.v[2]=p*E,t.gr&&(t.v[1]=.35),performance.now()-t.t>180&&this.g.snd.ball(t.k,.16),t.t=performance.now())}else{let I=t.v[0]*d+t.v[2]*f;I<0&&(t.v[0]-=1.45*I*d,t.v[2]-=1.45*I*f)}t.own="me",t.idle=0}else if(t.k!==1&&c>1&&t.gr&&l<.6&&t.own==="me"){let d=r*A+a*h,f=r-d*A,I=a-d*h;if(d>.1){let p=Math.min(1,i*5);t.p[0]-=f*p*.5,t.p[2]-=I*p*.5;let g=Math.hypot(t.v[0],t.v[2]);if(g>.3&&g<c+3){let E=Math.min(1,i*7);t.v[0]+=(A*g-t.v[0])*E,t.v[2]+=(h*g-t.v[2])*E}}}}near(t,e=1.75){let i=null,n=e;for(let r of this.L){let a=Math.hypot(r.p[0]-t[0],r.p[2]-t[2]),o=r.p[1]-t[1];a<n&&o>-.6&&o<2.4&&(n=a,i=r)}return i}kick(){let{pl:t,snd:e}=this.g;if(!this.on||t.seat)return!1;let i=this.near(t.p,t.gr?1.75:2.3);if(t.kt=.32,!i)return e.jump(),!1;let n=t.s||0,r=-Math.sin(t.cy),a=-Math.cos(t.cy),o=t.cp;if(i.idle=0,i.own="me",i.t=performance.now(),this.kn=(this.kn||0)+1,i.k===1){let A=null,h=16;for(let u of this.hoops){let d=u[0]-t.p[0],f=u[2]-t.p[2],I=Math.hypot(d,f);I<h&&I>1.2&&Math.abs(ef(Math.atan2(-d,-f)-t.cy))<.42&&(h=I,A=u)}if(i.p[0]=t.p[0]+r*.35,i.p[2]=t.p[2]+a*.35,i.p[1]=t.p[1]+1.95,i.py=i.p[1],A){let u=A[0]-i.p[0],d=A[2]-i.p[2],f=Math.hypot(u,d),I=A[1]-i.p[1],p=.55+f*.13,g=Math.sqrt(2*i.g*(I+p)),E=(g+Math.sqrt(2*i.g*p))/i.g,y=E/(1+i.dr*E/2),x=.008+Math.max(0,f-3)*.0045+n*.006;i.v=[u/y*(1+(Mi()-.5)*x*2)+d/f*(Mi()-.5)*x*5,g*(1+i.dr*E*.3),d/y*(1+(Mi()-.5)*x*2)-u/f*(Mi()-.5)*x*5]}else i.v=[r*(7+n*.5),4.2+o*7,a*(7+n*.5)];return e.jump(),!0}let l=(i.k===2?8:12.5)+n*.95,c=ur((i.k===2?3.4:2.1)+Math.max(-.12,o+.06)*15,.6,15);return i.v=[r*l,c,a*l],i.p[0]+=r*.12,i.p[2]+=a*.12,e.ball(i.k,1),!0}update(t){if(!this.on)return;let{pl:e,life:i}=this.g,n=e.p,r=this.g.E.U.uCam.value;for(let a of this.L){let o=Math.hypot(a.p[0]-n[0],a.p[2]-n[2]),l=Math.hypot(...a.v)>.05;if(o<90&&(l||!a.gr||o<3)&&(e.seat||this.touch(a,e,t),this.step(a,t)),a.idle=l&&o<90?0:a.idle+t,o<40&&i)for(let h of i.N){if(h.t==="s")continue;let u=h.b.p,d=a.p[0]-u[0],f=a.p[2]-u[2];if(Math.hypot(d,f)>.75||Math.abs(a.p[1]-u[1]-.3)>.7||(h.kt||0)>performance.now())continue;h.kt=performance.now()+3500;let p=n[0]-a.p[0],g=n[2]-a.p[2],E=Math.hypot(p,g)||1,y=Math.min(11,3.4+E*.55);a.v=[p/E*y,1.4+Math.min(2.5,E*.06),g/E*y],a.own="npc",this.g.snd.ball(a.k,.7/(1+E*.06)),h.b.kt=.3,this.hint||(this.hint=1,this.g.tip("\uC9C0\uB098\uAC00\uB358 \uC774\uC6C3\uC774 \uACF5\uC744 \uCC28 \uC8FC\uC5C8\uC2B5\uB2C8\uB2E4",3))}a.far=o>55||!this.g.phys.inside(a.p[0],a.p[2])?a.far+t:0,(a.far>25&&Math.hypot(a.home[0]-n[0],a.home[1]-n[2])>30||a.far>90||a.p[1]<-20)&&(a.idle>3||a.p[1]<-20)&&this.back(a);let c=Math.hypot(a.p[0]-r.x,a.p[1]-r.y,a.p[2]-r.z),A=c<220;a.m.visible=A,a.h.visible=c<60,A&&this.put(a)}this.match?.update(t)}},Ec=class{constructor(t,e,i){this.g=t,this.B=e,this.b=e.b0;let n=e.goals;this.W=n.find(a=>a[3]<0),this.E=n.find(a=>a[3]>0),this.sc=[0,0],this.on=!1,this.wait=0,this.cy=this.W[2],this.y=this.W[1],this.cx=(this.W[0]+this.E[0])/2;let r=(a,o,l,c,A)=>{let h=i(a,{clip:"idle",...A});return h.p=[o,this.y,l],h.yaw=c,{b:h,x:o,z:l,hx:o,hz:l,s:0,cd:0}};this.k0=r("Male_Adult_07",this.W[0]+.7,this.cy,Math.PI/2,{lum:1.3}),this.k1=r("Male_Adult_10",this.E[0]-.7,this.cy,-Math.PI/2,{hue:2.2,lum:1.2}),this.f=r("Male_Adult_18",this.cx+5,this.cy-3,-Math.PI/2,{hue:2.2,lum:1.2}),this.P=[this.k0,this.k1,this.f],this.el=document.querySelector("#sc")}inside(t){return t[0]>this.W[0]-.9&&t[0]<this.E[0]+.9&&Math.abs(t[2]-this.cy)<16.9&&Math.abs(t[1]-this.y)<8}reset(){this.B.back(this.b),this.wait=0,this.out=0;for(let t of this.P)t.cd=.8}run(t,e,i,n,r,a){let o=e-t.x,l=i-t.z,c=Math.hypot(o,l),A=Math.min(n,c*5);if(t.s+=(A-t.s)*Math.min(1,r*7),c>.02){let I=Math.min(c,t.s*r);t.x+=o/c*I,t.z+=l/c*I}let h=t.b,u=t.s>.35&&c>.06,d=u&&!a?Math.atan2(o,l):Math.atan2(this.b.p[0]-t.x,this.b.p[2]-t.z);h.yaw+=ef(d-h.yaw)*Math.min(1,r*9),h.p[0]=t.x,h.p[2]=t.z;let f=u?t.s<2?"walk":"run":"idle";h.play(f,.18,f==="idle"?1:Math.max(.6,t.s/(h.cl[f].sp||1.4)))}update(t){let{pl:e,snd:i}=this.g,n=this.b,r=e.p,a=this.g.E.U.uCam.value,o=Math.hypot(a.x-this.cx,a.z-this.cy)<170;for(let d of this.P)d.b.vis!==o&&d.b.show(o);if(!o){this.set(!1);return}let l=this.inside(r);if(this.set(l),l){let d=this.inside(n.p);this.out=d&&!(Math.hypot(...n.v)<.1&&Math.hypot(n.p[0]-r[0],n.p[2]-r[2])>2.5&&Math.abs(n.p[0]-this.cx)>15.2)?0:(this.out||0)+t;let f=this.op||=n.p.slice();Math.hypot(n.p[0]-f[0],n.p[2]-f[2])>.6?(this.op=n.p.slice(),this.st=0):this.st=(this.st||0)+t;let I=Math.abs(n.p[0]-this.cx)>15||Math.abs(n.p[2]-this.cy)>15.6;(this.out>3||this.st>(I?3.5:12))&&(this.st=0,this.reset(),I&&this.g.tip("\uACF5\uC744 \uAC00\uC6B4\uB370\uB85C \uC62E\uACBC\uC2B5\uB2C8\uB2E4",2))}else this.inside(n.p)&&n.idle>6&&Math.hypot(n.p[0]-n.home[0],n.p[2]-n.home[1])>2&&this.reset();if(!this.wait){for(let[d,f]of[[this.E,1],[this.W,0]])if((n.p[0]-d[0])*d[3]>.08&&(n.p[0]-d[0])*d[3]<1&&Math.abs(n.p[2]-d[2])<d[4]&&n.p[1]<d[1]+d[5]&&(this.wait=1.8,n.v=n.v.map(I=>I*.15),l)){this.sc[f?0:1]++;let I=Math.max(...this.sc)>=5;i.goal(f),this.g.banner(f?"\uACE8":"\uC2E4\uC810",`${this.sc[0]} : ${this.sc[1]}`,I?this.sc[0]>this.sc[1]?"\uB2E4\uC12F \uACE8\uC744 \uBA3C\uC800 \uB123\uC5B4 \uC774\uACBC\uC2B5\uB2C8\uB2E4. \uB2E4\uC74C \uD310\uC744 \uBC14\uB85C \uC2DC\uC791\uD569\uB2C8\uB2E4.":"\uC774\uBC88 \uD310\uC740 \uC84C\uC2B5\uB2C8\uB2E4. \uB2E4\uC74C \uD310\uC744 \uBC14\uB85C \uC2DC\uC791\uD569\uB2C8\uB2E4.":f?"\uAC00\uC6B4\uB370\uC5D0\uC11C \uB2E4\uC2DC \uC2DC\uC791\uD569\uB2C8\uB2E4.":"\uC0C1\uB300\uAC00 \uB123\uC5C8\uC2B5\uB2C8\uB2E4. \uAC00\uC6B4\uB370\uC5D0\uC11C \uB2E4\uC2DC \uC2DC\uC791\uD569\uB2C8\uB2E4.",I?5:2.6),f&&this.g.onGoal?.(),I&&(this.sc=[0,0]),this.txt=null}}this.wait&&(this.wait-=t)<=0&&this.reset();for(let[d,f]of[[this.k0,this.W],[this.k1,this.E]]){let I=Math.abs(n.v[0])>2&&n.v[0]*f[3]>0?ur((f[0]-n.p[0])/n.v[0],0,.8):0,p=ur(n.p[2]+n.v[2]*I,f[2]-1.5,f[2]+1.5),g=Math.abs(n.p[0]-f[0]),E=g>14;if(d.cd=Math.max(0,d.cd-t),this.run(d,f[0]-f[3]*(E?.7:1.1),E||this.wait?f[2]+(n.p[2]-f[2])*.08:p,f===this.E?1.9:3.1,t,!0),Math.hypot(n.p[0]-d.x,n.p[2]-d.z)<.58&&n.p[1]-this.y<2.05&&!d.cd&&!this.wait){d.cd=.5,d.b.kt=.3;let x=7+Mi()*4;n.v=[-f[3]*x,1.5+Mi()*2.5,(Mi()-.5)*11],n.own="npc",n.idle=0,i.ball(0,.8/(1+Math.hypot(r[0]-d.x,r[2]-d.z)*.05)),l&&f===this.E&&this.g.tip("\uACE8\uD0A4\uD37C\uAC00 \uB9C9\uC558\uC2B5\uB2C8\uB2E4",1.6)}}let c=this.f,A=n.p[0]-c.x,h=n.p[2]-c.z,u=Math.hypot(A,h);if(c.cd=Math.max(0,c.cd-t),!l||this.wait)this.run(c,c.hx,c.hz,2,t,!l);else{let d=this.W[0]-n.p[0],f=this.cy-n.p[2],I=Math.hypot(d,f)||1,p=Math.hypot(r[0]-n.p[0],r[2]-n.p[2]),g=p<1.1&&n.own==="me",E=g&&u<2.2&&c.cd>0,y=n.p[0]-d/I*.45,x=n.p[2]-f/I*.45;if(E?this.run(c,n.p[0]+d/I*1.6,n.p[2]+f/I*1.6,2.6,t,!0):this.run(c,u<1.4?y:n.p[0]+n.v[0]*.25-d/I*.3,u<1.4?x:n.p[2]+n.v[2]*.25-f/I*.3,3.7,t),u<.8&&n.p[1]-this.y<.9&&!c.cd)if(g&&Mi()<.6)c.cd=1.3;else{let v=I<10&&Mi()<.55,C=v?11:4.9;n.v=[d/I*C,v?1.6+Mi()*1.6:.4,f/I*C+(v?(Mi()-.5)*7.5:(Mi()-.5)*1.8)],n.own="npc",n.idle=0,c.cd=v?1.6:.42,v&&(c.b.kt=.3),i.ball(0,(v?.9:.25)/(1+p*.05))}}for(let d of this.P){let f=Math.hypot(d.x-a.x,d.z-a.z);d.b.s.visible=f<45,d.b.setLod(f>13?1:0),(f<90||(this.n=(this.n||0)+1)%3===0)&&d.b.update(f<90?t:t*3)}}set(t){let e=t?`\uB098 ${this.sc[0]} : ${this.sc[1]} \uC0C1\uB300`:"";if(e!==this.txt){if(t&&!this.on){this.g.tip(this.g.isT?"\uC624\uB978\uCABD(\uB3D9\uCABD) \uACE8\uB300\uC5D0 \uB123\uC73C\uBA74 \uB4DD\uC810\uC785\uB2C8\uB2E4. \uACF5\uC5D0 \uB2E4\uAC00\uAC00 \uCC28\uAE30 \uB2E8\uCD94\uB97C \uB204\uB985\uB2C8\uB2E4":"\uB3D9\uCABD \uACE8\uB300\uC5D0 \uB123\uC73C\uBA74 \uB4DD\uC810\uC785\uB2C8\uB2E4. \uACF5\uC5D0 \uB2FF\uC73C\uBA74 \uB4DC\uB9AC\uBE14, \uD074\uB9AD\uC774\uB098 F \uB85C \uCC39\uB2C8\uB2E4",6);for(let i of this.P)i.cd=1.2}!t&&this.on&&(this.sc=[0,0]),this.on=t,this.txt=e,this.el.hidden=!t,this.el.textContent=e,document.querySelector("#hud").classList.toggle("mt",t)}}show(t){for(let e of this.P)e.b.show(t);t||(this.el.hidden=!0,document.querySelector("#hud").classList.remove("mt")),this.txt=null}}});var YE=hf(()=>{ei();Sd();wd();or();Qd();Nd();Fd();Pd();Od();Gd();kd();Vd();Kd();$d();nf();rA();var wt=s=>document.querySelector(s),sf="foreon-walk-1",ra=s=>new Promise(t=>setTimeout(t,s)),oA={get(){try{return JSON.parse(localStorage.getItem(sf))||{}}catch{return{}}},set(s){try{localStorage.setItem(sf,JSON.stringify(s))}catch{}}},cA=new URLSearchParams(location.search),bt={found:[],ch:"Female_Adult_05",view:3,q:"auto",sens:1,vol:.8,mute:!1,north:!1,fps:!1,calm:!1,sec:0,...oA.get()};if(cA.get("fresh")){bt.found=[];for(let s of["nut","qs","qd","roof","qt"])delete bt[s]}function KE(){let s=matchMedia("(pointer:coarse)").matches,t="";try{let e=document.createElement("canvas").getContext("webgl2"),i=e.getExtension("WEBGL_debug_renderer_info");t=e.getParameter(i?i.UNMASKED_RENDERER_WEBGL:e.RENDERER)||"",e.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return s?/Adreno \(TM\) (7[3-9]|8)|Apple (A1[6-9]|M\d)|Immortalis|Xclipse 9[2-9]/.test(t)?"mid":"low":/RTX|Radeon RX|GTX 1[06-9]|Arc.*A[57]|Apple M\d/i.test(t)?"high":/SwiftShader|llvmpipe|Basic Render/i.test(t)?"low":"mid"}var lA=class{async boot(){let t=$o[cA.get("q")]?cA.get("q"):bt.q!=="auto"&&$o[bt.q]?bt.q:KE();this.qn=t;let e=wt("#cv"),i=this.E=new jo(e,"./",t),n=0,r=19,a=()=>{wt("#lp").style.width=Math.min(96,++n/r*100)+"%"};this.resize(),addEventListener("resize",()=>this.resize()),this.J=await fetch("assets/game.json").then(h=>h.json()),e.addEventListener("webglcontextlost",h=>{h.preventDefault(),wt("#load").classList.remove("off"),wt("#ls").textContent="\uADF8\uB798\uD53D \uC7A5\uCE58 \uC5F0\uACB0\uC774 \uB04A\uACA8 \uB2E4\uC2DC \uBD88\uB7EC\uC635\uB2C8\uB2E4",setTimeout(()=>location.reload(),1200)});let o=this.W=await ec.load(i,a);i.sun.set(...o.J.sun);let[l,c,A]=await Promise.all([ic.load(i,o,a),sc.load(i,a),rc.load(i,a)]);this.G=l,this.K=A,wt("#ls").textContent="\uD558\uB298\uACFC \uADF8\uB9BC\uC790\uB97C \uADF8\uB9AC\uB294 \uC911",await ra(20),this.sky=new tc(i),this.sky.bake(),this.water=new nc(i,o.J.ex),this.tramp=o.J.ex.tramp,this.phys=new ac(o,l,this.J),this.snd=new uc(this),this.snd.vol=bt.vol,this.snd.on=!bt.mute,i.pre.push(()=>{o.tick(i),this.water.tick(i),l.gc(i.shc||i.U.uCam.value),l.tick(i)}),i.onEnv=h=>{o.env(h),l.env(h);for(let u of A.list)h?(u.ev=u.m.visible,u.m.visible=!1):u.m.visible=u.ev;if(this.life)for(let u of this.life.C)h?(u.ev=u.m.visible,u.m.visible=!1):u.m.visible=u.ev},this.light(),this.pl=new lc(this,bt.ch),this.pl.view=bt.view,this.home(),this.life=new hc(this),await this.life.cars(),this.balls=new Ic(this,[[0,-114.5,45],[0,8.5,1.5],[0,60,-52],[0,-258,70],[0,214,106],[0,30,262],[0,-92,-298],[2,-5,214],[2,352,140],[2,-250,82],[1,211,423],[1,214,419]]),this.balls.match=new Ec(this,this.balls,(h,u)=>A.make(h,u)),this.onHoop=()=>{this.hoops=(this.hoops||0)+1,this.snd.goal(!0),this.tip(`\uACE8\uC778 \xB7 ${this.hoops}\uAC1C\uC9F8`,2.5)},this.map=new mc(this),this.quest=new pc(this,bt),this.balls.match.g.onGoal=()=>this.quest.goal(),this.inp=new oc(e),this.inp.sens=bt.sens,this.ui(),this.map.load(),matchMedia("(pointer:coarse)").matches&&this.touch(),this.hot(),this.mode="title",wt("#ls").textContent="\uD654\uBA74\uC744 \uC900\uBE44\uD558\uB294 \uC911",this.orbit=0,this.titleCam(0),i.shc=null;for(let h of[i.scene,i.bg])try{await Promise.race([i.gl.compileAsync(h,i.cam),ra(9e3)])}catch{}l.last=null,i.render(0),i.envStep(new L(-2,this.pl.p[1]+6,4),!0),i.render(0),await ra(30),this.warm(),wt("#lp").style.width="100%",wt("#title").hidden=!1,wt("#load").classList.add("off"),setTimeout(()=>wt("#load").hidden=!0,700),this.last=performance.now(),this.ft=[],this.raf=requestAnimationFrame(h=>this.loop(h))}warm(){let{E:t}=this,e=[];t.scene.traverse(o=>{(o.isMesh||o.isPoints)&&(e.push([o,o.visible,o.frustumCulled]),o.visible=!0,o.frustumCulled=!1)});let i=t.w,n=t.h,r=t.rw,a=t.rh;t.gl.setRenderTarget(t.post.rt.ldr),t.gl.setScissor(0,0,2,2),t.gl.render(t.scene,t.cam),t.gl.setRenderTarget(null);for(let[o,l,c]of e)o.visible=l,o.frustumCulled=c;for(let o=0;o<3;o++)t.render(0)}light(){let t=this.E.U.uAO.value.image,e=t.width>>3,i=t.height>>3,n=document.createElement("canvas");n.width=e,n.height=i;let r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0,e,i),this.lm={w:e,h:i,d:r.getImageData(0,0,e,i).data},this.ex=.84}expo(t){let e=this.lm,i=this.E.U.uAOb.value,n=this.E.cam.position,r=this.pl,a=-Math.sin(r.cy)*9,o=-Math.cos(r.cy)*9,l=0;for(let A of[0,1,2]){let h=Math.max(0,Math.min(e.w-1,(n.x+a*A-i.x)*i.z*e.w|0)),u=Math.max(0,Math.min(e.h-1,(n.z+o*A-i.y)*i.w*e.h|0));l+=e.d[(u*e.w+h)*4+1]/765}!r.in&&n.y-this.W.h(n.x,n.z)>14&&(l=1);let c=r.in?.98:.82+.36*Math.max(0,1-l*1.6);this.ex+=(c-this.ex)*Math.min(1,t*1.6),this.E.post.fx.exp.value=this.ex}resize(){let t=Math.min(devicePixelRatio||1,this.qn==="ultra"?2:this.qn==="high"?1.5:this.qn==="mid"?1.25:1.4),e=innerWidth,i=innerHeight,n=Math.sqrt(Math.min(1,{ultra:84e5,high:38e5,mid:21e5,low:115e4}[this.qn]/(e*i*t*t)));this.px=t*n,this.dyn??=1,this.E.size(e,i,this.px*this.dyn)}hot(){let t=window.claude?.hot;if(!t)return;t.snapshot?.(()=>{let i=this.pl;return this.mode==="title"?{}:{p:(i.seat?i.back:i.p).slice(),cy:i.cy,cp:i.cp,in:!!i.in,aim:this.aim||null}});let e=i=>{this.mode!=="title"&&this.mode||!Array.isArray(i?.p)||!i.p.every(Number.isFinite)||(this.pl.in=!!i.in,this.pl.place(i.p[0],i.p[2],i.cy||0,i.p[1]),this.pl.cp=i.cp||0,this.aim=i.aim)};t.ready?t.ready(e):e(t.data)}home(){this.pl.in=!1,this.pl.place(.4,7.2,.42),this.pl.cp=-.02}touch(){this.isT||(this.isT=!0,document.body.classList.add("touch"),this.inp.touch=!0,this.tip?.("\uC67C\uCABD \uD654\uBA74\uC744 \uB04C\uBA74 \uC774\uB3D9, \uC624\uB978\uCABD \uD654\uBA74\uC744 \uB04C\uBA74 \uB458\uB7EC\uBD05\uB2C8\uB2E4",6))}save(){bt.view=this.pl.view,bt.sec=Math.round(bt.sec),oA.set(bt),wt("#bv").textContent=this.pl.view===3?"1\uC778\uCE6D":"3\uC778\uCE6D"}ui(){let t=h=>{bt.ch=h;for(let u of document.querySelectorAll("[data-ch]"))u.setAttribute("aria-checked",u.dataset.ch===h);this.pl.name!==h&&(this.pl.set(h),this.pl.b.p=this.pl.p.slice(),this.pl.b.yaw=this.pl.yaw,this.pl.b.update(0))};for(let h of document.querySelectorAll("[data-ch]"))h.onclick=()=>{t(h.dataset.ch),this.save()};t(bt.ch),wt("#go").onclick=()=>this.start(),wt("#mini").onclick=()=>this.open("map"),wt("#mx").onclick=()=>this.play(),wt("#rs").onclick=()=>this.play(),wt("#bo").onclick=()=>this.open("set"),wt("#bv").onclick=()=>{this.pl.view=this.pl.view===3?1:3,this.save(),this.focus()},wt("#bs").onclick=()=>{bt.mute=!bt.mute,this.snd.mute(bt.mute),wt("#bs").classList.toggle("off",bt.mute),this.save(),this.focus()},wt("#bs").classList.toggle("off",bt.mute);let e=wt("#tj"),i=(h,u,d)=>{for(let f of["touchend","touchcancel"])h.addEventListener(f,d);h.addEventListener("touchstart",f=>{f.preventDefault(),u()},{passive:!1})};i(e,()=>{this.inp.tj=this.inp.th=!0},()=>{this.inp.th=!1}),i(wt("#tq"),()=>{this.inp.tq=!0},()=>{this.inp.tq=!1}),i(wt("#tk"),()=>{this.inp.mk=!0},()=>{}),wt("#act").addEventListener("touchstart",h=>{h.preventDefault(),this.inp.ta=!0},{passive:!1});let n=wt("#oq");n.value=bt.q,n.onchange=()=>{bt.q=n.value,this.save(),location.reload()};let r=wt("#om");r.value=bt.sens,r.oninput=()=>{bt.sens=this.inp.sens=+r.value,this.save()};let a=wt("#ov");a.value=bt.vol,a.oninput=()=>{bt.vol=this.snd.vol=+a.value,this.snd.mute(bt.mute),this.save()};let o=wt("#on");o.value=bt.north?"1":"",o.onchange=()=>{bt.north=!!o.value,this.save()};let l=wt("#oc");l.checked=bt.calm,l.onchange=()=>{bt.calm=l.checked,this.quest.calm(bt.calm),this.save()};for(let h of document.querySelectorAll("[data-tab]"))h.onclick=()=>this.map.setTab(h.dataset.tab);let c=wt("#os");c.checked=bt.fps,wt("#fps").hidden=!bt.fps,c.onchange=()=>{bt.fps=c.checked,wt("#fps").hidden=!bt.fps,this.save()};let A=wt("#hr");A.onclick=()=>{if(!A.dataset.ok){A.dataset.ok=1,A.textContent="\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uAE30\uB85D\uC744 \uC9C0\uC6C1\uB2C8\uB2E4",setTimeout(()=>{delete A.dataset.ok,A.textContent="\uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uD558\uAE30"},4e3);return}for(let h of["nut","qs","qd","roof","qt","ft"])delete bt[h];bt.found=[],bt.sec=0,oA.set(bt),location.reload()},wt("#hm").onclick=()=>{this.go(()=>this.home()),this.play()},wt("#cr").onclick=async()=>{let h=wt("#crt");h.hidden=!h.hidden,h.textContent||(h.textContent=await fetch("CREDITS.txt").then(u=>u.text()).catch(()=>""))},this.inp.onUnlock=()=>{this.mode==="play"&&!this.busy&&this.open("set")},this.inp.onTouch=()=>this.touch(),document.addEventListener("visibilitychange",()=>{document.hidden?(this.save(),this.snd.c?.suspend()):this.mode!=="title"&&this.snd.c?.resume()}),addEventListener("keydown",h=>{h.code==="Escape"?this.mode==="play"&&!this.inp.lock?this.open("set"):(this.mode==="map"||this.mode==="set")&&(h.preventDefault(),this.play()):(h.code==="KeyM"||h.code==="Tab")&&this.mode==="map"?(h.preventDefault(),this.play()):h.code==="Enter"&&this.mode==="title"&&document.activeElement?.tagName!=="BUTTON"&&this.start()}),this.save()}focus(){this.inp.el.focus({preventScroll:!0})}start(){wt("#title").hidden=!0,this.snd.start(),this.E.shc=new L(...this.pl.p),this.pl.b.show(!0),this.play(!0),this.isT||this.tip("\uB9C8\uC6B0\uC2A4\uB85C \uB458\uB7EC\uBCF4\uACE0 W A S D \uB85C \uC6C0\uC9C1\uC785\uB2C8\uB2E4. Shift \uB97C \uB204\uB974\uBA74 \uB354 \uBE68\uB9AC \uB2EC\uB9BD\uB2C8\uB2E4",8)}lockm(){if(!this.isT)try{this.inp.el.requestPointerLock?.()?.catch?.(()=>{})}catch{}}play(){for(let t of["#map","#set","#title"])wt(t).hidden=!0;wt("#hud").hidden=!1,this.mode="play",this.inp.set(!0),this.focus(),this.lockm(),this.snd.start(),this.map.dirty=!0}open(t){this.mode=t,this.inp.set(!1),wt("#"+t).hidden=!1,wt("#act").classList.remove("on"),t==="map"?this.map.open():wt("#rs").focus(),this.save()}tip(t,e=4){let i=wt("#tip");i.textContent=t,i.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>i.classList.remove("on"),e*1e3)}banner(t,e,i,n=6){let r=wt("#ban");r.children[0].textContent=t,r.children[1].textContent=e,r.children[2].textContent=i,r.classList.add("on"),clearTimeout(this.bt),this.bt=setTimeout(()=>r.classList.remove("on"),n*1e3)}landed(t){this.quest?.landed(t)}top(){performance.now()-(this.tp||0)>9e3&&(this.tp=performance.now(),this.tip("\uC5EC\uAE30\uAC00 \uAC00\uC7A5 \uB192\uC740 \uACF3\uC785\uB2C8\uB2E4. Q \uB97C \uB204\uB974\uBA74 \uBE68\uB9AC \uB0B4\uB824\uAC11\uB2C8\uB2E4",3))}edge(){let t=performance.now();t-(this.et||0)>6e3&&(this.et=t,this.tip("\uC5EC\uAE30\uBD80\uD130\uB294 \uB2E8\uC9C0 \uBC14\uAE65\uC785\uB2C8\uB2E4",3))}async go(t){if(this.busy)return;this.busy=!0,wt("#fade").classList.add("on"),await ra(300),t();let{E:e,pl:i}=this;i.cd=i.dist,i.sy=i.p[1],e.envAt=null,e.envF=-1,this.G.last=null,i.camera(0,e.cam),e.envStep(this.envPos(),!0),e.render(0),e.render(0),await ra(120),wt("#fade").classList.remove("on"),this.busy=!1}envPos(){let t=this.pl.p;return new L(t[0],t[1]+(this.pl.in?1.8:5),t[2])}spots(){let{pl:t,J:e}=this,i=t.p,n=performance.now()<(this.bq||0),r=null,a=1e9;for(let p of e.spots){let g=Math.hypot(i[0]-p.x,i[2]+p.y),E=i[1]-this.W.h(i[0],i[2])<14,y=p.id==="sky"?t.in:p.id==="bridge"?i[1]-this.W.h(i[0],i[2])>2&&E:!t.in&&E;if(!bt.found.includes(p.id)){if(g<p.r&&y&&!n){this.bq=performance.now()+3800,bt.found.push(p.id),this.map.dirty=!0;let x=bt.found.length===e.spots.length;this.snd.chime(x),this.banner(`\uC0C8\uB85C \uCC3E\uC740 \uACF3 ${bt.found.length} / ${e.spots.length}`,p.n,p.t,7),this.aim===p.id&&(this.aim=null),x&&setTimeout(()=>this.banner("\uBAA8\uB450 \uCC3E\uC558\uC2B5\uB2C8\uB2E4",`\uD3EC\uB808\uC628 ${e.spots.length}\uACF3`,`\uAC78\uB9B0 \uC2DC\uAC04 ${Math.floor(bt.sec/60)}\uBD84 ${Math.floor(bt.sec%60)}\uCD08. \uC9C0\uB3C4\uC5D0\uC11C \uAC00 \uBCF8 \uACF3\uC744 \uB20C\uB7EC \uBC14\uB85C \uC774\uB3D9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`,14),7500),this.save();return}g<a&&(a=g,r=p)}}let o=wt("#goal"),l=!this.aim&&this.quest?.goalOf();if(l){this.tgt=null;let p=l.x-i[0],g=l.z-i[2],E=Math.atan2(-p,-g)-t.cy;o.style.display="",o.firstElementChild.style.transform=`rotate(${(-E*180/Math.PI).toFixed(0)}deg)`,o.lastElementChild.textContent=`${l.t} \xB7 ${Math.hypot(p,g).toFixed(0)}m`;return}let c=this.aim?e.spots.find(p=>p.id===this.aim):r;if(this.tgt=c,!c){o.style.display="none";return}let A=c.x,h=c.y;if(c.id==="sky"&&!t.in){let p=this.W.J.ex.lounge.door;A=p[0],h=-p[1]}let u=A-i[0],d=-h-i[2],f=Math.atan2(-u,-d)-t.cy;o.style.display="",o.firstElementChild.style.transform=`rotate(${(-f*180/Math.PI).toFixed(0)}deg)`;let I=bt.found.includes(c.id);o.lastElementChild.textContent=`${this.aim?"\uBAA9\uD45C":"\uAC00\uAE4C\uC6B4 \uACF3"}${I?" \xB7 "+c.n:""} ${Math.hypot(u,d).toFixed(0)}m${c.id==="sky"&&!t.in?" \xB7 301\uB3D9 \uCD9C\uC785\uAD6C":""}`,this.aim&&I&&Math.hypot(u,d)<c.r&&(this.aim=null)}act(t){let{pl:e,W:i}=this,n=e.p,r=i.J.ex.lounge,a=null,o=null;if(e.seat)a="\uC77C\uC5B4\uB098\uAE30",o=()=>e.stand();else if(!e.in&&Math.hypot(n[0]-r.door[0],n[2]-r.door[1])<4.2)a="\uC5D8\uB9AC\uBCA0\uC774\uD130\uB85C 35\uCE35 \uC2A4\uCE74\uC774 \uB77C\uC6B4\uC9C0 \uC62C\uB77C\uAC00\uAE30",o=()=>{this.snd.ding(),this.go(()=>{e.in=!0,e.place(r.x,r.z,0,r.y),e.cy=Math.PI,e.yaw=0})};else if(e.in&&Math.hypot(n[0]-r.x,n[2]-r.z)<3.4)a="1\uCE35\uC73C\uB85C \uB0B4\uB824\uAC00\uAE30",o=()=>{this.snd.ding(),this.go(()=>{e.in=!1,e.place(r.door[0],r.door[1]-1.5,0)})};else if(this.quest&&!e.in&&(a=this.quest.near(n)))o=a.f,a=a.t;else{let c=1.35;for(let A of i.J.ex.seat){if(A.used||Math.abs(A[2]-n[1])>.6)continue;let h=Math.hypot(A[0]-n[0],-A[1]-n[2]);h<c&&(c=h,a="\uC549\uAE30",o=()=>e.sit({x:A[0],y:A[2],z:-A[1],a:A[3],k:A[4]}))}}let l=wt("#act");a!==this.at&&(this.at=a,l.classList.toggle("on",!!a),a&&(l.lastElementChild.textContent=a)),t&&o&&!this.busy&&o()}titleCam(t){this.orbit+=t*.035;let e=.9+Math.sin(this.orbit)*.5,i=[-2,this.W.h(-2,-6)+2.2,-3],n=25,r=i[0]+Math.sin(e)*n,a=i[2]+Math.cos(e)*n,o=this.E.cam;o.position.set(r,i[1]+2.6,a),o.fov=52,o.updateProjectionMatrix(),o.lookAt(i[0]-Math.cos(e)*5,i[1]+2.4,i[2]+Math.sin(e)*5),o.updateMatrixWorld(!0)}loop(t){this.raf=requestAnimationFrame(i=>this.loop(i));let e=Math.min(.1,(t-this.last)/1e3);e<=0||(this.last=t,this.perf(e),this.step(e))}step(t){let{E:e,pl:i,inp:n}=this;if(t=Math.min(t,.05),!(this.mode==="map"&&(this.map.tick(),this.skip=!this.skip))){if(this.mode==="title")this.titleCam(t),this.pl.b.update(t),this.life.update(t);else if(this.mode==="play"){bt.sec+=t;let r=n.read(t);if(r.map){this.open("map");return}i.update(t,this.busy?{...r,m:0,jump:!1,jh:!1}:r),r.kick&&!this.busy&&this.balls.kick(),this.balls.update(t),this.quest.update(t),this.act(r.act);let a=!i.gr&&i.p[1]-this.W.h(i.p[0],i.p[2])>7;if(a!==this.fl&&(this.fl=a,wt("#hud").classList.toggle("fly",a),a&&!bt.ft&&!this.isT&&(bt.ft=1,this.tip("\uACF5\uC911\uC5D0\uC11C\uB3C4 W A S D \uB85C \uC6C0\uC9C1\uC785\uB2C8\uB2E4. \uAC00\uB9CC\uD788 \uB450\uBA74 \uCC9C\uCC9C\uD788 \uB0B4\uB824\uAC00\uACE0, Q \uB97C \uB204\uB974\uBA74 \uBE68\uB9AC \uB0B4\uB824\uAC11\uB2C8\uB2E4",7))),this.life.update(t),i.camera(t,e.cam),e.shc.set(...i.p),e.U.uPl.value.set(i.p[0],i.p[1]+1.2,i.p[2],i.view===3?1:0),this.snd.tick(t),(this.su=(this.su||0)+t)>.1&&(this.su=0,this.spots(),this.map.mini(),(this.sv=(this.sv||0)+1)%100===0&&this.save()),this.isT){let o=n.st,l=wt("#stick");l.style.display=o?"block":"none",o&&(l.style.left=o.x+"px",l.style.top=o.y+"px",l.firstElementChild.style.transform=`translate(${n.mv[0]*44}px,${n.mv[1]*44}px)`,l.classList.toggle("run",Math.hypot(...n.mv)>1.18))}}else this.mode==="set"&&(i.b.update(t*.5),this.life.update(t*0));this.sky.tick(t),this.expo(this.mode==="play"?t:.001),e.envP=this.mode==="title"?null:this.envPos(),e.render(t)}}perf(t){let e=this.ft;if(e.push(t),e.length<45)return;let i=e.slice().sort((l,c)=>l-c),n=i[22],r=i[41];if(e.length=0,bt.fps&&(wt("#fps").textContent=`${(1/n).toFixed(0)} fps \xB7 ${this.qn} \xB7 ${this.E.rw}\xD7${this.E.rh}`),this.mode!=="play"&&this.mode!=="title")return;let a=this.isT?1/27:1/42,o=this.dyn;n>a?o=Math.max(.5,o*.88):n<1/56&&this.up>5&&(o=Math.min(1,o*1.06),this.up=0),this.up=n<1/56?(this.up||0)+1:0,Math.abs(o-this.dyn)>.01&&(this.dyn=o,this.resize(),this.G.last=null),this.md=n,this.p9=r}},rf=window.G0=new lA;rf.S=bt;window.__ready=rf.boot().catch(s=>{throw console.error(s),wt("#load").hidden=!1,wt("#load").classList.remove("off"),wt("#ls").textContent="\uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: "+(s.message||s),s})});export default YE();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
