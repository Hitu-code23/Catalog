// ---------- Velo's life on the page
const doc=document,html=doc.documentElement,win=window,Q=(s,r=doc)=>r.querySelector(s),QA=(s,r=doc)=>[...r.querySelectorAll(s)];
const DEV=/[?&]velodev/.test(location.search),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,store=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){}};
const introOn=()=>html.classList.contains('vl-intro-on');let free=()=>{};
const WA='https://wa.me/971557858540?text='+encodeURIComponent('Hi Velorien, Velo sent me! I need a website.');
const axis=(a,x)=>{const c=cos(x),s=sin(x),t=1-c,[X,Y,Z]=a;return[t*X*X+c,t*X*Y+s*Z,t*X*Z-s*Y,t*X*Y-s*Z,t*Y*Y+c,t*Y*Z+s*X,t*X*Z+s*Y,t*Y*Z-s*X,t*Z*Z+c]};
const PET=[0,1,2,3].map(k=>m3(rz(k*PI/2),axis(nm([-1,1,0]),.17)));
function start(){
 if(doc.getElementById('velo'))return;
 const cv=doc.createElement('canvas');cv.id='velo';cv.setAttribute('aria-hidden','true');
 let gl;try{gl=Renderer(cv)}catch(e){if(DEV)throw e;return}if(!gl)return;
 const st=doc.createElement('style');st.textContent=`#velo{position:fixed;left:0;top:0;z-index:105;pointer-events:none;transform-origin:0 0;max-width:none}#velo-hit{position:fixed;left:0;top:0;z-index:45;border:0;padding:0;margin:0;background:none;border-radius:50%;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent}#velo-hit:active{cursor:grabbing}#velo-hit:focus-visible{outline:3px solid #7c5cff;outline-offset:2px}
#velo-b{position:fixed;left:0;top:0;z-index:46;width:236px;box-sizing:border-box;padding:14px 14px 12px;border-radius:20px;background:#fff;color:#1d1236;font:500 15px/1.35 Kanit,system-ui,sans-serif;box-shadow:0 18px 44px -12px rgba(46,20,110,.42),0 0 0 1px rgba(124,92,255,.16);transform-origin:var(--ox,20%) 100%;transition:opacity .22s,scale .32s cubic-bezier(.2,1.5,.4,1);scale:.4;opacity:0;visibility:hidden}#velo-b.on{scale:1;opacity:1;visibility:visible}
#velo-b p{margin:0 0 10px}#velo-b.mini{width:auto;padding:9px 14px;cursor:pointer}#velo-b.mini p{margin:0;white-space:nowrap}#velo-b.mini :is(i,.r,.s){display:none}#velo-b b{color:#6a3fe6;font-weight:600}#velo-b i{font-style:normal}#velo-b .r{display:flex;gap:8px}#velo-b .r>*{flex:1;min-height:40px;display:grid;place-items:center;border:0;border-radius:99px;font:600 14px/1 Kanit,system-ui,sans-serif;text-decoration:none;cursor:pointer;background:#efeaff;color:#4a22c9}#velo-b .r>a{background:#6d45ea;color:#fff}#velo-b .s{display:block;margin:9px 0 0;padding:4px 0;border:0;background:none;color:#6b6280;font:500 12.5px/1.2 Kanit,system-ui,sans-serif;cursor:pointer}#velo-b :focus-visible{outline:2px solid #6d45ea;outline-offset:2px}@media print{#velo,#velo-hit,#velo-b{display:none}}`;
 const hit=doc.createElement('button');hit.id='velo-hit';hit.type='button';hit.setAttribute('aria-label','Velo, the Velorien mascot. Say hi');hit.setAttribute('aria-expanded','false');
 const bub=doc.createElement('div');bub.id='velo-b';bub.setAttribute('role','dialog');bub.setAttribute('aria-label','Velo');const chat=Q('.vlc-launch');
 bub.innerHTML=`<p>Hi, I’m <b>Velo</b>.<i> Need a website?</i></p><div class="r"><a href="${WA}" target="_blank" rel="noopener">WhatsApp</a>${chat?'<button type="button" class="c">Ask me</button>':''}</div><button type="button" class="s">Sound: off</button>`;
 doc.head.append(st);doc.body.append(cv,hit,bub);

 // ---- sound: small and only after the visitor switches it on
 let ac=null,snd=false;const tone=(f0,f1,d,g=.08,type='sine',at=0)=>{if(!snd||!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.012);a.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d+.02)};
 const air=(d,f0,f1,g=.10)=>{if(!snd||!ac)return;const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=random()*2-1;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),a=ac.createGain(),t=ac.currentTime;s.buffer=b;q.type='bandpass';q.Q.value=.8;q.frequency.setValueAtTime(f0,t);q.frequency.exponentialRampToValueAtTime(f1,t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+d*.4);a.gain.linearRampToValueAtTime(0,t+d);s.connect(q).connect(a).connect(ac.destination);s.start()};
 const chirp=()=>{tone(620,980,.11,.09);tone(880,760,.16,.08,'sine',.12)},buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

 // ---- state
 let W=1,H=1,D=1,phone=false,S=100,Sb=100,T=0,q=1,mode='wait',mt=0,night=0;
 const c=[0,0,0],v=[0,0,0],cam=[0,0],ptr={x:0,y:0,t:-99,has:false},pose={yaw:0,pitch:0,roll:0,sq:1,lid:0,tilt:0,squint:0,lx:0,ly:0,mw:.185,mh:.15,mc:1,tip:0,pin:1,ff:0,aL:0,aR:0,wave:0,grab:[0,0],gp:[[0,0,0],[0,0,0]],w:[0,0,0]};
 const goal={lid:0,tilt:0,squint:0,mw:.185,mh:.15,mc:1,tip:0,ff:0,aL:0,aR:0};let spin=0,rate=1.2,rateG=1.2,blinkAt=2,act=null,actT=0,nextAct=6,lastInput=0,sleepy=false,look=null;
 const hole={x:0,y:0,fix:null,R:0,o:0,crack:0,bump:0,seed:[]};let bits=[],paper=lin('#fff7e8');
 const size=()=>{W=html.clientWidth;H=win.innerHeight;D=1.55*max(W,H);phone=W<760;Sb=phone?62:88;};
 size();S=Sb;c[0]=W/2;c[1]=200;cam[0]=W/2;cam[1]=-H/2;

 // ---- the page feels him: wind on the cards, a shake when something heavy happens
 let soft=[],ledges=[],scanAt=-9;const lastW=new WeakMap();
 const scan=()=>{scanAt=T;const m=Q('main')||doc.body;soft=QA('h2,h3,p,li,img,a.vh-btn,article,.vh-card',m).filter(e=>e.offsetWidth&&!e.closest('.st7,.st7-last,dialog')).slice(0,400);
  ledges=QA('*',m).filter(e=>{const w=e.offsetWidth,h=e.offsetHeight;if(w<150||w>820||h<64||h>900||e.closest('.st7,.st7-last,dialog'))return false;const s=getComputedStyle(e);return parseFloat(s.borderTopLeftRadius)>=10&&s.position!=='fixed'&&(!/^rgba\(.*, 0\)$|transparent/.test(s.backgroundColor)||s.backgroundImage!=='none')}).slice(0,160)};
 const gust=(x,y,r,dir,pow)=>{if(calm)return;let n=0;for(const e of soft){if(n>8)break;const b=e.getBoundingClientRect();if(b.bottom<0||b.top>H||b.width>W*.96)continue;const dx=max(b.left-x,0,x-b.right),dy=max(b.top-y,0,y-b.bottom);if(dx*dx+dy*dy>r*r)continue;const l=lastW.get(e);if(l&&T-l<.8)continue;lastW.set(e,T);n++;const k=pow*(b.width<260?1.5:1),a=dir*k;try{e.animate([{transform:'none'},{transform:`translate(${a*7}px,${-k*3}px) rotate(${a*1.3}deg)`,offset:.22},{transform:`translate(${-a*3}px,${k}px) rotate(${-a*.6}deg)`,offset:.5},{transform:`translate(${a*1.2}px,0) rotate(${a*.25}deg)`,offset:.75},{transform:'none'}],{duration:950,easing:'ease-out',composite:'add'})}catch(_){}}};
 const quake=(p,d=360)=>{if(calm)return;const k=[{translate:'0 0'}];for(let i=1;i<8;i++){const f=(1-i/8)*p;k.push({translate:`${(i%2?1:-1)*f}px ${(i%3-1)*f*.8}px`})}k.push({translate:'0 0'});if(heroOn()){const z=k.map((a,i)=>({...a,scale:String(1+(i&&i<8?(1-i/8)*p*2.6/min(W,H):0))}));for(const x of QA('.st7-still,.st7-live,.st7-ui',Q('.st7-pin')))try{x.animate(x.matches('.st7-ui')?k:z,{duration:d,easing:'linear'})}catch(_){}return}for(const e of QA('main>section'))  {const b=e.getBoundingClientRect();if(b.bottom>0&&b.top<H&&!e.matches('.st7'))for(const x of e.children)try{x.animate(k,{duration:d,easing:'linear'})}catch(_){}}};

 // ---- where he may be: never on words, links or pictures
 const busy=(x,y)=>{if(x<4||x>W-4||y<4||y>H-4)return 1;const e=doc.elementFromPoint(x,y);if(!e)return 0;if(e.closest('a,button,input,label,select,textarea,p,li,h1,h2,h3,h4,h5,h6,img,svg,video,canvas,iframe,picture,summary,small,strong,.nav,.vlc-launch,.mobile-cta'))return 1;for(const n of e.childNodes)if(n.nodeType===3&&n.data.trim())return 1;return 0};
 const top=()=>{const n=Q('header.nav');return n?max(0,n.getBoundingClientRect().bottom):0};
 let lastL=null;const bar=()=>{const e=phone&&Q('.mobile-cta');if(!e)return null;const b=e.getBoundingClientRect();return b.width&&b.top<H-20&&b.top>H*.6&&+getComputedStyle(e).opacity>.2?b:null};
 const perch=()=>{if(heroOn()){const e=Q('.st7-side h1');if(e){const b=e.getBoundingClientRect();if(b.width&&b.top>H*.3&&b.top<H-10)return{el:e,hero:1}}return{corner:1}}if(T-scanAt>12||!ledges.length)scan();const t=top(),s=Sb,out=[];
  for(const e of ledges){const b=e.getBoundingClientRect();if(+getComputedStyle(e).opacity<.6||e.parentElement&&+getComputedStyle(e.parentElement).opacity<.6||b.top<t+s*1.75||b.top>H-(phone?150:70)||b.right<40||b.left>W-40)continue;for(const f of[.84,.5,.16]){const x=b.left+b.width*f,dx=s*.52;if(x<dx||x>W-dx||(x>W-110&&b.top>H-220))continue;let n=0;for(const[a,h]of[[-1,.12],[0,.12],[1,.12],[-1,.6],[0,.6],[1,.6],[0,1.1],[0,1.5],[-.6,1.05],[.6,1.05]])n+=busy(x+a*dx,b.top-h*s-3);if(!n)out.push({el:e,f,k:(e===lastL?-2:0)+random()*1.2-abs(b.top-H*.55)/H})}}
  out.sort((a,b)=>b.k-a.k);if(bar()&&random()<.6)return{corner:1};
  if(out.length){lastL=out[0].el;return out[0]}return{corner:1}};
 const ledge=p=>{if(p.el){const b=p.el.getBoundingClientRect();if(p.hero)return[b.right-Sb*.56,b.top-6];return[b.left+b.width*p.f,b.top]}const k=bar();return k?[k.left+S*.80,k.top+1]:[S*.72+(phone?6:12),H-(phone?6:4)]};
 const spot=r=>{let best=null;for(let iy=0;iy<7;iy++)for(let ix=0;ix<9;ix++){const x=L(r*1.25,W-r*1.25,ix/8),y=L(top()+r*1.35,H-r*1.45,iy/6);let n=0;for(let k=0;k<12;k++){const a=k*.5236;n+=busy(x+cos(a)*r*.95,y+sin(a)*r*.95)}for(let k=0;k<6;k++){const a=k*1.047;n+=busy(x+cos(a)*r*.5,y+sin(a)*r*.5)}n+=busy(x,y)+abs(x/W-(phone?.5:.62))*13+abs(y/H-.52)*9;if(!best||n<best[2])best=[x,y,n]}return best};
 const ground=(x,y)=>{let e=doc.elementFromPoint(x,y);while(e){const m=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.5))return m.slice(0,3).map(z=>{z/=255;return z<=.04045?z/12.92:((z+.055)/1.055)**2.4});e=e.parentElement}return lin('#ffffff')};

 // a place on the screen <-> a place in the room, at a given height above the page
 const scr=(x,y,z)=>{const k=1-z/D;return[W/2+(x-W/2)*k,-H/2+(H/2-y)*k,z]},onS=()=>{const k=D/(D-c[2]);return[W/2+(c[0]-W/2)*k,H/2-(c[1]+H/2)*k,c[2]]};
 // ---- modes
 const set=(m)=>{mode=m;mt=0};let P=null,fly=null,moved=0,sy=win.scrollY,sv=0,stillT=0,held=null,openT=-1;
 const go=(to,o={})=>{P=to;const f=ledge(to);const a=onS();fly={a,s0:S,d:o.d||cl(hypot(f[0]-a[0],f[1]-a[1])/620,.85,1.9),z:o.z??(phone?.20:.24)*D,arc:o.arc??1,side:random()<.5?-1:1};set('fly');shut();goal.tip=1;rateG=26;air(fly.d,500,1500,.05)};
 const holeY=()=>hole.fix?hole.y+hole.fix.getBoundingClientRect().top:hole.y-win.scrollY;
 const breakout=()=>{const first=heroOn(),s=phone?104:158,r=s*.66,p=first?[W*(phone?.5:.34),H*(phone?.42:.44)]:spot(r);S=s;hole.x=p[0];hole.fix=first?Q('.st7-pin'):null;hole.y=p[1]+(first?0:win.scrollY);night=first?1:0;hole.R=r;hole.o=0;hole.crack=0;hole.bump=0;paper=first?lin('#33266b'):ground(p[0],p[1]);hole.seed=[];let a=-PI;while(a<PI-.12){const w=.30+random()*.24;hole.seed.push([a,min(PI,a+w),.86+random()*.14,random()]);a+=w}hole.seed[hole.seed.length-1][1]=PI;c[0]=p[0];c[1]=-p[1];c[2]=-9e3;pose.pin=0;store('velo','met');set('break')};
 const shut=()=>{bub.classList.remove('on');hit.setAttribute('aria-expanded','false');openT=-1};
 const open=(auto)=>{mini=!!(auto&&phone&&P&&P.hero);bub.classList.toggle('mini',mini);place();bub.classList.add('on');hit.setAttribute('aria-expanded','true');openT=auto?T:1e9;om=moved;act='wave';actT=0;chirp()};
 const place=()=>{const f=D/(D-c[2]),x=cam[0]+(c[0]-cam[0])*f,y=-(cam[1]+(c[1]-cam[1])*f),s=S*f,w=mini?bub.offsetWidth:236,h=bub.offsetHeight||140;let bx=x-w*.2,by=y-s*1.02-h;if(by<top()+6){by=cl(y-h*.6,top()+6,H-h-8);bx=x+s*.72;if(bx+w>W-8)bx=x-s*.72-w}bx=cl(bx,8,W-w-8);bub.style.setProperty('--ox',cl((x-bx)/w*100,8,92)+'%');bub.style.transform=`translate(${bx|0}px,${by|0}px)`};
 const wake=()=>{lastInput=T;if(sleepy){sleepy=false;act='hop';actT=0}};

 const smooth=(o,k,g,r,dt)=>{o[k]+=(g-o[k])*(1-exp(-r*dt))};
 const pace=()=>mt<3.02?1.5:1.12;
 function brk(dt_){const dt=dt_*pace();// he breaks out of the page; every number is a time in seconds
  const t=mt,s=S,hx=hole.x,hy=-holeY(),R=hole.R,th=(a,w)=>exp(-(((t-a)/w)**2));
  hole.bump=.55*th(.16,.10)+1.0*th(.74,.11)+.28*ss(.05,.2,t)*(1-ss(.98,1.05,t));hole.crack=t<.74?0:t<1.05?.42*ss(.74,.80,t)+.58*ss(1.0,1.05,t):1-ss(6.3,7.0,t);
  hole.o=t<1.04?0:t<5.3?back((t-1.04)/.42,2.2):1-ss(5.3,6.3,t);
  const hit_=(a,f)=>{if(t>=a&&t-dt<a)f()};hit_(.12,()=>{quake(5);tone(90,50,.2,.25);buzz(12)});hit_(.70,()=>{quake(9);tone(80,42,.25,.3);buzz(18)});hit_(1.04,()=>{quake(15,520);buzz([30,20,40]);air(.35,900,3200,.2);for(let i=0;i<34;i++){const a=random()*2*PI,k=random();bits.push({p:[hx+cos(a)*R*k,hy+sin(a)*R*k,4],v:[cos(a)*(80+260*random()),sin(a)*(80+240*random())+120,300+random()*D*1.05],r:[random()*6,random()*6,random()*6],w:[random()*12-6,random()*12-6],s:R*(.05+.12*random()),t:0})}gust(hx,-hy,R*3,1,1.4)});
  // his two hands on the edge
  for(const i of[0,1]){const sd=i?1:-1,a=1.32+i*.24,u=cl((t-a)/.24),k=1-ss(3.02,3.16,t);pose.grab[i]=t<a?1:k;const e=back(u,1.5);pose.gp[i]=[hx+sd*L(.40,.80,e)*R,hy+L(-1.1,-.52,e)*R,L(-.7*s,.30*s,e)+sin(PI*u)*.25*s]}
  const pk=ss(1.86,2.36,t),cr=ss(2.86,3.02,t),po=cl((t-3.02)/.30),pb=back(po,1.6),ap_=ss(4.25,5.05,t),zc=D*(phone?.60:.64),fx=phone?W*.5:W*.55,fy=H*.52,ck=zc/D,bx=W/2+(fx-W/2)*(1-ck)+(cam[0]-W/2)*ck*.82,by=-H/2+(H/2-fy)*(1-ck)+(cam[1]+H/2)*ck*.82;
  let x=hx,y=hy+L(-1.75,-.16,pk)*s-.12*s*cr*(1-po)+.42*s*pb,z=L(-1.9,-.46,pk)*s-.16*s*cr*(1-po)+1.62*s*pb;const hv=ss(3.3,3.6,t);y+=hv*sin(t*3.2)*.05*s;
  x=L(x,bx,ap_);y=L(y,by-.02*s,ap_)+sin(PI*ap_)*.25*s;z=L(z,zc,ap_);const nx=[x,y,z];for(let i=0;i<3;i++){v[i]=dt?(nx[i]-c[i])/dt:0;c[i]=nx[i]}if(t<1.2)v.fill(0);
  pose.sq=1-.12*cr*(1-po)+.20*sin(PI*cl((t-3.02)/.34))-.13*th(3.42,.08)+.03*sin(t*6.4)*hv;pose.pin=t<3.12?0:cl(1-exp(-(t-3.12)*9)*cos((t-3.12)*24),0,1.35);goal.tip=t>3.45?1:0;rateG=t>3.2?28:0;
  const dog=ss(3.50,3.62,t)*(1-ss(3.95,4.1,t));pose.yaw=.42*sin(t*31)*dog+.05*sin(t*2);pose.roll=.10*sin(t*31+1)*dog+.10*sin(t*2.2)*ss(5,5.3,t);pose.pitch=-.16*pk*(1-po)+.10*ap_*(1-ss(4.9,5.1,t));
  look=t<2.36?[0,.1]:t<2.58?[-.55,.05]:t<2.84?[.55,.05]:t<4.3?[0,0]:null;goal.lid=t>2.52&&t<2.60?1:t>3.5&&t<4.0?1:0;goal.squint=t>5.1?.35:0;goal.tilt=0;
  if(t<3.0){goal.mw=.075;goal.mh=.0;goal.mc=.3}else if(t<3.5){goal.mw=.10;goal.mh=.15;goal.mc=-.5}else{goal.mw=.185;goal.mh=.13+.05*sin(t*13)*ss(5.1,5.2,t)*(1-ss(5.9,6,t));goal.mc=1}
  goal.ff=1;goal.aL=1;goal.aR=1;pose.wave=ss(5.0,5.2,t)*(1-ss(6.0,6.2,t));hit_(3.04,()=>{tone(300,900,.16,.16);air(.3,500,2600,.14);quake(6)});hit_(5.08,chirp);
  if(t>6.05){look=null;go(perch(),{z:D*.03,d:phone?1.4:1.6,arc:1.5});return}
  if(hy>H*.4||-hy<-R||-hy>H+R){if(t<3.02){hole.o=hole.crack=hole.bump=0;c[2]=D*.2;c[1]=R;pose.pin=1;pose.grab=[0,0];go(perch())}}}
 function heal(dt){if(!hole.o&&!hole.crack)return;const t=mt+(mode==='fly'?6.05:99);hole.o=max(0,min(hole.o,1-ss(5.3,6.3,t)));if(hole.o<.004)hole.o=0;hole.crack=min(hole.crack,1-ss(6.3,7.0,t));hole.bump=0}
 function live(dt){
  pose.grab[0]=pose.grab[1]=0;smooth(pose,'pin',mode==='sit'?1-.52*duck:1,8,dt);if(mode!=='sit')duck=0;
  if(mode==='fly'){const u=cl(mt/fly.d),e=ss(0,1,u),b=ledge(P);S=L(fly.s0,Sb,e);const z=min(D*.68,L(fly.a[2],S*.50,ss(.12,.95,u))+sin(PI*u)*fly.z*(1-.4*u)),nx=scr(L(fly.a[0],b[0],e)+sin(PI*u)*fly.side*fly.arc*S*.5,L(fly.a[1],b[1]-S*.53,ss(0,.92,u))-sin(PI*u)*S*(.9+fly.arc*.4),z);for(let i=0;i<3;i++){v[i]=L(v[i],(nx[i]-c[i])/max(dt,.001),.5);c[i]=nx[i]}
   goal.tip=u<.86?1:0;goal.ff=u<.9?1:0;goal.aL=goal.aR=u<.88?1:0;goal.lid=0;goal.squint=.1;goal.mw=.185;goal.mh=.15;goal.mc=1;pose.wave=0;look=null;rateG=u<.86?26:3;smooth(pose,'roll',cl(-v[0]/900,-.5,.5),7,dt);smooth(pose,'pitch',cl(-v[1]/2600,-.25,.25),7,dt);smooth(pose,'yaw',cl(v[0]/1500,-.45,.45),7,dt);smooth(pose,'sq',1+cl(abs(v[1])/6000,0,.08),10,dt);
   if(hypot(v[0],v[1])>260){const f=D/(D-c[2]);gust(cam[0]+(c[0]-cam[0])*f,-(cam[1]+(c[1]-cam[1])*f),S*1.5*f,Math.sign(v[0])||1,phone?.7:1)}
   if(u>=1){free();set('sit');v.fill(0);act='land';actT=0;nextAct=T+5+random()*5;rateG=1.1;moved=0;tone(240,120,.12,.12);if(fly.arc>1.2)quake(4,240);if(store('velo')==='met'&&!store('velohi')){store('velohi','1');setTimeout(()=>mode==='sit'&&open(true),500)}}}
  else if(mode==='sit'){const b=ledge(P),t=top();S+=(Sb-S)*(1-exp(-6*dt));let hop=0,sq=1,ro=0,ya=0,pi=0;goal.tip=0;goal.ff=0;goal.aL=goal.aR=0;goal.squint=0;goal.mw=.185;goal.mh=.15;goal.mc=1;pose.wave=0;look=null;
   actT+=dt;const a=actT;
   if(act==='land'){sq=1-.20*exp(-(((a-.05)/.07)**2))+.10*exp(-(((a-.20)/.07)**2))-.04*exp(-(((a-.34)/.07)**2));if(a>.6)act=null}
   else if(act==='wave'){pose.wave=ss(0,.2,a)*(1-ss(1.7,2,a));goal.squint=.30;ro=.05*sin(a*7)*pose.wave;goal.mh=.15+.03*sin(a*14);if(a>2)act=null}
   else if(act==='hop'){const h=a%.5;hop=a<1?sin(PI*cl(h/.36))*.20*S:0;sq=a<1?1+.10*sin(PI*cl(h/.36))-.12*exp(-(((h-.42)/.05)**2)):1;goal.squint=.35;if(a>1.05)act=null}
   else if(act==='look'){look=a<.8?[-.5,.05]:a<1.7?[.5,.10]:a<2.4?[0,-.35]:null;if(a>2.4)act=null}
   else if(act==='whirl'){rateG=a<1.2?24:1.1;goal.tip=a<1.3?.55:0;look=[0,-.42];hop=a>.3&&a<1.3?(1-cos((a-.3)*2*PI))*.05*S:0;goal.mw=.11;goal.mh=.13;goal.mc=0;if(a>1.9){act=null;rateG=1.1}}
   if(sleepy){goal.lid=1;goal.mw=.05;goal.mh=.05;goal.mc=-.4;sq=1+.035*sin(T*1.7);rateG=.25;ro=.05}else goal.lid=0;
   if(!act&&!sleepy){rateG=hot?5:1.1;goal.squint=hot?.40:0;sq=1+.012*sin(T*2.4);if(T>nextAct){act=['look','hop','whirl','look','wave'][random()*5|0];actT=0;nextAct=T+7+random()*8}if(T-lastInput>38&&openT<0)sleepy=true}
   smooth(pose,'sq',sq,26,dt);smooth(pose,'roll',ro+cl(sv/9000,-.16,.16),10,dt);smooth(pose,'pitch',cl(sv/7000,-.2,.2)*.6+pi,10,dt);smooth(pose,'yaw',ya+(look?0:cl((ptr.x-b[0])/W,-.35,.35)*(ptr.has?1:0)),4,dt);
   {const k=!P.el&&bar();if(!P.el&&(mt<dt*1.5||stillT>.4&&stillT<.45))crowd=phone||busy(b[0]-S*.42,b[1]-S*.6)||busy(b[0]+S*.45,b[1]-S*.6)||busy(b[0],b[1]-S*1.3);duck+=((!P.el&&crowd&&!act&&openT<0&&mt>2.4?1:0)-duck)*(1-exp(-7*dt));duckY=k?k.top:H;if(duck>.3)goal.tip=.9;const n=scr(b[0],b[1]-S*.53*pose.sq-hop+duck*S*.43,S*.50+hop*.6);for(let i=0;i<3;i++)c[i]=n[i]}v.fill(0);
   const lost=P.hero?!heroOn()||b[1]<S*1.4||b[1]>H-4:P.el&&(b[1]<t+S*1.2||b[1]>H-16||!P.el.isConnected);
   if(lost)cruise();else if(P.hero){if(moved>H*1.1&&stillT>.45&&openT<0){moved=0;go(P,{arc:1.7,d:1.5})}}else if(!P.el&&moved>H*1.1&&stillT>.45&&openT<0){moved=0;const n=perch();if(n.el)go(n)}else if(P.el&&stillT>.45&&stillT<.5&&openT<0&&[[0,.3],[0,.9]].some(k=>busyOver(b[0]+k[0]*S,b[1]-k[1]*S)))go(perch())}
  else if(mode==='cruise'){// the visitor is scrolling: he floats beside, then finds a new seat
   const[tx,ty]=scr(W-S*(phone?.85:1.15),(phone?H*.36:H*.42)-sin(T*2.6)*S*.10,D*.16);for(const[i,g]of[[0,tx],[1,ty],[2,D*.16]]){const a=(g-c[i])*16-v[i]*7.2;v[i]+=a*dt;c[i]+=v[i]*dt}goal.tip=1;goal.ff=1;goal.aL=goal.aR=1;goal.lid=0;goal.squint=0;look=[0,cl(sv/2600,-.3,.3)];rateG=20+min(16,abs(sv)/90);smooth(pose,'roll',cl(-v[0]/900,-.4,.4),7,dt);smooth(pose,'pitch',cl(sv/5000,-.3,.3),7,dt);smooth(pose,'yaw',cl(v[0]/1500,-.4,.4),7,dt);smooth(pose,'sq',1,9,dt);if(stillT>.42&&mt>.5)go(perch())}
  else if(mode==='held'){const f=(D-c[2])/D,tx=cam[0]+(held.x-cam[0])*f,ty=cam[1]+(-held.y-cam[1])*f-S*.05;for(const[i,g]of[[0,tx],[1,ty],[2,D*.20]]){const a=(g-c[i])*190-v[i]*19;v[i]+=a*dt;c[i]+=v[i]*dt}goal.tip=0;goal.ff=1;goal.aL=goal.aR=1;goal.lid=0;goal.squint=0;goal.mw=.09;goal.mh=.13;goal.mc=-.3;rateG=4+hypot(v[0],v[1])/60;look=null;smooth(pose,'roll',cl(-v[0]/700,-.8,.8),9,dt);smooth(pose,'pitch',cl(v[1]/1600,-.5,.5),9,dt);smooth(pose,'yaw',0,6,dt);smooth(pose,'sq',1.06,9,dt)}}
 const busyOver=(x,y)=>busy(x,y);
 const cruise=()=>{set('cruise');shut();act=null;sleepy=false};
 let duck=0,duckY=0,crowd=false,hot=false,run=true;const stop=()=>{run=false;free();cv.remove();hit.remove();bub.remove();for(const[t,e,f,o]of evs)t.removeEventListener(e,f,o)};

 const heroOn=()=>{const n=Q('.st7-next');if(n)return n.getBoundingClientRect().top>H*.42;const h=Q('.st7');return!!h&&h.getBoundingClientRect().bottom>H*.30};
 const blocked=()=>!!Q('dialog[open],.vlc-panel.is-open,.vlc-panel[aria-hidden="false"]');
 function update(dt){T+=dt;mt+=dt*(mode==='break'?pace():1);const y=win.scrollY,d=y-sy;sy=y;sv=L(sv,dt?d/dt:0,.3);moved+=abs(d);if(abs(d)>.5){stillT=0;lastInput=T;if(!introOn())free()}else stillT+=dt;
  const px=ptr.has&&T-ptr.t<6?cl((ptr.x/W-.5)*2,-1,1):.35*sin(T*.45),py=ptr.has&&T-ptr.t<6?cl((ptr.y/H-.5)*2,-1,1):.25*sin(T*.37);smooth(cam,0,W/2+px*W*.17,4,dt);smooth(cam,1,-H/2-py*H*.13,4,dt);
  const hero=heroOn();
  if(mode==='wait'){if(!introOn()&&!blocked()&&stillT>(hero?.12:.35)){if(!store('velo')&&!calm)breakout();else{c[0]=W*.8;c[1]=S*2;c[2]=D*.12;v.fill(0);if(calm){P=perch();S=Sb;set('sit')}else go(perch())}}}
  if(mode==='break')brk(dt);else{heal(dt);live(dt)}
  if(!run)return;for(const k in goal)smooth(pose,k,goal[k],k==='lid'?26:k[0]==='m'?16:9,dt);
  if(mode!=='break'&&!sleepy){if(T>blinkAt){blinkAt=T+2.2+random()*3.6;blink=.16}}blink=max(0,blink-dt);
  const f=D/(D-c[2]),ex=cam[0]+(c[0]-cam[0])*f,ey=-(cam[1]+(c[1]-cam[1])*f)-S*.05*f;let g=look;if(!g)g=ptr.has&&T-ptr.t<8?[cl((ptr.x-ex)/(W*.32),-1,1)*.52,cl((ptr.y-ey)/(H*.36),-1,1)*.42]:[0,0];smooth(pose,'lx',g[0],12,dt);smooth(pose,'ly',g[1],12,dt);
  rate+=(rateG-rate)*(1-exp(-3.4*dt));spin+=rate*dt;for(let i=0;i<3;i++)smooth(pose.w,i,cl(-v[i]/(S*5.5),-1.5,1.5)+(i===1?.0:0),12,dt);if(rate>8&&mode!=='break'||mode==='break'&&mt>3.5)pose.w[1]=L(pose.w[1],-.55*pose.tip,.15);
  for(const b of bits){b.t+=dt;b.v[1]-=520*dt;for(let i=0;i<3;i++)b.p[i]+=b.v[i]*dt;b.r[0]+=b.w[0]*dt;b.r[1]+=b.w[1]*dt}bits=bits.filter(b=>b.t<1.7&&b.p[2]<D*.9);
  if(openT>=0&&openT<1e8&&T-openT>(mini?5:9)||openT>=0&&moved-om>H*.7)shut();if(bub.classList.contains('on'))place()}
 let mini=false,om=0,blink=0,reg=[0,0,1,1];
 function draw(dtf){const vis=mode!=='wait'&&!(mode==='break'&&mt<1.02),full=hole.o>0||hole.crack>0||hole.bump>.001||bits.length||mode==='break';cv.style.visibility=vis||full?'':'hidden';hit.style.visibility=vis&&mode!=='break'?'':'hidden';if(!vis&&!full)return;
  const f=D/(D-c[2]),sx=cam[0]+(c[0]-cam[0])*f,syy=-(cam[1]+(c[1]-cam[1])*f),s=S*f;let r;{const z=max(0,c[2]),hx=c[0]+z*.20,hy_=-c[1]+z*.34,hr_=S*.72+z*.24,x0=min(sx-s*1.35,hx-hr_),x1=max(sx+s*1.35,hx+hr_),y0=min(syy-s*1.62,hy_-hr_-S*.7),y1=max(syy+s*1.0,hy_+hr_),w=Math.ceil((x1-x0)/64)*64,h=Math.ceil((y1-y0)/64)*64;r=full||w*h>W*H*.6||w>W*1.5?[0,0,W,H]:[x0|0,y0|0,w,h]}
  if(r[0]!==reg[0]||r[1]!==reg[1])cv.style.transform=`translate(${r[0]}px,${r[1]}px)`;if(r[2]!==reg[2]||r[3]!==reg[3]){cv.style.width=r[2]+'px';cv.style.height=r[3]+'px'}reg=r;const cut=mode==='sit'&&duck>.01&&duckY?`inset(0 0 ${max(0,r[1]+r[3]-duckY)}px 0)`:'';if(cv.style.clipPath!==cut)cv.style.clipPath=cut;
  const big=r[2]*r[3]>4e5,dpr=min(win.devicePixelRatio||1,big?(phone?1.5:1.5):2)*(q<.6?.62:q<.8?.82:1),C=[cam[0],cam[1],D];gl.begin(r,C,dpr);
  const hy=-holeY(),HU=[hole.x,hy,hole.o>0?hole.R:0,hole.o],off=c[2]<0?0:1,sh=[];
  // his shadow on the page: further away = softer and further down, that is what lifts him off the screen
  const sha=(p,rad,al)=>{const z=max(0,p[2]),k=al*off/(1+z/(S*2.2));sh.push([p[0]+z*.20,p[1]-z*.34,rad*(1+z/D*.5),rad*.20+z*.20,k])};
  const R=m3(m3(ry(pose.yaw+atan2(cam[0]-c[0],D-c[2])*.82),rx(pose.pitch-atan2(cam[1]-c[1],D-c[2])*.55)),rz(pose.roll)),w=1/sqrt(pose.sq),sc=[S*w,S*pose.sq,S*w],o=[0,1,2].map(i=>c[i]-R[3+i]*sc[1]*BC[1]),M=comp(o,R,sc);
  const arms=[0,1].map(i=>{const sd=i?1:-1,a=i?pose.aR:pose.aL,wv=i?pose.wave:0;let p=[L(.485,.56,a),L(.44,.60,a),L(.08,.05,a)],th=L(.55,1.50,a);p=[L(p[0],.50,wv),L(p[1],.78,wv),L(p[2],.16,wv)];th=L(th,-.55+.38*sin(T*13),wv);const g=pose.grab[i],Ra=m3(rz(sd*L(th,-.35,g)),rx(L(.10,1.05,g))),m=comp([sd*p[0],p[1],p[2]],Ra,[1,1,1]),X=mul(M,m);if(g>0)for(let k=0;k<3;k++)X[12+k]=L(X[12+k],pose.gp[i][k],g);return{M:X,R:m3(R,Ra)}});
  const feet=[-1,1].map(sd=>{const a=pose.ff,Ra=m3(ry(sd*.22),rx(L(-.05,.55+.10*sin(T*5+sd),a)));return{M:mul(M,comp([sd*L(.185,.18,a),L(.075,.015,a),L(.20,.10,a)],Ra,[1,1,1])),R:m3(R,Ra)}});
  const eyes=EYES.map(e=>{const p=ap(M,e),F=m3(frame(nm([cam[0]-p[0],cam[1]-p[1],D-p[2]])),rz(pose.roll));return{M:comp(p,F,[ER*sc[0],ER*sc[1],ER*sc[2]]),R:F}});
  const t=pose.tip,pin=pose.pin,h=[.015*(1-t),L(1.415,1.33,t),L(.05,.02,t)],b0=[0,.97,-.02],b2=[h[0],L(.97,h[1]-.03*t,min(1,pin)),h[2]-.035*(1-t)],b1=[(b0[0]+b2[0])/2-.05*(1-t)*pin,(b0[1]+b2[1])/2,(b0[2]+b2[2])/2-.05+.03*t],hp=[h[0],L(.99,h[1],min(1,pin)),h[2]],Rh=rx(-1.22*t),step=min(PI/2,rate*min(.034,dtf||.016)),n=step>.30?7:1,ghost=[];
  for(let j=0;j<n;j++){const Rs=m3(Rh,rz(-spin+(n>1?j/n*step:0)));ghost.push(PET.map(k=>{const Rk=m3(Rs,k);return{M:mul(M,comp(hp,Rk,[pin,pin,pin])),R:m3(R,Rk)}}))}
  const cR=m3(Rh,rz(-spin)),cs=.25*.125*max(.001,pin);
  sha([c[0],c[1],c[2]],S*.45,.46);const hw=ap(M,hp);for(let k=0;k<4;k++){const a=-spin+k*PI/2+.78,rr=.17*pin,q_=ap(M,[hp[0]+cos(a)*rr,hp[1]+sin(a)*rr*L(1,.3,t),hp[2]]);sha([q_[0],q_[1],hw[2]],S*.095*pin,.32*min(1,pin)*(n>1?.6:1))}for(const a of arms)sha([a.M[12],a.M[13],a.M[14]],S*.10,.30);
  gl.page(sh,[hole.x,hy,hole.R*1.5,hole.bump],[hole.x,hy,hole.R,hole.crack],HU,T,night);
  if(hole.o>0||bits.length){const pp=[],pn=[],pd=[],tri=(a,b,d,k,u,hh)=>{const nn=nm(crs(b.map((x,i)=>x-a[i]),d.map((x,i)=>x-a[i])));for(const x of[a,b,d]){pp.push(...x);pn.push(...nn)}pd.push(k,u,hh,k,u,hh,k,u,hh)};
   if(hole.o>0){const op=hole.o,seg=7;for(const[a0,a1,ln,rn]of hole.seed){const am=(a0+a1)/2,len=hole.R*HRj(am)*ln,hw_=(a1-a0)/2;let rad=hole.R,zz=0;const row=[];for(let k=0;k<=seg;k++){const s_=k/seg,ph=op*(1.02+rn*.3+1.9*s_);if(k){rad-=cos(ph)*len/seg;zz+=sin(ph)*len/seg}const wd=hw_*Math.pow(1-s_,.85)*hole.R,ta=[-sin(am),cos(am)],bx=k?0:1;const mk_=sg=>{if(!k){const a=am+sg*hw_,r_=hole.R*HRj(a);return[hole.x+cos(a)*r_,hy+sin(a)*r_,.5]}const r_=rad*HRj(am);return[hole.x+cos(am)*r_+ta[0]*sg*wd,hy+sin(am)*r_+ta[1]*sg*wd,zz+.5]};row.push([mk_(-1),mk_(1)])}const fl=1-ss(.0,.12,op);for(let k=0;k<seg;k++){const[a,b]=row[k],[d,e]=row[k+1];tri(a,b,e,k/seg,fl,0);if(k<seg-1)tri(a,e,d,k/seg,fl,0)}}}
   for(const b of bits){const m=m3(rx(b.r[0]),ry(b.r[1])),k=b.s*min(1,(1.7-b.t)*3),z=[[0,1,0],[-.8,-.6,0],[.9,-.4,0]].map(u=>[0,1,2].map(i=>b.p[i]+k*(m[i]*u[0]+m[3+i]*u[1])));tri(z[0],z[1],z[2],1,0,0)}
   gl.g.enable(gl.g.DEPTH_TEST);gl.paper(pp,pn,pd,paper)}
  if(vis&&c[2]>-8e3){const px=s*dpr,Ks=[14,19,26,34,46,60],K=Ks.reduce((a,b)=>abs(b-px*.75/3.4)<abs(a-px*.75/3.4)?b:a),wi=pose.w,Rt=[0,1,2].map(i=>R[i*3]*wi[0]+R[i*3+1]*wi[1]+R[i*3+2]*wi[2]);
   gl.velo({M,R,arms,feet,eyes,hole:HU,pin,b0,b1,b2,core:mul(M,comp(hp,cR,[cs,cs,cs])),coreR:m3(R,cR),lid:[max(pose.lid,blink>0?sin(PI*(1-blink/.16)):0),pose.tilt,pose.squint,0],look:[pose.lx,pose.ly],mouth:[pose.mw,pose.mh,pose.mc,0],ghost,N:Math.round(cl(px*.098/1.05,9,30)*(q<.6?.55:q<.8?.75:1)),K,wind:Rt})}
  const hs=max(48,s*1.12)|0;hit.style.width=hs+'px';hit.style.height=(cut?max(30,min(hs,duckY-syy+hs/2)):hs)+'px';hit.style.transform=`translate(${sx-hs/2|0}px,${syy-hs/2|0}px)`}

 // ---- hands, eyes and ears
 const evs=[],on=(t,e,f,o)=>{t.addEventListener(e,f,o);evs.push([t,e,f,o])};
 on(win,'pointermove',e=>{ptr.x=e.clientX;ptr.y=e.clientY;ptr.t=T;ptr.has=true;if(held&&held.id===e.pointerId){if(hypot(e.clientX-held.sx,e.clientY-held.sy)>7&&mode!=='held'){set('held');shut();buzz(8);tone(500,900,.12,.08)}held.x=e.clientX;held.y=e.clientY}wake()},{passive:true});
 on(win,'pointerdown',e=>{ptr.x=e.clientX;ptr.y=e.clientY;ptr.t=T;ptr.has=true;wake();if(bub.classList.contains('on')&&!bub.contains(e.target)&&e.target!==hit)shut()},{passive:true});
 on(win,'resize',()=>{size();if(mode==='sit'&&P&&P.el)scan()});on(win,'deviceorientation',e=>{if(e.gamma==null||!phone)return;ptr.x=W*cl(.5+e.gamma/50);ptr.y=H*cl(.5+(e.beta-45)/60);ptr.t=T;ptr.has=true});
 on(hit,'pointerenter',()=>hot=true);on(hit,'pointerleave',()=>hot=false);on(hit,'pointerdown',e=>{held={id:e.pointerId,sx:e.clientX,sy:e.clientY,x:e.clientX,y:e.clientY};try{hit.setPointerCapture(e.pointerId)}catch(_){}});
 const drop=()=>{const w=mode==='held';held=null;if(w){go(perch());justHeld=T}};let justHeld=-9;on(hit,'pointerup',drop);on(hit,'pointercancel',drop);
 on(hit,'click',()=>{if(T-justHeld<.3)return;buzz(14);if(bub.classList.contains('on')&&!mini)shut();else if(mode==='sit')open();else if(mode!=='break')go(perch())});
 on(bub,'click',e=>{if(mini){open();return}const b=e.target.closest('button');if(!b)return;if(b.className==='c'){shut();chat.click()}else if(b.className==='s'){snd=!snd;if(snd&&!ac)try{ac=new(win.AudioContext||win.webkitAudioContext)}catch(_){}if(ac&&ac.state==='suspended')ac.resume();b.textContent='Sound: '+(snd?'on':'off');chirp()}});
 on(win,'keydown',e=>{if(e.key==='Escape')shut()});on(cv,'webglcontextlost',e=>{e.preventDefault();stop()});

 // ---- the clock: full speed when he moves, half speed when he just sits; if the device is slow, a lighter Velo
 let last=0,acc=0,n=0,skip=false;const loop=now=>{if(!run)return;requestAnimationFrame(loop);const raw=(now-last)/1000;const lazy=mode==='sit'&&!act&&abs(sv)<20&&!hot;if(lazy&&(skip=!skip))return;last=now;let left=min(.15,max(.001,raw));if(raw<.25&&mode!=='wait'&&!lazy){acc+=raw;if(++n>=36||acc>.7&&n>3){const a=acc/n;if(a>.026&&q>.45)q-=a>.045?.36:.18;acc=n=0}}while(run&&left>1e-4){const d=min(.04,left);left-=d;update(d)}if(run)draw(raw)};
 if(DEV){win.__velo={step(t,dt=1/30){let k=Math.round(t/dt);while(k-->0)update(dt);draw(dt);gl.g.finish()},get s(){return{mode,mt,c:[...c],S,q,T,P:P&&(P.el?'el':'corner'),pose:{...pose}}},breakout,go:()=>go(perch()),set,c,pose,goal,open,ptr,cam,hole,sit(k){P={corner:1};S=Sb;set('sit');act=k||null;actT=0},size:x=>{Sb=S=x},scan,ledges:()=>ledges.length};return}
 last=performance.now();requestAnimationFrame(loop)}
const nav=navigator,weak=(nav.connection&&nav.connection.saveData)||(nav.deviceMemory&&nav.deviceMemory<3);
if(!weak||DEV){
 // the 3D street waits for his entrance, so the two never fight for the graphics chip
 if(!DEV&&!calm&&!store('velo')&&Q('.st7')&&win.scrollY<innerHeight*.5){win.__veloHold=new Promise(r=>free=r);setTimeout(()=>free(),14e3)}
 const go=()=>{try{start()}catch(e){free();throw e}};
 if(DEV)doc.readyState==='complete'?setTimeout(go,0):addEventListener('load',()=>setTimeout(go,0));
 else if(introOn()){const o=new MutationObserver(()=>{if(!introOn()){o.disconnect();setTimeout(go,40)}});o.observe(html,{attributes:true,attributeFilter:['class']})}
 else if(store('velo'))(win.requestIdleCallback||(f=>setTimeout(f,300)))(go,{timeout:1500});else setTimeout(go,60)}
