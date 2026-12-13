'use strict';
/* gl.js — WebGL2 바닥층: 프로그램, 렌더 타깃, 후처리(블룸·색수차·비네트·그레인). 외부 라이브러리 없음. */
const GLX = (() => {
  let gl = null;
  const info = { float: false, msaa: 0 };

  function init(canvas) {
    gl = canvas.getContext('webgl2', {
      antialias: false, alpha: false, depth: false, stencil: false,
      powerPreference: 'high-performance', preserveDrawingBuffer: false,
    });
    if (!gl) throw new Error('이 브라우저는 WebGL2를 지원하지 않습니다.');
    info.float = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
    gl.getExtension('OES_texture_float_linear');
    return gl;
  }

  function shader(type, src, name) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s);
      const lines = src.split('\n').map((l, i) => (i + 1) + ': ' + l).join('\n');
      throw new Error('셰이더 컴파일 실패 [' + name + ']\n' + log + '\n' + lines);
    }
    return s;
  }

  function program(vs, fs, name) {
    const p = gl.createProgram();
    gl.attachShader(p, shader(gl.VERTEX_SHADER, vs, name + '.vs'));
    gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs, name + '.fs'));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('셰이더 링크 실패 [' + name + ']\n' + gl.getProgramInfoLog(p));
    const cache = {};
    const u = (n) => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(p, n)));
    return {
      p, u,
      use() { gl.useProgram(p); return this; },
      f(n, a, b, c, d) {
        const l = u(n); if (l === null) return this;
        if (d !== undefined) gl.uniform4f(l, a, b, c, d);
        else if (c !== undefined) gl.uniform3f(l, a, b, c);
        else if (b !== undefined) gl.uniform2f(l, a, b);
        else gl.uniform1f(l, a);
        return this;
      },
      i(n, v) { const l = u(n); if (l !== null) gl.uniform1i(l, v); return this; },
      m4(n, m) { const l = u(n); if (l !== null) gl.uniformMatrix4fv(l, false, m); return this; },
      v3(n, v) { const l = u(n); if (l !== null) gl.uniform3f(l, v[0], v[1], v[2]); return this; },
      tex(n, unit, t) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); const l = u(n); if (l !== null) gl.uniform1i(l, unit); return this; },
    };
  }

  /* 렌더 타깃. o.depth: 깊이 버퍼, o.msaa: 다중 샘플 수(안 되면 0으로 내려감) */
  function target(w, h, o = {}) {
    w = Math.max(2, w | 0); h = Math.max(2, h | 0);
    const hdr = info.float && o.hdr !== false;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (hdr) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    const t = { w, h, tex, fb, draw: fb, ms: null, rbs: [] };
    let samples = o.msaa | 0;
    if (samples > 1) {
      samples = Math.min(samples, gl.getParameter(gl.MAX_SAMPLES));
      const ms = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, ms);
      const c = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, c);
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, hdr ? gl.RGBA16F : gl.RGBA8, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c);
      const d = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, d);
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) {
        t.ms = ms; t.draw = ms; t.rbs.push(c, d); info.msaa = samples;
      } else {
        gl.deleteFramebuffer(ms); gl.deleteRenderbuffer(c); gl.deleteRenderbuffer(d); samples = 0;
      }
    }
    if (!t.ms && o.depth) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      const d = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, d);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
      t.rbs.push(d);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return t;
  }
  function resolve(t) {
    if (!t.ms) return;
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, t.ms);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, t.fb);
    gl.blitFramebuffer(0, 0, t.w, t.h, 0, 0, t.w, t.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  function free(t) {
    if (!t) return;
    gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fb);
    if (t.ms) gl.deleteFramebuffer(t.ms);
    t.rbs.forEach((r) => gl.deleteRenderbuffer(r));
  }

  /* 화면 전체 삼각형 */
  const FS_VS = `#version 300 es
  out vec2 vUv;
  void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); vUv = p; gl_Position = vec4(p*2.-1., 0., 1.); }`;
  let fsVao = null;
  function fsTri() {
    if (!fsVao) fsVao = gl.createVertexArray();
    gl.bindVertexArray(fsVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }

  /* ---------- 후처리 ---------- */
  const HASH = `
  float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }`;

  const Post = (() => {
    let pPre, pDown, pUp, pFinal;
    let bl = [];
    let W = 0, H = 0;
    const LEVELS = 5;
    function build() {
      pPre = program(FS_VS, `#version 300 es
      precision highp float; in vec2 vUv; out vec4 o;
      uniform sampler2D uT; uniform vec2 uPx; uniform float uTh;
      vec3 pre(vec3 c){ float l = max(c.r, max(c.g, c.b)); float k = max(l - uTh, 0.); k = k*k/(k + 0.35); return c * (k / max(l, 1e-4)); }
      void main(){
        vec3 c = texture(uT, vUv + uPx*vec2(-1.,-1.)).rgb + texture(uT, vUv + uPx*vec2(1.,-1.)).rgb
               + texture(uT, vUv + uPx*vec2(-1.,1.)).rgb + texture(uT, vUv + uPx*vec2(1.,1.)).rgb;
        o = vec4(pre(min(c*.25, vec3(24.))), 1.);
      }`, 'bloom-pre');
      pDown = program(FS_VS, `#version 300 es
      precision highp float; in vec2 vUv; out vec4 o;
      uniform sampler2D uT; uniform vec2 uPx;
      void main(){
        vec3 a = texture(uT, vUv).rgb * 4.;
        a += texture(uT, vUv + uPx*vec2(-1.,-1.)).rgb + texture(uT, vUv + uPx*vec2(1.,-1.)).rgb;
        a += texture(uT, vUv + uPx*vec2(-1.,1.)).rgb + texture(uT, vUv + uPx*vec2(1.,1.)).rgb;
        o = vec4(a/8., 1.);
      }`, 'bloom-down');
      pUp = program(FS_VS, `#version 300 es
      precision highp float; in vec2 vUv; out vec4 o;
      uniform sampler2D uT; uniform vec2 uPx; uniform float uK;
      void main(){
        vec3 a = texture(uT, vUv).rgb * 4.;
        a += (texture(uT, vUv + uPx*vec2(-1.,0.)).rgb + texture(uT, vUv + uPx*vec2(1.,0.)).rgb
            + texture(uT, vUv + uPx*vec2(0.,-1.)).rgb + texture(uT, vUv + uPx*vec2(0.,1.)).rgb) * 2.;
        a += texture(uT, vUv + uPx*vec2(-1.,-1.)).rgb + texture(uT, vUv + uPx*vec2(1.,-1.)).rgb
           + texture(uT, vUv + uPx*vec2(-1.,1.)).rgb + texture(uT, vUv + uPx*vec2(1.,1.)).rgb;
        o = vec4(a/16. * uK, 1.);
      }`, 'bloom-up');
      pFinal = program(FS_VS, `#version 300 es
      precision highp float; in vec2 vUv; out vec4 o;
      uniform sampler2D uScene, uBloom; uniform vec2 uRes;
      uniform float uTime, uCA, uVig, uGrain, uFreeze, uFade, uBloomK, uExp, uFlash;
      ${HASH}
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0., 1.); }
      void main(){
        vec2 c = vUv - .5; float r2 = dot(c, c);
        vec2 d = c * uCA * (0.35 + r2*3.2);
        vec3 col = vec3(texture(uScene, vUv - d).r, texture(uScene, vUv).g, texture(uScene, vUv + d).b);
        vec3 bl = vec3(texture(uBloom, vUv - d*1.5).r, texture(uBloom, vUv).g, texture(uBloom, vUv + d*1.5).b);
        col += bl * uBloomK;
        float l = dot(col, vec3(.2126, .7152, .0722));
        col = mix(col, vec3(l) * vec3(.72, .95, 1.22), uFreeze * .8);
        col = aces(col * uExp);
        col = pow(col, vec3(1./2.2));
        col *= 1. - uVig * smoothstep(.12, .62, r2);
        col += uFlash;
        col += (hash12(vUv*uRes + fract(uTime)*311.7) - .5) * uGrain;
        o = vec4(col * uFade, 1.);
      }`, 'final');
    }
    function resize(w, h) {
      W = w; H = h;
      bl.forEach(free); bl = [];
      let bw = w >> 1, bh = h >> 1;
      for (let i = 0; i < LEVELS; i++) { bl.push(target(bw, bh)); bw = Math.max(2, bw >> 1); bh = Math.max(2, bh >> 1); }
    }
    function run(scene, fx, time) {
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(false);
      // 밝은 부분만 뽑아 절반 해상도로
      gl.bindFramebuffer(gl.FRAMEBUFFER, bl[0].fb); gl.viewport(0, 0, bl[0].w, bl[0].h);
      pPre.use().tex('uT', 0, scene.tex).f('uPx', 0.5 / scene.w, 0.5 / scene.h).f('uTh', fx.threshold);
      fsTri();
      for (let i = 1; i < LEVELS; i++) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, bl[i].fb); gl.viewport(0, 0, bl[i].w, bl[i].h);
        pDown.use().tex('uT', 0, bl[i - 1].tex).f('uPx', 1 / bl[i - 1].w, 1 / bl[i - 1].h);
        fsTri();
      }
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      for (let i = LEVELS - 1; i > 0; i--) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, bl[i - 1].fb); gl.viewport(0, 0, bl[i - 1].w, bl[i - 1].h);
        pUp.use().tex('uT', 0, bl[i].tex).f('uPx', 1 / bl[i].w, 1 / bl[i].h).f('uK', 0.9);
        fsTri();
      }
      gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
      pFinal.use().tex('uScene', 0, scene.tex).tex('uBloom', 1, bl[0].tex).f('uRes', W, H)
        .f('uTime', time).f('uCA', fx.ca).f('uVig', fx.vignette).f('uGrain', fx.grain)
        .f('uFreeze', fx.freeze).f('uFade', fx.fade).f('uBloomK', fx.bloom).f('uExp', fx.exposure).f('uFlash', fx.flash);
      fsTri();
    }
    return { build, resize, run };
  })();

  return { init, program, target, resolve, free, fsTri, FS_VS, HASH, Post, info, get gl() { return gl; } };
})();
