
(()=>{

const canvas=document.getElementById('vl-glass-canvas'),art=document.getElementById('vl-glass-poster');
const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(gl)art.decode().then(start).catch(()=>{canvas.style.opacity=0});
function start(){
  const hero=canvas.closest('.hero');
  let visible=true, lost=false;
  function shader(kind,id){const s=gl.createShader(kind);gl.shaderSource(s,document.getElementById(id).textContent);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
  const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,'vl-glass-vert'));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,'vl-glass-frag'));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Shader link');gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const pos=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art);
  const size=gl.getUniformLocation(program,'size'),phase=gl.getUniformLocation(program,'phase'),pointer=gl.getUniformLocation(program,'pointer');
  let x=0,y=0,tx=0,ty=0,prev=0,time=0,frame=0;
  function draw(){gl.uniform2f(size,canvas.width,canvas.height);gl.uniform2f(pointer,x,y);gl.uniform1f(phase,time*Math.PI/6);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  function animate(now){const dt=prev?Math.min(.065,(now-prev)/1000):0;prev=now;time=(time+dt)%12;const ease=1-Math.exp(-5*dt);x+=(tx-x)*ease;y+=(ty-y)*ease;draw();frame=requestAnimationFrame(animate)}
  function restart(){cancelAnimationFrame(frame);prev=0;if(lost)return;if(reduced.matches){x=y=time=0;draw()}else if(visible && !document.hidden){frame=requestAnimationFrame(animate)}}
  function resize(){const {width:innerWidth,height:innerHeight}=canvas.parentElement.getBoundingClientRect();const d=Math.min(devicePixelRatio,1.65,2350/Math.max(innerWidth,innerHeight));canvas.width=Math.max(1,Math.round(innerWidth*d));canvas.height=Math.max(1,Math.round(innerHeight*d));gl.viewport(0,0,canvas.width,canvas.height);draw()}
  function aim(a,b){tx=Math.max(-1,Math.min(1,a*2-1));ty=Math.max(-1,Math.min(1,b*2-1))}
  function move(e){const box=hero.getBoundingClientRect();aim((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height)}
  function release(){tx=ty=0}
  hero.addEventListener('pointermove',move,{passive:true});hero.addEventListener('pointerdown',move,{passive:true});hero.addEventListener('pointercancel',release);hero.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')release()});hero.addEventListener('pointerleave',release);
  canvas.addEventListener('webglcontextlost',()=>{lost=true;cancelAnimationFrame(frame);canvas.style.opacity=0});
  new ResizeObserver(resize).observe(canvas.parentElement);new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart()}).observe(hero);document.addEventListener('visibilitychange',restart);reduced.addEventListener('change',restart);resize();canvas.style.opacity=1;restart()
}

})();
