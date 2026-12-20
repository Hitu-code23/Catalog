/* Velorien hero silk: a real-time WebGL silk sheet in Velorien purple.
   Light sweeps across the folds, the fabric lifts under the cursor,
   it pauses off-screen and stays still for reduced-motion users. */
(() => {
  const canvas = document.querySelector('.vh-silk');
  if (!canvas) return;
  const stage = canvas.parentElement;
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false, powerPreference: 'low-power' });
  if (!gl) { canvas.remove(); return; }

  const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uPtr;      // pointer in silk space (xy) + strength (z)
uniform float uMobile;
uniform vec4 uK;        // tuning: zoom, normal strength, sheen, spec
uniform float uRtl;     // 1.0 when the headline sits on the right (Arabic)

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

// height of the silk sheet: broad rolling waves plus a few sharp creases, domain-warped so they drift and twist
float silk(vec2 p, float t){
  vec2 q = p;
  q += 0.42 * vec2(sin(p.y * 0.80 + t * 0.33), sin(p.x * 0.55 - t * 0.26));
  q += 0.22 * vec2(sin(q.y * 1.70 - t * 0.41 + 1.0), sin(q.x * 1.30 + t * 0.31));
  float h = 0.0;
  h += 0.52 * sin(q.x * 1.35 + t * 0.42);
  h += 0.26 * sin(q.x * 2.80 + q.y * 0.70 - t * 0.58 + 1.3);
  float c1 = 1.0 - abs(sin(q.x * 0.95 + q.y * 0.22 - t * 0.27 + 0.7));
  float c2 = 1.0 - abs(sin(q.x * 1.85 - q.y * 0.35 + t * 0.36 + 2.2));
  h += 0.34 * c1 * c1 * c1 + 0.16 * c2 * c2 * c2 * c2;
  h += 0.07 * sin(q.x * 6.2 - q.y * 1.4 + t * 0.85);
  vec2 d = p - uPtr.xy;
  float r2 = dot(d, d);
  h += uPtr.z * (0.40 * exp(-r2 * 2.4) + 0.05 * sin(sqrt(r2) * 10.0 - t * 4.0) * exp(-r2 * 1.5));
  return h;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * uK.x;
  float a = -0.62;                                  // folds run on a diagonal
  p = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
  float t = uTime * 0.72;

  float e = 0.012;
  float h  = silk(p, t);
  float hx = silk(p + vec2(e, 0.0), t);
  float hy = silk(p + vec2(0.0, e), t);
  vec3 n = normalize(vec3(-(hx - h) / e * uK.y, -(hy - h) / e * uK.y, 1.0));

  // a key light that slowly sweeps across the folds, plus a cool rim from below
  vec3 L  = normalize(vec3(-0.55 + 0.45 * sin(t * 0.09), 0.62 + 0.18 * cos(t * 0.07), 0.62));
  vec3 L2 = normalize(vec3(0.7, -0.5, 0.45));
  vec3 H  = normalize(L + vec3(0.0, 0.0, 1.0));
  float nh = max(dot(n, H), 0.0);
  float diff  = max(dot(n, L), 0.0);
  float spec  = pow(nh, 160.0);          // tight glint on the crests
  float sheen = pow(nh, 14.0);           // wide satin sheen
  float rim   = pow(max(dot(n, L2), 0.0), 3.0);
  float fres  = pow(1.0 - n.z, 1.6);

  vec3 ink    = vec3(0.016, 0.012, 0.030);
  vec3 plum   = vec3(0.105, 0.055, 0.250);
  vec3 violet = vec3(0.415, 0.270, 0.910);  // #6a45e8
  vec3 lilac  = vec3(0.800, 0.720, 1.000);

  vec3 col = mix(ink, plum, pow(smoothstep(0.0, 1.0, diff), 1.6));
  // a soft colour shift across the satin, indigo to orchid, like real silk
  vec3 iri = mix(vec3(0.33, 0.26, 1.0), vec3(0.74, 0.34, 0.98), 0.5 + 0.5 * sin(n.x * 3.2 + n.y * 2.1 + t * 0.23));
  col += mix(violet, iri, 0.55) * sheen * uK.z;
  col += lilac * spec * uK.w;
  col += vec3(0.30, 0.18, 0.62) * rim * 0.22;
  col += plum * fres * 0.9;
  col *= 0.42 + 0.58 * smoothstep(-1.1, 1.0, h);   // deep valleys fall into shadow

  // keep the headline side calm and dark, let the folds glow on the right
  float sx = mix(uv.x, 1.0 - uv.x, uRtl);
  float side = smoothstep(0.0, 0.85, sx + (uMobile > 0.5 ? 0.35 : 0.0));
  col *= mix(0.42, 1.0, side);
  col *= smoothstep(1.35, 0.25, length((vec2(sx, uv.y) - vec2(0.62, 0.52)) * vec2(1.0, 1.25)));

  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 91.0) - 0.5) * 0.028;   // film grain
  gl_FragColor = vec4(pow(max(col, 0.0), vec3(0.92)), 1.0);
}`;

  function shader(type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (err) { canvas.remove(); return; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(prog, n);
  const uRes = U('uRes'), uTime = U('uTime'), uPtr = U('uPtr'), uMobile = U('uMobile'), uK = U('uK'), uRtl = U('uRtl');
  const rtl = getComputedStyle(stage).direction === 'rtl' ? 1 : 0;

  const tune = { zoom: 3.1, zoomMobile: 2.4, normal: 0.58, sheen: 1.25, spec: 1.6 };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let mobile = false, w = 0, h = 0;
  function resize() {
    const r = canvas.getBoundingClientRect();
    mobile = r.width < 700;
    const scale = Math.min(window.devicePixelRatio || 1, 2) * (mobile ? 0.55 : 0.75);
    const nw = Math.max(1, Math.round(r.width * scale)), nh = Math.max(1, Math.round(r.height * scale));
    if (nw !== w || nh !== h) { w = canvas.width = nw; h = canvas.height = nh; gl.viewport(0, 0, w, h); }
  }

  // pointer, eased; mapped into the same rotated silk space as the shader
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };
  function toSilk(cx, cy) {
    const r = canvas.getBoundingClientRect();
    const u = (cx - r.left) / r.width, v = 1 - (cy - r.top) / r.height;
    const k = mobile ? tune.zoomMobile : tune.zoom, a = -0.62;
    const x = (u - 0.5) * (r.width / r.height) * k, y = (v - 0.5) * k;
    return [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y];
  }
  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    [ptr.tx, ptr.ty] = toSilk(e.clientX, e.clientY); ptr.ts = 1;
  }, { passive: true });
  stage.addEventListener('pointerleave', () => { ptr.ts = 0; });

  let t = 14, last = 0, raf = 0, visible = true, shown = false;
  function draw(time) {
    gl.uniform2f(uRes, w, h);
    gl.uniform1f(uTime, time);
    gl.uniform3f(uPtr, ptr.x, ptr.y, ptr.s);
    gl.uniform1f(uMobile, mobile ? 1 : 0);
    gl.uniform1f(uRtl, rtl);
    gl.uniform4f(uK, mobile ? tune.zoomMobile : tune.zoom, tune.normal, tune.sheen, tune.spec);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!shown) { shown = true; canvas.classList.add('is-on'); }
  }
  function frame(now) {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
    t += dt;
    const k = 1 - Math.pow(0.0025, dt);
    ptr.x += (ptr.tx - ptr.x) * k; ptr.y += (ptr.ty - ptr.y) * k; ptr.s += (ptr.ts - ptr.s) * (1 - Math.pow(0.02, dt));
    draw(t);
    if (visible && !document.hidden && !reduce.matches && !held()) raf = requestAnimationFrame(frame);
  }
  // no GPU (software WebGL) or the opening intro still covering the hero: draw one still frame, don't animate
  const soft = (() => { try { const e = gl.getExtension('WEBGL_debug_renderer_info'); return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '')); } catch (e) { return false; } })();
  const root = document.documentElement;
  const held = () => soft || root.classList.contains('vl-intro-on');
  function start() { if (held()) { if (!shown) still(); return; } if (!raf && visible && !document.hidden && !reduce.matches) { last = 0; raf = requestAnimationFrame(frame); } }
  function still() { resize(); draw(t); }

  resize();
  if (reduce.matches) still(); else start();
  new ResizeObserver(() => { resize(); if (reduce.matches || !raf) draw(t); }).observe(canvas);
  if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => { visible = en.isIntersecting; start(); }).observe(stage);
  document.addEventListener('visibilitychange', start);
  if (!soft && root.classList.contains('vl-intro-on')) new MutationObserver((m, o) => { if (!root.classList.contains('vl-intro-on')) { o.disconnect(); start(); } }).observe(root, { attributes: true, attributeFilter: ['class'] });
  if (reduce.addEventListener) reduce.addEventListener('change', () => (reduce.matches ? still() : start()));
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; canvas.classList.remove('is-on'); });
  window.VelorienSilk = { tune, draw: (time, px, py, ps) => { resize(); if (px !== undefined) { ptr.x = px; ptr.y = py; ptr.s = ps; } draw(time); } };
})();
