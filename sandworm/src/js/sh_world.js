import { FRAME, SKY, SHADOW, TERR, LIGHT, VEIL } from './sh_common.js';
export const FSV = `void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}`;
export const FST = `out vec2 vU;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));vU=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;

// Tekstury proceduralne (pieczone raz, okresowe).
const PN = `
uint uh(uvec2 p){p=p*uvec2(1597334673u,3812015801u);uint n=(p.x^p.y)*1597334673u;n^=n>>15;n*=2246822519u;n^=n>>13;return n;}
float r2(ivec2 p,int per,int s){p=((p%per)+per)%per;return float(uh(uvec2(p)+uvec2(uint(s)*7919u,uint(s)*104729u)))/4294967295.;}
vec2 g2(ivec2 p,int per,int s){float a=r2(p,per,s)*6.2831853;return vec2(cos(a),sin(a));}
float gn(vec2 x,int per,int s){ivec2 i=ivec2(floor(x));vec2 f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(dot(g2(i,per,s),f),dot(g2(i+ivec2(1,0),per,s),f-vec2(1,0)),u.x),mix(dot(g2(i+ivec2(0,1),per,s),f-vec2(0,1)),dot(g2(i+ivec2(1,1),per,s),f-vec2(1,1)),u.x),u.y)*1.5;}
float fb(vec2 u,int per,int oc,int s){float a=.5,r=0.;for(int i=0;i<oc;i++){r+=a*gn(u*float(per),per,s+i);per*=2;a*=.5;}return r;}
float rd(vec2 u,int per,int oc,int s){float a=.5,r=0.;for(int i=0;i<oc;i++){r+=a*(1.-abs(gn(u*float(per),per,s+i))*1.6);per*=2;a*=.5;}return r;}
vec3 wo(vec2 x,int per,int s,vec2 st){ivec2 i=ivec2(floor(x));vec2 f=fract(x);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int k=-1;k<=1;k++){ivec2 c=ivec2(k,y);vec2 o=vec2(r2(i+c,per,s),r2(i+c,per,s+9));vec2 d=(vec2(c)+o-f)*st;float e=dot(d,d);if(e<a){b=a;a=e;id=o.x;}else if(e<b)b=e;}return vec3(sqrt(a),sqrt(b),id);}
`;
export const BAKE_NOISE = PN + `in vec2 vU;out vec4 o;void main(){vec2 u=vU;
 float a=.5+.75*fb(u,8,6,1),b=rd(u,6,5,11),c=.5+.7*fb(u,64,3,21);vec3 w=wo(u*28.,28,31,vec2(1));o=vec4(sat01(a),sat01(b),sat01(c),sat01(w.x));}`.replace(/sat01/g, 'clamp01').replace('void main', 'float clamp01(float x){return clamp(x,0.,1.);}void main');
// Wysokości do przeliczenia na normalne: R = wysokość, G = ziarno / maska.
export const BAKE_H = PN + `in vec2 vU;out vec4 o;uniform float uKind;
void main(){vec2 u=vU;float h=0.,m=0.;
 if(uKind<.5){ // zmarszczki piasku
  float w=fb(u,4,4,3)*1.5+fb(u,16,2,5)*.16;float p=u.y*17.+w*1.35+sin(u.x*6.2831853*2.)*.12;float f=fract(p);
  float r=f<.68?pow(f/.68,1.35):pow(1.-(f-.68)/.32,1.2);float am=.55+.45*clamp(.5+1.4*fb(u+.3,5,3,8),0.,1.);
  h=r*am*.8+fb(u,40,3,13)*.12+r2(ivec2(u*1024.),1024,2)*.018;m=r2(ivec2(u*512.),512,77);
 }else if(uKind<1.5){ // skóra czerwia: grube fałdy wzdłuż ciała, nieliczne pęknięcia, pory
  vec2 q=u+vec2(fb(u,5,4,2),fb(u,5,4,7))*.07;float lu=fb(u,4,6,23);
  float wr=rd(vec2(q.x*3.,q.y),5,4,19),w2=rd(vec2(q.x*2.,q.y*3.),9,3,51);vec3 c=wo(q*vec2(5.,3.),15,4,vec2(1.,.8));
  float cr=smoothstep(.0,.055,(c.y-c.x)+fb(u,20,3,9)*.05);float po=smoothstep(.10,.34,wo(q*38.,38,6,vec2(1)).x);
  h=.34+lu*.75+(wr-.55)*.42+(w2-.55)*.20+(cr-1.)*.20+(po-1.)*.07+c.z*.07;m=clamp(cr*(.35+1.1*smoothstep(.25,.7,wr))*(.6+.4*po),0.,1.);
 }else{ // skała: warstwy piaskowca, erozja, rzadkie rysy i wżery
  float s=fb(u,3,5,2);float l1=fract(u.y*7.+s*1.1),l2=fract(u.y*23.+s*2.6+fb(u,9,3,40)*.5);float st=smoothstep(0.,.12,l1)*smoothstep(1.,.80,l1)*.6+smoothstep(0.,.2,l2)*smoothstep(1.,.7,l2)*.4;
  vec2 q=u+vec2(fb(u,6,4,5),fb(u,6,4,9))*.11;vec3 c=wo(q*vec2(3.,4.),12,8,vec2(1.,.8));float cr=smoothstep(.0,.035,c.y-c.x+fb(u,24,3,3)*.06);
  float pit=smoothstep(.10,.36,wo(q*17.,17,14,vec2(1)).x+fb(u,12,3,60)*.35);
  h=.30+st*.20+fb(u,5,6,31)*.80+(cr-1.)*.13+(pit-1.)*.07;m=clamp((.55+.45*st)*(.65+.35*cr)*(.75+.25*pit)+fb(u,5,4,31)*.5,0.,1.);
 }
 o=vec4(h,m,0.,1.);}`;
export const BAKE_N = `in vec2 vU;out vec4 o;uniform sampler2D tA;uniform float uStr;void main(){vec2 e=1./vec2(textureSize(tA,0));
 float l=texture(tA,vU-vec2(e.x,0)).r,r=texture(tA,vU+vec2(e.x,0)).r,d=texture(tA,vU-vec2(0,e.y)).r,t=texture(tA,vU+vec2(0,e.y)).r;vec2 c=texture(tA,vU).rg;
 vec2 g=vec2(r-l,t-d)*uStr;o=vec4(clamp(g*.5+.5,0.,1.),clamp(c.x,0.,1.),c.y);}`;
export const BAKE_VOL = `in vec2 vU;out vec4 o;uniform float uZ;
uint uh(uvec3 p){p=p*uvec3(1597334673u,3812015801u,2798796415u);uint n=(p.x^p.y^p.z)*1597334673u;n^=n>>15;n*=2246822519u;n^=n>>13;return n;}
float r3(ivec3 p,int per,int s){p=((p%per)+per)%per;return float(uh(uvec3(p)+uvec3(uint(s)*7919u)))/4294967295.;}
float vn(vec3 x,int per,int s){ivec3 i=ivec3(floor(x));vec3 f=fract(x);f=f*f*(3.-2.*f);
 #define R(a,b,c) r3(i+ivec3(a,b,c),per,s)
 return mix(mix(mix(R(0,0,0),R(1,0,0),f.x),mix(R(0,1,0),R(1,1,0),f.x),f.y),mix(mix(R(0,0,1),R(1,0,1),f.x),mix(R(0,1,1),R(1,1,1),f.x),f.y),f.z);}
