import { FRAME, SKY, SHADOW, TERR, LIGHT, WALL } from './sh_common.js';
const DEP = `uniform sampler2D tDepth;float linZ(float z){return 7200./(9000.4-(z*2.-1.)*8999.6);}
float sceneZ(vec2 u){return linZ(texelFetch(tDepth,ivec2(u*vec2(textureSize(tDepth,0))),0).r);}`;
// Grudki piasku: tor balistyczny liczony w shaderze, smuga wzdłuż ruchu względem kamery.
export const GRAIN_VS = FRAME + TERR + `layout(location=0) in vec2 aP;layout(location=1) in vec4 iA;layout(location=2) in vec4 iB;layout(location=3) in vec4 iC;uniform vec4 uCv;out vec2 vU;out vec4 vC;out vec3 vP;out float vH;
void main(){float T=uCam.w-iA.w;vU=aP;vH=0.;vC=vec4(0);vP=vec3(0);if(T<0.||T>iC.x){gl_Position=vec4(2,2,2,1);return;}
 float G=iC.z,k=iC.y;float e=k>0.?(1.-exp(-k*T))/k:T;vec3 v=iB.xyz,p=vec3(iA.x,iA.y,uOrg.x-iA.z)+vec3(v.x,v.y,-v.z)*e;p.y-=.5*G*T*T;
 float g=groundH(vec2(p.x,uOrg.x-p.z));float under=smoothstep(.35,-.25,p.y-g);if(G>0.)p.y=max(p.y,g+iB.w*.3);
 vec3 vel=vec3(v.x,v.y-G*T,-v.z)*exp(-k*T)*(1.-under)-uCv.xyz;float d=uCv.w;vec4 a=uVP*vec4(p,1.),b=uVP*vec4(p-vel*d,1.);
 if(a.w<.6||b.w<.6){gl_Position=vec4(2,2,2,1);return;}vec2 as=vec2(uCamR.w,1.),q=(a.xy/a.w-b.xy/b.w)*as;float l=length(q);vec2 dr=l>1e-5?q/l:vec2(1,0),nr=vec2(-dr.y,dr.x);
 float f=smoothstep(iC.x,iC.x*.7,T)*smoothstep(0.,.04,T);float r=iB.w*f*(.25+.75*smoothstep(1.5,9.,a.w))/(a.w*uCamF.w),rm=.55*uView.w;if(G>0.&&r<rm*fract(iC.w*37.31)){gl_Position=vec4(2,2,2,1);return;}r=max(r,rm);r=min(r,.034+.010*fract(iC.w));vec4 c=aP.x>0.?a:b;vec2 o=(dr*(aP.x*r)+nr*(aP.y*r))/as;vH=l/(2.*r);gl_Position=vec4(c.xy+o*c.w,c.zw);
 vC=vec4(fract(iC.w),floor(iC.w),l/(r+1e-5),1.);vP=p;}`;
