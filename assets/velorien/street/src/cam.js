// One camera definition, shared by the live 3D and the still pictures, so they line up exactly.
export const CAMS={
 desk:{p:[-.35,1.22,5.05],l:[-.86,1.62,-.45],f:40,sx:0,ss:1},
 // the ending: the stall sits right, words go left
 end:{p:[-1.16,1.36,5.25],l:[-1.40,1.60,-.45],f:41,sx:0,ss:1},
 mob:{p:[-.42,1.40,4.80],l:[-.36,1.20,-.45],f:52,sx:-.40,ss:.80}};
// where the Christmas snowman stands: x, y, z, size, turn, side he is rolled in from. At the ending he is behind the counter, next to the robot
export const MAN={desk:[-1.72,0,.20,1,.62,-1],tab:[-.86,0,.60,.70,.42,-1],mob:[.31,0,.56,.66,-.42,1],end:[.72,.74,-.66,1,-.34,1],mobend:[.50,.80,-.66,.90,-.20,1],card:[.80,0,.56,.88,-.42,1]},man=(kind,at,as)=>MAN[at==='end'?(kind==='mob'?'mobend':'end'):kind==='desk'&&as<1.55?'tab':kind];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
export function camera(aspect,d,at){const k=aspect<.95?'mob':at==='end'?'end':'desk',c=CAMS[k];const p=c.p.slice(),l=c.l.slice();
 if(k==='desk'&&aspect<1.55){const q=cl((1.55-aspect)/.6);l[0]+=q*.52;p[0]+=q*.18;}
 if(k==='end'&&aspect<1.62){const q=cl((1.62-aspect)/.6);l[0]+=q*.62;p[0]+=q*.30;l[2]-=0;p[2]+=q*1.15;p[1]+=q*.10;}
 const m=.16*(1-ss(0,7,d));p[2]+=m*1.6;p[1]+=m*.12;return{kind:k,as:aspect,p,l,f:c.f,sx:c.sx,ss:c.ss};}
export function project(cam,aspect,q){const[px,py,pz]=cam.p,f=[cam.l[0]-px,cam.l[1]-py,cam.l[2]-pz],n=Math.hypot(...f);f.forEach((v,i)=>f[i]=v/n);const rl=Math.hypot(f[2],f[0]),r=[-f[2]/rl,0,f[0]/rl],u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];const v=[q[0]-px,q[1]-py,q[2]-pz],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];const z=dt(v,f),t=Math.tan(cam.f*Math.PI/360);return[.5+dt(v,r)/(z*t*aspect)/2,.5-dt(v,u)/(z*t)/2];}
