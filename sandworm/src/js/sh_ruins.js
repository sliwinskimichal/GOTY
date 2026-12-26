import { FRAME, SKY, SHADOW, TERR, LIGHT, VEIL } from './sh_common.js';
const OUT = `
#ifdef SH
uniform mat4 uM;
#define PROJ(p) uM*vec4(p,1.)
#else
#define PROJ(p) uVP*vec4(p,1.)
#endif
`;
export const BLK_VS = FRAME + OUT + `
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 i0,i1,i2,i3,i4,i5;`.replace('layout(location=2) in vec4 i0,i1,i2,i3,i4,i5;', [0, 1, 2, 3, 4, 5].map((i) => `layout(location=${i + 2}) in vec4 i${i};`).join('')) + `
uniform vec3 uOff;uniform float uType;uniform vec4 uSeg;out vec3 vP,vN,vL,vM;out vec4 vQ;
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){
 float mat=floor(i0.w),sd=fract(i0.w);vec3 p=aP;p.xz*=mix(1.,i1.w,p.y*.5+.5);vec3 n=normalize(vec3(aN.x,aN.y+(1.-i1.w)*.5*step(.1,abs(aN.x)+abs(aN.z)),aN.z));
 if(uType<.5){vec3 h=h31(dot(sign(p),vec3(1.,2.,4.))+sd*91.)-.5;p+=h*vec3(.13,.09,.13);}
 vec3 l=p*i1.xyz;vL=l;vM=n;vec3 w=qr(i2,l),nn=qr(i2,normalize(n/i1.xyz*min(i1.x,min(i1.y,i1.z))));vec3 P=i0.xyz;float T=uCam.w-i3.w;
 if(T>0.){float tl=i4.w,t=min(T,tl);P+=i3.xyz*t;P.y-=11.*t*t;float ra=length(i4.xyz),an=ra*t;
  if(T>tl){float u=T-tl,e=1.-exp(-u*2.4);P.xz+=i3.xz*.16*e;P.y=i5.x+max(0.,i5.y*u-11.*u*u)-i5.z*smoothstep(.4,5.,u);an+=ra*.16*(1.-exp(-u*4.));}
  vec3 ax=i4.xyz/max(ra,1e-4);vec4 q=vec4(ax*sin(an*.5),cos(an*.5));w=qr(q,w);nn=qr(q,nn);}
 if(i3.w<1e7){w*=smoothstep(1.,8.,distance(P+uOff,uCam.xyz)-length(i1.xyz)); // głaz walonej ruiny nie zasłoni kamery
  if(uSeg.w>0.){vec3 a=P+uOff-uCam.xyz,b=uSeg.xyz-uCam.xyz;w*=mix(1.,smoothstep(.2,2.6,length(a-b*clamp(dot(a,b)/dot(b,b),0.,1.))-length(i1.xyz)),uSeg.w);}} // ani leżącego jeźdźca
 vP=P+uOff+w;vN=nn;vQ=vec4(mat,sd,vP.y-i5.w,T>0.?1.:0.);gl_Position=PROJ(vP);}`;
