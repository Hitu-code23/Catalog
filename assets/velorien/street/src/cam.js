// One camera definition, shared by the live 3D and the still pictures, so they line up exactly.
export const CAMS={
 desk:{p:[-.35,1.22,5.05],l:[-.86,1.62,-.45],f:40,sx:0,ss:1},
 mob:{p:[-.42,1.40,4.80],l:[-.36,1.20,-.45],f:52,sx:-.40,ss:.80}};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
export function camera(aspect,d){const k=aspect<.95?'mob':'desk',c=CAMS[k];const p=c.p.slice(),l=c.l.slice();
 if(k==='desk'&&aspect<1.55){const q=cl((1.55-aspect)/.6);l[0]+=q*.52;p[0]+=q*.18;}
 const m=.16*(1-ss(0,7,d));p[2]+=m*1.6;p[1]+=m*.12;return{kind:k,p,l,f:c.f,sx:c.sx,ss:c.ss};}
export function project(cam,aspect,q){const[px,py,pz]=cam.p,f=[cam.l[0]-px,cam.l[1]-py,cam.l[2]-pz],n=Math.hypot(...f);f.forEach((v,i)=>f[i]=v/n);const rl=Math.hypot(f[2],f[0]),r=[-f[2]/rl,0,f[0]/rl],u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];const v=[q[0]-px,q[1]-py,q[2]-pz],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];const z=dt(v,f),t=Math.tan(cam.f*Math.PI/360);return[.5+dt(v,r)/(z*t*aspect)/2,.5-dt(v,u)/(z*t)/2];}
