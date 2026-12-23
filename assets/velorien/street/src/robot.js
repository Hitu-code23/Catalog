import * as T from 'three';import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';import {mat} from './mat.js';
export const V=(x,y,z)=>new T.Vector3(x,y,z);
export function M(g,m,p,r,par){if(!g.attributes.aO)g.setAttribute('aO',g.attributes.position.clone());const o=new T.Mesh(g,m);if(p)o.position.set(...p);if(r)o.rotation.set(...r);par&&par.add(o);return o;}
export const lathe=(pts,n=48)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),n);
export const tube=(pts,r,n=40,s=12)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,s);
export function taper(pts,rf,n=30,s=16){const c=new T.CatmullRomCurve3(pts.map(p=>V(...p)));const g=new T.TubeGeometry(c,n,1,s);const P=g.attributes.position;for(let i=0;i<=n;i++){const q=c.getPointAt(i/n);const r=rf(i/n);for(let j=0;j<=s;j++){const k=i*(s+1)+j;P.setXYZ(k,q.x+(P.getX(k)-q.x)*r,q.y+(P.getY(k)-q.y)*r,q.z+(P.getZ(k)-q.z)*r);}}g.computeVertexNormals();return g;}
export const mats={
 enamel:mat({c:'#b9c6a6',c2:'#4a3024',wear:.52,gloss:.42,scale:2.2,id:.2}),blue:mat({c:'#33566a',c2:'#3a2a24',wear:.45,gloss:.4,scale:3,id:.35}),
 red:mat({c:'#9a4a2e',c2:'#3d2a22',wear:.62,gloss:.30,scale:2,id:.5}),cream:mat({c:'#cdb884',c2:'#6a4028',wear:.6,gloss:.2,scale:2,id:.6}),
 brass:mat({c:'#a87a34',c2:'#4d3218',wear:.4,gloss:.75,scale:4,id:.7}),steel:mat({c:'#8d8d80',c2:'#5b3c28',wear:.5,gloss:.55,scale:3.5,id:.8}),dark:mat({c:'#2e2a28',c2:'#5a3c28',wear:.4,gloss:.35,scale:3,id:.9}),
 wood:mat({c:'#8a5a34',c2:'#4d2c1a',kind:1,gloss:.08,scale:1.6,id:.42}),rubber:mat({c:'#38322d',gloss:.12,id:.95}),alu:mat({c:'#a9a89a',c2:'#54493e',wear:.38,gloss:.85,scale:4,id:.15}),
 scarf:mat({c:'#d39a34',c2:'#9c3520',kind:7,em:26,id:.28}),scarft:mat({c:'#d39a34',c2:'#9c3520',kind:7,em:4,id:.29,side:T.DoubleSide}),
};
function rivets(par,n,r,y,m,s=.0065,a0=0,a1=Math.PI*2){for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n;M(new T.SphereGeometry(s,8,6),m,[Math.sin(a)*r,y,Math.cos(a)*r],0,par);}}
function hand(side){const h=new T.Group();const m=mats;M(new RB(.078,.082,.034,3,.012),m.steel,[0,.045,0],0,h);M(new RB(.055,.05,.012,2,.005),m.cream,[0,.048,-.019],0,h);M(new T.CylinderGeometry(.024,.028,.03,16),m.brass,[0,-.004,0],0,h);
 h.f=[];for(let i=0;i<4;i++){const th=i==3;const L=th?[.036,.032,.026]:[.038-.003*Math.abs(i-1),.030,.024];const root=new T.Group();if(th){root.position.set(-side*.040,.030,.004);root.rotation.set(0,0,side*.95);}else{root.position.set((i-1)*.0265,.086,0);root.rotation.z=(1-i)*.05;}h.add(root);let p=root;const js=[];for(let k=0;k<3;k++){const j=new T.Group();p.add(j);M(new T.CylinderGeometry(.0092-k*.0008,.0092-k*.0008,.0225,12),m.brass,0,[0,0,Math.PI/2],j);const r=.0102-k*.001;M(new T.CapsuleGeometry(r,L[k]-.012,4,10),k==2?m.rubber:m.steel,[0,L[k]*.5,0],0,j);const n=new T.Group();n.position.y=L[k];j.add(n);p=n;js.push(j);}h.f.push(js);}
 h.curl=(c,tc=c)=>h.f.forEach((js,i)=>js.forEach((j,k)=>j.rotation.x=(i==3?tc*(k?.75:.55):(c+(i-1)*.06)*(k==0?.8:1.05))));h.curl(.4);return h;}
