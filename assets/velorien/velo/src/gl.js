// Velo, live: a tiny WebGL2 renderer made only for him (no library). World units are CSS pixels; z = 0 is the page itself, z > 0 is in front of it.
const {PI,sin,cos,min,max,abs,sqrt,exp,atan2,hypot,floor,random}=Math;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),L=(a,b,u)=>a+(b-a)*u,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},back=(t,c=1.7)=>{t=cl(t)-1;return 1+(c+1)*t*t*t+c*t*t};
const lin=h=>[1,3,5].map(i=>{const c=parseInt(h.slice(i,i+2),16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4});
const v3=h=>`vec3(${lin(h).map(x=>x.toFixed(4)).join()})`;
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const rx=a=>[1,0,0,0,cos(a),sin(a),0,-sin(a),cos(a)],ry=a=>[cos(a),0,-sin(a),0,1,0,sin(a),0,cos(a)],rz=a=>[cos(a),sin(a),0,-sin(a),cos(a),0,0,0,1];
const m3=(a,b)=>{const o=Array(9);for(let c=0;c<3;c++)for(let r=0;r<3;r++)o[c*3+r]=a[r]*b[c*3]+a[3+r]*b[c*3+1]+a[6+r]*b[c*3+2];return o};
const comp=(p,R,s)=>new Float32Array([R[0]*s[0],R[1]*s[0],R[2]*s[0],0,R[3]*s[1],R[4]*s[1],R[5]*s[1],0,R[6]*s[2],R[7]*s[2],R[8]*s[2],0,p[0],p[1],p[2],1]);
const ap=(M,p)=>[0,1,2].map(i=>M[i]*p[0]+M[4+i]*p[1]+M[8+i]*p[2]+M[12+i]),nm=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const frame=n=>{const x=nm(crs([0,1,0],n)),y=crs(n,x);return[...x,...y,...n]};

// ---------- his shape (same measurements as the Blender model)
const BC=[0,.53,0],BR=[.47,.49,.43],ER=.140,SK=.062;
const body=d=>{const f=1-.11*d[1]-.05*max(0,d[1])**2;let y=BC[1]+BR[1]*d[1];if(y<.055)y=.055+.02*(y-.055);return[BR[0]*d[0]*f,y,BR[2]*d[2]*f]};
const fdir=(az,el)=>[sin(az)*cos(el),sin(el),cos(az)*cos(el)];
const surf=(az,el)=>{const p=body(fdir(az,el)),e=1e-3,a=body(fdir(az+e,el)),b=body(fdir(az-e,el)),c=body(fdir(az,el+e)),d=body(fdir(az,el-e));return[p,nm(crs(a.map((x,i)=>x-b[i]),c.map((x,i)=>x-d[i])))]};
const EYES=[-1,1].map(s=>{const[p,n]=surf(s*.415,.07);return p.map((x,i)=>x-n[i]*SK)});
function ball(fn,nu,nv){const P=[],D=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const t=PI*j/nv,a=2*PI*i/nu,d=[sin(t)*sin(a),cos(t),sin(t)*cos(a)];P.push(fn(d));D.push(d)}
 const W=nu+1;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*W+i;I.push(a,a+W,a+W+1,a,a+W+1,a+1)}
 const N=P.map(()=>[0,0,0]);for(let k=0;k<I.length;k+=3){const[a,b,c]=[P[I[k]],P[I[k+1]],P[I[k+2]]],n=crs(b.map((x,i)=>x-a[i]),c.map((x,i)=>x-a[i]));for(let q=0;q<3;q++)for(let i=0;i<3;i++)N[I[k+q]][i]+=n[i]}
 for(let j=0;j<=nv;j++){const a=j*W,b=a+nu;for(let i=0;i<3;i++)N[a][i]=N[b][i]=N[a][i]+N[b][i]}
 for(const j of[0,nv]){const s=[0,j?-1:1,0];for(let i=0;i<=nu;i++)N[j*W+i]=s}
 return{p:P.flat(),n:N.map(nm).flat(),d:D.flat(),i:I}}