export const WIND_FS = FRAME + SKY + `in vec2 vU;in vec4 vC;in vec3 vP;in float vH;out vec4 o;void main(){float e=(1.-vU.y*vU.y)*smoothstep(1.,.2,abs(vU.x));float a=e*.42/(1.+vC.z*.012);vec3 c=vec3(1.,.74,.44)*(uSunC.rgb*.22+uAmb.rgb*.8);o=vec4(fog(c,vP)*a,a);}`;
export const GRAIN_FS = FRAME + SKY + LIGHT + SHADOW + `in vec2 vU;in vec4 vC;in vec3 vP;in float vH;out vec4 o;void main(){vec2 e=vec2(max(abs(vU.x)*(vH+1.)-vH,0.)*sign(vU.x),vU.y);vec2 fc=vec2(0);
 #if QUAL>0
 float a0=vC.x*6.283+uCam.w*(vC.x-.5)*11.,mx=0.;for(int i=0;i<5;i++){float r=fract(vC.x*(17.+float(i)*7.)+.31*float(i)),a=a0+float(i)*1.2566+(r-.5)*.8;vec2 n=vec2(cos(a),sin(a));float m=dot(e,n)*(1.10+.55*r);if(m>mx){mx=m;fc=n;}}if(mx>.86||dot(e,e)>1.)discard;fc*=smoothstep(.25,.6,mx);
 #else
 if(dot(e,e)>.74)discard;fc=e;
 #endif
 vec3 c;{vec3 al=mix(vec3(.30,.150,.058),vec3(.66,.385,.165),vC.x);if(vC.y>.5)al=mix(vec3(.02,.017,.016),vec3(.11,.08,.06),vC.x);
 al*=.62+.76*texture(tNoise,vU*.13+vC.x*5.).b;vec3 N=normalize(-uCamF.xyz*.75+uCamU.xyz*fc.y+uCamR.xyz*fc.x);c=al*(uSunC.rgb*(.25+.75*sat(dot(N,uSun.xyz)+.25))*mix(.35,1.,shadowAt(vP,vec3(0,1,0)))+uAmb.rgb*.85);}
 o=vec4(fog(c,vP),0.);}`;
// Kłęby pyłu w pół rozdzielczości, miękko stykające się ze sceną.
export const DUST_VS = FRAME + `layout(location=0) in vec2 aP;layout(location=1) in vec4 iA;layout(location=2) in vec4 iB;layout(location=3) in vec4 iC;out vec2 vU;out vec4 vC;out vec3 vP;out float vZ;out vec2 vW;out vec2 vL;
void main(){float T=uCam.w-iA.w;vU=aP;vC=vec4(0);vP=vec3(0);vZ=0.;vW=vec2(0);vL=vec2(0);if(T<0.||T>iC.x){gl_Position=vec4(2,2,2,1);return;}float t=T/iC.x,e=(1.-exp(-1.5*T))/1.5;
 vec3 p=vec3(iA.x,iA.y,uOrg.x-iA.z)+vec3(iB.x,iB.y,-iB.z)*e;p+=vec3(uWind.x,.05,uWind.y)*uWind.z*T*.16;float sd=fract(iC.w);float R=iB.w*mix(.45,1.,pow(t,.45))*(1.+iC.y*t);
 float a=(sd-.5)*(2.4+T*.9)+sd*40.,c=cos(a),s=sin(a);mat2 M=mat2(c,s,-s,c);vec3 w=p+(uCamR.xyz*aP.x+uCamU.xyz*aP.y)*R;vW=M*aP;vP=w;gl_Position=uVP*vec4(w,1.);vZ=gl_Position.w;
 vec2 l=vec2(dot(uSun.xyz,uCamR.xyz),dot(uSun.xyz,uCamU.xyz)+.25);vL=M*(l/max(length(l),.2))*min(1.,length(l)*1.6);
 float D=distance(p,uCam.xyz);vC=vec4(sd,iC.z*smoothstep(0.,.10,t)*pow(1.-t,1.25)*smoothstep(R*.35,R*1.5+3.,D),R,floor(iC.w));}`;
export const DUST_FS = FRAME + SKY + DEP + `uniform vec2 uStB2;in vec2 vU;in vec4 vC;in vec3 vP;in float vZ;in vec2 vW,vL;out vec4 o;
float bl(vec2 u){float n=texture(tNoise,u*.19+vC.x*7.).r,m=texture(tNoise,u*.52+vC.x*3.+.4).r;return (1.-dot(u,u))*1.30-(1.-n)*.90-(1.-m)*.42+.24;}
void main(){float r2=dot(vU,vU);if(r2>1.||vC.y<.003)discard;float d0=bl(vW),b=sat(d0);b=b*b*(3.-2.*b);if(b<.01)discard;
 float z=sceneZ(gl_FragCoord.xy/uStB2);float s=sat((z-vZ)/(vC.z*.40+.3));float a=b*vC.y*s;if(a<.002)discard;
 float l=sat(.42+(d0-bl(vW+vL*.34))*.95+vU.y*.16);vec3 al=vC.w>.5?vec3(.20,.165,.145):vec3(.80,.520,.270);vec3 V=normalize(vP-uCam.xyz);float fw=pow(sat(dot(V,uSun.xyz)),4.);
 vec3 c=al*(uSunC.rgb*(.05+.95*l*l+.9*fw*(1.-b))+uAmb.rgb*(.34+.30*l));o=vec4(fog(c,vP)*a,a);}`;
