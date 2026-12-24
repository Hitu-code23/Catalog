// Christmas on the page itself: tap the snowman and he throws a snowball at the screen, light snow in the menu.
// ui.js loads this only while <html> has the class "xmas" (the date is set at the top of /index.html).
import {camera,project,man} from './cam.js';
export function start({pin,box,menu,calm,get}){
 const dir=new URL('.',import.meta.url).pathname,css=document.createElement('style');
 css.textContent=`.st7-menu{background-image:linear-gradient(180deg,rgba(13,10,22,.66),rgba(13,10,22,.40) 40%,rgba(13,10,22,.12) 68%,rgba(13,10,22,.62)),url(${dir}menu.webp)!important}
@media (max-width:760px),(max-aspect-ratio:95/100) and (max-width:900px){.st7-menu{background-image:linear-gradient(180deg,rgba(13,10,22,.58),rgba(13,10,22,.42) 55%,rgba(13,10,22,.10) 76%,rgba(13,10,22,.6)),url(${dir}menu-phone.webp)!important}}
.stxm{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.st7-menu>.stxm{position:fixed}`;document.head.append(css);
 const size=(c,w,h,k)=>{c.width=Math.round(w*k);c.height=Math.round(h*k);const g=c.getContext('2d');g.setTransform(k,0,0,k,0,0);return g;},R=(a,b)=>a+(b-a)*Math.random();
 // ---- tap the snowman
 const onMan=(el,x,y)=>{const{at,d,sun,live}=get();if(!live||(at==='hero'&&(d<5||sun>.3)))return false;const w=el.clientWidth,h=el.clientHeight,as=w/h,c=camera(as,d,at),m=man(c.kind,at,as),P=v=>project(c,as,[m[0],m[1]+v*m[3],m[2]]),a=P(1.12),b=P(at==='end'?.40:0),r=Math.max(26,(b[1]-a[1])*h*(at==='end'?.40:.31));return Math.abs(x-a[0]*w)<r&&y>a[1]*h-10&&y<b[1]*h+6;};
 for(const el of[pin,box])if(el){const at=e=>{const b=el.getBoundingClientRect();return onMan(el,e.clientX-b.left,e.clientY-b.top);};
  el.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&at(e))el.style.cursor='pointer';},{passive:true});
  el.addEventListener('click',e=>{if(e.target.closest('a,button,input')||!at(e))return;const{live}=get();live.st.onhit=()=>splat(el);live.toss();if(window.hbvTrack)hbvTrack('hero_snowman_tap');});}
 // the snowball lands on the glass, slides down and melts. The burst is painted once, then only moved
 function burst(s,k){const n=s*.62,c=document.createElement('canvas'),g=size(c,n,n,k),o=n/2,T=[],lump=(x,y,r,col,a)=>{g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,6.29);g.fill();};
  for(let i=0;i<21;i++){const a=i/21*6.283+R(-.13,.13);T.push([a,s*(.088+.085*Math.pow(Math.random(),2)),s*R(.009,.019)]);}
  // a lumpy middle, and rounded lobes thrown outwards from it
  const shape=(dx,dy)=>{const X=o+dx,Y=o+dy,dot=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,6.29);g.fill();};for(const[x,y,r]of K)dot(X+x,Y+y,r);
   for(const[a,l,r]of T){const x=Math.cos(a),y=Math.sin(a),b=s*.050,p=(q,w)=>[X+x*q-y*w,Y+y*q+x*w];g.beginPath();g.moveTo(...p(b,r*2.2));g.quadraticCurveTo(...p(l*.72,r*.55),...p(l,r*.8));g.lineTo(...p(l,-r*.8));g.quadraticCurveTo(...p(l*.72,-r*.55),...p(b,-r*2.2));g.fill();dot(X+x*l,Y+y*l,r);}},
  K=Array.from({length:22},(_,i)=>{const a=i*2.4,q=s*.074*Math.sqrt(i/22);return[Math.cos(a)*q,Math.sin(a)*q*.95,s*R(.024,.042)];});
  g.fillStyle='rgba(74,72,128,.42)';shape(s*.004,s*.010);g.fillStyle='#e9effc';shape(0,0);g.globalCompositeOperation='source-atop';
  const lg=g.createRadialGradient(o-s*.03,o-s*.05,s*.01,o,o+s*.01,s*.165);lg.addColorStop(0,'#ffffff');lg.addColorStop(.45,'#f3f6ff');lg.addColorStop(.8,'#cdd7f4');lg.addColorStop(1,'#aebce6');g.fillStyle=lg;g.fillRect(0,0,n,n);
  for(let i=0;i<150;i++){const a=R(0,6.28),q=s*.19*Math.sqrt(Math.random()),r=s*R(.004,.017),x=o+Math.cos(a)*q,y=o+Math.sin(a)*q;lump(x+r*.2,y+r*.4,r,'#7f90cf',.15);lump(x-r*.12,y-r*.12,r*.9,'#ffffff',.36);}
  for(let i=0;i<260;i++){const a=R(0,6.28),q=s*.20*Math.sqrt(Math.random());lump(o+Math.cos(a)*q,o+Math.sin(a)*q,s*R(.0008,.0022),Math.random()<.5?'#ffffff':'#93a3da',.55);}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';return{c,n};}
 function splat(el){const w=el.clientWidth,h=el.clientHeight,c=document.createElement('canvas'),k=Math.min(devicePixelRatio||1,2),g=size(c,w,h,k),s=Math.min(w*1.15,h*.85),x0=w*.5,y0=h*.42,b=burst(s,k),D=calm?900:2900,t0=performance.now();c.className='stxm';el.querySelector('.st7-shade,.st7-lshade').after(c);
  const bits=Array.from({length:46},()=>{const a=R(0,6.28),q=s*(.15+.34*Math.pow(Math.random(),1.8));return{x:Math.cos(a)*q,y:Math.sin(a)*q,a,r:s*R(.0025,.010)*(1.3-q/s*1.5),l:R(1,2.4),v:R(.2,1)};}),drips=Array.from({length:6},(_,i)=>({x:s*(-.085+.034*i+R(-.01,.01)),r:s*R(.0045,.0085),v:R(.5,1.25),d:R(.35,.9)}));
  if(navigator.vibrate)try{navigator.vibrate(14);}catch(e){}
  const draw=now=>{const t=(now-t0)/1000,u=(now-t0)/D;if(u>=1||!c.isConnected){c.remove();return;}g.clearRect(0,0,w,h);const inn=1-Math.pow(1-Math.min(1,t/.13),3),f=calm?0:Math.max(0,t-.5),sl=s*.030*f*f,st=1+.05*f;
   for(const p of bits){const q=.35+.65*inn,y=y0+p.y*q+s*.022*p.v*f*f,r=p.r*(1-.5*Math.max(0,u-.4)/.6);g.fillStyle='rgba(236,241,255,.92)';g.beginPath();g.ellipse(x0+p.x*q,y,r*p.l,r,p.a,0,6.29);g.fill();}
   for(const p of drips){const e=calm?0:Math.max(0,t-p.d)*p.v,l=s*.062*e*(1+.4*e);if(l<1)continue;const x=x0+p.x,y=y0+sl+s*.075;g.fillStyle='rgba(214,224,250,.78)';g.beginPath();g.moveTo(x-p.r,y);g.quadraticCurveTo(x-p.r*.4,y+l*.6,x-p.r*.8,y+l);g.arc(x,y+l,p.r*.85,3.14,0,true);g.quadraticCurveTo(x+p.r*.4,y+l*.6,x+p.r,y);g.fill();}
   const z=b.n*(.30+.70*inn);g.drawImage(b.c,x0-z/2,y0-z/2*st+sl,z,z*st);c.style.opacity=u>.6?1-(u-.6)/.4:1;requestAnimationFrame(draw);};requestAnimationFrame(draw);}
 // ---- light snow while the menu is open
 if(menu&&!calm){const c=document.createElement('canvas');c.className='stxm';c.setAttribute('aria-hidden','true');menu.prepend(c);let F=[],g,w,h,raf=0,p=0;
  const fit=()=>{w=innerWidth;h=innerHeight;g=size(c,w,h,Math.min(devicePixelRatio||1,1.5));F=Array.from({length:Math.round(Math.min(84,24+w*h/19000))},()=>({x:R(0,w),y:R(0,h),r:R(.8,2.5),v:R(16,42),p:R(0,6.28)}));};
  const step=now=>{raf=0;if(!menu.open)return;const dt=Math.min(.05,(now-p)/1000);p=now;g.clearRect(0,0,w,h);g.fillStyle='#eaf0ff';for(const f of F){f.y+=f.v*dt;f.x+=Math.sin(now/1100+f.p)*9*dt-5*dt;if(f.y>h+4){f.y=-4;f.x=R(0,w);}if(f.x<-4)f.x=w+4;g.globalAlpha=.24+.24*(f.r-.8);g.beginPath();g.arc(f.x,f.y,f.r,0,6.29);g.fill();}g.globalAlpha=1;raf=requestAnimationFrame(step);};
  const on=()=>{if(!menu.open||raf)return;fit();p=performance.now();raf=requestAnimationFrame(step);};new MutationObserver(on).observe(menu,{attributes:true,attributeFilter:['open']});addEventListener('resize',()=>{if(menu.open)fit();});on();}
}