function petal(S,th){// exactly one petal of the logo, with a soft rounded edge
 const k=S/60,c=[-60*k,-4*k],R=56*k,b=.012,out=[],nr=[];const pts=[[c[0],c[1]]];for(let i=0;i<=22;i++){const a=PI/2*i/22;pts.push([c[0]+R*sin(a),c[1]+R*cos(a)])}
 const n=pts.length,on=pts.map((p,i)=>{const q=pts[(i+n-1)%n],r=pts[(i+1)%n],e=[r[0]-q[0],r[1]-q[1]],l=hypot(...e)||1;return[-e[1]/l,e[0]/l]});
 const P=[],N=[],I=[],ring=(ins,z,nz)=>{pts.forEach((p,i)=>{P.push(p[0]-on[i][0]*ins,p[1]-on[i][1]*ins,z);const v=nm([on[i][0]*(1-abs(nz)),on[i][1]*(1-abs(nz)),nz]);N.push(...v)})};
 ring(b,th/2,1);ring(b*.3,th/2-b*.3,.45);ring(0,th/2-b,0);ring(0,-th/2+b,0);ring(b*.3,-th/2+b*.3,-.45);ring(b,-th/2,-1);
 for(let r=0;r<5;r++)for(let i=0;i<n;i++){const a=r*n+i,q=r*n+(i+1)%n;I.push(a,a+n,q+n,a,q+n,q)}
 for(let i=1;i<n-1;i++){I.push(0,i,i+1,5*n,5*n+i+1,5*n+i)}
 return{p:P,n:N,d:P,i:I}}
function tube(){const P=[],D=[],I=[],n=10,m=16;for(let k=0;k<=m;k++)for(let i=0;i<=n;i++){P.push(k/m,i/n*2*PI,0);D.push(0,0,0)}for(let k=0;k<m;k++)for(let i=0;i<n;i++){const a=k*(n+1)+i;I.push(a,a+1,a+n+2,a,a+n+2,a+n+1)}return{p:P,n:D,d:D,i:I}}

const HOLE=`uniform vec3 uCam;uniform vec4 uHole;
float hr(float a){return 1.+.085*sin(3.*a+1.3)+.055*sin(5.*a+.4)+.045*sin(11.*a+2.1);}
bool shut(vec3 P){if(uHole.z<=0.||P.z>=0.)return false;vec2 q=uCam.xy+(P.xy-uCam.xy)*uCam.z/(uCam.z-P.z)-uHole.xy;return length(q)>uHole.z*hr(atan(q.y,q.x));}
vec4 outc(vec3 c,float a){c=max(c,0.);c=c*(1.+c*.12)/(1.+c*.42);return vec4(pow(c,vec3(.4545))*a,a);}
vec3 lit(vec3 n,vec3 v,float w){float k=max(0.,(dot(n,normalize(vec3(-.55,.62,.62)))+w)/(1.+w));float f=max(0.,dot(n,vec3(.25,.12,.95)));return vec3(1.95,1.80,1.66)*k+vec3(.50,.47,.60)*f+vec3(.40,.36,.60)*(.65+.35*n.y);}
`;
const HRj=a=>1+.085*sin(3*a+1.3)+.055*sin(5*a+.4)+.045*sin(11*a+2.1);
const FUR_V=`#version 300 es
precision highp float;precision highp int;layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 d;
uniform mat4 VP,M;uniform mat3 R;uniform float uN,uL;uniform int uPart;uniform vec3 uWind;out vec3 vd,vn,vP,vp;out float vh,vm;
float face(vec3 d){float az=atan(d.x,d.z),el=asin(clamp(d.y,-1.,1.));float q=min(min(length(vec2((az-.36)/.50,(el-.09)/.46)),length(vec2((az+.36)/.50,(el-.09)/.46))),length(vec2(az/.70,(el+.20)/.34)));return 1.-smoothstep(.88,1.06,q);}
void main(){float h=float(gl_InstanceID)/uN;vm=uPart==0?face(d):0.;float l=uL;if(uPart==0){l*=1.+.35*smoothstep(.75,1.,d.y);l=mix(l,.020,vm);}
 vec3 t=vec3(0,-1,0)+n*n.y;vec3 q=p+n*l*h*.86+(t*.62+uWind*(1.-vm))*l*h*h;vec4 w=M*vec4(q,1);vP=w.xyz;vn=normalize(R*n);vd=d;vp=q;vh=h;gl_Position=VP*w;}`;