float w3(vec3 x,int per,int s){ivec3 i=ivec3(floor(x));vec3 f=fract(x);float a=9.;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int k=-1;k<=1;k++){ivec3 c=ivec3(k,y,z);vec3 o=vec3(r3(i+c,per,s),r3(i+c,per,s+5),r3(i+c,per,s+11));vec3 d=vec3(c)+o-f;a=min(a,dot(d,d));}return sqrt(a);}
void main(){vec3 p=vec3(vU,uZ);float w=(1.-w3(p*4.,4,1))*.6+(1.-w3(p*8.,8,3))*.28+(1.-w3(p*16.,16,7))*.12;
 float v=vn(p*5.,5,9)*.5+vn(p*10.,10,12)*.28+vn(p*20.,20,15)*.15+vn(p*40.,40,18)*.07;o=vec4(clamp((w-.18)*1.5,0.,1.),v,0.,1.);}`;

// Niebo na dalekiej płaszczyźnie.
export const SKY_FS = FRAME + SKY + `in vec2 vU;out vec4 o;uniform sampler2D tB;uniform float uBk;
float rng(float a,float k,float s){return texture(tNoise,vec2(a*k+s,s*.37)).r;}
void main(){
 vec2 n=vU*2.-1.;vec3 d=normalize(uCamF.xyz+uCamR.xyz*n.x*uCamF.w*uCamR.w+uCamU.xyz*n.y*uCamF.w);
 vec3 c=skyBase(d);float mu=dot(d,uSun.xyz);
 // Tarcza słońca
 float sd=smoothstep(.99955,.99978,mu);c+=uSunC.rgb*(sd*9.+pow(max(mu,0.),900.)*1.6)*(1.-uStorm.w);
 // Pierzaste chmury rozciągnięte wiatrem
 if(d.y>.01&&uZen.w>0.){
  vec2 p=d.xz/(d.y+.16);float t=uCam.w*.0016;vec2 q=vec2(p.x*.75+p.y*.42,p.y*.75-p.x*.42);
  float a=texture(tNoise,q*vec2(.07,.021)+vec2(t,.13)).r,b=texture(tNoise,q*vec2(.21,.052)+vec2(t*1.6,.41)).r,e=texture(tNoise,q*vec2(.55,.16)+vec2(t*2.,.77)).g;
  float m=smoothstep(.52,.86,a*.62+b*.42+e*.08)*smoothstep(.01,.16,d.y)*uZen.w;
  vec3 k=mix(uMid.rgb*1.25+.1,uSunC.rgb*.42,.35+.4*pow(max(mu,0.),3.));c=mix(c,k,m*.72);
 }
 // Masyw Wrót na horyzoncie: rośnie wraz z postępem
 float az=atan(d.x,-d.z)-atan(uGate.y-uCam.x,max(uGate.z+2600.,1700.));float sc=2600.*2.1/max(uGate.z+2600.,1700.);
 float x=az/sc;float pr=(.105+.075*rng(x,.11,.21)+.05*rng(x,.43,.6)+.018*rng(x,1.7,.9))*smoothstep(1.9,.35,abs(x));
 pr*=1.-.80*smoothstep(.115,.03,abs(x));float el=d.y/max(length(d.xz),.001);float hh=pr*sc-.004;
 float mk=smoothstep(.0012,-.0012,el-hh)*smoothstep(-20.,160.,uGate.z);
 if(mk>0.){float rk=rng(x+el*2.,2.4,.33)*.6+rng(x-el*3.,7.,.71)*.4;vec3 mc=mix(vec3(.12,.075,.06),vec3(.30,.18,.12),rk)*(uAmb.rgb*1.1+uSunC.rgb*.16);
  float fd=1.-exp(-(max(uGate.z,0.)+1500.)*uHaze.w*.62);c=mix(c,mix(mc,fogCol(d),clamp(fd,0.,.84)),mk);}
 c+=vec3(.55,.62,.9)*uCamU.w*.5;
 if(uBk>.5){vec4 b=texture(tB,vU);c=c*(1.-b.a)+b.rgb;} // burza jako tło, dzięki temu krawędzie wygładza MSAA
 o=vec4(max(c,0.),1.);}`;

export const TERRAIN_VS = FRAME + TERR + `
layout(location=0) in vec2 aP;layout(location=1) in vec4 iN;uniform float uPatch;uniform sampler2D tTrail;
out vec3 vP;out vec2 vS;out vec4 vC;
void main(){
 vec2 g=aP*uPatch,xz=iN.xy+aP*iN.z;float k=sat((distance(xz,uCam.xz)/iN.w-.70)/.27);
 xz-=fract(g*.5)*2.*k*(iN.z/uPatch);
 float s=uOrg.x-xz.y;vec4 c=course(s);float dx=xz.x-c.x,e=sat((abs(dx)-c.z)/150.);
 float h=tileH(vec2(xz.x,s))*c.y+e*e*(3.-2.*e)*c.w;
 vec2 q=vec2(xz.x,s)-uOrg.yz;float w=smoothstep(124.,108.,max(abs(q.x),abs(q.y)));
 if(w>0.)h+=textureLod(tTrail,vec2(xz.x,s)/256.,0.).r*w;
 vP=vec3(xz.x,h,xz.y);vS=vec2(xz.x,s);vC=vec4(c.y,6.*e*(1.-e)/150.*c.w*sign(dx),smoothstep(14190.,14330.,s),w);
 gl_Position=uVP*vec4(vP,1.);}`;
export const TERRAIN_FS = FRAME + SKY + SHADOW + LIGHT + VEIL + `
in vec3 vP;in vec2 vS;in vec4 vC;out vec4 o;uniform sampler2D tG,tAux,tSand,tTrail;
void main(){
 vec2 uv=vS/2048.;vec4 g=texture(tG,uv);float cv=texture(tAux,uv).r;vec3 V=uCam.xyz-vP;float D=length(V);V/=D;
 vec2 gr=vec2(g.x*vC.x+vC.y,g.y*vC.x);float dis=0.,trk=0.;
 if(vC.w>0.){vec2 t=vS/256.;float e=1./512.;vec4 a=texture(tTrail,t);float hx=texture(tTrail,t+vec2(e,0)).r,hy=texture(tTrail,t+vec2(0,e)).r;dis=a.g*vC.w;trk=a.r*vC.w;gr+=vec2(hx-a.r,hy-a.r)*2.*vC.w;}
 float sl=length(gr);
 vec4 n0=texture(tNoise,vS*.0031),n1=texture(tNoise,vS*.021+.3),n2=texture(tNoise,vS*.17);
 // Zmarszczki: dwie skale, znikają na osypisku, w śladzie i z odległością
 float rf=(1.-smoothstep(.26,.44,sl))*(1.-dis*.92);
 vec2 ra=vec2(vS.x*.104+vS.y*.041,-vS.x*.041+vS.y*.104),rb=vec2(vS.x*.0262-vS.y*.0071,vS.x*.0071+vS.y*.0262);
 vec4 A=texture(tSand,ra),B=texture(tSand,rb);vec2 a=(A.xy-.5),b=(B.xy-.5);
 a=vec2(a.x*.93-a.y*.366,a.x*.366+a.y*.93);b=vec2(b.x*.965+b.y*.262,-b.x*.262+b.y*.965);
 float near=exp(-D*.011);gr+=(a*(.62*near+.12)*(.5+n1.r)+b*.52)*rf;
 gr+=(vec2(n2.r,n2.b)-.5)*(.10+dis*1.5)*near;
 vec3 N=normalize(vec3(-gr.x,1.,gr.y));
 // Barwa
 vec3 c1=vec3(.560,.290,.104),c2=vec3(.790,.490,.225),c3=vec3(.355,.165,.056);
 float t=sat(.46+(n0.r-.5)*1.5+(n1.r-.5)*.55+(cv-.5)*1.05);vec3 alb=mix(c1,c2,t);
 alb=mix(alb,c3,sat((1.-n0.g)*.5+(.5-cv)*.7)*.38);alb*=.90+.22*A.z*near+.10*(n2.b-.5);
 alb=mix(alb,alb*vec3(.76,.70,.66),dis*.62*(1.-.35*n2.r));
 // Języki piasku niesione wiatrem
 vec2 wd=uWind.xy;float al=vS.x*wd.x-(-vS.y)*-wd.y*1.,ac;al=dot(vec2(vS.x,-vS.y),wd);ac=dot(vec2(vS.x,-vS.y),vec2(-wd.y,wd.x));float T=uCam.w*uWind.z;
 float s1=texture(tNoise,vec2(al*.0040-T*.0040,ac*.034+sin(al*.021)*.05)).r,s2=texture(tNoise,vec2(al*.016-T*.021,ac*.11)).r;
 float sk=smoothstep(.50,.80,s1*.64+s2*.42)*(.30+.7*uWind.w)*smoothstep(700.,60.,D)*(1.-vC.z);
 alb=mix(alb,vec3(.86,.60,.33),sk*.42);N=normalize(mix(N,vec3(0,1,0),sk*.25));
 // Cienie: wydmy (pieczony horyzont) i obiekty
 float hz=mix(g.z,g.w,uSunC.w)*vC.x,ds=smoothstep(-.035,.05,uSun.w-hz);
 float sh=ds*shadowAt(vP,vec3(0,1,0));float ao=(.72+.42*cv)*(1.-sat(-trk*.35)*.5);
 vec3 c=lit(alb,N,V,sh,ao,.62,.9,.10);
 // Połysk pod światło i iskrzenie ziaren
 float nv=sat(dot(N,V)),fr=pow(1.-nv,4.);vec3 H=normalize(uSun.xyz+V);
 c+=uSunC.rgb*alb*sh*fr*pow(sat(dot(-V,uSun.xyz)*.5+.5),6.)*.85;
 #if QUAL>0
 if(D<70.){float q1=texture(tSand,vS*.83).a,q2=texture(tSand,vS*.61+V.xz*.45+uCam.xz*.012).a;c+=uSunC.rgb*sh*smoothstep(.965,1.,q1*.52+q2*.5)*pow(sat(dot(N,H)),6.)*1.7*(1.-D/70.)*(1.-dis);}
 #endif
 // Solnisko za Wrotami: płytka woda jak lustro
 if(vC.z>0.){vec3 R=reflect(-V,normalize(vec3((n1.r-.5)*.035+(texture(tNoise,vS*.05+uCam.w*.01).r-.5)*.03,1.,(n1.b-.5)*.03)));R.y=abs(R.y);
  vec3 w=skyBase(R)+uSunC.rgb*pow(max(dot(R,uSun.xyz),0.),420.)*7.;float F=.10+.90*pow(1.-sat(V.y),3.2);w=mix(vec3(.16,.115,.085)*uAmb.rgb*2.+alb*.06*uSunC.rgb,w,F);c=mix(c,w,vC.z*smoothstep(.62,.30,n0.r*.6+n1.r*.35));}
 o=vec4(max(veil(fog(c,vP),vP),0.),1.);}`;

// Końcówka: rozmycie ruchu, poświata, mapowanie tonów, barwy.
export const BRIGHT_FS = `in vec2 vU;out vec4 o;uniform sampler2D tA;uniform vec2 uPx;void main(){vec3 c=vec3(0);
 c+=min(texture(tA,vU+uPx*vec2(-1,-1)).rgb,24.);c+=min(texture(tA,vU+uPx*vec2(1,-1)).rgb,24.);c+=min(texture(tA,vU+uPx*vec2(-1,1)).rgb,24.);c+=min(texture(tA,vU+uPx*vec2(1,1)).rgb,24.);c*=.25;
 float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(.95,2.6,l),1.);}`;
export const DOWN_FS = `in vec2 vU;out vec4 o;uniform sampler2D tA;uniform vec2 uPx;void main(){vec3 c=texture(tA,vU).rgb*4.;
 c+=texture(tA,vU-uPx).rgb+texture(tA,vU+uPx).rgb+texture(tA,vU+vec2(uPx.x,-uPx.y)).rgb+texture(tA,vU-vec2(uPx.x,-uPx.y)).rgb;o=vec4(c/8.,1.);}`;
export const UP_FS = `in vec2 vU;out vec4 o;uniform sampler2D tA;uniform vec2 uPx;void main(){vec3 c=vec3(0);
 c+=texture(tA,vU+vec2(-2,0)*uPx).rgb+texture(tA,vU+vec2(2,0)*uPx).rgb+texture(tA,vU+vec2(0,2)*uPx).rgb+texture(tA,vU+vec2(0,-2)*uPx).rgb;
 c+=(texture(tA,vU+vec2(-1,1)*uPx).rgb+texture(tA,vU+vec2(1,1)*uPx).rgb+texture(tA,vU+vec2(-1,-1)*uPx).rgb+texture(tA,vU+vec2(1,-1)*uPx).rgb)*2.;o=vec4(c/12.,1.);}`;
// Złożenie: scena + objętości (pół rozdzielczości) + rozmycie kamery tylko dla świata, nie dla czerwia.
export const COMP_FS = FRAME + `in vec2 vU;out vec4 o;uniform sampler2D tA,tB,tDepth;uniform vec4 uBlur;
float linZ(float z){return 7200./(9000.4-(z*2.-1.)*8999.6);}
// Powiększa objętości, nie mieszając próbek z różnych głębokości.
vec4 vol(vec2 u){
 #if QUAL>0
 float z=linZ(texture(tDepth,u).r);if(z>8500.)return texture(tB,u);vec2 s=vec2(textureSize(tB,0)),D=vec2(textureSize(tDepth,0)),p=u*s-.5,f=fract(p);ivec2 i=ivec2(floor(p)),m=ivec2(s)-1;vec4 r=vec4(0);float w=0.;
 for(int k=0;k<4;k++){ivec2 q=ivec2(k&1,k>>1),a=clamp(i+q,ivec2(0),m);float d=(linZ(texelFetch(tDepth,ivec2((vec2(a)+.5)/s*D),0).r)-z)/z;vec2 g=mix(1.-f,f,vec2(q));float e=(g.x*g.y+.004)/(1.+120.*d*d);r+=texelFetch(tB,a,0)*e;w+=e;}return r/w;
 #else
 return texture(tB,u);
 #endif
}
void main(){vec4 c=texture(tA,vU);
 #if QUAL>0
 float z=texture(tDepth,vU).r;vec4 p=uIVP*vec4(vU*2.-1.,z*2.-1.,1.);p/=p.w;vec4 q=uPVP*vec4(p.xyz,1.);vec2 v=(vU-(q.xy/q.w*.5+.5))*uBlur.x;
 float l=length(v*vec2(uCamR.w,1.));v*=min(1.,uBlur.y/max(l,1e-5));
 if(c.a>.02&&l>.0008){const int N=QUAL>1?9:5;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;vec3 s=c.rgb;float w=1.;
  for(int i=1;i<=N;i++){float k=(float(i)+j)/float(N)-.5;vec4 e=texture(tA,vU+v*k);float m=e.a;s+=e.rgb*m;w+=m;}c.rgb=mix(c.rgb,s/w,c.a);}
 #endif
 vec4 f=vol(vU);c.rgb=c.rgb*(1.-f.a)+f.rgb;o=vec4(c.rgb,1.);}`;
export const FINAL_FS = FRAME + `in vec2 vU;out vec4 o;uniform sampler2D tA,tB;uniform vec4 uG,uTint;uniform float uFade;
vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
 return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