export const ROCKF = `
uniform sampler2D tRock,tSand;
vec4 rk(vec3 p,vec3 n,float sc,out vec3 dn){vec3 a=abs(n)+vec3(.021,.013,0.);vec2 u;vec3 t,b;if(a.x>a.y&&a.x>a.z){u=p.zy;t=vec3(0,0,1);b=vec3(0,1,0);}else if(a.y>a.z){u=p.xz;t=vec3(1,0,0);b=vec3(0,0,1);}else{u=p.xy;t=vec3(1,0,0);b=vec3(0,1,0);}
 vec4 s=texture(tRock,u*sc),q=texture(tRock,u*sc*4.7+.2);vec2 g=(s.xy-.5)*1.3+(q.xy-.5)*.8;dn=-(t*g.x+b*g.y);return vec4(s.z*.65+q.z*.35,s.w*.6+q.w*.4,s.z,q.z);}
`;
export const BLK_FS = FRAME + SKY + SHADOW + LIGHT + ROCKF + VEIL + `in vec3 vP,vN,vL,vM;in vec4 vQ;out vec4 o;uniform vec4 uQb;
void main(){float mt=floor(vQ.x+.5);bool bz=mt==1.; // zaokrąglenie: interpolacja stałej daje raz 1, raz 0,9999999
 vec3 N=normalize(vN),V=normalize(uCam.xyz-vP),G=N,dn;float D=length(uCam.xyz-vP);vec4 r=rk(vL+vQ.y*37.,vM,bz?.16:.105,dn);
 N=normalize(N+dn*(bz?.6:1.)*smoothstep(900.,120.,D));vec3 c;float ro=.72,sp=.5;float ao=.45+.55*r.y;
 if(mt<.5){c=mix(vec3(.300,.158,.066),vec3(.640,.400,.196),smoothstep(.15,.85,r.x))*(.78+.40*vQ.y);c=mix(c,vec3(.42,.225,.120),smoothstep(.5,.9,texture(tNoise,vL.xy*.05+vQ.y).r)*.4);}
 else if(mt<1.5){c=mix(vec3(.046,.040,.042),vec3(.185,.152,.138),r.x*r.x)*(.70+.7*vQ.y);c*=.80+.35*smoothstep(-.2,.9,sin(vL.y*1.9+vQ.y*30.)*.5+.5);c+=vec3(.050,.032,.022)*smoothstep(.86,1.,max(abs(vM.x),abs(vM.z)))*r.x;ro=.46;sp=1.4;ao=max(ao,.86);}
 else if(mt<2.5){c=mix(vec3(.22,.145,.080),vec3(.70,.57,.40),smoothstep(.2,.8,r.x));ro=.5;sp=.8;}
 else{c=mix(vec3(.38,.230,.115),vec3(.76,.555,.330),smoothstep(.15,.85,r.x))*(.85+.25*vQ.y);}
 // Piasek na poziomych powierzchniach i przy gruncie
 float n=texture(tNoise,vP.xz*.11).r;float s=smoothstep(.55,.85,G.y+(n-.5)*.7)*.85;s=max(s,smoothstep(2.2,-.4,vQ.z+(n-.5)*2.6)*(1.-vQ.w));c=mix(c,vec3(.600,.335,.132)*(.85+.3*n),s*(bz?.82:.9));ro=mix(ro,.8,s);
 ao*=mix(1.,.55+.45*smoothstep(-.5,5.,vQ.z),1.-vQ.w);float sh=shadowAt(vP,G);vec3 l=lit(c,N,V,sh,ao,ro,sp*(1.-s),.02);
 float rim=pow(1.-sat(dot(N,V)),3.);l+=(c+.02)*uSunC.rgb*rim*sat(dot(-V,uSun.xyz)+.1)*sh*.7;if(bz)l+=skyBase(reflect(-V,N))*(.025+.30*rim)*ao*(1.-s);
 o=vec4(veil(fog(l,vP),vP),1.);}`;
// Ostańce i Wrota: siatka z normalnymi, skała liczona trójpłaszczyznowo w świecie
export const MESA_VS = FRAME + OUT + `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 iA;layout(location=3) in vec4 iB;uniform vec3 uOff;out vec3 vP,vN;out vec4 vQ;
void main(){float c=cos(iB.w),s=sin(iB.w);vec3 p=vec3(aP.x*iB.x,aP.y*iB.y,aP.z*iB.x);p.xz=mat2(c,s,-s,c)*p.xz;vec3 n=normalize(vec3(aN.x/iB.x,aN.y/iB.y,aN.z/iB.x));n.xz=mat2(c,s,-s,c)*n.xz;vP=p+iA.xyz+uOff;vN=n;vQ=vec4(aP.y,iA.w,p.y,iB.z);gl_Position=PROJ(vP);}`;
export const MESA_FS = FRAME + SKY + SHADOW + LIGHT + ROCKF + VEIL + `in vec3 vP,vN;in vec4 vQ;out vec4 o;
void main(){vec3 G=normalize(vN),V=normalize(uCam.xyz-vP),N,dn;vec3 q=vec3(vP.x,vP.y,vP.z-uOrg.x);vec4 r=rk(q,G,.0135,dn);N=normalize(G+dn*1.25);
 float st=texture(tNoise,vec2(vP.y*.021+vQ.w*.37,q.x*.0006+q.z*.0007)).r,s2=texture(tNoise,vec2(vP.y*.11,.3+q.x*.001)).b;
 vec3 a=mix(vec3(.225,.098,.046),vec3(.500,.270,.125),smoothstep(.3,.7,st+(r.x-.5)*.5)),b=mix(vec3(.022,.017,.016),vec3(.115,.078,.060),smoothstep(.25,.8,st*.6+r.x*.5));vec3 c=mix(a,b,vQ.y)*(.72+.45*s2);
 float n=texture(tNoise,q.xz*.013).r;float s=smoothstep(.50,.82,G.y+(n-.5)*.75+dn.y*.25);s=max(s,smoothstep(9.,-1.,vQ.z+(n-.5)*14.));c=mix(c,vec3(.600,.335,.132)*(.85+.3*n),s*.9);
 float sh=shadowAt(vP,G);vec3 l=lit(c,N,V,sh,.40+.60*r.y,.75,.5*(1.-s),.02);o=vec4(veil(fog(l,vP),vP),1.);}`;