const FUR_F=`#version 300 es
precision highp float;precision highp int;in vec3 vd,vn,vP,vp;in float vh,vm;out vec4 o;uniform float uK,uFade;uniform int uPart;uniform vec4 uMouth;uniform vec3 uE0,uE1;
${HOLE}
vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
void main(){if(shut(vP))discard;vec3 d=normalize(vd),a=abs(d);vec2 uv;float f;
 if(a.x>=a.y&&a.x>=a.z){uv=d.zy/a.x;f=d.x>0.?0.:1.;}else if(a.y>=a.z){uv=d.xz/a.y;f=d.y>0.?2.:3.;}else{uv=d.xy/a.z;f=d.z>0.?4.:5.;}
 uv=atan(uv)*1.27324;float K=uK*mix(1.,1.9,vm);
 if(uPart==0){if(distance(vp,uE0)<${(ER*.965).toFixed(4)}||distance(vp,uE1)<${(ER*.965).toFixed(4)})discard;}
 vec2 g=uv*K+vh*vh*(1.-vm)*vec2(sin(uv.y*9.+uv.x*4.+f),sin(uv.x*8.-uv.y*5.+f*2.))*1.1;float aa=max(fwidth(uv.x),fwidth(uv.y))*K;vec3 r=h3(vec3(floor(g),f*7.+3.));
 float hh=.50+.50*r.z,al=1.;if(vh>0.){if(vh>hh)discard;float rd=.66*sqrt(1.-vh/hh),di=length(fract(g)-.5-(r.xy-.5)*.45);al=1.-smoothstep(rd-aa*.75,rd+aa*.75,di);al=mix(al,min(1.,rd*rd*3.1),smoothstep(.55,1.3,aa));}
 vec3 N=normalize(vn),V=normalize(uCam-vP);float ht=vp.y,z=smoothstep(.10,.80,ht);
 vec3 c=mix(${v3('#451cd0')},${v3('#8250ff')},uPart==0?z:.42);c*=mix(.34,1.25,vh/hh)*(.80+.40*r.x);
 float fr=pow(1.-max(0.,dot(N,V)),2.2);vec3 li=lit(N,V,.55);vec3 T=normalize(vec3(0,-1,0)+N*.6);float hs=pow(max(0.,1.-abs(dot(T,normalize(V+vec3(-.55,.62,.62))))),6.);
 vec3 col=c*li+vec3(.55,.45,.95)*hs*.16*vh;
 float r1=max(0.,dot(N,vec3(.80,.42,-.30))+.18),r2=max(0.,dot(N,vec3(-.84,.30,-.30))+.18);col+=(vec3(.72,.58,1.)*r1*1.5+vec3(1.,.66,.92)*r2*1.25+vec3(.62,.52,1.)*.35)*fr*(.30+.70*vh);
 if(vm>0.){float az=atan(d.x,d.z),el=asin(d.y);float q=exp(-(pow((abs(az)-.68)/.17,2.)+pow((el+.17)/.115,2.)))*.80;vec3 fc=mix(${v3('#fbf3ff')},${v3('#ff86bb')},q)*mix(.74,1.,vh/hh)*(.94+.10*r.x);
  vec3 fcol=fc*(li*.50+.10);
  float w=uMouth.x,u=az/w,top=-.215-.022*uMouth.z*(1.-u*u)+.0*w;if(abs(u)<1.18){float hgt=uMouth.y*pow(max(0.,1.-pow(min(1.,abs(u)),2.4)),.6),bot=top-hgt;
   float ln=smoothstep(.0135,.0085,abs(el-top-.020*uMouth.z*max(0.,abs(u)-.8)))*step(abs(u),1.15);
   if(uMouth.y>.012&&el<top&&el>bot&&abs(u)<1.){if(vh>.0)discard;float tg=length(vec2(az/.055,(el-bot-.012)/.036));fcol=mix(${v3('#2a0f3a')}*.9,${v3('#ff7f9e')}*li*.55,smoothstep(1.05,.9,tg));al=1.;}
   else if(ln>.0){fcol=mix(fcol,${v3('#2b1750')},ln);if(vh>.55&&ln>.5)discard;}}
  col=mix(col,fcol,vm);al=mix(al,max(al,.55),vm);}
 o=outc(col,al*uFade);}`;