const Y=V(0,1,0);
function arm(par,side){const m=mats,A={L1:.425,L2:.41};const mk=(L,r,big)=>{const g=new T.Group();par.add(g);
  M(new T.CylinderGeometry(r,r*.9,L-.05,18),m.steel,[0,L/2,0],0,g);M(new T.CylinderGeometry(r*1.32,r*1.2,.05,18),m.red,[0,.075,0],0,g);M(new T.CylinderGeometry(r*1.18,r*1.28,.022,18),m.brass,[0,L-.055,0],0,g);
  if(big){M(new T.CylinderGeometry(r*.42,r*.42,L*.52,10),m.brass,[0,L*.5,-r*1.45],0,g);M(new T.CylinderGeometry(r*.62,r*.62,L*.24,10),m.dark,[0,L*.36,-r*1.45],0,g);}
  else{M(tube([[r*.9,.05,-r],[r*1.7,L*.35,-r*1.3],[r*1.4,L*.7,-r*1.1],[r*.7,L-.04,-r*.6]],.0055,20,8),m.dark,0,0,g);}return g;};
 A.u=mk(A.L1,.030,1);A.f=mk(A.L2,.026,0);
 const disc=(r,w)=>{const g=new T.Group();par.add(g);M(new T.CylinderGeometry(r,r,w,28),m.steel,0,[Math.PI/2,0,0],g);for(const s of[-1,1]){M(new T.CylinderGeometry(r*.72,r*.8,.012,24),m.cream,[0,0,s*(w/2+.004)],[Math.PI/2,0,0],g);M(new T.CylinderGeometry(r*.24,r*.24,.014,12),m.brass,[0,0,s*(w/2+.012)],[Math.PI/2,0,0],g);}return g;};
 A.el=disc(.040,.05);A.h=hand(side);par.add(A.h);
 const q=new T.Quaternion(),bx=new T.Matrix4();
 A.set=(sh,ha,pole,hx,hz)=>{const d=ha.clone().sub(sh);let D=Math.min(d.length(),A.L1+A.L2-.004);d.normalize();const a=(A.L1*A.L1+D*D-A.L2*A.L2)/(2*D),h=Math.sqrt(Math.max(0,A.L1*A.L1-a*a));const pp=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();const e=sh.clone().addScaledVector(d,a).addScaledVector(pp,h);
  const o=(g,p,to)=>{g.position.copy(p);const y=to.clone().sub(p).normalize(),x=y.clone().cross(pp.clone().cross(y).normalize()).normalize();const xx=pp.clone().cross(y).normalize();bx.makeBasis(xx,y,xx.clone().cross(y));g.quaternion.setFromRotationMatrix(bx);};
  o(A.u,sh,e);o(A.f,e,ha);A.el.position.copy(e);const f=ha.clone().sub(e).normalize();const ax=pp.clone().cross(f).normalize();bx.makeBasis(f,f.clone().cross(ax).negate(),ax);A.el.quaternion.setFromRotationMatrix(bx);
  A.h.position.copy(ha);const X=hx?hx.clone().normalize():ax.clone();const Z0=hz?hz.clone().normalize():null;let yy;if(Z0){const zz=Z0.addScaledVector(X,-Z0.dot(X)).normalize();yy=zz.clone().cross(X);bx.makeBasis(X,yy,zz);}else{yy=f.clone().addScaledVector(X,-f.dot(X)).normalize();bx.makeBasis(X,yy,X.clone().cross(yy));}A.h.quaternion.setFromRotationMatrix(bx);return e;};
 return A;}
