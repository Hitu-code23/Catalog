/* Velorien: "a shop in seven days". The hero is a street scene; scrolling moves it from Day 0 to Day 7.
   This small file runs the page side (scroll, captions, sign, menu, still pictures). The 3D loads after it, from scene.js. */
import {camera,project,ss} from './cam.js';
(()=>{
 const hero=document.querySelector('.st7');if(!hero)return;const $=(s,r=hero)=>r.querySelector(s),$$=(s,r=hero)=>[...r.querySelectorAll(s)],root=document.documentElement;
 const base=document.currentScript.src,ver=(base.split('?')[1]||''),pin=$('.st7-pin'),canvas=$('.st7-live'),input=$('.st7-name'),msg=$('.st7-msg'),cta=$('.st7-cta'),days=$$('.st7-days button'),caps=$$('.st7-caps p'),still=$('.st7-still img');
 const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),q=new URLSearchParams(location.search),phone=matchMedia('(pointer: coarse)').matches||innerWidth<760,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let W=1,H=1,top0=0,run=1,want=0,d=0,seen=true,live=null,loading=false,stills=false,raf=0,own='',typing=false,blink=0,act=-1e9,prev=0,capN=-1,dayN=-1;
 // ---- scroll -> day
 const HOLD=[.03,.90],day=()=>{const p=cl((scrollY-top0)/run);return 7*cl((p-HOLD[0])/(HOLD[1]-HOLD[0]));},yFor=n=>top0+run*(n<=0?0:n>=7?.95:HOLD[0]+(HOLD[1]-HOLD[0])*n/7);
 const measure=()=>{const b=hero.getBoundingClientRect();W=pin.clientWidth;H=pin.clientHeight;top0=b.top+scrollY;run=Math.max(1,hero.offsetHeight-H);place(true);};
 const go=n=>scrollTo({top:yFor(n),behavior:calm?'auto':'smooth'});days.forEach((b,i)=>b.addEventListener('click',()=>go(i)));
 // ---- things pinned to the 3D: the sign you can type on, the message, the robot
 let robot=[0,0,1];
 function place(force){const as=W/H,c=camera(as,d),P=q=>project(c,as,q);const sy=2.76-(c.ss<1?.045:0),a=P([c.sx-1.16*c.ss,sy+.25*c.ss,.66]),b=P([c.sx+1.16*c.ss,sy-.25*c.ss,.66]);
  input.style.cssText=`left:${a[0]*W}px;top:${a[1]*H}px;width:${(b[0]-a[0])*W}px;height:${(b[1]-a[1])*H}px`;
  const m=P(c.kind==='mob'?[.18,1.80,.2]:[.24,1.80,.2]);msg.style.transform=`translate(${Math.min(m[0]*W,W-msg.offsetWidth-14)}px,${m[1]*H}px)`;
  const h=P([-.06,1.55,.1]),h2=P([-.06,1.10,.1]);robot=[h[0]*W,h[1]*H,(h2[1]-h[1])*H];
  if(force){let dx=0;if(c.kind==='desk'&&as<1.55){const k=[0,1.5,0],r=project(camera(2.4,d),2.4,k)[0];dx=(P(k)[0]-(.5+(r-.5)*2.4/as))*W;}hero.style.setProperty('--dx',dx.toFixed(1)+'px');}}
 const onBot=(x,y)=>Math.abs(x-robot[0])<robot[2]*.55&&y>robot[1]-robot[2]*.75&&y<robot[1]+robot[2]*1.5;
 // ---- the sign
 const DEF='YOUR NAME';let shown='';
 function sign(now){if(!live)return;const c=typing?((now-blink)%1060<620):(!own&&d>2.98&&d<5.4&&now%1300<760);const s=typing?own:(own||DEF),k=s+(c?'|':'');if(k===shown)return;shown=k;live.name(s,c);act=now;}
 function apply(){const n=own.trim();cta.href='https://wa.me/971557858540?text='+encodeURIComponent(n?`Hi Velorien, I'd like to open my shop online. The name on my sign is "${n}". What do you need from me?`:`Hi Velorien, I'd like to open my shop online. What do you need from me?`);if(live)live.word(!!n);try{sessionStorage.setItem('vl-shop',n);}catch(e){}}
 try{own=(sessionStorage.getItem('vl-shop')||'').slice(0,18);}catch(e){}input.value=own;
 input.addEventListener('focus',()=>{typing=true;blink=performance.now();wake();if(window.hbvTrack)hbvTrack('hero_sign_tap');});
 input.addEventListener('input',()=>{own=input.value.replace(/\s+/g,' ').replace(/^ /,'').slice(0,18);blink=performance.now();apply();wake();});
 input.addEventListener('blur',()=>{typing=false;own=own.trim();input.value=own;apply();wake();});
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();input.blur();if(own.trim())go(7);}else if(e.key==='Escape')input.blur();});apply();
 // ---- messages on Day 7
 const CHAI=['2 chai please 🙏','Are you open now?','Do you deliver?'],ANY=['Are you open now?','Can I book for today?','Do you deliver?'];let mi=0,mt=0,mOn=false;
 function messages(now){const on=d>6.55;if(on&&!mOn){mOn=true;mi=0;say(now);}else if(!on&&mOn){mOn=false;msg.classList.remove('on');}else if(on&&now-mt>4600){msg.classList.remove('on');if(now-mt>5000){mi++;say(now);}}}
 function say(now){const l=own.trim()?ANY:CHAI;msg.textContent=l[mi%l.length];mt=now;place();msg.classList.add('on');if(live)live.ping();}
 // ---- pictures (used first, and instead of the 3D where it can't run well)
 const pics={};function pic(n){if(pics[n])return pics[n];const p=$('.st7-still').cloneNode(true),f=s=>s.replace(/day\d/,'day'+n);p.classList.add('st7-over');p.querySelector('source').srcset=f(p.querySelector('source').getAttribute('srcset'));const i=p.querySelector('img');i.removeAttribute('fetchpriority');i.src=f(i.getAttribute('src'));$('.st7-still:last-of-type').after(p);const all=$$('.st7-still');all[all.length-1]!==p&&all[all.length-1].after(p);return pics[n]=p;}
 function toStills(){stills=true;live=null;hero.classList.add('is-stills');hero.classList.remove('is-live');pic(3);pic(7);wake();}
 function fade(){pic(3).style.opacity=ss(1.5,2.7,d);pic(7).style.opacity=ss(4.9,6.2,d);}
 // ---- text
 function text(){const n=Math.round(d);if(n!==dayN){dayN=n;days.forEach((b,i)=>{b.className=i===n?'on':i<n?'dn':'';if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});}
  const c=d<2.25?0:d<6?1:2;if(c!==capN){capN=c;caps.forEach((p,i)=>p.classList.toggle('on',i===c));hero.classList.toggle('is-open',c===2);}
  hero.classList.toggle('is-moved',d>.35);input.hidden=!(live&&d>2.75);}
 // ---- the loop: runs only while the hero is on screen
 function tick(now){raf=0;const dt=cl((now-prev)/1000,.001,.1);prev=now;const w=want,diff=w-d;if(Math.abs(diff)>.0008)d+=diff*(1-Math.exp(-dt*(calm?60:7.5)));else d=w;const moving=Math.abs(w-d)>.004;
  if(moving||dayN<0){place();text();}else text();sign(now);messages(now);
  if(live){const s=live.st;if(now-act>2600)s.on=0;live.frame(now,d,moving||now-act<260);}else if(stills||d>.25||pics[3])fade();
  if(!seen||document.hidden)return;if(live||moving||mOn)raf=requestAnimationFrame(tick);}
 function wake(){if(!raf&&seen&&!document.hidden){prev=performance.now()-16;raf=requestAnimationFrame(tick);}}
 function scrolled(){want=day();const b=top0+hero.offsetHeight-scrollY;root.classList.toggle('st7-past',b<H*.12+70);wake();}
 addEventListener('scroll',scrolled,{passive:true});document.addEventListener('visibilitychange',wake);
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen){load();wake();}}).observe(pin);
 let rw=0,rh=0;new ResizeObserver(()=>{const w=pin.clientWidth,h=pin.clientHeight;if(w===rw&&h===rh)return;rw=w;rh=h;measure();if(live)live.fit();scrolled();}).observe(pin);
 // ---- eyes and taps
 const look=e=>{if(!live)return;const b=pin.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,s=live.st;s.lx=cl((x-robot[0])/(W*.42),-1,1);s.ly=cl((y-robot[1])/(H*.42),-1,1);s.on=1;act=performance.now();if(e.pointerType==='mouse'){s.px=x/W*2-1;s.py=y/H*2-1;pin.style.cursor=onBot(x,y)?'pointer':'';}};
 pin.addEventListener('pointermove',look,{passive:true});pin.addEventListener('pointerdown',look,{passive:true});pin.addEventListener('pointerleave',()=>{if(live){live.st.px=live.st.py=0;live.st.on=0;}});
 pin.addEventListener('click',e=>{if(!live||e.target.closest('a,button,input'))return;const b=pin.getBoundingClientRect();if(!onBot(e.clientX-b.left,e.clientY-b.top))return;if(d<1.9){live.st.peek=1;setTimeout(()=>{if(live)live.st.peek=0;},900);}else live.ping();act=performance.now();if(window.hbvTrack)hbvTrack('hero_robot_tap');});
 // ---- 3D, only where a real graphics chip is available
 function able(){if(q.get('live'))return true;if(q.has('stills')||calm)return false;const c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return false;if(navigator.deviceMemory&&navigator.deviceMemory<=2)return false;
  try{const g=document.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:true});if(!g)return false;const x=g.getExtension('WEBGL_debug_renderer_info'),n=String(g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER)||''),ok=!!g.getExtension('EXT_color_buffer_float')||!!g.getExtension('EXT_color_buffer_half_float');const l=g.getExtension('WEBGL_lose_context');l&&l.loseContext();return ok&&!/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n);}catch(e){return false;}}
 async function load(){if(loading)return;loading=true;if(!able())return toStills();
  try{const url=new URL('scene.js'+(ver?'?'+ver:''),base).href,pre=document.createElement('link');pre.rel='modulepreload';pre.href=url;document.head.append(pre);
   // download during the opening intro, build after it, so the intro never stutters
   if(root.classList.contains('vl-intro-on'))await new Promise(r=>{const o=new MutationObserver(()=>{if(!root.classList.contains('vl-intro-on')){o.disconnect();setTimeout(r,150);}});o.observe(root,{attributes:true,attributeFilter:['class']});});
   const[m]=await Promise.all([import(url),document.fonts?document.fonts.load('600 40px Kanit').catch(()=>{}):0]);const l=await m.start({canvas,phone,force:q.get('live'),onfail:toStills});if(!l)return;live=l;shown='';apply();sign(performance.now());live.frame(performance.now()+99,d,true);hero.classList.add('is-live');window.__st7=live;wake();}
  catch(e){console.warn('Street scene:',e);toStills();}}
 // ---- menu
 const menu=document.querySelector('.st7-menu'),mb=$('.st7-mb');if(menu&&menu.showModal){const nav=document.querySelector('.site-directory'),into=menu.querySelector('.st7-links');
  if(nav&&!into.children.length)nav.querySelectorAll('details').forEach(t=>{const s=document.createElement('section'),h=document.createElement('h3');h.textContent=t.querySelector('summary').textContent;s.append(h);t.querySelectorAll('a').forEach(a=>{const c=a.cloneNode(true);c.removeAttribute('id');s.append(c);});into.append(s);});
  mb.addEventListener('click',()=>{menu.showModal();mb.setAttribute('aria-expanded','true');});menu.addEventListener('close',()=>mb.setAttribute('aria-expanded','false'));menu.addEventListener('click',e=>{if(e.target.closest('.st7-x')||e.target.closest('a'))menu.close();});}
 measure();want=d=day();scrolled();text();place(true);if(document.fonts)document.fonts.ready.then(()=>place(true));
})();