void main(){vec2 u=vU,q=u-.5;
 #if QUAL>1
 vec2 k=q*dot(q,q)*uG.z;vec3 c=vec3(texture(tA,u-k).r,texture(tA,u).g,texture(tA,u+k).b);
 #else
 vec3 c=texture(tA,u).rgb;
 #endif
 #if QUAL<1
 vec2 e=uView.zw;vec3 a1=texture(tA,u+vec2(e.x,0)).rgb,a2=texture(tA,u-vec2(e.x,0)).rgb,a3=texture(tA,u+vec2(0,e.y)).rgb,a4=texture(tA,u-vec2(0,e.y)).rgb;
 vec3 w=vec3(.3,.59,.11);float L=dot(c,w),l1=dot(a1,w),l2=dot(a2,w),l3=dot(a3,w),l4=dot(a4,w),mn=min(L,min(min(l1,l2),min(l3,l4))),mx=max(L,max(max(l1,l2),max(l3,l4)));
 float ed=smoothstep(.12,.45,(mx-mn)/(mx+.05));c=mix(c,(a1+a2+a3+a4+c)*.2,ed*.75);
 #endif
 vec3 b=texture(tB,u).rgb;c+=b*uG.y;c*=uG.x;
 float vg=1.-dot(q*vec2(1.,.92),q*vec2(1.,.92))*uG.w;c*=vg;c=aces(c*1.45);
 float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.10);c=mix(c,c*vec3(1.035,1.,.95),smoothstep(.35,.9,l));c+=vec3(-.004,.003,.012)*(1.-smoothstep(0.,.35,l));
 c=mix(c,uTint.rgb,uTint.a);c=pow(max(c,0.),vec3(1./2.2));
 c+=(h21(gl_FragCoord.xy+fract(uCam.w)*61.)-.5)*.022;o=vec4(c*uFade,1.);}`;
