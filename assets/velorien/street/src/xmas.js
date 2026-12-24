// Christmas on the street. Only the seasonal build (scene-xmas.js) contains this; ui.js picks that build until the date in season.js.
// Snow falls and settles, a snowman is built next to the stall over days 1 to 5, gets a scarf and a chai on day 7, melts at sunrise and is back at night.
import * as T from 'three';import {mat,G} from './mat.js';import {V,M,lathe,taper,mats} from './robot.js';import {man,MAN} from './cam.js';import * as P from './party.js';export const ev=P.ev;
const L=T.MathUtils.lerp,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);},back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const n1=(x,s=0)=>Math.sin(x*1.0+s)*.5+Math.sin(x*2.3+s*1.7+1.3)*.3+Math.sin(x*5.1+s*.6+.4)*.2;
let m={};
// ---- shapes
function ball(r,s,f=0){const g=new T.SphereGeometry(r,f?84:44,f?56:30);g.rotateY(Math.PI/2);const P=g.attributes.position,v=new T.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const q=v.clone().normalize(),k=1+.030*Math.sin(q.x*4.1+s)*Math.cos(q.y*3.7+s*2)+.018*Math.sin(q.z*7.3+q.x*5.+s)+.010*Math.sin(q.y*13.+q.z*11.+s*3)+(f?.016*Math.sin(q.x*21.+s)*Math.sin(q.y*19.+s*2.)*Math.sin(q.z*23.):0);v.multiplyScalar(k);P.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();return g;}
// loose clumps all over a ball, so the snow looks packed by hand and has a soft, uneven edge
function clumps(r,s,n,mt,par){const g=new T.IcosahedronGeometry(1,0),P=g.attributes.position,N=g.attributes.normal,v=new T.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).normalize().multiplyScalar(.5).add(V(0,.55,0)).normalize();N.setXYZ(i,v.x,v.y,v.z);}const a=P.clone();for(let i=0;i<a.array.length;i++)a.array[i]*=.02;g.setAttribute('aO',a);
 const im=new T.InstancedMesh(g,mt,n),o=new T.Object3D(),up=V(0,1,0);let k=s*7919|0;const R=()=>{k=(k*16807+11)%2147483647;return k/2147483647;};for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,h=Math.sqrt(1-y*y),q=i*2.39996+R()*.7,d=V(Math.cos(q)*h,y+(R()-.5)*.08,Math.sin(q)*h).normalize(),z=r*(.040+.085*Math.pow(R(),2.2));o.position.copy(d).multiplyScalar(r*1.004-z*.18);o.quaternion.setFromUnitVectors(up,d);o.rotateY(R()*6.28);o.scale.set(z*(1+R()*.7),z*.72,z);o.updateMatrix();im.setMatrixAt(i,o.matrix);}im.frustumCulled=false;par.add(im);return im;}