const SOL_V=`#version 300 es
precision highp float;precision highp int;layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 d;uniform mat4 VP,M;uniform mat3 R;uniform int uKind;uniform vec3 b0,b1,b2;out vec3 vn,vP,vl;
void main(){vec3 q=p,m=n;if(uKind==2){float t=p.x;vec3 c=mix(mix(b0,b1,t),mix(b1,b2,t),t),T=normalize(mix(b1-b0,b2-b1,t)),X=normalize(cross(vec3(0,0,1),T)),Y=cross(T,X);m=X*cos(p.y)+Y*sin(p.y);q=c+m*(.017-.006*t);}
 vl=q;vec4 w=M*vec4(q,1);vP=w.xyz;vn=R*m;gl_Position=VP*w;}`;
const SOL_F=`#version 300 es
precision highp float;precision highp int;in vec3 vn,vP,vl;out vec4 o;uniform int uKind;uniform float uFade;uniform vec4 uEye;uniform vec2 uLook;uniform float uSide;
${HOLE}
void main(){if(shut(vP))discard;vec3 N=normalize(vn),V=normalize(uCam-vP);if(uKind!=1&&dot(N,V)<0.)N=-N;vec3 li=lit(N,V,.45),c;float fr=pow(1.-max(0.,dot(N,V)),3.);vec3 H=normalize(V+normalize(vec3(-.55,.62,.62)));float sp=pow(max(0.,dot(N,H)),90.);
 if(uKind==0){c=${v3('#fbf8ff')}*(li*.55+.20)+sp*.7+fr*vec3(.35,.30,.6)*.4;}
 else if(uKind==3){c=${v3('#7C5CFF')}*2.1+fr*.5;}
 else if(uKind==2){c=${v3('#6a4bea')}*li*.7+sp*.5+fr*vec3(.5,.4,1.)*.4;}
 else{vec3 q=normalize(vl);float cy=cos(uLook.y),sy=sin(uLook.y),cx=cos(uLook.x),sx=sin(uLook.x);vec3 e=vec3(cx*q.x-sx*q.z,q.y,sx*q.x+cx*q.z);e=vec3(e.x,cy*e.y-sy*e.z,sy*e.y+cy*e.z);
  float z=e.z;vec3 K=vec3(.006,.004,.014);c=mix(K,${v3('#4a25c8')}*.75,smoothstep(.30,.52,z));c=mix(c,${v3('#7a4bff')},smoothstep(.52,.74,z));c=mix(c,${v3('#3b1ea6')}*.6,smoothstep(.74,.87,z));c=mix(c,K*.5,smoothstep(.87,.925,z));
  float u=smoothstep(-.85,.35,e.y);c*=mix(1.65,.05,u);c+=.004;
  float h1=distance(q,normalize(vec3(-.33,.40,.80))),h2=distance(q,normalize(vec3(.30,-.24,.92))),aw=fwidth(q.x)*1.2;c=mix(c,vec3(2.6),1.-smoothstep(.205-aw,.205+aw,h1));c=mix(c,vec3(2.2),1.-smoothstep(.085-aw,.085+aw,h2));
  float shutE=smoothstep(.72,1.,uEye.x),ld=mix(1.05,-.36,uEye.x)+uEye.y*q.x*uSide+.24*q.x*q.x*shutE,ls=-mix(1.05,-.18,uEye.z)-.35*(1.-q.x*q.x)*uEye.z*0.+.45*q.x*q.x*uEye.z*-1.;
  float up=smoothstep(ld-aw,ld+aw,q.y),dn=smoothstep(ls+aw,ls-aw,q.y);vec3 lc=mix(${v3('#8f6bff')},${v3('#6a3fe6')},.35)*(li*.62+.06);lc*=1.-.30*smoothstep(ld+.16,ld,q.y)*up;c=mix(c,lc,max(up,shutE));c=mix(c,vec3(.035,.012,.10),shutE*(1.-smoothstep(.045,.045+aw,abs(q.y-ld)))*step(abs(q.x),.80));vec3 fc=${v3('#fbf3ff')}*(lit(normalize(N+V*1.6+vec3(-.2,.3,0.)),V,.45)*.52+.12);fc*=1.-.22*smoothstep(ls-.12,ls,q.y);c=mix(c,fc,dn);
 }
 o=outc(c,uFade);}`;