export function robot(){const m=mats,R=new T.Group();const body=new T.Group();R.add(body);R.body=body;
 // torso: old oil tin
 M(lathe([[0,-.29],[.17,-.29],[.196,-.275],[.200,-.26],[.200,-.13],[.207,-.122],[.200,-.114],[.202,.06],[.209,.068],[.202,.076],[.200,.19],[.190,.215],[.15,.236],[.075,.246],[0,.246]],64),m.red,0,0,body);
 M(new T.CylinderGeometry(.2045,.2045,.05,64,1,true),m.cream,[0,.128,0],0,body);rivets(body,22,.204,.178,m.brass,.0055);rivets(body,22,.204,-.24,m.brass,.0055);
 // furnace door
 const fd=new T.Group();fd.position.set(0,-.045,.182);body.add(fd);R.fd=fd;M(new T.CylinderGeometry(.098,.104,.05,40),m.dark,0,[Math.PI/2,0,0],fd);M(new T.TorusGeometry(.086,.011,12,48),m.brass,[0,0,.026],0,fd);M(new T.CircleGeometry(.079,40),mat({kind:5,id:.33}),[0,0,.0262],0,fd);
 for(let i=-2;i<=2;i++){const x=i*.029,h=Math.sqrt(.08*.08-x*x);M(new T.CapsuleGeometry(.0048,h*2-.01,4,8),m.dark,[x,0,.034],0,fd);}M(new T.CapsuleGeometry(.0048,.15,4,8),m.dark,[0,0,.036],[0,0,Math.PI/2],fd);for(let i=0;i<8;i++){const a=i/8*6.283+.39;M(new T.SphereGeometry(.0062,8,6),m.brass,[Math.cos(a)*.099,Math.sin(a)*.099,.024],0,fd);}M(new RB(.03,.05,.03,2,.006),m.brass,[.106,0,.012],0,fd);
 // side gauge + pipe + back
 M(tube([[-.19,-.18,.06],[-.245,-.1,.07],[-.235,.05,.06],[-.17,.14,.05]],.011,24,10),m.brass,0,0,body);M(new T.CylinderGeometry(.032,.032,.022,24),m.brass,[-.135,.02,.168],[Math.PI/2,0,.0],body);M(new T.CircleGeometry(.025,24),m.cream,[-.135,.02,.1795],0,body);M(new RB(.003,.02,.002,1,.0005),m.dark,[-.135,.026,.181],[0,0,-.6],body);
 // shoulders
 for(const s of[-1,1]){M(new T.CylinderGeometry(.030,.034,.08,18),m.dark,[s*.215,.155,0],[0,0,Math.PI/2],body);M(new T.SphereGeometry(.062,28,20),m.steel,[s*.262,.155,0],0,body);M(new T.CylinderGeometry(.050,.056,.02,28),m.cream,[s*.312,.155,0],[0,0,Math.PI/2],body);M(new T.CylinderGeometry(.017,.017,.02,14),m.brass,[s*.326,.155,0],[0,0,Math.PI/2],body);}
 R.A=[arm(body,-1),arm(body,1)];R.sh=[V(-.262,.155,0),V(.262,.155,0)];
 R.neck=[];for(let i=0;i<9;i++){const g=M(new T.TorusGeometry(.043-.004*Math.abs(i-4)*.4,.0105,10,28),i%2?m.dark:m.steel,0,0,body);g.dyn=1;R.neck.push(g);}
 // scarf
 {const g=new T.TorusGeometry(.108,.050,18,72);const P=g.attributes.position;for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const a=Math.atan2(y,x);const k=1+.10*Math.sin(a*5+z*60)+.05*Math.sin(a*11);const r=Math.hypot(x,y),dr=(r-.108)*k;P.setXYZ(i,Math.cos(a)*(.108+dr)*1.08,Math.sin(a)*(.108+dr),z*k*.86+.012*Math.sin(a*2+1));}g.computeVertexNormals();R.scarf=M(g,m.scarf,[0,.262,.008],[-Math.PI/2+.14,0,0],body);
  const t=new T.PlaneGeometry(.085,.27,6,20);t.translate(0,-.135,0);R.tail=M(t,m.scarft,[.085,.262,.125],[0,.25,0],body);R.tail.dyn=1;t.userData.o=t.attributes.position.array.slice();}
 // head
 const H=new T.Group();H.scale.setScalar(1.16);body.add(H);R.head=H;
 M(lathe([[0,-.150],[.115,-.150],[.150,-.146],[.156,-.138],[.150,-.128],[.176,-.085],[.192,-.03],[.190,.025],[.170,.075],[.135,.108],[.098,.122],[.092,.130],[.088,.122],[0,.120]],72),m.enamel,0,0,H);
 M(new T.TorusGeometry(.150,.009,10,64),m.blue,[0,-.142,0],[Math.PI/2,0,0],H);rivets(H,26,.187,-.052,m.steel,.0038);
 M(taper([[0,-.075,.150],[0,-.070,.225],[0,-.035,.285],[0,.030,.325],[0,.065,.352]],t=>.047-.026*Math.pow(t,.8)+(t>.93?.004:0),36,20),m.enamel,0,0,H);{const l=M(new T.TorusGeometry(.0235,.006,8,24),m.blue,[0,.066,.353],0,H);l.lookAt(H.localToWorld(V(0,.40,.62)));}M(new T.TorusGeometry(.049,.007,8,28),m.brass,[0,-.074,.176],0,H);
 const LD=new T.Group();H.add(LD);R.lid=LD;M(lathe([[0,.176],[.03,.174],[.066,.160],[.088,.138],[.092,.130],[.086,.126],[0,.126]],48),m.enamel,0,0,LD);M(new T.TorusGeometry(.090,.0055,8,48),m.blue,[0,.131,0],[Math.PI/2,0,0],LD);M(lathe([[0,.218],[.014,.216],[.021,.203],[.018,.190],[.008,.183],[.012,.174]],24),m.wood,0,0,LD);
 {const p=[];for(let i=0;i<=20;i++){const a=Math.PI*(i/20);p.push([Math.cos(a)*.196,.03+Math.sin(a)*.262,-.012]);}M(tube(p,.0085,60,10),m.dark,0,0,H);const g=[];for(let i=0;i<=10;i++){const a=Math.PI*(.36+.28*i/10);g.push([Math.cos(a)*.196,.03+Math.sin(a)*.262,-.012]);}M(taper(g,t=>.017+.006*Math.sin(t*Math.PI),30,14),m.wood,0,0,H);for(const s of[-1,1]){M(new T.CylinderGeometry(.023,.023,.02,20),m.brass,[s*.192,.03,-.012],[0,0,Math.PI/2],H);}}
 R.lids=[];for(const s of[-1,1]){const e=new T.Group();e.position.set(s*.080,.022,.142);e.rotation.set(-.10,s*.30,0);H.add(e);M(new T.CylinderGeometry(.064,.070,.066,40,1,true),m.dark,[0,0,.012],[Math.PI/2,0,0],e);M(new T.TorusGeometry(.063,.0105,12,48),m.brass,[0,0,.045],0,e);M(new T.CircleGeometry(.056,48),mat({kind:6,id:.05,s0:.056}),[0,0,.034],0,e);for(let i=0;i<6;i++){const a=i/6*6.283;M(new T.SphereGeometry(.0042,8,6),m.dark,[Math.cos(a)*.063,Math.sin(a)*.063,.0555],0,e);}
  const lg=(up)=>{const g=new T.SphereGeometry(.0585,32,16,0,Math.PI*2,0,Math.PI/2);const l=M(g,up?m.enamel:m.enamel,[0,0,.028],0,e);l.dyn=1;return l;};R.lids.push([lg(1),lg(0)]);}
 const gl=mat({def:{GLASS:1,TRANSP:1},transp:1,alpha:.55,id:0});for(const s of[-1,1]){}
 R.setLids=(o,sm)=>R.lids.forEach(([a,b])=>{a.rotation.x=T.MathUtils.lerp(.35,-1.02,o);b.rotation.x=Math.PI+1.05-sm*.62;});
 return R;}
