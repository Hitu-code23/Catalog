// Runs the street in real time. It starts at the screen's full resolution and only steps down when frames really drop,
// because timing a graphics chip in advance is misleading: chips slow themselves down whenever they have little to do.
import {create} from './engine.js';import {ev} from './xmas.js';
const cl=(x,a,b)=>Math.min(b,Math.max(a,x)),mid=a=>[...a].sort((x,y)=>x-y)[a.length>>1];
export async function start({canvas,phone,force,onfail}){
 const E=create(canvas,{shadow:phone?1024:2048}),st={lx:0,ly:0,on:0,ping:0,peek:0,px:0,py:0},want={lx:0,ly:0,on:0,peek:0,px:0,py:0};
 const MIN=phone?.35e6:.55e6,MAX=phone?1.5e6:2.8e6,OUT=phone?2.7e6:3.7e6;
 // two sizes: `move` while scrolling, `rest` when the page is still (then every frame has twice the time, and the eye has time to look)
 let move=MAX,rest=MAX,cap=MAX,ow=0,oh=0,cw=1,ch=1,dead=false,last=0,t=0,mode='rest',calm=0,ema=0,n=0,since=0,slow=0,cut=null,blame=0,room=false;
 const fail=()=>{if(dead)return;dead=true;onfail();try{E.dispose();}catch(e){}};canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail();});
 const full=()=>Math.min(MAX,ow*oh),size=a=>{const k=Math.sqrt(a/(cw*ch));E.size(cw*k,ch*k);};
 const fit=()=>{cw=canvas.clientWidth||innerWidth;ch=canvas.clientHeight||innerHeight;const dpr=Math.min(devicePixelRatio||1,phone?3:2),px=cw*ch*dpr*dpr,o=dpr*Math.min(1,Math.sqrt(OUT/px)),w=Math.round(cw*o),h=Math.round(ch*o);if(w!==ow||h!==oh){ow=w;oh=h;E.out(w,h);}E.max=full();move=Math.min(move,cap);rest=Math.max(move,Math.min(rest,MAX));size(mode==='rest'?rest:move);};
 E.setTier(phone?'lo':'hi');move=rest=1;fit();move=rest=Math.min(full(),phone?1.0e6:MAX);fit();await E.warm();if(dead)return null;
 const nap=ms=>new Promise(r=>setTimeout(r,ms));
 // how often this screen refreshes when idle (battery saver can hold it at 30 a second; that is not the scene being slow)
 const beat=await new Promise(r=>{const a=[];let p=0;const f=t=>{if(p)a.push(t-p);p=t;a.length<9?requestAnimationFrame(f):r(Math.min(40,mid(a)));};requestAnimationFrame(f);setTimeout(()=>r(16.7),700);});
 // A rough check for devices that are far too slow. Drawing one frame at a time and waiting for it takes about 1.7x as long as it does in real use.
 const g=E.renderer.getContext(),px=new Uint8Array(4);
 const time=async()=>{const all=[];for(let i=0;i<20;i++){const s=performance.now();E.draw(6.6+i*.015,1+i*.03,st,{moving:true});g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);if(dead)return 0;all.push(performance.now()-s);
   if(i===3&&mid(all)>450)break;if(i>=7&&mid(all.slice(-4))>mid(all.slice(-8,-4))*.9)break;if(i%2)await nap(0);}return mid(all.slice(-4))/1.7;};
 let ms=0;
 if(!force){ms=await time();if(!ms)return null;const at=a=>ms*(.35+.65*a/(E.w*E.h)),pick=b=>cl(E.w*E.h*(b/ms-.35)/.65,MIN,full());
  if(!phone&&ms>17&&at(MIN)>15){E.setTier('lo');await E.warm();ms=await time();if(!ms)return null;}
  if(at(MIN)>42){fail();return null;}
  if(ms>17){move=pick(15);rest=Math.max(move,pick(25));}fit();}
 else if(+force>1){move=rest=+force;size(rest);}
 const reset=()=>{ema=0;n=0;since=0;};
 return{...(XMAS?{toss(aim){if(t-(st.toss??-9)<1.3||(aim==='bot'&&t-(st.at??-9)<2.6))return false;st.toss=t;st.aim=aim;if(aim==='bot')st.at=t;ev.push('throw');return true;},
  // one still picture of the shop, at any size, for the card. The live view goes back to its own size straight after
  shoot(w,h){const b=document.createElement('canvas');b.width=w;b.height=h;try{E.out(w,h);E.max=w*h;E.size(w,h);E.draw(7,t,{lx:.04,ly:.05,on:1,ping:0,peek:0,px:0,py:0,dawn:0,wave:1,place:'hero',still:1},{n:6});b.getContext('2d').drawImage(canvas,0,0,w,h);}finally{ow=oh=0;fit();size(mode==='rest'?rest:move);last=0;reset();}return b;}}:{}),st:want,fit,ping(){st.ping=1;},name:(s,c)=>E.name(s,c),word:o=>E.word(o),get info(){return{w:E.w,h:E.h,out:[ow,oh],tier:E.tier,mode,move:Math.round(move/1e3),rest:Math.round(rest/1e3),ema:+ema.toFixed(1),beat:+beat.toFixed(1),check:+ms.toFixed(1),pageSlow:blame>0};},stop:fail,
  frame(now,d,moving){if(dead)return false;const gap=now-last;const fast=XMAS&&t-(st.toss??-9)<1.1;if(gap<(moving||fast||st.ping>.02?10.4:30))return false;last=now;const dt=cl(gap/1000,.001,.1);t+=dt;
   const k=1-Math.exp(-dt*6);for(const q of['lx','ly','on','peek'])st[q]+=(want[q]-st[q])*k;if(XMAS){for(const q of['mx','my','mon'])st[q]=(st[q]||0)+((want[q]||0)-(st[q]||0))*Math.min(1,k*1.5);st.dt=dt;}const k2=1-Math.exp(-dt*2.6);st.px+=(want.px-st.px)*k2;st.py+=(want.py-st.py)*k2;st.ping*=Math.exp(-dt*2.4);
   if(!force){
    if(moving){calm=0;if(mode!=='move'){mode='move';if(move!==rest)size(move);reset();}}
    else if(mode!=='rest'&&(calm+=gap)>260){mode='rest';if(room){room=false;move=Math.min(cap,move*1.3);rest=Math.max(rest,move);}if(move!==rest||E.w*E.h<rest*.97)size(rest);reset();}
    if(mode==='move'&&!moving)reset();
    else if(gap<250&&++n>4){ema=ema?ema+(gap-ema)*.14:gap;since+=gap;if(blame>0)blame-=gap;const lim=mode==='move'?Math.max(24,beat*1.45):Math.max(46,beat*1.4);
     if(since>400&&ema>lim){
      // did stepping down help, twice over? if not, something else on the page is slow, so give the picture its quality back
      if(cut&&cut.n>1&&ema>cut.ema*.88){move=cut.move;rest=cut.rest;cap=cut.cap;cut=null;blame=12e3;size(mode==='rest'?rest:move);reset();}
      else if(blame<=0){const a=mode==='rest'?rest:move;if(a>MIN*1.02){cut=cut&&ema>cut.ema*.88?{...cut,n:cut.n+1}:{ema,move,rest,cap,mode,n:1};if(mode==='rest'){rest=Math.max(MIN,rest*.7);move=Math.min(move,rest);}else{cap=move*.92;move=Math.max(MIN,move*.68);}size(mode==='rest'?rest:move);reset();}else if(ema>70&&++slow>4)return fail(),false;else reset();}}
     else if(since>900&&ema<=lim){if(cut&&cut.mode===mode)cut=null;if(mode==='move'&&ema<Math.max(18.5,beat*1.1)&&move<Math.min(cap,full())*.95)room=true;since=0;}}
    else if(gap>=250)reset();}
   st.dawn=want.dawn||0;st.wave=want.wave||0;st.place=want.place;if(XMAS){st.gift=want.gift;st.ny=want.ny;if(want.sleigh){st.sleigh=1;want.sleigh=0;}}E.draw(d,t,st,{moving:moving||fast});if(XMAS)while(ev.length){const e=ev.shift();want.onev&&want.onev(e);}return true;}};}