const PG_V=`#version 300 es
precision highp float;precision highp int;uniform vec4 uReg;uniform mat4 VP;out vec2 w;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);w=vec2(uReg.x+q.x*uReg.z,-(uReg.y+q.y*uReg.w));gl_Position=VP*vec4(w,0,1);}`;
// everything that happens on the page itself: his shadow, the bump from behind, the cracks and the room inside the hole
const PG_F=`#version 300 es
precision highp float;precision highp int;in vec2 w;out vec4 o;uniform vec4 uSh[7];uniform float uShA[7];uniform vec4 uBump,uFx;uniform float uT,uNight;
${HOLE}
float h1(float x){return fract(sin(x*127.1)*43758.5453);}float ns(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
void main(){float a=0.;for(int i=0;i<7;i++){if(uShA[i]<=0.)continue;vec2 e=(w-uSh[i].xy);e.y*=1.06;float r=length(e);a=1.-(1.-a)*(1.-uShA[i]*(1.-smoothstep(max(0.,uSh[i].z-uSh[i].w),uSh[i].z+uSh[i].w,r)));}
 vec3 c=vec3(.10,.035,.17);vec4 O=vec4(c*a,a);
 if(uBump.w>0.){vec2 e=(w-uBump.xy)/uBump.z;float g=exp(-dot(e,e)*1.6),s=dot(e,normalize(vec2(-.6,.8)))*g*uBump.w*1.5;float d=max(0.,-s)*.42,l=max(0.,s)*.55;O=vec4(O.rgb*(1.-l)+vec3(l)+vec3(.10,.035,.17)*d,1.-(1.-O.a)*(1.-l)*(1.-d));}
 vec2 e=w-uFx.xy;float r=length(e),t=atan(e.y,e.x);
 if(uFx.w>0.){float cr=0.,hi=0.;for(int k=0;k<13;k++){float s=float(k),A=(s+.7*h1(s+3.))*.48332-3.14159,ln=uFx.z*(1.25+1.15*h1(s+9.));float q=(ns(r*.055+s*17.)-.5)*.34+(ns(r*.16+s*5.)-.5)*.10,da=t-A-q;da=mod(da+3.14159,6.28318)-3.14159;float wd=(1.-r/(ln*uFx.w))*1.9;if(wd>0.){float x=da*r;cr=max(cr,smoothstep(wd+.7,wd-.4,abs(x)));hi=max(hi,smoothstep(wd+.9,wd-.2,abs(x+1.8)));}}
  float k=min(1.,uFx.w*3.);cr*=k*mix(.62,.82,uNight);hi*=k*.5;O=vec4(O.rgb*(1.-hi)+mix(vec3(1.),vec3(.05,.02,.11),uNight)*hi,1.-(1.-O.a)*(1.-hi));O=vec4(O.rgb*(1.-cr)+mix(vec3(.12,.05,.18),vec3(.88,.82,1.),uNight)*cr,1.-(1.-O.a)*(1.-cr));}
 if(uHole.z>0.){vec2 h=w-uHole.xy;float ph=hr(atan(h.y,h.x))*uHole.z,l=length(h);float inn=smoothstep(ph+.8,ph-.8,l);if(inn>0.){vec2 v=(w-uCam.xy)/uCam.z;float dep=uHole.z*2.3,zz=0.,hit=0.;for(int i=1;i<=18;i++){float z=dep*pow(float(i)/18.,1.35);vec2 q=h+v*z;if(length(q)>hr(atan(q.y,q.x))*uHole.z*(1.+.10*z/dep)){hit=1.;float a=dep*pow(float(i-1)/18.,1.35),b=z;for(int j=0;j<6;j++){float m=.5*(a+b);vec2 y=h+v*m;if(length(y)>hr(atan(y.y,y.x))*uHole.z*(1.+.10*m/dep))b=m;else a=m;}zz=b;break;}}
   vec3 g;if(hit>0.){float k=zz/dep;g=mix(vec3(.93,.86,.80),${v3('#2a1466')},smoothstep(4.,11.,zz));g=mix(g,${v3('#7c5cff')}*1.15,k*k*.9);g*=.92+.08*sin(zz*.16);}
   else{vec2 q=(h+v*dep)/uHole.z;float rr=length(q),an=atan(q.y,q.x)-uT*.5;g=mix(${v3('#cdbcff')}*1.5,${v3('#4a22c9')}*.75,smoothstep(0.,1.05,rr));g+=.16*smoothstep(.2,.9,sin(an*8.))*(1.-rr);}
   g*=mix(.55,1.,smoothstep(0.,.35,1.-l/ph));vec4 z=outc(g,1.);O=mix(O,z,inn);}}
 o=O;}`;
