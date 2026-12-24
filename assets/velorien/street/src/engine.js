import * as T from 'three';import {G,NOISE,FOG} from './mat.js';import {V} from './robot.js';import {S,ST,Z,R,puffs,neon,phone,skyBake,mergeStatic} from './scene.js';import {camera,ss} from './cam.js';import * as X from './xmas.js';
const L=T.MathUtils.lerp,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const back=x=>{x=cl(x);const c=1.55;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const flick=(a,b,d)=>{const x=(d-a)/(b-a);if(x<=0)return 0;if(x>=1)return 1;return x<.10?.85:x<.2?.05:x<.30?.6:x<.42?0:x<.55?1:x<.63?.25:.95;};
if(XMAS)X.build(S,ST,R,Z);mergeStatic();neon.rotation.y=.33;const nY=neon.position.y,Q=new T.Quaternion(),B=new T.Matrix4(),E=new T.Euler();
const BASE={uP0C:G.uP0C.value.clone(),uP1C:G.uP1C.value.clone(),uP2C:G.uP2C.value.clone(),uP3C:G.uP3C.value.clone()},pw=(m,v)=>{m.uniforms.uPw.value=v;};
let cur={lx:0,ly:0,on:0};
/* everything on the street is a function of the day (0..7), so scrolling back simply undoes it */
function pose(d,t,st,cam){
 G.uTime.value=t+20;const buzz=1-.16*(Math.sin(t*37)>.93&&Math.sin(t*.9)>.55?1:0);
 const roof=(d-.65)/1.15,bulbs=cl((d-1.55)/1.05),wake=ss(1.95,2.85,d),sg=(d-2.05)/.62,sgp=flick(2.66,3.0,d)*buzz,stove=back((d-3.55)/.5),steam=ss(3.95,4.7,d),nr=ss(4.95,5.55,d),np=flick(5.55,6.05,d)*buzz,wv=st.wave||0,dw=st.dawn||0,ph=ss(5.55,6.3,d)*(1-wv),gar=back((d-6.05)/.6),wet=.55*ss(1.7,3,d)+.45*ss(5.6,6.6,d),slp=1-wake;
 Z.roof.visible=roof>0;Z.roof.position.y=(1-back(roof))*1.7;Z.roof.rotation.z=(1-cl(roof))*.10;
 pw(Z.bulbM,bulbs);pw(Z.lanM,flick(1.75,2.2,d));Z.sign.visible=sg>0;Z.sign.position.set(cam.sx,2.76-(cam.ss<1?.045:0)+(1-back(sg))*1.25,.66);Z.sign.scale.setScalar(cam.ss);pw(Z.signM,sgp);
 Z.stove.visible=stove>.01;Z.stove.scale.setScalar(Math.max(.01,stove));Z.pop.forEach((g,i)=>{const k=back((d-4.3-.14*i)/.36);g.visible=k>.01;g.scale.setScalar(Math.max(.01,k));});
 neon.visible=nr>0;neon.position.y=nY-(1-nr)*2.9;Z.neonM.forEach(m=>pw(m,np));Z.gar.visible=gar>.01;Z.gar.position.y=(1-gar)*1.1;Z.wetM.visible=wet>.01;pw(Z.wetM,wet);Z.wetM.uniforms.uAlpha.value=wet;
 const fire=ss(2.0,2.7,d);G.uP0C.value.copy(BASE.uP0C).multiplyScalar(fire);G.uP1C.value.copy(BASE.uP1C).multiplyScalar(bulbs);G.uP2C.value.copy(BASE.uP2C).multiplyScalar(np);G.uP3C.value.copy(BASE.uP3C).multiplyScalar(ph);
 const w=ss(1.2,2.8,d);G.uSunC.value.setRGB(L(L(.62,.50,w),3.4,dw),L(L(.62,.35,w),1.62,dw),L(L(1.15,1.10,w),.62,dw));
 // sunrise: the light turns from moon to sun, haze warms up, the bulbs and neon stop mattering
 G.uDawn.value=dw;G.uSkyA.value.setRGB(L(.070,.27,dw),L(.064,.20,dw),L(.155,.34,dw));G.uGndA.value.setRGB(L(.056,.22,dw),L(.038,.125,dw),L(.060,.115,dw));G.uFogC.value.setRGB(L(.016,.20,dw),L(.013,.095,dw),L(.045,.13,dw));G.uFogW.value.setRGB(L(.10,.85,dw),L(.055,.33,dw),L(.23,.12,dw));G.uFogD.value=L(.034,.017,dw);
 if(dw>0){pw(Z.bulbM,bulbs*(1-.72*dw));pw(Z.signM,sgp*(1-.35*dw));Z.neonM.forEach(m=>pw(m,np*(1-.55*dw)));G.uP1C.value.multiplyScalar(1-.8*dw);G.uP2C.value.multiplyScalar(1-.8*dw);pw(Z.wetM,wet*(1-dw));Z.wetM.uniforms.uAlpha.value=wet*(1-dw);}
 // --- him
 cur.on=st.on*wake;cur.lx=st.lx;cur.ly=st.ly;const lk=cur,look=Math.max(lk.on,1-ph);
 R.body.position.set(0,Math.sin(t*(2.1-.9*slp))*(.004+.004*slp)-.012*slp,0);R.body.rotation.set(.05+.012*Math.sin(t*.9)+.07*slp,-.20,.02);R.updateMatrixWorld(true);
 const inv=R.body.matrixWorld.clone().invert(),loc=p=>p.clone().applyMatrix4(inv),ld=q=>q.clone().transformDirection(inv);
 const pp=V(-.84,1.555+.006*Math.sin(t*1.6),-.10),n=V(.40,.42,-.50).normalize(),up=V(.10,.90,.42);up.addScaledVector(n,-up.dot(n)).normalize();const rt=up.clone().cross(n);
 const hold=pp.clone().addScaledVector(up,-.128).addScaledVector(n,-.030),rest=V(-.83,.992,-.02);const ha=rest.lerp(hold,ph);ha.x-=.10*Math.sin(Math.PI*ph);ha.z+=.06*Math.sin(Math.PI*ph);
 const hx=V(.93,0,.30).lerp(rt,ph),hz=V(.05,-1,.12).lerp(n,ph);R.A[0].set(R.sh[0],loc(ha),V(-.9,L(-.1,-.8,ph),L(-.35,.15,ph)),ld(hx),ld(hz));R.A[0].h.curl(L(.13,.42,ph),L(.2,.75,ph));
 phone.visible=ph>.02;if(phone.visible){B.makeBasis(rt,up,n);phone.quaternion.setFromRotationMatrix(B);phone.position.copy(ha).addScaledVector(up,.128).addScaledVector(n,.030);phone.scale.setScalar(1.28*ss(0,.35,ph));}pw(Z.phM,ph);pw(Z.phL,ph);
 {const sw=Math.sin(t*5.2),rh=V(-.06+.004*Math.sin(t*1.3),.992,-.05),wh=V(.15+.035*sw,1.63,.24);const h=rh.lerp(wh,wv);h.x+=.16*Math.sin(Math.PI*wv);h.z+=.10*Math.sin(Math.PI*wv);R.A[1].set(R.sh[1],loc(h),V(.9,L(-.15,-.95,wv),L(-.35,-.05,wv)),ld(V(.95,0,-.25).lerp(V(.97,-.20-.20*sw,0),wv)),ld(V(-.05,-1,.12).lerp(V(0,0,1),wv)));R.A[1].h.curl(L(.14+.05*Math.sin(t*2.2),.03,wv),L(.2,.05,wv));}
 const fyaw=.12+lk.lx*.62*lk.on,fpit=.05+lk.ly*.30*lk.on;let yaw=L(-.56,fyaw,look),pit=L(.20,fpit,look);yaw=L(yaw,-.22,slp)+.02*Math.sin(t*1.1)*wake;pit=L(pit,.46,slp)+.02*Math.sin(t*.8);
 const hp=V(-.035,.560-.055*slp+.010*Math.sin(t*(2.1-.9*slp)+1),.070+.055*slp);R.head.position.copy(hp);R.head.rotation.set(pit,yaw,.05+.02*Math.sin(t*.7),'YXZ');
 const a=V(0,.235,0),b=hp.clone().add(V(0,-.174,0).applyEuler(R.head.rotation)),c=new T.CubicBezierCurve3(a,a.clone().add(V(0,.07,0)),b.clone().add(V(0,-.06,0).applyEuler(R.head.rotation)),b);R.neck.forEach((g,i)=>{const u=i/8;g.position.copy(c.getPoint(u));g.quaternion.setFromUnitVectors(V(0,0,1),c.getTangent(u));});
 const bt=(t+1.5)%4.2,bl=Math.min(1,Math.abs(bt-3.4)/.10),peek=st.peek||0;R.setLids(L(.02+.34*peek,.90*bl,ss(.35,1,wake)),.55*ss(.5,1,wake));G.uLook.value.set(L(L(-.42,.05,1-ph),lk.lx*.75,lk.on),L(L(-.48,0,1-ph),-lk.ly*.65,lk.on));
 const lh=Math.max(0,Math.sin(t*15))*Math.max(0,Math.sin(t*1.3+.6))*.6*steam+(st.ping||0);R.lid.position.y=lh*.026;R.lid.rotation.z=lh*.07*Math.sin(t*31);
 {const g=R.tail.geometry,p=g.attributes.position,o=g.userData.o;for(let i=0;i<p.count;i++){const v=-o[i*3+1]/.27;p.setZ(i,.030*Math.sin(v*4.+o[i*3]*20-t*1.8)*v+.035*v-.03*v*v);p.setX(i,o[i*3]*(1-.12*v)+.012*Math.sin(t*1.6-v*2.)*v);}p.needsUpdate=true;}
 Z.lan.rotation.z=.03*Math.sin(t*1.5);G.uFire.value=L(.03,.95+.10*Math.sin(t*11)+.07*Math.sin(t*17.3),fire);R.updateMatrixWorld(true);R.fd.getWorldPosition(G.uP0.value).add(V(.02,0,.14));G.uP1.value.set(-.40,2.06,.92);neon.updateMatrixWorld(true);neon.getWorldPosition(G.uP2.value).add(V(.35,.05,.75));G.uP3.value.copy(pp).addScaledVector(n,.10);
 const sp=new T.Vector3(0,.075,.40).applyMatrix4(R.head.matrixWorld),k2=ss(4.7,5.3,d),em=[[sp,6,.20,.26*steam,.8,V(-.05,0,.05)],[V(.10,1.12,.15),5,.16,.26*k2,.8,V(0,0,0)],[V(-.10,1.12,.19),5,.16,.26*k2,.8,V(0,0,0)],[V(.42,1.30,-.12),6,.26,.34*steam,.9,V(0,0,0)]];let k=0;
 for(const[p,m_,sz,op,h,v]of em)for(let i=0;i<m_;i++){const u=((t*.36+i/m_+k*.13)%1+1)%1,m=puffs[k++];m.visible=op>.004;if(!m.visible)continue;m.position.set(p.x+v.x*u*2+.05*Math.sin(u*6+i*2.1)*u+.06*u*u,p.y+u*h*.62,p.z+v.z*u*2);m.scale.setScalar(sz*(.13+u*.9));const q=m.material.uniforms;q.o.value=op*Math.pow(Math.sin(Math.PI*Math.min(1,u*1.02)),1.2)*(1-u*.5);q.s.value=i*3.7+u*1.2+k;q.k.value.setRGB(.42,.32,.72);}
 if(XMAS)X.pose(d,t,st,cam,R);
}
const TIERS={max:{AO:12,VOL:18,DOF:64,SEC:8,RI:3},hi:{AO:8,VOL:9,DOF:44,SEC:8,RI:3},lo:{AO:0,VOL:0,DOF:16,SEC:4,RI:2}};
export function create(canvas,{shadow=2048,mark}={}){const at=mark||(()=>{});
 const Rn=new T.WebGLRenderer({canvas,antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.__st7keep});Rn.setPixelRatio(1);Rn.autoClear=false;Rn.outputColorSpace=T.LinearSRGBColorSpace;Rn.debug.checkShaderErrors=!!window.__st7keep;
 const hf={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false};let W=0,H=0,gb,hist,ra,rb,b0,b1,sky,first=true,tier='',M_={},shN=0;
 const sh=new T.WebGLRenderTarget(shadow,shadow,{count:2});sh.depthTexture=new T.DepthTexture(shadow,shadow,T.UnsignedIntType);sh.depthTexture.minFilter=sh.depthTexture.magFilter=T.NearestFilter;G.uSh.value=sh.depthTexture;
 const cam=new T.PerspectiveCamera(40,1,.4,900),sc=new T.OrthographicCamera(-5,5,5,-5,.1,36),skc=new T.PerspectiveCamera(50,1,1,900);
 const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),qm=new T.Mesh(new T.PlaneGeometry(2,2));qm.frustumCulled=false;qs.add(qm);
 const PX={value:new T.Vector2()},SC={value:1};
 const pass=(fs,u,def)=>new T.ShaderMaterial({glslVersion:T.GLSL3,depthTest:false,depthWrite:false,uniforms:{px:PX,SC,uNz:G.uNz,...u},vertexShader:'out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0,1);}',fragmentShader:'precision highp float;precision highp sampler2D;out vec4 o;in vec2 u;uniform vec2 px;uniform float SC;\n#define TX(s,q) textureLod(s,q,0.)\n'+fs,...def});
 const cu={tC:{value:null},tN:{value:null},tD:{value:null},uSh:G.uSh,iVP:{value:new T.Matrix4()},vM:{value:new T.Matrix4()},uSunVP:G.uSunVP,cp:{value:V(0,0,0)},uSunC:G.uSunC,uL:G.uL,uFogC:G.uFogC,uFogW:G.uFogW,uFogD:G.uFogD,uTime:G.uTime,uVol:{value:.0115}},du={t:{value:null},fo:{value:5.6},ap:{value:1.3},mr:{value:16}},ku={t:{value:null}};
 const build=q=>({comp:pass(`uniform sampler2D tC,tN,tD,uSh;uniform mat4 iVP,uSunVP;uniform vec3 cp,uSunC;uniform float uTime,uVol;uniform mat4 vM;${NOISE}${FOG}
vec3 wp(vec2 q){vec4 p=iVP*vec4(q*2.-1.,TX(tD,q).r*2.-1.,1.);return p.xyz/p.w;}
void main(){vec3 c=TX(tC,u).rgb;vec4 n=TX(tN,u);vec3 P=wp(u);float d=distance(P,cp);vec3 dir=(P-cp)/d;float fade=exp(-d*.10);
#if ${q.AO}>0
 if(d<60.){float ao=0.,rad=.17/d*1.15;float a=h3(vec3(gl_FragCoord.xy,uTime))*6.283;vec3 N=n.xyz;for(int i=0;i<${q.AO};i++){float t=(float(i)+.5)/${q.AO}.;float an=a+float(i)*2.4;vec2 q=u+vec2(cos(an),sin(an)*px.y/px.x)*rad*sqrt(t);vec3 v=wp(q)-P;float l=max(length(v),1e-4);ao+=max(0.,dot(v/l,N)-.12)*smoothstep(.45,.10,l);}ao=1.-clamp(ao/${q.AO}.*1.9,0.,.72);c*=mix(vec3(1),mix(vec3(.55,.50,.52),vec3(1),ao)*ao,fade*(n.a>0.?1.:.55));}
#endif
 vec2 e=px*SC*1.05*(.75+.7*ns(P*9.));float id=n.a,ed=0.,cx=0.;mat3 vr=mat3(vM);vec3 nv=vr*n.xyz;
 for(int i=0;i<4;i++){vec2 D=i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1);vec2 q=u+D*e;vec4 m=TX(tN,q);if(id>0.){float dd=distance(wp(q),cp);float nr=step(d,dd+.02+d*.004);ed=max(ed,step(.01,abs(id-m.a))*.95*nr);ed=max(ed,smoothstep(.45,.95,1.-dot(m.xyz,n.xyz))*.75*step(.001,m.a));ed=max(ed,smoothstep(.02+d*.012,.05+d*.03,dd-d)*.95);vec4 m2=TX(tN,u+D*e*2.6);if(abs(m2.a-id)<.01)cx+=dot((vr*m2.xyz-nv).xy,D);}}
 float ln=ed*smoothstep(16.,4.,d)*(.55+.6*ns(P*23.));c=mix(c,c*c*.35+vec3(.018,.012,.010)*.8,clamp(ln,0.,.92));
 if(id>0.){float k=smoothstep(.28,.6,cx)*smoothstep(.35,.6,ns(P*31.))*fade*(1.-ed);c+=c*k*.42+k*.02;}
 float mx=min(d,13.),v=0.;
#if ${q.VOL}>0
 float j=h3(vec3(gl_FragCoord.xy,uTime*7.));for(int i=0;i<${q.VOL};i++){vec3 q=cp+dir*mx*(float(i)+j)/${q.VOL}.;vec4 s=uSunVP*vec4(q,1.);vec3 z=s.xyz*.5+.5;float li=(z.x<0.||z.x>1.||z.y<0.||z.y>1.)?.75:step(z.z-.002,TX(uSh,z.xy).r);v+=li*(.5+.8*ns(q*1.1+vec3(uTime*.25,0,0)))*exp(-max(q.y,0.)*.10);}v*=mx/${q.VOL}.;
#else
 v=mx*.68;
#endif
 float ph=.10+.90*pow(max(dot(dir,uL),0.),3.);c+=uSunC*v*uVol*ph*vec3(1.,.90,.68);o=vec4(c,min(d,200.));}`,cu,{transparent:true,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.ConstantAlphaFactor,blendDst:T.OneMinusConstantAlphaFactor,blendAlpha:1}),
 dof:pass(`uniform sampler2D t;uniform float fo,ap,mr;float C(float d){return clamp(ap*abs(1./fo-1./max(d,.05)),0.,1.);}
void main(){vec4 c=TX(t,u);float cc=C(c.a);vec3 s=c.rgb;float w=1.;float ro=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)*6.283;for(int i=1;i<${q.DOF};i++){float r=sqrt(float(i)/${q.DOF}.);float a=float(i)*2.39996+ro*.25;vec2 q=u+vec2(cos(a),sin(a))*r*mr*SC*px;vec4 m=TX(t,q);float k=C(m.a);if(m.a>c.a)k=min(k,cc*1.6);float x=smoothstep(r-.10,r+.06,k);vec3 col=min(m.rgb,vec3(6.));float b=x*(1.+.6*max(0.,dot(col,vec3(.33))-1.)*k);s+=col*b;w+=b;}o=vec4(s/w,cc);}`,du),
 kuw:pass(`uniform sampler2D t;void main(){float R=max(3.*SC,1.6);vec3 best=vec3(0);float tw=0.;for(int s=0;s<${q.SEC};s++){float a=float(s)*${(6.28319/q.SEC).toFixed(5)}${q.SEC<8?'+.4':''};vec2 d=vec2(cos(a),sin(a)),p=vec2(-d.y,d.x);vec3 m=vec3(0),v=vec3(0);float n=0.;for(int i=0;i<${q.RI};i++)for(int j=-1;j<=1;j++){float rr=${q.RI==3?'float(i)*.5+.12':'float(i)*.75+.25'};vec2 q=(d*rr+p*float(j)*.30*(rr+.18)${q.SEC<8?'*1.5':''})*R;vec3 c=min(TX(t,u+q*px).rgb,vec3(5.));m+=c;v+=c*c;n+=1.;}m/=n;v=abs(v/n-m*m);float w=max(1./(1.+pow(dot(v,vec3(1))*900.,3.)),1e-6);best+=m*w;tw+=w;}o=vec4(best/tw,1.);}`,ku)});
 const brt=pass(`uniform sampler2D t;void main(){vec3 s=vec3(0);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=max(TX(t,u+vec2(i,j)*px*2.).rgb-1.05,0.);o=vec4(min(s/9.,vec3(3.)),1);}`,{t:{value:null}});
 const blr=pass(`uniform sampler2D t;uniform vec2 d;void main(){vec3 s=vec3(0);float w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/22.);s+=TX(t,u+d*float(i)).rgb*g;w+=g;}o=vec4(s/w,1);}`,{t:{value:null},d:{value:new T.Vector2()}});
 const SO={value:1},TS={value:new T.Vector2(1,1)};const fin=pass(`uniform sampler2D t,b;uniform float uTime,uDs,So,uVg;uniform vec2 ts;${NOISE}
vec3 sharp(vec2 uv){vec2 p=uv*ts,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,a=(c-1.)/ts,m=(c+w2/w)/ts,d=(c+2.)/ts;
 float k0=w.x*w.y,k1=w0.x*w.y,k2=w3.x*w.y,k3=w.x*w0.y,k4=w.x*w3.y;vec3 M=TX(t,m).rgb,A=TX(t,vec2(a.x,m.y)).rgb,B=TX(t,vec2(d.x,m.y)).rgb,C=TX(t,vec2(m.x,a.y)).rgb,D=TX(t,vec2(m.x,d.y)).rgb;
 vec3 s=(M*k0+A*k1+B*k2+C*k3+D*k4)/(k0+k1+k2+k3+k4);return clamp(s,min(M,min(min(A,B),min(C,D))),max(M,max(max(A,B),max(C,D))));}
// smooths stair-steps by averaging along each edge, never across it
float lu(vec3 c){return dot(c,vec3(.3,.59,.11));}vec3 F(vec2 q){vec3 c=TX(t,q).rgb;return c/(1.+lu(c));}
vec3 edge(vec2 uv){vec2 e=1./ts;vec3 s=sharp(uv);s/=1.+lu(s);float a=lu(F(uv+vec2(-.75,.75)*e)),b1=lu(F(uv+vec2(.75,.75)*e)),c=lu(F(uv+vec2(-.75,-.75)*e)),d=lu(F(uv+vec2(.75,-.75)*e)),m=lu(s),lo=min(m,min(min(a,b1),min(c,d))),hi=max(m,max(max(a,b1),max(c,d)));
 vec2 g=vec2((c+d)-(a+b1),(b1+d)-(a+c));float line=smoothstep(.75,1.25,length(g)/max(hi-lo,1e-4)),k=1./(min(abs(g.x),abs(g.y))+max((a+b1+c+d)*.02,.004));g=clamp(g*k,-4.,4.)*e;
 vec3 p1=F(uv-g*.5),p2=F(uv+g*.5),A=.5*(F(uv-g*.1667)+F(uv+g*.1667)),B=A*.5+.25*(p1+p2);float v1=lu(p1)-m,v2=lu(p2)-m;if(v1*v2>0.)line*=1.-smoothstep(.15,.45,min(abs(v1),abs(v2))/max(hi-lo,1e-4));float lb=lu(B);vec3 r=(lb<lo||lb>hi)?A:B;s=mix(s,r,line*smoothstep(.10,.24,(hi-lo)/max(hi,.06)));return s/max(1.-lu(s),.02);}
vec3 tm(vec3 x){x*=.9135;return x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);}
void main(){vec3 c=edge(u)+TX(b,u).rgb*1.05;c=pow(clamp(tm(c),0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.90*uDs);c=mix(c,c*c*(3.-2.*c),.58);c=c*vec3(1.0,.985,1.035)+vec3(.014,.010,.026)*(1.-l);vec2 q=u-.5;c*=1.-uVg*pow(dot(q*vec2(1.05,.95),q*vec2(1.05,.95))*1.9,1.35);
 vec2 g=gl_FragCoord.xy/So;float pa=ns(vec3(g*.55,1.))*.5+ns(vec3(g*.18,4.))*.5;c*=.972+.056*pa;c+=(h3(vec3(g,1.+floor(uTime*12.)))-.5)*.016;o=vec4(c,1);}`,{t:{value:null},b:{value:null},uTime:G.uTime,uDs:{value:1},So:SO,ts:TS,uVg:{value:.62}});let fixed=false;function out(w,h){fixed=true;Rn.setSize(Math.round(w),Math.round(h),false);SO.value=Math.min(h,w*1.25)/900;}
 const sets=new Map(),cpy=pass('uniform sampler2D t;void main(){o=texture(t,u);}',{t:{value:null}});const go=(m,rt)=>{qm.material=m;Rn.setRenderTarget(rt);Rn.render(qs,qc);};
 function setTier(n){tier=n;if(!M_[n])M_[n]=build(TIERS[n]);first=true;}
 function size(w,h){w=Math.max(64,Math.round(w));h=Math.max(64,Math.round(h));if(w===W&&h===H)return;W=w;H=h;TS.value.set(w,h);if(!fixed){Rn.setSize(w,h,false);SO.value=Math.min(h,w*1.25)/900;}const old=hist,key=w+'x'+h;let s=sets.get(key);if(s){sets.delete(key);sets.set(key,s);[gb,hist,ra,rb,b0,b1]=s;}else{const RT=(a,b,o)=>new T.WebGLRenderTarget(a,b,o);gb=RT(w,h,{...hf,count:2,depthBuffer:true});gb.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);hist=RT(w,h,hf);ra=RT(w,h,hf);rb=RT(w,h,hf);b0=RT(w>>2,h>>2,hf);b1=RT(w>>2,h>>2,hf);sets.set(key,[gb,hist,ra,rb,b0,b1]);if(sets.size>2){const k=sets.keys().next().value;sets.get(k).forEach(x=>{x.depthTexture&&x.depthTexture.dispose();x.dispose();});sets.delete(k);}}PX.value.set(1/w,1/h);SC.value=Math.min(h,w*1.25)/900;if(old&&!first&&Math.abs(old.width/old.height-w/h)<.02){cpy.uniforms.t.value=old.texture;go(cpy,hist);}else first=true;}
 let skyKey='',skyKey2='',sky2=null,MX=0;const j=[[0,-.17],[-.25,.17],[.25,-.39],[-.38,-.06],[.13,.28],[-.13,-.28],[.38,.06],[-.06,.39]];let fn=0;
 G.uL.value.set(.62,.50,-.60).normalize();{const c=V(0,1.4,-.6);sc.position.copy(c).addScaledVector(G.uL.value,18);sc.lookAt(c);sc.updateProjectionMatrix();sc.updateMatrixWorld(true);G.uSunVP.value.multiplyMatrices(sc.projectionMatrix,sc.matrixWorldInverse);}
 // both skies are painted once per camera and kept; sunrise only blends between them
 function bake(c,both){const key=[(W/H).toFixed(2),c.kind,MX].join(),n=key!==skyKey;if(!n&&(!both||key===skyKey2))return;const k=Math.max(1,Math.sqrt(MX/(W*H)))*1.12;const mk=()=>new T.WebGLRenderTarget(Math.round(W*k),Math.round(H*k),hf);const t=Math.tan(c.f*Math.PI/360)*1.12;skc.fov=Math.atan(t)*360/Math.PI;skc.aspect=W/H;skc.position.set(...c.p);skc.lookAt(...c.l);skc.updateProjectionMatrix();skc.updateMatrixWorld(true);const dw=G.uDawn.value,paint=(o,v)=>{if(o)o.dispose();const r=mk();G.uDawn.value=v;Rn.setRenderTarget(r);Rn.setClearColor(0,1);Rn.clear();G.uPass.value=0;Rn.render(skyBake,skc);return r;};if(n){sky=paint(sky,0);G.uSkyT.value=sky.texture;skyKey=key;}if(both&&key!==skyKey2){sky2=paint(sky2,1);G.uSkyT2.value=sky2.texture;skyKey2=key;}else if(!sky2)G.uSkyT2.value=sky.texture;G.uDawn.value=dw;const vr=skc.matrixWorldInverse.clone();vr.setPosition(0,0,0);G.uSkyVP.value.multiplyMatrices(skc.projectionMatrix,vr);}
 const nosh=[];S.traverse(m=>{if(m.noShadow)nosh.push(m);});
 function draw(d,t,st,{n=1,moving=false}={}){const as=W/H,c=camera(as,d,st.place),q=M_[tier];cam.fov=c.f;cam.aspect=as;
  for(let i=0;i<n;i++){cam.position.set(c.p[0]+(st.px||0)*.075,c.p[1]-(st.py||0)*.035,c.p[2]);cam.lookAt(...c.l);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);if(XMAS)c.cam=cam;pose(d,t+i*.012,st,c);bake(camera(as,7,st.place),st.dawn>0);
   if(first||n>1||shN++%(moving?2:3)===0){at('shadow');nosh.forEach(m=>m.visible=false);G.uPass.value=1;const k=G.uSh.value;G.uSh.value=null;Rn.setRenderTarget(sh);Rn.clear();Rn.render(S,sc);G.uSh.value=k;G.uPass.value=0;nosh.forEach(m=>m.visible=true);}
   at('scene');const jj=j[fn++&7];G.uJit.value.set(jj[0]*2/W,jj[1]*2/H);Rn.setRenderTarget(gb);Rn.setClearColor(0,0);Rn.clear();Rn.render(S,cam);
   cu.tC.value=gb.textures[0];cu.tN.value=gb.textures[1];cu.tD.value=gb.depthTexture;cu.iVP.value.copy(cam.projectionMatrix).multiply(cam.matrixWorldInverse).invert();cu.vM.value.copy(cam.matrixWorldInverse);cu.cp.value.copy(cam.position);q.comp.blendAlpha=first?1:(n>1?1/(i+1):moving?.72:.28);at('comp');go(q.comp,hist);first=false;}
  du.t.value=hist.texture;du.fo.value=cam.position.distanceTo(R.position)*1.0;du.ap.value=1.3;at('dof');go(q.dof,ra);ku.t.value=ra.texture;at('paint');go(q.kuw,rb);at('glow');
  brt.uniforms.t.value=rb.texture;go(brt,b0);for(let i=0;i<2;i++){const r=i?6.6:2;blr.uniforms.t.value=b0.texture;blr.uniforms.d.value.set(r*4*SC.value/W,0);go(blr,b1);blr.uniforms.t.value=b1.texture;blr.uniforms.d.value.set(0,r*4*SC.value/H);go(blr,b0);}
  at('final');fin.uniforms.t.value=rb.texture;fin.uniforms.b.value=b0.texture;fin.uniforms.uVg.value=L(.62,.24,st.dawn||0);fin.uniforms.uDs.value=L(.80,1,ss(.8,2.4,d));go(fin,null);if(XMAS)X.flakes(Rn,cam,gb,as);at('');}
 async function warm(){setTier(tier||'hi');for(const o of[Z.roof,Z.sign,Z.stove,Z.gar,neon,phone,...Z.pop,...puffs])o.visible=true;if(XMAS)await X.warm(Rn,cam);await Rn.compileAsync(S,cam);const l=[...Object.values(M_[tier]),brt,blr,fin];for(const m of l){qm.material=m;await Rn.compileAsync(qs,qc);}qm.material=fin;await Rn.compileAsync(skyBake,skc);}
 return{draw,size,setTier,warm,get tier(){return tier;},get w(){return W;},get h(){return H;},name:(s,c)=>Z.name(s,c),word:o=>Z.word(o),set max(v){MX=v;},out,set sc(v){SC.value=v;SO.value=v;},renderer:Rn,dispose(){Rn.dispose();Rn.forceContextLoss&&Rn.forceContextLoss();}};}
export {camera};export {start} from './live.js';
