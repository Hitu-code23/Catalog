(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  for (const holder of document.querySelectorAll('.kinetic-mark')) {
    const canvas = holder.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;
    let width, height, ratio, visible = false, frame = 0, last = 0, time = 0;
    let aimX = 0, aimY = 0, x = 0, y = 0;
    const turn = Math.PI / 2, style = holder.dataset.motion;
    const phase = style === 'signal' ? 1.2 : style === 'identity' ? .45 : 0;
    const outline = [[0,56], ...Array.from({length:49}, (_,i) => {
      const a = (i/48-1)*turn;
      return [56*Math.cos(a),56+56*Math.sin(a)];
    })];
    function path(points) {
      ctx.beginPath(); points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.closePath();
    }
    function ink(points,fill,stroke) {
      path(points);ctx.fillStyle=fill;ctx.fill();
      if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=.85;ctx.stroke();}
    }
    function draw() {
      const t=time*.46+phase,s=Math.sin(t),b=(1-Math.cos(t))*.5;
      ctx.setTransform(ratio,0,0,ratio,0,0);
      const px=width*.50,py=height*.47,sc=Math.min(width*.40,height*.41)/79;
      const bg=ctx.createRadialGradient(px,py,0,px,py,Math.max(width,height)*.69);
      bg.addColorStop(0,'#30223b');bg.addColorStop(.57,'#17111f');bg.addColorStop(1,'#0b0910');
      ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
      ctx.save();ctx.translate(px,py+76*sc);ctx.scale(1,.105);
      const glow=ctx.createRadialGradient(0,0,0,0,0,92*sc);glow.addColorStop(0,'#8e5dc45c');glow.addColorStop(1,'#61387a00');
      ctx.fillStyle=glow;ctx.fillRect(-95*sc,-95*sc,190*sc,190*sc);ctx.restore();
      const yaw=-.25+.34*s+x*.35, pitch=.13+.24*b-y*.26, roll=-.14+.19*s+x*.04;
      function project(X,Y,Z) {
        let u=X*Math.cos(yaw)+Z*Math.sin(yaw),z=-X*Math.sin(yaw)+Z*Math.cos(yaw);
        let v=Y*Math.cos(pitch)-z*Math.sin(pitch);z=Y*Math.sin(pitch)+z*Math.cos(pitch);
        const k=sc*320/(320-z);
        return [px+k*(u*Math.cos(roll)-v*Math.sin(roll)),py+k*(u*Math.sin(roll)+v*Math.cos(roll)),z];
      }
      const leaves=Array.from({length:4},(_,i)=>{
        const a=i*turn, lean=b*(style==='signal'?.47:.33);
        function point(u,v,z){
          let X=u-60-5*b,Y=v-60-4*b;
          const V=Y*Math.cos(lean)-z*Math.sin(lean),Z=Y*Math.sin(lean)+z*Math.cos(lean);
          return project(X*Math.cos(a)-V*Math.sin(a),X*Math.sin(a)+V*Math.cos(a),Z);
        }
        return {point,i,depth:point(23,35,0)[2]};
      }).sort((a,b)=>a.depth-b.depth);
      for(const {point,i} of leaves) {
        const front=outline.map(([u,v])=>point(u,v,4)), rear=outline.map(([u,v])=>point(u,v,-5));
        ink(rear,'#3b2255','#8566a4');
        for(let j=0;j<front.length;j++){
          const k=(j+1)%front.length;
          const brightness=22+20*(1+Math.cos(t+i+j*.042));
          ink([front[j],rear[j],rear[k],front[k]],'hsl(270 27% '+brightness+'%)');
        }
        const A=point(0,0,4),B=point(54,56,4),g=ctx.createLinearGradient(A[0],A[1],B[0],B[1]);
        const peak=.38+.19*Math.sin(t+i*.72+x*.45);
        [[0,'#e5cbe8'],[.07,'#64446e'],[peak-.12,'#36223d'],[peak,'#b17fbe'],[peak+.075,'#755285'],[.82,'#44304d'],[1,'#dbc2e8']].forEach(([p,c])=>g.addColorStop(p,c));
        ink(front,g,'#dfc9f2');ctx.save();ctx.clip();
        for(let band=0;band<14;band++){
          const d=(band*5.5+t*4+i*2)%92-16;
          const p0=point(-4,d,4),p1=point(13,d+17,4),p2=point(36,d-13+5*s,4),p3=point(62,d-5,4);
          ctx.beginPath();ctx.moveTo(...p0.slice(0,2));ctx.bezierCurveTo(...p1.slice(0,2),...p2.slice(0,2),...p3.slice(0,2));
          ctx.strokeStyle=band%4===0?'rgba(255,225,246,.39)':'rgba(232,201,235,.14)';ctx.lineWidth=(band%4===0?1.1:.48)*sc;ctx.stroke();
        }
        ctx.restore();path(front);ctx.strokeStyle='#eddbf4a6';ctx.lineWidth=Math.max(.7,sc*.46);ctx.stroke();
      }
      const core=[[-4,-4],[4,-4],[4,4],[-4,4]].map(([u,v])=>project(u,v,3));
      ctx.shadowColor='#a875ff';ctx.shadowBlur=9*sc;ink(core,'#aa85ff','#e4d9ff');ctx.shadowBlur=0;
    }
    function resize(){
      const r=holder.getBoundingClientRect();width=Math.max(1,r.width);height=Math.max(1,r.height);
      ratio=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);draw();
    }
    function tick(now){
      if(last)time+=Math.min(60,now-last)/1000;last=now;x+=(aimX-x)*.06;y+=(aimY-y)*.06;draw();frame=requestAnimationFrame(tick);
    }
    function sync(){cancelAnimationFrame(frame);last=0;if(visible&&!document.hidden&&!reduce.matches)frame=requestAnimationFrame(tick);else if(reduce.matches){time=x=y=0;draw();}}
    function aim(e){const r=holder.getBoundingClientRect();aimX=(e.clientX-r.left)/width*2-1;aimY=(e.clientY-r.top)/height*2-1;}
    holder.addEventListener('pointermove',aim,{passive:true});holder.addEventListener('pointerdown',aim,{passive:true});
    holder.addEventListener('pointerleave',()=>{aimX=aimY=0});holder.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')aimX=aimY=0});
    resize();new ResizeObserver(resize).observe(holder);
    new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(holder);
    reduce.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  }
})();