const PA_V=`#version 300 es
precision highp float;precision highp int;layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 d;uniform mat4 VP;out vec3 vn,vP,vd;void main(){vn=n;vd=d;vP=p;gl_Position=VP*vec4(p,1);}`;
const PA_F=`#version 300 es
precision highp float;precision highp int;in vec3 vn,vP,vd;out vec4 o;uniform vec3 uPaper;
${HOLE}
void main(){vec3 N=normalize(vn),V=normalize(uCam-vP);bool fr=dot(N,V)>0.;if(!fr)N=-N;vec3 b=fr?uPaper:mix(uPaper,vec3(1.),.35);vec3 l=lit(N,V,.8);vec3 c=b*(l*.50+.20);float k=vd.x;c=mix(c,uPaper*.94,vd.y);if(!fr||vd.z>.5)c+=vec3(.36,.22,.95)*.34*(1.-k)*(1.-vd.y);o=outc(c,1.);}`;

function Renderer(cv){
 const g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'low-power'});if(!g)return null;
 const prog=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(o));g.attachShader(p,o)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)&&!g.isContextLost())throw Error(g.getProgramInfoLog(p));const u={};for(let i=g.getProgramParameter(p,g.ACTIVE_UNIFORMS)-1;i>=0;i--){const n=g.getActiveUniform(p,i).name.replace('[0]','');u[n]=g.getUniformLocation(p,n)}return{p,u}};
 const mk=(m,dyn)=>{const v=g.createVertexArray();g.bindVertexArray(v);const b=['p','n','d'].map((k,i)=>{const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,dyn?m[k]*4:new Float32Array(m[k]),dyn?g.DYNAMIC_DRAW:g.STATIC_DRAW);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,0,0);return b});if(!dyn){g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(m.i),g.STATIC_DRAW)}return{v,b,c:dyn?0:m.i.length}};
 const F=prog(FUR_V,FUR_F),S=prog(SOL_V,SOL_F),G=prog(PG_V,PG_F),A=prog(PA_V,PA_F);
 const mB=mk(ball(body,56,38)),mA=mk(ball(d=>[d[0]*.092,d[1]*.165,d[2]*.088],26,18)),mF=mk(ball(d=>[d[0]*.125,d[1]*.078,d[2]*.165],26,16)),mE=mk(ball(d=>d,36,26)),mP=mk(petal(.25,.034)),mT=mk(tube()),sq=x=>Math.sign(x)*abs(x)**.35,mC=mk(ball(d=>[sq(d[0]),sq(d[1]),sq(d[2])],20,14)),mQ=mk({p:9*1600,n:9*1600,d:9*1600},1),none=g.createVertexArray();
 let VP,cam,reg;
 const use=(P,hole)=>{g.useProgram(P.p);g.uniformMatrix4fv(P.u.VP,false,VP);P.u.uCam&&g.uniform3fv(P.u.uCam,cam);P.u.uHole&&g.uniform4fv(P.u.uHole,hole)};
 return{g,
  begin(r,c,dpr){reg=r;cam=c;const w=Math.round(r[2]*dpr),h=Math.round(r[3]*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
   const D=c[2],n=D*.10,f=D*3.2,k=n/D,l=(r[0]-c[0])*k,R=(r[0]+r[2]-c[0])*k,t=(-r[1]-c[1])*k,b=(-r[1]-r[3]-c[1])*k;
   VP=mul(new Float32Array([2*n/(R-l),0,0,0,0,2*n/(t-b),0,0,(R+l)/(R-l),(t+b)/(t-b),-(f+n)/(f-n),-1,0,0,-2*f*n/(f-n),0]),comp([-c[0],-c[1],-c[2]],[1,0,0,0,1,0,0,0,1],[1,1,1]));g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA)},
  page(sh,bump,fx,hole,T,night){use(G,hole);g.disable(g.DEPTH_TEST);const a=new Float32Array(28),q=new Float32Array(7);sh.forEach((s,i)=>{a.set(s.slice(0,4),i*4);q[i]=s[4]});g.uniform4fv(G.u.uSh,a);g.uniform1fv(G.u.uShA,q);g.uniform4fv(G.u.uBump,bump);g.uniform4fv(G.u.uFx,fx);g.uniform4fv(G.u.uReg,reg);g.uniform1f(G.u.uT,T);g.uniform1f(G.u.uNight,night||0);g.bindVertexArray(none);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.enable(g.DEPTH_TEST)},
  paper(P,N,D,col){if(!P.length)return;use(A,[0,0,0,0]);g.uniform3fv(A.u.uPaper,col);g.bindVertexArray(mQ.v);[P,N,D].forEach((x,i)=>{g.bindBuffer(g.ARRAY_BUFFER,mQ.b[i]);g.bufferSubData(g.ARRAY_BUFFER,0,new Float32Array(x))});g.drawArrays(g.TRIANGLES,0,P.length/3)},
  velo(s){// s: M,R (body), arms[2]{M,R}, feet[2], eyes, hub etc.
   g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);use(S,s.hole);const u=S.u,dr=(m,M,R,k)=>{g.uniformMatrix4fv(u.M,false,M);g.uniformMatrix3fv(u.R,false,R);g.uniform1i(u.uKind,k);g.bindVertexArray(m.v);g.drawElements(g.TRIANGLES,m.c,g.UNSIGNED_SHORT,0)};
   g.uniform1f(u.uFade,1);if(s.pin>.02){g.uniform3fv(u.b0,s.b0);g.uniform3fv(u.b1,s.b1);g.uniform3fv(u.b2,s.b2);dr(mT,s.M,s.R,2);dr(mC,s.core,s.coreR,3);}
   s.eyes.forEach((e,i)=>{g.uniform4fv(u.uEye,s.lid);g.uniform2fv(u.uLook,s.look);g.uniform1f(u.uSide,i?1:-1);dr(mE,e.M,e.R,1)});
   use(F,s.hole);const f=F.u,N=s.N;g.uniform4fv(f.uMouth,s.mouth);g.uniform3fv(f.uE0,EYES[0]);g.uniform3fv(f.uE1,EYES[1]);g.uniform1f(f.uFade,1);
   const fur=(m,M,R,part,len,K,n,wd)=>{g.uniformMatrix4fv(f.M,false,M);g.uniformMatrix3fv(f.R,false,R);g.uniform1i(f.uPart,part);g.uniform1f(f.uL,len);g.uniform1f(f.uK,K);g.uniform1f(f.uN,n);g.uniform3fv(f.uWind,wd);g.bindVertexArray(m.v);g.drawElementsInstanced(g.TRIANGLES,m.c,g.UNSIGNED_SHORT,0,n)};
   g.enable(g.CULL_FACE);g.cullFace(g.BACK);const n2=max(8,N*.6|0);s.feet.forEach(e=>fur(mF,e.M,e.R,2,.045,s.K*.42,n2,s.wind));fur(mB,s.M,s.R,0,.098,s.K,N,s.wind);s.arms.forEach(e=>fur(mA,e.M,e.R,1,.058,s.K*.42,n2,s.wind));g.disable(g.CULL_FACE);
   if(s.pin>.02){use(S,s.hole);const G_=s.ghost;g.uniform1f(u.uFade,G_.length>1?min(1,1.7/G_.length):1);if(G_.length>1)g.depthMask(false);for(const M of G_)for(const q of M)dr(mP,q.M,q.R,0);g.depthMask(true)}}
 }}