// Ściana burzy: powierzchnia kłębów znajdowana marszem promienia i dopracowana połowieniem.
export const STORM_FS = FRAME + SKY + DEP + WALL + `in vec2 vU;out vec4 o;
vec3 puff(vec3 p,vec3 d,float t){float e0=16.,ds=disp(p),f0=base(p)-ds;vec3 N=vec3(base(p+vec3(e0,0,0))-disp(p+vec3(e0,0,0)),base(p+vec3(0,e0,0))-disp(p+vec3(0,e0,0)),base(p+vec3(0,0,e0))-disp(p+vec3(0,0,e0)))-f0;N=normalize(N+vec3(0.,0.,-.001));
 vec4 v=texture(tVol,p*(1./74.)+vec3(0.,-uCam.w*.03,0.));float up=sat(p.y/uStA.w),df=sat(dot(N,uSun.xyz)*.62+.38+(v.r-.45)*.55),cv=smoothstep(-55.,95.,ds+(v.r-.45)*30.);
 float l=df*df*(.30+.70*cv)*(.40+.75*up);vec3 c=mix(uStB.rgb*(.55+.75*cv),uStA.rgb,l);c+=uAmb.rgb*.10*sat(N.y*.5+.5)*cv*up;
 float q=floor(uCam.w*1.7);vec3 g=vec3(uStorm.y+(h11(q)-.5)*1500.,130.+h11(q+7.)*250.,uStorm.x+40.);float e=distance(p,g);c+=vec3(.55,.62,1.)*uStB.w*(exp(-e*e*.000020)*(1.4+2.4*(1.-cv))+.06);
 return mix(c,fogCol(d),sat(1.-exp(-t*uHaze.w*.50))*.50);}
void main(){vec2 n=vU*2.-1.;vec3 d=uCamF.xyz+uCamR.xyz*n.x*uCamF.w*uCamR.w+uCamU.xyz*n.y*uCamF.w;float dl=length(d);d/=dl;
 #ifdef BG
 float tm=9000.;if(d.y<-.07){o=vec4(0);return;}
 #else
 float zs=sceneZ(vU),tm=zs*dl;bool sky=zs>8500.;if(sky)tm=9000.;
 #endif
 vec3 C=vec3(0);float A=0.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 #ifndef BG
 // Zasłony pyłu wewnątrz burzy: warstwy zakotwiczone w świecie
 if(uStorm.w>.02){for(int i=0;i<QV;i++){float D=14.*pow(2.2,float(i));if(D>tm)break;vec3 p=uCam.xyz+d*D;vec3 w=vec3(uWind.x,.03,uWind.y)*uWind.z*uCam.w;float k=1./(24.+D*.80);vec4 v=texture(tVol,(p-w)*k*vec3(1.,1.7,1.));float f=v.r*.70+v.g*.50;float a=smoothstep(.42,.92,f)*(.15+.07*float(i))*uStorm.w*smoothstep(-3.,9.,p.y+6.);
   vec3 c=mix(uHaze.rgb*.50,uHaze.rgb*1.55+uGlow.rgb*pow(sat(dot(d,uSun.xyz)),4.)*.8,smoothstep(.25,.75,v.g));c+=vec3(.5,.6,.95)*uFl.w*exp(-pow(distance(p,uFl.xyz)*.010,2.))*1.2;C+=(1.-A)*a*c;A+=(1.-A)*a;}}
 // Czoło przy samej kamerze: zamiast powierzchni kłębów mgła gęstniejąca za płaszczyzną frontu. Dzięki temu burza połyka, a nie znika.
 if(uStC.z<.999){float F=uStorm.x+14.,z0=uCam.z-F,te=min(tm,760./max(d.y,.02)),z1=z0+d.z*te;vec2 q=max(vec2(z0,z1),0.),G=mix(q*q/140.,q-35.,step(70.,q));
  float L=abs(d.z)>.004?(G.y-G.x)/d.z:sat(z0/70.)*te,ts=d.z>.03?clamp((30.-z0)/d.z,14.,420.):34.;vec3 p=uCam.xyz+d*ts,w=vec3(uWind.x,.05,uWind.y)*uWind.z*uCam.w*.6;
  float n=texture(tVol,(p-w)*vec3(1.,1.35,1.)*(1./210.)).r*.62+texture(tVol,(p-w*1.4)*(1./68.)+.37).g*.55,h=smoothstep(-10.,330.,p.y);
  vec3 c=mix(uStB.rgb*(.62+.35*h),uStA.rgb*(.30+.34*h),smoothstep(.36,.82,n));c+=uGlow.rgb*pow(sat(dot(d,uSun.xyz)),6.)*.5;c+=vec3(.5,.6,.95)*(uFl.w*exp(-pow(distance(p,uFl.xyz)*.008,2.))+uStB.w*.05);
  float a=(1.-exp(-L*(1./62.)*(.55+.9*n)))*(1.-uStC.z);C+=(1.-A)*a*c;A+=(1.-A)*a;}
 if(uStC.y>.5&&!sky){
 #else
 {
 #endif
 // Promień, który musnął kłąb i leci dalej, zapamiętuje to miejsce: brzeg kłębu jest wtedy miękki, a nie ziarnisty.
 float t=4.+j*10.,pt=0.,hit=0.,lf=1e4,lt=0.,gm=1e4,tg=0.;
  for(int i=0;i<STEPS;i++){vec3 p=uCam.xyz+d*t;if(t>tm||t>6500.||(d.y>0.&&p.y>1150.))break;float b=base(p);if(b>190.){pt=t;t+=(b-165.)*.92;lf=1e4;continue;}float f=b-disp(p);if(f<0.){hit=1.;break;}float g=f*(1.+90./t);if(g>lf&&lf<gm){gm=lf;tg=lt;}lf=g;lt=t;pt=t;t+=max(f*.60,8.+t*.010);}
  if(hit>.5){float a=pt,b=t;for(int i=0;i<4;i++){float m=(a+b)*.5;vec3 p=uCam.xyz+d*m;if(base(p)-disp(p)<0.)b=m;else a=m;}t=b;}else if(lf<gm){gm=lf;tg=lt;}
  // Obie warstwy składają się najpierw ze sobą, a dopiero całość rzednie, gdy burza pochłania kamerę.
  float ke=smoothstep(26.,0.,gm)*smoothstep(0.,60.,tm-tg),k=hit*smoothstep(-6.,34.,tm-t)*(1.-ke);vec3 S=vec3(0);if(ke>.004)S+=ke*puff(uCam.xyz+d*tg,d,tg);if(k>.004)S+=k*puff(uCam.xyz+d*t,d,t);
  float kz=(1.-A)*uStC.z;C+=kz*S;A+=kz*(ke+k);
  // Pył wleczony po ziemi przed czołem
  {vec3 q=uCam.xyz+d*min(tm,t);float b=base(q);float s=smoothstep(150.,-10.,b+(texture(tNoise,q.xz*.006+uCam.w*.01).r-.5)*120.)*smoothstep(90.,0.,q.y)*.85*(1.-uStorm.w)*uStC.z;if(s>.004&&min(tm,t)<8000.){vec3 c=mix(uStB.rgb*1.5,uStA.rgb*.62,.45);c=mix(c,fogCol(d),sat(1.-exp(-min(tm,t)*uHaze.w*.5))*.5);C+=(1.-A)*s*c;A+=(1.-A)*s;}}
 }
 o=vec4(C,A);}`;
