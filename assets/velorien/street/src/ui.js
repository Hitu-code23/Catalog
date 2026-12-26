/* Velorien: "a shop in seven days". The hero is a street scene; scrolling moves it from Day 0 to Day 7, then the sun comes up
   and the page slides in under an awning. At the end of the page it is night again: the same 3D stall moves down there.
   This small file runs the page side (scroll, captions, sign, menu, still pictures). The 3D loads after it, from scene.js. */
import {camera,project,ss} from './cam.js';
(()=>{
 const hero=document.querySelector('.st7');if(!hero)return;const $=(s,r=hero)=>r.querySelector(s),$$=(s,r=hero)=>[...r.querySelectorAll(s)],root=document.documentElement;
 const base=document.currentScript.src,ver=(base.split('?')[1]||''),pin=$('.st7-pin'),canvas=$('.st7-live'),input=$('.st7-name'),shade=$('.st7-shade'),msg=$('.st7-msg'),cta=$('.st7-cta'),days=$$('.st7-days button'),caps=$$('.st7-caps p'),last=document.querySelector('.st7-last'),box=last&&last.querySelector('.st7-scene'),still=$('.st7-still img'),xmas=root.classList.contains('xmas'),dir=xmas?'xmas/':'';
 const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),q=new URLSearchParams(location.search),phone=matchMedia('(pointer: coarse)').matches||innerWidth<760,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let W=1,H=1,top0=0,run=1,sunRun=1,want=0,d=0,wantSun=0,sun=0,wave=0,at='hero',endSeen=false,seen=true,live=null,loading=false,stills=false,raf=0,own='',typing=false,blink=0,act=-1e9,prev=0,capN=-1,dayN=-1;
 // ---- scroll -> day, then sunrise. The last LAP of the stage is where the page slides over the street.
 const LAP=.55,SUN=70/260;
 const HOLD=[.03,.84],day=()=>{const p=cl((scrollY-top0)/run);return 7*cl((p-HOLD[0])/(HOLD[1]-HOLD[0]));},sunAt=()=>ss(.02,.86,(scrollY-top0-run)/sunRun),yFor=n=>top0+run*(n<=0?0:n>=7?.95:HOLD[0]+(HOLD[1]-HOLD[0])*n/7);
 const measure=()=>{const b=hero.getBoundingClientRect();W=pin.clientWidth;H=pin.clientHeight;top0=b.top+scrollY;const all=Math.max(2,hero.offsetHeight-H*(1+LAP));sunRun=all*SUN;run=all-sunRun;place(true);};
 const go=n=>scrollTo({top:yFor(n),behavior:calm?'auto':'smooth'});days.forEach((b,i)=>b.addEventListener('click',()=>go(i)));
 // ---- things pinned to the 3D: the sign you can type on, the message, the robot
 let robot=[0,0,1];
 function place(force){if(force&&box){const w=box.clientWidth,h=box.clientHeight,as=w/h,c=camera(as,7,'end');let dx=0;if(c.kind==='end'&&as<1.62){const k=[0,1.9,.4],r=project(camera(2.4,7,'end'),2.4,k)[0];dx=(project(c,as,k)[0]-(.5+(r-.5)*2.4/as))*w;}box.style.setProperty('--dx',dx.toFixed(1)+'px');}
  if(at==='end'){const w=box.clientWidth,h=box.clientHeight,c=camera(w/h,7,'end'),P=q=>project(c,w/h,q),a=P([-.48,1.73,-.45]),b=P([-.48,1.28,-.45]);robot=[a[0]*w,a[1]*h,(b[1]-a[1])*h];if(!force)return;}
  const as=W/H,c=camera(as,d),P=q=>project(c,as,q);const sy=2.76-(c.ss<1?.045:0),a=P([c.sx-1.16*c.ss,sy+.25*c.ss,.66]),b=P([c.sx+1.16*c.ss,sy-.25*c.ss,.66]);
  input.style.cssText=`left:${a[0]*W}px;top:${a[1]*H}px;width:${(b[0]-a[0])*W}px;height:${(b[1]-a[1])*H}px`;
  const m=P(c.kind==='mob'?[.18,1.80,.2]:[.24,1.80,.2]);msg.style.transform=`translate(${Math.min(m[0]*W,W-msg.offsetWidth-14)}px,${m[1]*H}px)`;
  const h=P([-.48,1.73,-.45]),h2=P([-.48,1.28,-.45]);if(at==='hero')robot=[h[0]*W,h[1]*H,(h2[1]-h[1])*H];
  if(force){let dx=0;if(c.kind==='desk'&&as<1.55){const k=[0,1.5,0],r=project(camera(2.4,d),2.4,k)[0];dx=(P(k)[0]-(.5+(r-.5)*2.4/as))*W;}hero.style.setProperty('--dx',dx.toFixed(1)+'px');}}
 const onBot=(x,y)=>Math.abs(x-robot[0])<robot[2]*.55&&y>robot[1]-robot[2]*.75&&y<robot[1]+robot[2]*1.5;
 // ---- the sign
 const DEF='YOUR NAME';let shown='',extra=null;
 function sign(now){if(!live)return;const x=!own&&!typing&&extra?extra.sign(now):'',c=typing?((now-blink)%1060<620):(!own&&!x&&d>2.98&&d<5.4&&now%1300<760);const s=typing?own:(own||x||DEF),k=s+(c?'|':'');if(k===shown)return;shown=k;live.name(s.toUpperCase(),c);act=now;}
 function apply(){const n=own.trim();cta.href='https://wa.me/971557858540?text='+encodeURIComponent(n?`Hi Velorien, I'd like to open my shop online. The name on my sign is "${n}". What do you need from me?`:`Hi Velorien, I'd like to open my shop online. What do you need from me?`);if(live)live.word(!!n);
  if(last){const n=live?own.trim():'',h=last.querySelector('h2'),p=last.querySelector('.st7-lp'),w=last.querySelector('a[href*="wa.me"]');h.textContent='';h.append(n?'Let’s open':'Let’s build',document.createElement('br'),n?n+'.':'your website.');h.classList.toggle('is-long',n.length>11);p.textContent=n?p.dataset.named:p.dataset.plain;if(w)w.href=cta.href;}
  try{sessionStorage.setItem('vl-shop',n);}catch(e){}}
 try{own=(sessionStorage.getItem('vl-shop')||'').slice(0,18);}catch(e){}input.value=own;
 input.addEventListener('focus',()=>{typing=true;blink=performance.now();wake();if(window.hbvTrack)hbvTrack('hero_sign_tap');});
 input.addEventListener('input',()=>{own=input.value.replace(/\s+/g,' ').replace(/^ /,'').slice(0,18);blink=performance.now();apply();wake();});
 input.addEventListener('blur',()=>{typing=false;own=own.trim();input.value=own;apply();wake();});
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();input.blur();if(own.trim())go(7);}else if(e.key==='Escape')input.blur();});apply();
 // ---- messages on Day 7
 const CHAI=['2 chai please 🙏','Are you open now?','Do you deliver?'],ANY=['Are you open now?','Can I book for today?','Do you deliver?'];let mi=0,mt=0,mOn=false;
 function messages(now){const on=d>6.55&&sun<.06&&at==='hero';if(on&&!mOn){mOn=true;mi=0;say(now);}else if(!on&&mOn){mOn=false;msg.classList.remove('on');}else if(on&&now-mt>4600){msg.classList.remove('on');if(now-mt>5000){mi++;say(now);}}}
 function say(now){const l=own.trim()?ANY:CHAI;msg.textContent=l[mi%l.length];mt=now;place();msg.classList.add('on');if(live)live.ping();}
 // ---- pictures (used first, and instead of the 3D where it can't run well)
 const pics={};function pic(n){if(pics[n])return pics[n];const p=$('.st7-still').cloneNode(true),f=s=>s.replace(/day\d/,'day'+n);p.classList.add('st7-over');p.querySelector('source').srcset=f(p.querySelector('source').getAttribute('srcset'));const i=p.querySelector('img');i.removeAttribute('fetchpriority');i.src=f(i.getAttribute('src'));$('.st7-still:last-of-type').after(p);const all=$$('.st7-still');all[all.length-1]!==p&&all[all.length-1].after(p);return pics[n]=p;}
 function toStills(){stills=true;live=null;apply();hero.classList.add('is-stills');hero.classList.remove('is-live');canvas.classList.remove('on');pic(3);pic(7);pic(8);wake();}
 function fade(){pic(3).style.opacity=ss(1.5,2.7,d);pic(7).style.opacity=ss(4.9,6.2,d);if(sun>0||pics[8])pic(8).style.opacity=sun;}
 // ---- text
 function text(){const n=Math.round(d);if(n!==dayN){dayN=n;days.forEach((b,i)=>{b.className=i===n?'on':i<n?'dn':'';if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});}
  const c=sun>.5?3:d<2.25?0:d<6?1:2;if(c!==capN){capN=c;caps.forEach((p,i)=>p.classList.toggle('on',i===c));hero.classList.toggle('is-open',c>1);}hero.classList.toggle('is-dawn',sun>.4);
  hero.classList.toggle('is-moved',d>.35);input.hidden=!(live&&d>2.75&&sun<.3);}
 // ---- the loop: runs only while the hero is on screen
 function tick(now){raf=0;const dt=cl((now-prev)/1000,.001,.1);prev=now;const w=want,diff=w-d;if(Math.abs(diff)>.0008)d+=diff*(1-Math.exp(-dt*(calm?60:7.5)));else d=w;
  const sd=wantSun-sun;if(Math.abs(sd)>.0015)sun+=sd*(1-Math.exp(-dt*(calm?60:7)));else sun=wantSun;const wt=at==='end'&&endSeen?1:0;wave+=(wt-wave)*(1-Math.exp(-dt*3.2));
  const moving=at==='hero'?Math.abs(w-d)>.004||Math.abs(sd)>.004:Math.abs(wt-wave)>.02;
  if(moving||dayN<0){place();text();}else text();sign(now);messages(now);if(extra&&live)extra.tick(now);
  if(live){const s=live.st;s.place=at;s.dawn=at==='hero'?sun:0;s.wave=at==='end'?wave:0;if(at==='end'){if(now-act>2600){s.on=1;s.lx=-.05;s.ly=.06;}}else if(now-act>2600)s.on=sun>.5?(s.lx=.02,s.ly=.05,1):0;live.frame(now,at==='end'?7:d,moving||now-act<260);}else if(stills||d>.25||pics[3])fade();
  if(!(seen||endSeen)||document.hidden)return;if(live||moving||mOn)raf=requestAnimationFrame(tick);}
 function wake(){if(!raf&&(seen||endSeen)&&!document.hidden){prev=performance.now()-16;raf=requestAnimationFrame(tick);}}
 function scrolled(){want=day();wantSun=sunAt();const b=top0+hero.offsetHeight-H*LAP-scrollY;root.classList.toggle('st7-past',b<64);if(last)root.classList.toggle('st7-end',last.getBoundingClientRect().top<innerHeight*.3);wake();}
 // ---- one canvas, two places: it follows the visitor from the hero to the ending
 function move(to){if(to===at||!live||!box)return;at=to;canvas.classList.remove('on');if(to==='end')box.insertBefore(canvas,box.querySelector('.st7-lshade'));else pin.insertBefore(canvas,shade);live.st.on=0;wave=0;live.fit();place(true);shown='';sign(performance.now());live.st.place=to;live.st.dawn=to==='hero'?sun:0;live.st.wave=0;live.frame(performance.now()+99,to==='end'?7:d,true);canvas.classList.add('on');wake();}
 addEventListener('scroll',scrolled,{passive:true});document.addEventListener('visibilitychange',wake);
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;settle();}).observe(pin);
 if(box)new IntersectionObserver(([e])=>{endSeen=e.isIntersecting;settle();},{rootMargin:'35% 0px'}).observe(box);
 function settle(){if(!seen&&!endSeen)return;load();move(seen?'hero':'end');wake();}
 let rw=0,rh=0;new ResizeObserver(()=>{const w=pin.clientWidth,h=pin.clientHeight;if(w===rw&&h===rh)return;rw=w;rh=h;measure();if(live)live.fit();scrolled();}).observe(pin);if(box)new ResizeObserver(()=>{if(at==='end'&&live)live.fit();place(true);}).observe(box);
 // ---- eyes and taps
 const look=e=>{if(!live)return;const el=e.currentTarget,b=el.getBoundingClientRect(),W=b.width,H=b.height,x=e.clientX-b.left,y=e.clientY-b.top,s=live.st;s.lx=cl((x-robot[0])/(W*.42),-1,1);s.ly=cl((y-robot[1])/(H*.42),-1,1);s.on=1;act=performance.now();if(e.pointerType==='mouse'){s.px=x/W*2-1;s.py=y/H*2-1;el.style.cursor=onBot(x,y)?'pointer':'';}};
 for(const el of[pin,box])if(el){el.addEventListener('pointermove',look,{passive:true});el.addEventListener('pointerdown',look,{passive:true});el.addEventListener('pointerleave',()=>{if(live){live.st.px=live.st.py=0;live.st.on=0;}});
 el.addEventListener('click',e=>{if(!live||e.target.closest('a,button,input'))return;const b=el.getBoundingClientRect();if(!onBot(e.clientX-b.left,e.clientY-b.top))return;if(at==='hero'&&d<1.9){live.st.peek=1;setTimeout(()=>{if(live)live.st.peek=0;},900);}else live.ping();act=performance.now();if(window.hbvTrack)hbvTrack('hero_robot_tap');});}
 // ---- 3D, only where a real graphics chip is available
 function able(){if(q.get('live'))return true;if(q.has('stills')||calm)return false;const c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return false;if(navigator.deviceMemory&&navigator.deviceMemory<=2)return false;
  try{const g=document.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:true});if(!g)return false;const x=g.getExtension('WEBGL_debug_renderer_info'),n=String(g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER)||''),ok=!!g.getExtension('EXT_color_buffer_float')||!!g.getExtension('EXT_color_buffer_half_float');const l=g.getExtension('WEBGL_lose_context');l&&l.loseContext();return ok&&!/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n);}catch(e){return false;}}
 async function load(){if(loading)return;loading=true;if(!able())return toStills();
  try{const url=new URL(dir+'scene.js'+(ver?'?'+ver:''),base).href,pre=document.createElement('link');pre.rel='modulepreload';pre.href=url;document.head.append(pre);
   // download during the opening intro, build after it, so the intro never stutters
   if(root.classList.contains('vl-intro-on'))await new Promise(r=>{const o=new MutationObserver(()=>{if(!root.classList.contains('vl-intro-on')){o.disconnect();setTimeout(r,150);}});o.observe(root,{attributes:true,attributeFilter:['class']});});
   // the mascot (../velo/velo.js) makes his entrance first; he lets go once he has landed, or as soon as the visitor scrolls
   if(window.__veloHold)await window.__veloHold;
   const[m]=await Promise.all([import(url),document.fonts?document.fonts.load('600 40px Kanit').catch(()=>{}):0]);const l=await m.start({canvas,phone,force:q.get('live'),onfail:toStills});if(!l)return;live=l;shown='';apply();sign(performance.now());live.frame(performance.now()+99,d,true);hero.classList.add('is-live');canvas.classList.add('on');settle();window.__st7=live;wake();}
  catch(e){console.warn('Street scene:',e);toStills();}}
 // ---- menu
 const menu=document.querySelector('.st7-menu'),mb=$('.st7-mb');if(menu&&menu.showModal){const nav=document.querySelector('.site-directory'),into=menu.querySelector('.st7-links');
  if(nav&&!into.children.length)nav.querySelectorAll('details').forEach(t=>{const s=document.createElement('section'),h=document.createElement('h3');h.textContent=t.querySelector('summary').textContent;s.append(h);t.querySelectorAll('a').forEach(a=>{const c=a.cloneNode(true);c.removeAttribute('id');s.append(c);});into.append(s);});
  mb.addEventListener('click',()=>{menu.showModal();mb.setAttribute('aria-expanded','true');});menu.addEventListener('close',()=>mb.setAttribute('aria-expanded','false'));
  // fetch the menu's pictures a few seconds in, or as soon as a finger or pointer reaches the button, so it opens with the street already there
  let got=0;const pics=()=>{if(got++)return;const small=matchMedia('(max-width:760px),(max-aspect-ratio:95/100) and (max-width:900px)').matches;for(const n of['bulbs',small?'menu-phone':'menu'])new Image().src='/assets/velorien/street/'+dir+n+'.webp';};
  for(const e of['pointerenter','touchstart','focus'])mb.addEventListener(e,pics,{once:true,passive:true});setTimeout(pics,6000);
 menu.addEventListener('click',e=>{if(e.target.closest('.st7-x')||e.target.closest('a'))menu.close();});}
 // ---- Christmas: the pictures, the scene and a small extra file come from street/xmas/ while <html> has the class "xmas" (date at the top of index.html)
 if(xmas){if(box)box.querySelectorAll('.st7-still source,.st7-still img').forEach(e=>{const a=e.srcset?'srcset':'src';e.setAttribute(a,e.getAttribute(a).replace('/street/','/street/xmas/'));});import(new URL('xmas/page.js'+(ver?'?'+ver:''),base).href).then(m=>{extra=m.start({pin,box,menu,calm,input,onBot,get:()=>({at,d,sun,live,own:own.trim(),typing})});}).catch(()=>{});}
 measure();want=d=day();wantSun=sun=sunAt();scrolled();text();place(true);if(document.fonts)document.fonts.ready.then(()=>place(true));
})();