// a long lump of snow lying on an edge: round on top, dripping underneath
function drift(x0,x1,top,drip,dep,s=0,n=150){const J=14,P=[],U=[],I=[];for(let i=0;i<=n;i++){const u=i/n,x=L(x0,x1,u),e=Math.sqrt(cl(Math.min(u,1-u)*n/7)),a=top*(.80+.42*n1(x*6.1,s))*e,b=(drip*.35+drip*1.1*Math.pow(cl(.5+.62*n1(x*10.7,s+2.)),2.2))*e,z=dep*(.85+.25*n1(x*7.,s+4.))*e;for(let j=0;j<=J;j++){const q=j/J*6.2832,y=Math.sin(q);P.push(x,y>0?y*a:y*b,Math.cos(q)*z*(y<0?1+y*.45:1));U.push(u,j/J);}}for(let i=0;i<n;i++)for(let j=0;j<J;j++){const a=i*(J+1)+j,b=a+J+1;I.push(a,b,a+1,b,b+1,a+1);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g;}
const twig=()=>{const g=new T.Group(),w=m.twig;M(taper([[0,0,0],[.12,.02,.01],[.25,.012,.02],[.37,.045,.02]],t=>.0125-.005*t,22,8),w,0,0,g);for(const[a,b]of[[[.30,.026,.02],[.37,.115,.03]],[[.335,.034,.02],[.43,.085,.045]],[[.34,.036,.02],[.435,.01,.03]]])M(taper([a,[(a[0]+b[0])/2,(a[1]+b[1])/2+.008,(a[2]+b[2])/2],b],t=>.0075-.0035*t,8,6),w,0,0,g);return g;};
function glass(){const g=new T.Group(),r=y=>.034+.013*y/.125,y=.090;M(lathe([[0,.009],[r(.009)-.004,.009],[r(y)-.004,y]],28),mat({c:'#c8743a',kind:8,c2:'#b9743a',gloss:.35,id:.61,scale:4}),0,0,g);M(new T.CircleGeometry(r(y)-.0042,28),mat({c:'#d99a5a',kind:8,c2:'#c98c50',gloss:.3,id:.64,scale:9}),[0,y+.0004,0],[-Math.PI/2,0,0],g);
 const o=M(lathe([[0,.006],[.030,.006],[.034,0],[.036,.010],[r(.125),.125],[r(.125)-.003,.125],[.032,.012]],36),mat({def:{GLASS:1,TRANSP:1},transp:1,id:0,side:T.DoubleSide}),0,0,g);o.renderOrder=5;M(new T.TorusGeometry(r(.125)-.001,.0026,6,36),mat({c:'#eef2e2',c2:'#fff',gloss:.5,id:0}),[0,.125,0],[Math.PI/2,0,0],g);return g;}
export const X={};
export function build(S,ST,R,Z){
 const snow=(id,em=.15)=>mat({c:'#d3def8',c2:'#b3c2ee',kind:15,em,scale:2.2,id});
 m={s1:snow(.83),s2:snow(.86),s3:snow(.89),eye:mat({c:'#0d090f',c2:'#171017',gloss:.10,scale:6,id:.97,snk:0}),iris:mat({c:'#a4541f',kind:8,c2:'#7c3a14',gloss:.4,scale:9,id:.97}),shine:mat({c:'#ffffff',kind:4,em:1.9,id:.0}),blush:mat({c:'#f3a7b4',c2:'#e58c9e',kind:15,em:.10,scale:3,id:.89}),berry:mat({c:'#4a1220',c2:'#2c0a14',scale:4,id:.58,snk:0}),tongue:mat({c:'#e2737c',kind:8,c2:'#c95560',scale:4,id:.57}),cap:mat({c:'#c23a2a',c2:'#ecdcab',kind:2,id:.71,snk:0,side:T.DoubleSide}),puff:mat({c:'#ff9a24',kind:8,c2:'#e56a10',scale:7,id:.48}),lay:snow(.80,.12),coal:mat({c:'#17141a',c2:'#3a3340',wear:.2,gloss:.45,scale:6,id:.97,snk:0}),nose:mat({c:'#ff7d1f',kind:8,c2:'#e8590c',gloss:.12,scale:6,id:.55}),twig:mat({c:'#5b4231',c2:'#2c1f1a',kind:1,scale:3,id:.44}),
  felt:mat({c:'#b51f1c',c2:'#7c1010',wear:.05,scale:3,id:.31}),fur:mat({c:'#ece6da',c2:'#b9b3c4',kind:15,em:.03,scale:6,id:.38}),wool:mat({c:'#b8382a',c2:'#ead9a8',kind:2,id:.73,side:T.DoubleSide}),wet:mat({c:'#655d92',c2:'#4c4676',gloss:.8,scale:1.4,id:0})};
 for(const k in mats)mats[k].uniforms.uSnK.value=0;
 // ---- the snowman
 const A=X.A=new T.Group();S.add(A);
 const B=X.B=[[.300,.270,1.1],[.215,.660,2.6],[.176,.966,4.2]].map(([r,y,s],i)=>{const g=new T.Group();A.add(g);const b=M(ball(r,s,1),m['s'+(i+1)],0,0,g);b.dyn=1;clumps(r,s,[330,230,190][i],m['s'+(i+1)],b);return{g,b,r,y};});P.glints(X.B);
 const F=X.F=new T.Group();A.add(F);const on=(a,b,r=.176)=>[Math.sin(a)*Math.cos(b)*r,Math.sin(b)*r,Math.cos(a)*Math.cos(b)*r];
 X.coals=[];const coal=(p,r,at,par=F)=>{const g=new T.IcosahedronGeometry(r,1);const c=M(g,m.coal,p,[at*9,at*5,0],par);c.dyn=c.noShadow=1;X.coals.push({c,at,p});};
 // shiny dark eyes with a warm glow of chai at the bottom. They slide over his face, blink, and turn into two happy curves when he laughs
 X.on=on;X.eyes=[-1,1].map(s=>{const g=new T.Group();F.add(g);const o=new T.Group();g.add(o);const k=M(new T.SphereGeometry(.0385,28,20),m.eye,0,0,o);k.scale.set(.90,1.16,.50);
  const w=M(new T.SphereGeometry(.0245,22,16),m.iris,[0,-.0165,.0085],0,o);w.scale.set(1,.74,.50);const h=M(new T.SphereGeometry(.0125,14,12),m.shine,[-.0115,.0165,.0165],0,o);h.scale.z=.45;const h2=M(new T.SphereGeometry(.0060,12,10),m.shine,[.0125,-.0055,.0190],0,o);h2.scale.z=.45;
  const c=M(taper([[-.034,-.013,.002],[-.019,.012,.010],[0,.021,.013],[.019,.012,.010],[.034,-.013,.002]],t=>.0085-.0035*Math.abs(t*2-1),24,10),m.eye,0,0,g);
  const b=M(taper([[-.024,0,0],[0,.005,.004],[.024,0,0]],t=>.0072-.0030*Math.abs(t*2-1),14,8),m.eye,0,0,g);for(const x of[k,w,h,h2,c,b]){x.noShadow=1;x.dyn=1;}return{g,o,c,b,s};});
 X.cheek=new T.Group();F.add(X.cheek);for(const s of[-1,1]){const c=M(new T.SphereGeometry(.030,16,12),m.blush,on(s*.80,-.13,.170),[0,s*.8,0],X.cheek);c.scale.set(1.1,.72,.30);c.noShadow=1;}
 // a mouth of seven pebbles that can smile, laugh or worry
 {const g=new T.IcosahedronGeometry(.0118,1);g.setAttribute('aO',g.attributes.position.clone());const im=X.mouth=new T.InstancedMesh(g,m.coal,7);im.frustumCulled=false;F.add(im);const o=X.open=new T.Group();F.add(o);const i=M(new T.SphereGeometry(.050,26,16),m.berry,0,0,o);i.scale.set(1.22,.70,.20);const u=M(new T.SphereGeometry(.027,18,12),m.tongue,[0,-.020,.0075],0,o);u.scale.set(1.08,.60,.24);i.noShadow=u.noShadow=1;}
 // his cap: the shop's awning, folded into a hat, scallops and all, with a marigold on top
 {const g=X.cap=new T.Group();A.add(g);const st=(pts,vs)=>{const q=lathe(pts,64),U=q.attributes.uv,n=pts.length;for(let i=0;i<U.count;i++)U.setXY(i,U.getX(i)*6/4.5,vs[i%n]);return q;};
  M(st([[.170,0],[.170,.030],[.158,.070],[.128,.103],[.080,.124],[.030,.131],[.0,.132]],[0,.1,.2,.3,.4,.5,.6]),m.cap,0,0,g);M(st([[.171,.004],[.189,-.022],[.203,-.058]],[-.001,-.5,-1]),m.cap,0,0,g);const p=M(ball(.030,5.,1),m.puff,[0,.148,0],0,g);for(let i=0;i<14;i++){const a=i*2.4,y=1-2*(i+.5)/14,h=Math.sqrt(1-y*y);M(new T.IcosahedronGeometry(.0115,0),m.puff,[Math.cos(a)*h*.027,.148+y*.024,Math.sin(a)*h*.027],[a,y*3,0],g);}}
 {const g=lathe([[0,-.024],[.022,-.024],[.0285,-.02],[.0290,.0],[.0255,.03],[.0262,.034],[.0205,.075],[.0210,.079],[.0130,.13],[.0050,.172],[0,.176]],20);g.rotateX(Math.PI/2);X.nose=new T.Group();A.add(X.nose);const c=M(g,m.nose,0,0,X.nose);c.dyn=1;}
 const bt=X.bt=new T.Group();A.add(bt);[[.10,.12],[0,.0],[-.11,-.10]].forEach(([y],i)=>coal([0,y,Math.sqrt(.215*.215-y*y)+.002],.0175,4.60+i*.1,bt));
 X.arm=[twig(),twig()];X.arm.forEach(a=>A.add(a));
 // scarf in the awning's own red and cream
 {const g=X.sc=new T.Group();A.add(g);const t=new T.TorusGeometry(.128,.042,16,72),P=t.attributes.position,U=t.attributes.uv;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(y,x),k=1+.12*Math.sin(a*4+z*50)+.05*Math.sin(a*9),r=Math.hypot(x,y),q=(r-.128)*k;P.setXYZ(i,Math.cos(a)*(.128+q),Math.sin(a)*(.128+q),z*k*.95);U.setXY(i,U.getX(i)*2.45,Math.abs(U.getY(i)));}t.computeVertexNormals();M(t,m.wool,0,[-Math.PI/2+.10,0,0],g).dyn=1;
  const p=new T.PlaneGeometry(.088,.30,5,18);p.translate(0,-.15,0);const Q=p.attributes.uv;for(let i=0;i<Q.count;i++)Q.setXY(i,(1-Q.getY(i))*1.35+.03,.5);X.tail=M(p,m.wool,[.062,-.005,.166],[0,.18,.08],g);X.tail.dyn=1;p.userData.o=p.attributes.position.array.slice();}
 X.cup=new T.Group();A.add(X.cup);X.cup.add(glass());
 {const g=new T.CircleGeometry(.60,64),P=g.attributes.position;for(let i=1;i<P.count;i++){const a=Math.atan2(P.getY(i),P.getX(i)),k=.84+.13*Math.sin(a*3+.6)+.07*Math.sin(a*5+2.);P.setXY(i,P.getX(i)*k,P.getY(i)*k*.80);}X.pud=M(g,m.wet,[0,.027,.04],[-Math.PI/2,0,0],A);X.pud.dyn=1;}
 // ---- snow that lies on things. The rest (palms, kerb, paving) gets it from the paint, see snowy() in mat.js
 X.roof=new T.Group();Z.roof.add(X.roof);M(drift(-1.43,1.43,.085,.095,.095,1.2),m.lay,[0,2.485,.715],0,X.roof).dyn=1;
 X.sg=Z.sign;X.sign=new T.Group();Z.sign.add(X.sign);M(drift(-1.25,1.25,.050,.030,.040,5.1,120),m.lay,[0,.240,-.02],0,X.sign).dyn=1;
 X.top=new T.Group();ST.add(X.top);M(drift(-1.19,1.19,.055,.045,.055,8.3,120),m.lay,[0,2.595,.24],0,X.top).dyn=1;
 X.bar=new T.Group();ST.add(X.bar);[[-1.18,-.56,2.],[-.40,.03,6.],[.12,1.18,9.]].forEach(([a,b,s])=>{M(drift(a,b,.026,.050,.034,s,Math.round((b-a)*60)),m.lay,[0,.950,.322],0,X.bar).dyn=1;});
 // ---- a Santa hat for the robot, sitting on the kettle's handle
 {const g=X.hat=new T.Group();g.position.set(0,.212,-.012);g.rotation.set(-.10,0,.07);R.head.add(g);
  M(taper([[0,0,0],[.002,.075,0],[.014,.150,0],[.060,.212,.008],[.128,.222,.020],[.178,.176,.034],[.196,.116,.046]],t=>L(.122,.022,Math.pow(t,.72)),48,22),m.felt,0,0,g);
  const f=new T.TorusGeometry(.120,.034,14,64),P=f.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(y,x),r=Math.hypot(x,y),k=1+.10*Math.sin(a*11)+.08*Math.sin(a*7+z*80);P.setXYZ(i,Math.cos(a)*(.120+(r-.120)*k),Math.sin(a)*(.120+(r-.120)*k),z*k);}f.computeVertexNormals();M(f,m.fur,[0,.006,0],[Math.PI/2,0,0],g);M(ball(.044,7.),m.fur,[.198,.090,.050],0,g);}
 P.build(S,ST,R,X,ball,m);
 // ---- the snowball he throws
 X.sb=new T.Group();S.add(X.sb);M(ball(.052,3.),m.s3,0,0,X.sb).dyn=1;
 // ---- falling snow: drawn over the finished painting, one call, hidden behind whatever is in front of it
 {const N=900,a=new Float32Array(N*3),b=new Float32Array(N*4);let s=77;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};for(let i=0;i<N;i++){const near=i%9===0;a[i*3]=-7+13*r();a[i*3+1]=r()*6;a[i*3+2]=near?2.2+2.2*r():-8+10.5*r();b.set([.28+.34*r(),.5+1.1*r(),r()*6.28,near?.010+.010*r():.011+.017*r()],i*4);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('q',new T.BufferAttribute(b,4));
  X.fm=new T.ShaderMaterial({glslVersion:T.GLSL3,transparent:true,depthTest:false,depthWrite:false,uniforms:{uTime:G.uTime,tD:{value:null},o:{value:new T.Vector2(1,1)},k:{value:1},rf:{value:0},c:{value:new T.Color(1,1,1)}},
   vertexShader:`in vec4 q;uniform float uTime,rf;uniform vec2 o;out float z,a;void main(){vec3 p=position;p.y=mod(p.y-uTime*q.x,6.)-.1;p.x+=.16*sin(uTime*q.y+q.z)+.10*sin(uTime*.37+p.y*1.3);p.x=mod(p.x-uTime*.10+7.,13.)-7.;p.z+=.10*cos(uTime*q.y*.8+q.z);vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;z=-v.z;
    float s=q.w*o.y*projectionMatrix[1][1]/max(z,.3);float in_=step(abs(p.x),1.38)*step(-1.5,p.z)*step(p.z,.66)*step(p.y,2.75)*rf;a=min(1.,s/1.6)*(1.-in_)*smoothstep(14.,6.,z)*mix(1.,.42,smoothstep(3.4,1.4,z))*smoothstep(.0,.15,p.y);gl_PointSize=max(1.6,s*mix(1.,1.9,smoothstep(3.4,1.4,z)));}`,
   fragmentShader:`precision highp float;precision highp sampler2D;in float z,a;out vec4 r;uniform sampler2D tD;uniform vec2 o;uniform float k;uniform vec3 c;void main(){vec2 p=gl_PointCoord*2.-1.;float d=length(p);if(d>1.)discard;float n=textureLod(tD,gl_FragCoord.xy/o,0.).r*2.-1.,e=720./(900.4-n*899.6);if(e<z-.05)discard;r=vec4(c,smoothstep(1.,mix(.15,.55,step(3.,z)),d)*a*k);}`});
  X.fl=new T.Points(g,X.fm);X.fl.frustumCulled=false;X.fs=new T.Scene();X.fs.add(X.fl);}
}
const pop=(o,k)=>{o.visible=k>.01;o.scale.setScalar(Math.max(.01,k));};
export function pose(d,t,st,cam,R){
 const dw=st.dawn||0,wv=st.wave||0,a=st.still?MAN.card:man(cam.kind,st.place,cam.as),A=X.A,ml=ss(.05,.86,dw),h=1-ml,done=ss(5.2,5.8,d);
 G.uSnow.value=L(.34,1,ss(0,6.2,d))*(1-.93*ss(.0,.75,dw));G.uTw.value.set(...cam.kind==='end'?[.50,.615,.0175]:cam.kind==='mob'?[.150,.80,.0150]:[-.262,.70,.0175]);
 // snow on the stall, thinner and thinner as the sun comes up
 const lay=(g,k)=>{g.visible=k>.02;g.scale.set(1,Math.max(.02,k),Math.max(.02,Math.sqrt(k)));};const lv=ss(.7,3.2,d)*h,low=.55+.45*ss(0,5,d);for(const[g,y]of[[X.roof,2.485],[X.sign,.240],[X.top,2.595],[X.bar,.950]]){const k=g===X.top?low*h*(1-ss(.9,1.5,d)):g===X.bar?low*h:lv;lay(g,k);for(const c of g.children){const s=g.scale;c.position.y=y/s.y;c.position.z=c.userData.z??=c.position.z,c.position.z=c.userData.z/s.z;}}
 // ---- built one ball at a time
 const s=a[3],yaw=a[4],side=a[5],p1=ss(.70,1.75,d),h2=cl((d-2.0)/.62),h3=cl((d-3.05)/.62),sway=done*h*Math.sin(t*1.25)*.022,hy=(1-Math.abs(1-2*h2))*0;
 A.position.set(a[0],a[1],a[2]);A.rotation.set(0,yaw+(st.on?.0:0),0);A.scale.setScalar(s);A.visible=d>.70;
 const land=(k)=>k>=1?0:0,sq=Math.exp(-Math.max(0,(d-2.62))*9)*(d>2.62?1:0)*.10+Math.exp(-Math.max(0,(d-3.67))*9)*(d>3.67?1:0)*.07;
 const wide=1+.42*Math.sin(Math.PI*Math.min(1,ml*1.02))*.55+.25*ml,put=(i,x,y,z,k=1)=>{const b=X.B[i];b.g.position.set(x,y,z);b.g.scale.set(k*wide*(1+sq*.6),k*Math.max(.03,h)*(1-sq),k*wide*(1+sq*.6));b.g.visible=k>.02&&ml<.985;};
 {const r=.300,k=(.34+.66*p1)*ss(.70,.82,d),x=side*(1-p1)*1.75;put(0,x,r*k*(h*.90+.0)-.0*(1-sq),0,k);X.B[0].b.rotation.z=-x/r*1.35;}
 const th=t-(st.toss??-9);const hop=(i,q,y,hi)=>{const e=ss(0,1,q),x=side*(1-e)*.85,yy=L(.18,y*h,e)+hi*4*q*(1-q)*(q<1?1:0);put(i,x+sway*y*(i),yy-sq*.05*i,0,q>0?L(.55,1,e):0);X.B[i].b.rotation.z=-side*(1-e)*4.2;};hop(1,h2,.660,.42);hop(2,h3,.966,.46);
 // ---- how he feels, and what he looks at: your finger or mouse first, then Santa, then the robot he just hit, then whatever takes his fancy
 const lt=st.aim==='bot'?3.1:2.5,joy=(ss(.36,.56,th)*(1-ss(lt-.5,lt,th))+(1-Math.min(1,th))*0)*done*h,fear=ss(.02,.15,dw)*(1-ss(.70,.88,ml)),ha=joy*Math.abs(Math.sin(t*11.5)),mo=(st.mon||0)*done,sky=P.sleighAt();
 let gx,gy;{const n=Math.floor(t/1.9),f=x=>{const q=Math.sin(x*127.1)*43758.5;return q-Math.floor(q);},k=ss(0,.16,t/1.9-n),q=(a,o)=>L(f(n-1+o),f(n+o),k)*2-1;gx=.75*q(0,.31);gy=.45*q(0,.77);}
 if(joy>.02&&st.aim==='bot'){const q=V(-.48,1.75,-.45).applyMatrix4(X.A.matrixWorld.clone().invert());gx=L(gx,cl(q.x*1.5,-1,1),joy);gy=L(gy,-.35,joy);}if(sky){X.pj=(X.pj||V(0,0,0)).set(a[0],a[1]+a[3],a[2]).project(cam.cam);gx=cl((sky[0]-X.pj.x)*1.6,-1,1);gy=cl((X.pj.y-sky[1])*1.2,-1,.4);}
 gx=L(gx,st.mx||0,mo);gy=L(gy,st.my||0,mo);gx=L(gx,.55,fear*(1-mo));gy=L(gy,-.75,fear*(1-mo));const eas=1-Math.exp(-Math.min(.1,Math.abs(t-(X.tl??t)))*11);X.tl=t;X.gx=L(X.gx??gx,gx,eas);X.gy=L(X.gy??gy,gy,eas);if(st.still){X.gx=.1;X.gy=0;}gx=X.gx;gy=X.gy;
 if(joy>.02||fear>.02)for(const i of[1,2]){const p=X.B[i].g.position;p.y+=ha*.016*i;p.x+=fear*.0035*Math.sin(t*41+i);}
 const H=X.B[2].g.position,look=gx*.34*done*h,tilt=(.05*Math.sin(t*.8)+.05+.05*joy*Math.sin(t*5.7))*done*h,nod=(gy*.13+.05*fear-.17*joy)*done*h;
 X.F.position.copy(H);X.F.rotation.set(-.02+nod,look,tilt);X.F.scale.set(L(1,1.12,ml),L(1,.40,ml),L(1,1.12,ml));X.F.visible=ml<.93;X.B[2].b.rotation.y=look;if(h3>=1){X.B[2].b.rotation.z=tilt;X.B[2].b.rotation.x=nod;}
 // eyes: slide, blink, curve up when he laughs, go wide with raised brows when he worries
 {const c=t%3.7,bl=joy<.3?Math.max(0,1-Math.abs(c-.12)/.10,c<2?1-Math.abs(c-.42)/.09:0):0,hp=ss(.35,.65,joy);X.eyes.forEach((e,i)=>{const p=X.on(e.s*.385+gx*.085,.20-gy*.060,.171);e.g.position.set(...p);e.g.rotation.set(-.12,e.s*.34+gx*.08,0);pop(e.g,back((d-4.0-.12*i)/.16));
  e.o.scale.set((1+.10*bl)*(1+.10*fear)*Math.max(.01,1-hp),Math.max(.07,1-.93*cl(bl))*(1+.16*fear)*Math.max(.01,1-hp),1);const y=Math.max(.01,hp);e.c.scale.set(y,y*(1+.10*ha),y);e.c.position.y=.004*ha;e.b.scale.setScalar(Math.max(.01,fear));e.b.position.set(e.s*.002,.062+.004*Math.sin(t*9+i),.004);e.b.rotation.z=-e.s*.46;});}
 X.cheek.visible=d>4.05;
 {const K=X.mouth,o=X.mo||(X.mo=new T.Object3D()),wide=.96+.10*wv;for(let i=0;i<7;i++){const q=(i-3)/3,r=i/7*6.2832+.45,sa=q*.56*wide,sb=-.50+.31*q*q*wide,la=.345*Math.cos(r),lb=-.415+(.165+.040*ha)*Math.sin(r),fa=q*.40,fb=-.44-.13*q*q+.030*Math.sin(q*7+t*13)*fear,p=X.on(L(L(sa,fa,fear),la,joy),L(L(sb,fb,fear),lb,joy),.177);o.position.set(...p);o.rotation.set(i*2.1,i,0);o.scale.setScalar(Math.max(.001,back((d-4.24-i*.05)/.16)));o.updateMatrix();K.setMatrixAt(i,o.matrix);}K.instanceMatrix.needsUpdate=true;K.visible=d>4.2;
  const p=X.on(0,-.415,.170);X.open.position.set(...p);X.open.rotation.set(.415,0,0);X.open.visible=joy>.04;X.open.scale.set(Math.max(.01,joy),Math.max(.01,joy*(.90+.24*ha)),1);}
 if(fear>.25&&st.dt>0&&Math.random()<st.dt*7){const p=V((Math.random()-.5)*.24,.10+Math.random()*.05,.15).add(H).applyMatrix4(A.matrixWorld);P.emit([p.x,p.y,p.z],[0,-.06,.02],1.1,.011*s,[.70,.84,1],{g:.55,a:.9});}
 for(const{c,at}of X.coals)pop(c,back((d-at)/.16)*(1-ss(.80,.97,ml)));
 X.bt.position.copy(X.B[1].g.position);X.bt.scale.set(1,Math.max(.05,h),wide);X.bt.visible=ml<.95;
 // carrot: pokes in, and is left lying in the puddle
 {const k=back((d-4.44)/.22),q=ss(.45,.95,ml),n=V(0,.004,.168+.10*(1-cl(k))).applyEuler(X.F.rotation).add(H);X.nose.visible=k>.01;X.nose.position.set(L(n.x,-.17,q),Math.max(.05,L(n.y,.05,q)),L(n.z,.38,q));X.nose.rotation.set(L(-.06,.05,q),look+L(0,-1.95,q),tilt);X.nose.scale.setScalar(Math.max(.01,Math.min(1.15,k*1.15)*L(1,1.05,q)));}
 // arms: one holds the chai, the other waves
 const wind=th<.30?ss(0,.26,th):th<.46?1-ss(.30,.42,th)*1.9:th<.9?-.9*(1-ss(.46,.9,th)):0,wa=(.10+.12*Math.sin(t*1.6)+.22*ha+.55*fear*(1+.2*Math.sin(t*23)))*done+wv*(.75+.32*Math.sin(t*5.2))+(1-wv)*done*ss(6.4,7,d)*ss(.55,.75,Math.sin(t*.55))*(.6+.30*Math.sin(t*6)),gone=1-ss(.72,.95,ml);
 X.arm.forEach((g,i)=>{const o=i?1:-1,k=back((d-4.88-.14*i)/.24),up=i?L(.20+wa,-.35,ml)+wind*1.25:L(L(.12,.42,ss(6.3,6.8,d)),-.30,ml);g.visible=k*gone>.01;g.position.set(o*.155*(1+(1-cl(k))*.8)*L(1,1.3,ml),Math.max(.03,.735*h),.03);g.rotation.set(0,i?-.18:Math.PI+.42,o*up);g.scale.setScalar(Math.max(.01,Math.min(1,k)*gone));});
 // day 7: his cap drops on, then the scarf and the chai
 {const k=cl((d-6.28)/.40),e=1-Math.pow(1-k,2),b=k>=1?0:Math.abs(Math.cos(k*4.7))*(1-k)*.55,q=ss(.40,.95,ml),n=V(-.010,.112,-.034).applyEuler(X.F.rotation).add(H),c=X.cap;c.visible=k>.01;c.position.set(L(n.x,.34,q),Math.max(.060,L(n.y+b+.018*joy*ha+.022*fear,.060,q)),L(n.z,.14,q));c.rotation.set(L(-.27+nod,-.05,q),look+L(0,.5,q),L(tilt+.13+(1-e)*1.6,-.34,q));c.scale.setScalar(Math.max(.01,Math.min(1,k*5)));}
 {const k=cl((d-6.05)/.55),e=back(k),q=ss(.30,.95,ml);X.sc.visible=k>.01;X.sc.position.set(sway*.8+L(0,-.10,q),Math.max(.034,.838*h+(1-e)*.55),L(0,.16,q));X.sc.rotation.set(L(0,.0,q),look*.4+L(0,.7,q),tilt*.5);X.sc.scale.set(L(.8+.2*e,1.12,q),L(.8+.2*e,.62,q),L(.8+.2*e,1.12,q));
  const g=X.tail.geometry,P=g.attributes.position,o=g.userData.o;for(let i=0;i<P.count;i++){const v=-o[i*3+1]/.30,f=ss(.35,1,q);P.setXYZ(i,o[i*3]*(1-.10*v)+.012*Math.sin(t*1.7-v*2.)*v*(1-f)+.03*v*f,L(o[i*3+1],.030,f),L(.020*Math.sin(v*4.-t*1.8)*v+.055*Math.sin(v*2.2),v*.27,f));}P.needsUpdate=true;g.computeVertexNormals();}
 {const k=back((d-6.55)/.35),q=ss(.35,.85,ml),g=X.arm[0],n=V(.385,.055,.03).applyEuler(g.rotation).add(g.position);X.cup.visible=k>.01;X.cup.position.set(L(n.x,-.40,q),L(n.y-.045,.022,q),L(n.z+.02,.24,q));X.cup.rotation.set(0,0,.03*Math.sin(t*1.3)*h);X.cup.scale.setScalar(Math.max(.01,k*1.45));}
 {const k=ss(.12,.95,ml);X.pud.visible=k>.01;X.pud.scale.set(Math.max(.01,k)*1.05,Math.max(.01,k)*1.05,1);}
 // ---- the throw
 X.sb.visible=false;if(th>.0&&th<.95){A.updateMatrixWorld(true);const hand=V(.40,.06,.03).applyMatrix4(X.arm[1].matrixWorld);X.sb.visible=true;if(th<.36){X.sb.position.copy(hand);X.sb.scale.setScalar(s*back(th/.16)||.01);X.from=hand;}else{const bot=st.aim==='bot',u=cl((th-.36)/(bot?.34:.46)),f=X.from||hand,c=V(...cam.p),e=V(...cam.l).sub(c).normalize(),to=bot?R.head.localToWorld(V(0,.01,.21)):c.clone().addScaledVector(e,.62);X.sb.position.lerpVectors(f,to,bot?u:u*u*.55+u*.45);X.sb.position.y+=(bot?.34:.42)*4*u*(1-u)*(bot?.5:.25);X.sb.scale.setScalar(L(s,bot?1.3:1.5,u));X.sb.rotation.set(t*9,t*7,0);if(u>=1){X.sb.visible=false;if(!X.did){X.did=1;bot?P.hit(t):ev.push('screen');}}}}else X.did=0;
 P.pose(d,t,st,cam,R,X);
 // falling snow stops with the sun
 X.fm.uniforms.k.value=(.50+.42*ss(0,3,d))*(1-ss(.05,.55,dw));X.fm.uniforms.rf.value=d>.9?1:0;X.fm.uniforms.c.value.setRGB(L(.86,1,dw),L(.87,.93,dw),L(1,.90,dw));
}
export function flakes(Rn,cam,gb,as){P.draw(Rn,cam,gb,as,X.sg);const u=X.fm.uniforms;if(u.k.value<.01)return;u.tD.value=gb.depthTexture;Rn.getDrawingBufferSize(u.o.value);X.fl.geometry.setDrawRange(0,as<.95?520:900);Rn.setRenderTarget(null);Rn.render(X.fs,cam);}
export async function warm(Rn,cam){for(const o of[X.A,X.roof,X.sign,X.top,X.bar,X.sb,X.cup,X.sc,X.nose,X.pud,...X.arm,...X.B.map(b=>b.g)])o.visible=true;await P.warm(Rn,cam,X);await Rn.compileAsync(X.fs,cam);}
