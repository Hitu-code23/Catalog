// Runs the street in real time: picks a resolution the device can hold, slows down when nothing moves, gives up politely if the device can't cope.
import {create} from './engine.js';
const cl=(x,a,b)=>Math.min(b,Math.max(a,x));
export async function start({canvas,phone,force,onfail}){
 const E=create(canvas,{shadow:phone?1024:2048}),st={lx:0,ly:0,on:0,ping:0,peek:0,px:0,py:0},want={lx:0,ly:0,on:0,peek:0,px:0,py:0};
 const MIN=phone?.26e6:.42e6,MAX=phone?.95e6:1.75e6;let area=phone?.6e6:1.0e6,cap=MAX,dead=false,last=0,ema=0,slow=0,t=0,n=0,since=0,cw=1,ch=1,dpr=1;
 const fail=()=>{if(dead)return;dead=true;onfail();try{E.dispose();}catch(e){}};canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail();});
 const fit=()=>{cw=canvas.clientWidth||innerWidth;ch=canvas.clientHeight||innerHeight;dpr=Math.min(devicePixelRatio||1,2);const full=cw*ch*dpr*dpr;cap=Math.min(MAX,full);E.max=Math.min(MAX,full);const k=Math.sqrt(Math.min(area,cap)/(cw*ch));E.size(cw*k,ch*k);};
 E.setTier(phone?'lo':'hi');fit();await E.warm();if(dead)return null;
 // how often this screen refreshes when idle (battery saver can hold it at 30 a second; that is not the scene being slow)
 const beat=await new Promise(r=>{const a=[];let p=0;const f=t=>{if(p)a.push(t-p);p=t;a.length<9?requestAnimationFrame(f):r(Math.min(40,a.sort((x,y)=>x-y)[4]));};requestAnimationFrame(f);setTimeout(()=>r(16.7),700);});
 // time a few real frames, then settle on a size that leaves headroom for 60 frames a second
 const g=E.renderer.getContext(),px=new Uint8Array(4),sync=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px),probe=async k=>{E.draw(7,1,st,{moving:true});sync();await new Promise(r=>setTimeout(r,16));const s=performance.now();for(let i=0;i<k;i++){E.draw(6.9+i*.02,1+i*.03,st,{moving:true});sync();}return(performance.now()-s)/k;};
 if(!force){let ms=await probe(1);if(ms<200)ms=await probe(3);const aim=phone?13.5:12;
  if(!phone&&ms>aim*2.2){E.setTier('lo');await E.warm();ms=await probe(2);}
  const est=(aim-ms*.25)/(ms*.75);area=cl(area*(est>0?est:.1),MIN,cap);if(ms*(.25+.75*area/Math.min(cap,phone?.6e6:1e6))>48){fail();return null;}fit();}
 else if(+force>1){area=+force;fit();}
 return{st:want,fit,ping(){st.ping=1;},name:(s,c)=>E.name(s,c),word:o=>E.word(o),get info(){return{w:E.w,h:E.h,tier:E.tier,ema:+ema.toFixed(1)};},stop:fail,
  frame(now,d,moving){if(dead)return false;const gap=now-last;if(gap<(moving||st.ping>.02?10.4:30))return false;last=now;const dt=cl(gap/1000,.001,.1);t+=dt;
   const k=1-Math.exp(-dt*6);for(const q of['lx','ly','on','peek'])st[q]+=(want[q]-st[q])*k;const k2=1-Math.exp(-dt*2.6);st.px+=(want.px-st.px)*k2;st.py+=(want.py-st.py)*k2;st.ping*=Math.exp(-dt*2.4);
   E.draw(d,t,st,{moving});
   if(!force&&gap<250&&++n>4){ema=ema?ema+(gap-ema)*.12:gap;since+=gap;const lim=Math.max(moving?27:46,beat*(moving?1.6:1.4));
    if(since>450&&ema>lim){since=0;if(area>MIN*1.02){cap=area*.92;area=Math.max(MIN,area*.74);fit();ema=0;n=0;}else if(ema>70&&++slow>3){fail();}else ema=0;}
    else if(moving&&since>2500&&ema<Math.max(18.5,beat*1.1)&&area<cap*.9){since=0;area=Math.min(cap,area*1.2);fit();ema=0;n=0;}}
   else if(gap>=250){n=0;ema=0;since=0;}
   return true;}};}
