// Runs the street in real time: picks a resolution the device can hold, slows down when nothing moves, gives up politely if the device can't cope.
import {create} from './engine.js';
const cl=(x,a,b)=>Math.min(b,Math.max(a,x)),mid=a=>[...a].sort((x,y)=>x-y)[a.length>>1];
export async function start({canvas,phone,force,onfail}){
 const E=create(canvas,{shadow:phone?1024:2048}),st={lx:0,ly:0,on:0,ping:0,peek:0,px:0,py:0},want={lx:0,ly:0,on:0,peek:0,px:0,py:0};
 const MIN=phone?.3e6:.5e6,MAX=phone?1.0e6:1.6e6,OUT=phone?1.9e6:2.6e6;let area=phone?.6e6:.9e6,cap=MAX,dead=false,last=0,ema=0,slow=0,t=0,n=0,since=0;
 const fail=()=>{if(dead)return;dead=true;onfail();try{E.dispose();}catch(e){}};canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail();});
 // area = pixels the scene is painted at; the canvas itself stays at the screen's resolution (up to OUT)
 let ow=0,oh=0;const fit=()=>{const cw=canvas.clientWidth||innerWidth,ch=canvas.clientHeight||innerHeight,dpr=Math.min(devicePixelRatio||1,phone?3:2),full=cw*ch*dpr*dpr,o=dpr*Math.min(1,Math.sqrt(OUT/full)),w=Math.round(cw*o),h=Math.round(ch*o);if(w!==ow||h!==oh){ow=w;oh=h;E.out(w,h);}E.max=Math.min(MAX,w*h);const k=Math.sqrt(Math.min(area,cap,w*h)/(cw*ch));E.size(cw*k,ch*k);};
 E.setTier(phone?'lo':'hi');fit();await E.warm();if(dead)return null;
 const nap=ms=>new Promise(r=>setTimeout(r,ms));
 // how often this screen refreshes when idle (battery saver can hold it at 30 a second; that is not the scene being slow)
 const beat=await new Promise(r=>{const a=[];let p=0;const f=t=>{if(p)a.push(t-p);p=t;a.length<9?requestAnimationFrame(f):r(Math.min(40,mid(a)));};requestAnimationFrame(f);setTimeout(()=>r(16.7),700);});
 // Time real frames, then settle on a size that leaves headroom for 60 a second. A graphics chip starts asleep and its first
 // frames can take five times longer than the rest, so frames are drawn until the time stops falling, and only the last ones count.
 const g=E.renderer.getContext(),px=new Uint8Array(4);
 const time=async()=>{const all=[],cpu=[];for(let i=0;i<22;i++){const s=performance.now();E.draw(6.6+i*.015,1+i*.03,st,{moving:true});const c=performance.now();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);const e=performance.now();if(dead)return null;all.push(e-s);cpu.push(c-s);
   if(i===3&&mid(all)>450)break;if(i>=9){const a=mid(all.slice(-5)),b=mid(all.slice(-10,-5));if(a>b*.9)break;}if(i%2)await nap(0);}const c=mid(cpu.slice(-5));return{cpu:c,gpu:Math.max(.5,mid(all.slice(-5))-c)};};
 let q=null;
 if(!force){const aim=12;q=await time();if(!q)return null;const now0=()=>E.w*E.h,size=m=>area=now0()*((aim-m.gpu*.2)/(m.gpu*.8));
  size(q);if(!phone&&area<MIN){E.setTier('lo');await E.warm();q=await time();if(!q)return null;size(q);}
  const at=q.gpu*(.2+.8*MIN/now0());if(area<MIN&&Math.max(at,q.cpu)>42){fail();return null;}
  area=cl(area,MIN,MAX);fit();}
 else if(+force>1){area=+force;fit();}
 return{st:want,fit,ping(){st.ping=1;},name:(s,c)=>E.name(s,c),word:o=>E.word(o),get info(){return{w:E.w,h:E.h,out:[ow,oh],tier:E.tier,ema:+ema.toFixed(1),beat:+beat.toFixed(1),timed:q&&{cpu:+q.cpu.toFixed(1),gpu:+q.gpu.toFixed(1)}};},stop:fail,
  frame(now,d,moving){if(dead)return false;const gap=now-last;if(gap<(moving||st.ping>.02?10.4:30))return false;last=now;const dt=cl(gap/1000,.001,.1);t+=dt;
   const k=1-Math.exp(-dt*6);for(const q of['lx','ly','on','peek'])st[q]+=(want[q]-st[q])*k;const k2=1-Math.exp(-dt*2.6);st.px+=(want.px-st.px)*k2;st.py+=(want.py-st.py)*k2;st.ping*=Math.exp(-dt*2.4);
   E.draw(d,t,st,{moving});
   if(!force&&gap<250&&++n>4){ema=ema?ema+(gap-ema)*.12:gap;since+=gap;const lim=Math.max(moving?25:46,beat*(moving?1.5:1.4));
    if(since>450&&ema>lim){since=0;if(area>MIN*1.02){cap=area*.92;area=Math.max(MIN,area*.74);fit();ema=0;n=0;}else if(ema>70&&++slow>3){fail();}else ema=0;}
    else if(moving&&since>900&&ema<Math.max(18.5,beat*1.1)&&area<Math.min(cap,ow*oh)*.9){since=0;area=Math.min(cap,area*1.25);fit();ema=0;n=0;}}
   else if(gap>=250){n=0;ema=0;since=0;}
   return true;}};}