// Dzwon, bursztyn
export const BELL_VS = FRAME + OUT + `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;uniform mat4 uW;out vec3 vP,vN,vL;void main(){vP=(uW*vec4(aP,1.)).xyz;vN=mat3(uW)*aN;vL=aP;gl_Position=PROJ(vP);}`;
export const BELL_FS = FRAME + SKY + SHADOW + LIGHT + `in vec3 vP,vN,vL;out vec4 o;uniform float uHot;void main(){vec3 N=normalize(vN),V=normalize(uCam.xyz-vP);if(dot(N,V)<0.)N=-N;float n=texture(tNoise,vL.xy*.4+vL.z*.2).r;
 float bd=smoothstep(.06,.03,abs(vL.y+1.35))+smoothstep(.05,.02,abs(vL.y+.55));vec3 c=mix(vec3(.28,.125,.034),vec3(.10,.17,.12),smoothstep(.45,.75,n)*.65)*(1.+bd*.7);vec3 l=lit(c,N,V,shadowAt(vP,N),.85,.30,3.2,.05);
 l+=skyBase(reflect(-V,N))*c*1.1;l+=vec3(1.,.55,.16)*uHot*(.5+pow(1.-sat(dot(N,V)),2.)*2.);o=vec4(fog(l,vP),1.);}`;
export const AMB_VS = FRAME + `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 iA;out vec3 vP,vN;out float vK;void main(){float a=uCam.w*1.6+iA.w*6.28,c=cos(a),s=sin(a);vec3 p=aP*vec3(.62,1.25,.62)*smoothstep(4.,10.,distance(iA.xyz,uCam.xyz)),n=normalize(aN*vec3(1.6,.8,1.6));p.xz=mat2(c,s,-s,c)*p.xz;n.xz=mat2(c,s,-s,c)*n.xz;p.y+=sin(uCam.w*2.2+iA.w*20.)*.25;vP=p+iA.xyz;vN=n;vK=iA.w;gl_Position=uVP*vec4(vP,1.);}`;
export const AMB_FS = FRAME + SKY + `in vec3 vP,vN;in float vK;out vec4 o;void main(){vec3 N=normalize(vN),V=normalize(uCam.xyz-vP);float f=1.-sat(dot(N,V)),t=pow(sat(dot(refract(-V,N,.65),uSun.xyz)*.5+.5),3.);
 vec3 c=mix(vec3(1.5,.50,.07),vec3(3.6,1.75,.42),t*.7+f*f*.6)+uSunC.rgb*pow(sat(dot(reflect(-V,N),uSun.xyz)),60.)*2.;o=vec4(mix(fog(c,vP),c,.55),1.);}`;
// Poświaty: kwadraty zwrócone do kamery, addytywne
export const GLOW_VS = FRAME + `layout(location=0) in vec2 aP;layout(location=1) in vec4 iA;layout(location=2) in vec4 iB;out vec2 vU;out vec4 vC;out float vD;void main(){vec3 p=iA.xyz+(uCamR.xyz*aP.x+uCamU.xyz*aP.y)*iA.w;vU=aP;vC=iB;vD=length(p-uCam.xyz);gl_Position=uVP*vec4(p,1.);gl_Position.z-=.0006*gl_Position.w;}`;
export const GLOW_FS = FRAME + `in vec2 vU;in vec4 vC;in float vD;out vec4 o;void main(){float r=length(vU);if(r>1.)discard;float g=pow(1.-r,2.6)+.35*pow(1.-r,9.);if(vC.a>1.5)g=smoothstep(.16,.0,abs(r-.86))*.9+pow(1.-r,3.)*.25;o=vec4(vC.rgb*g*exp(-vD*uHaze.w*.45),0.);}`;
export const BOLT_VS = FRAME + `layout(location=0) in vec4 aP;layout(location=1) in vec4 aQ;out float vS;out vec3 vP;void main(){vec3 d=normalize(aQ.xyz),s=normalize(cross(d,uCam.xyz-aP.xyz));vP=aP.xyz+s*aP.w*aQ.w;vS=sign(aP.w);gl_Position=uVP*vec4(vP,1.);}`;
export const BOLT_FS = FRAME + `in float vS;in vec3 vP;out vec4 o;uniform float uK;void main(){float e=pow(1.-abs(vS),1.6);o=vec4(vec3(.62,.74,1.3)*(e*9.+pow(e,6.)*50.)*uK,0.);}`;
