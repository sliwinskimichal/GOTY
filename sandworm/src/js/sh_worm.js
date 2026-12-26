import { FRAME, SKY, SHADOW, TERR, LIGHT } from './sh_common.js';
const OUT = `
#ifdef SH
uniform mat4 uM;
#define PROJ(p) uM*vec4(p,1.)
#else
#define PROJ(p) uVP*vec4(p,1.)
#endif
`;
export const SH_FS = `void main(){}`;
const CURVE = `uniform sampler2D tCurve;uniform vec4 uWo;uniform vec4 uWs;
vec4 cv(float d,int r){float f=clamp(d/uWo.z,0.,126.99),i=floor(f);return mix(texelFetch(tCurve,ivec2(int(i),r),0),texelFetch(tCurve,ivec2(int(i)+1,r),0),f-i);}
float prof(float d){float L=uWo.z*127.;return (.84+.16*smoothstep(0.,uWo.y*2.,d))*(1.-.78*smoothstep(L*.62,L,d))*(1.+.018*sin(d*.45-uWs.y*3.2));}
float edge(float k,float a){float s=h11(k*1.7+uWo.w)*6.2831;return (sin(a*2.+s)*.30+sin(a*5.+s*3.)*.17+sin(a*11.+s*7.)*.08)*uWo.x*.34;}
`;
// Ciało: łuski-pierścienie zachodzące na siebie od głowy do ogona.
export const BODY_VS = FRAME + TERR + OUT + CURVE + `
layout(location=0) in vec4 aG;out vec3 vP,vN,vT;out vec4 vQ,vR;
void main(){
 float k=aG.x,f=aG.y,a=aG.z*2.*PI,P=uWo.x;float ca=cos(a),sa=sin(a),up=sat(sa*1.15),h=h11(k*3.1+uWo.w);
 float d=mix(k*P+edge(k-1.,a)-.16*P,(k+1.)*P+edge(k,a),f)-aG.w*.10*uWs.x;
 float tk=mix(.26,.60,up)*(.72+.55*h),s=h11(k*1.7+uWo.w)*6.2831;
 float j=pow(sat(sin(a*9.+s)*.5+.5),6.)*up*.42+pow(sat(sin(a*4.+s*2.)),4.)*.16;
 float pf=pow(max(f,.0001),.7);float r=uWo.y*prof(d)+(tk*pf+j*f*f*f-.10-aG.w*.30*(tk+.2))*uWs.x;
 vec4 c=cv(d,0);vec3 U=normalize(cv(d,1).xyz),R=normalize(cv(d,2).xyz);R=normalize(R-U*dot(R,U));vec3 T=cross(U,R);
 vec3 rd=R*ca+U*sa,ta=U*ca-R*sa;vP=c.xyz+rd*r;
 float dr=min(tk*.7*pow(max(f,.03),-.3)/P+j*3.*f*f/P,.75);
 vN=normalize(aG.w>.5?-T*.95+rd*.25:rd+T*dr);vT=T;
 vQ=vec4(a*uWo.y,d,f,vP.y-groundH(vec2(vP.x,uOrg.x-vP.z)));vR=vec4(c.w,h,aG.w,up);
 gl_Position=PROJ(vP);}`;
export const SKIN = `
uniform sampler2D tWorm;
vec3 skin(vec2 q,vec3 P,inout vec3 N,vec3 T,float f,float h,float lip,float sandy,float above,float up,out float ao){
 vec4 t=texture(tWorm,q/uTile),t2=texture(tWorm,q*.23/uTile+.37);vec3 n=texture(tNoise,q*.021+h).rgb;
 vec3 A=normalize(cross(N,T));vec2 g=(t.xy-.5)*1.25+(t2.xy-.5)*1.15;N=normalize(N+(A*g.x+T*g.y)*(1.-lip*.6));
 float ca=t.w*.65+t2.w*.35,ht=t.z*.6+t2.z*.4;
 vec3 c=mix(vec3(.022,.012,.009),vec3(.150,.086,.054),smoothstep(.18,.74,ht));c=mix(c,vec3(.118,.078,.066),n.r*.6);
 c=mix(c,vec3(.36,.225,.125),smoothstep(.55,1.,f)*(1.-lip)*smoothstep(.35,.75,ht)*(.35+.65*n.b)*.85);c*=.66+.5*h+.25*(n.g-.5);c*=mix(1.,.40,lip);
 ao=(.34+.66*smoothstep(-.02,.26,f))*(.40+.60*ca)*mix(1.,.45,lip);
 // Piasek: zalega pod krawędzią łuski i w zagłębieniach, sypie się po wynurzeniu, zlewa z gruntem
 vec3 sc=vec3(.60,.330,.128);float cr=(1.-ht)*.8+n.r*.4;
 float s=smoothstep(.62,1.05,smoothstep(.34,.02,f)*.62+cr*.45+N.y*.22-.06)*.8*up;
 float fl=texture(tNoise,vec2(q.x*.16,q.y*.035)+vec2(0.,uCam.w*.05)).r*.6+texture(tNoise,vec2(q.x*.05+uCam.w*.02,q.y*.11)).b*.5;
 s=max(s,smoothstep(1.02-sandy*.85,1.22-sandy*.85,fl+cr*.25+.12*up)*step(.01,sandy));
 s=max(s,smoothstep(1.9,-.3,above+(n.b-.5)*2.2+(ht-.5)*.9));
 return mix(c,sc*(.8+.35*n.b),sat(s));}
`;
export const BODY_FS = FRAME + SKY + SHADOW + LIGHT + `
#define uTile 4.4
` + SKIN + `in vec3 vP,vN,vT;in vec4 vQ,vR;out vec4 o;
void main(){vec3 N=normalize(vN),V=normalize(uCam.xyz-vP),G=N;if(dot(N,V)<-.2)N=N;float ao;
 vec3 c=skin(vQ.xy,vP,N,normalize(vT),vQ.z,vR.y,vR.z,vR.x,vQ.w,vR.w,ao);ao*=.45+.55*smoothstep(-.5,3.5,vQ.w);
 vec3 l=lit(c,N,V,shadowAt(vP,G),ao,.50,1.1,.06);float rim=pow(1.-sat(dot(N,V)),3.);l+=c*uSunC.rgb*rim*sat(dot(-V,uSun.xyz)+.25)*.9*ao;
 o=vec4(fog(l,vP),0.);}`;
// Głowa: pięć płatów pancerza z zawiasem przy szyi.
const PETAL = `uniform mat4 uHead;uniform vec4 uJaw;
vec3 petal(float i,float a,float b,float inn){float fi=(i+.5)*2.*PI/5.+.314,ed=abs(a),R0=uJaw.y,L=uJaw.z;
 float ph=fi+a*PI/5.*(1.015-.35*pow(b,5.));float r=R0*(1.+.30*sin(PI*sat(b*1.55)))*sqrt(max(0.,1.-pow(b*.972,3.1)));
 float ser=pow(sat(sin(b*26.+i*2.)*.5+.5),3.)*smoothstep(.55,1.,ed)*.5;
 r+=(.55*pow(1.-ed,2.)*(1.-b*.6)+.35*sin(b*15.+i)*pow(1.-ed,1.5)*.55-inn*(.75*(1.-b)+.16)+(1.-inn)*ser*.6)*uWs.x*step(.0,1.);
 float z=L*b-ser*.35*uWs.x;vec3 rd=vec3(cos(fi),sin(fi),0.),ax=vec3(-sin(fi),cos(fi),0.),p=vec3(cos(ph)*r,sin(ph)*r,z),H=rd*R0,q=p-H;
 float th=uJaw.x*(.50+.80*b)*(1.+.12*sin(i*2.4+uWs.y*2.)),c=cos(th),s=sin(th),qr=dot(q,rd);
 return H+rd*(qr*c+q.z*s)+ax*dot(q,ax)+vec3(0,0,q.z*c-qr*s);}
`;
export const PETAL_VS = FRAME + TERR + OUT + CURVE + PETAL + `
layout(location=0) in vec4 aG;out vec3 vP,vN,vT;out vec4 vQ,vR;
void main(){vec3 p=petal(aG.x,aG.y,aG.z,aG.w),e=petal(aG.x,aG.y+.03,aG.z,aG.w)-p,g=petal(aG.x,aG.y,aG.z+.02,aG.w)-p;
 vec3 n=normalize(cross(e,g))*(aG.w>.5?-1.:1.);vP=(uHead*vec4(p,1.)).xyz;vN=mat3(uHead)*n;vT=normalize(mat3(uHead)*g);
 vQ=vec4(aG.y*uJaw.y*.63+aG.x*5.,-aG.z*uJaw.z,aG.z,vP.y-groundH(vec2(vP.x,uOrg.x-vP.z)));vR=vec4(cv(0.,0).w,h11(aG.x*7.+uWo.w),aG.w,abs(aG.y));
 gl_Position=PROJ(vP);}`;
export const PETAL_FS = FRAME + SKY + SHADOW + LIGHT + `
#define uTile 4.4
` + SKIN + `in vec3 vP,vN,vT;in vec4 vQ,vR;out vec4 o;uniform vec4 uJaw;
void main(){vec3 N=normalize(vN),V=normalize(uCam.xyz-vP),G=N;float ao;vec3 c;
 if(vR.z<.5){c=skin(vQ.xy,vP,N,normalize(vT),.5+.5*smoothstep(.75,1.,vR.w),vR.y*.6+.3,0.,vR.x,vQ.w,.6,ao);ao*=.55+.45*smoothstep(0.,.22,vQ.z);}
 else{vec4 t=texture(tWorm,vQ.xy*.35);N=normalize(N+vec3(t.x-.5,t.y-.5,0.)*.9);N=normalize(N+(texture(tWorm,vQ.yx*.12).xyz-.5)*.8);c=mix(vec3(.030,.010,.008),vec3(.17,.060,.040),t.z*t.z);ao=.25+.75*vQ.z;}
 vec3 l=lit(c,N,V,shadowAt(vP,G),ao,vR.z>.5?.35:.5,1.3,.08);
 if(vR.z>.5)l+=vec3(1.,.27,.05)*uJaw.w*pow(1.-vQ.z,4.)*.55+c*uSunC.rgb*.08;
 o=vec4(fog(l,vP),0.);}`;
export const BRIS_VS = FRAME + OUT + `uniform vec4 uWo,uWs;` + PETAL + `
layout(location=0) in vec3 aV;layout(location=1) in vec4 iB;layout(location=2) in vec2 iC;out vec3 vP,vN;out vec2 vQ;
void main(){vec3 b=petal(iB.x,iB.y,iB.z,1.),g=normalize(petal(iB.x,iB.y,iB.z+.03,1.)-b),e=normalize(petal(iB.x,iB.y+.04,iB.z,1.)-b),n=normalize(cross(g,e));
 vec3 ax=normalize(n*(.62+iC.x*.25)+g*(.78+.3*iC.y)+vec3(0,0,.25)+e*(iC.x-.5)*.5);vec3 u=normalize(cross(ax,e)),w=cross(ax,u);
 float t=aV.y,L=iB.w*uWs.x;vec3 p=b+ax*t*L+g*t*t*L*.22+(u*aV.x+w*aV.z)*(1.-t*.93)*.050*uWs.x+vec3(0.,-.25,0.)*t*t*L*.4+u*sin(uWs.y*7.+iC.x*40.)*.05*t*L*.3;
 vP=(uHead*vec4(p,1.)).xyz;vN=mat3(uHead)*normalize(u*aV.x+w*aV.z);vQ=vec2(t,iC.x);gl_Position=PROJ(vP);}`;
export const BRIS_FS = FRAME + SKY + SHADOW + LIGHT + `in vec3 vP,vN;in vec2 vQ;out vec4 o;uniform vec4 uJaw;
void main(){vec3 N=normalize(vN),V=normalize(uCam.xyz-vP);vec3 c=mix(vec3(.075,.034,.016),vec3(.50,.35,.175),smoothstep(0.,.9,vQ.x)*(.45+.55*vQ.y));
 vec3 l=lit(c,N,V,shadowAt(vP,N),.35+.65*vQ.x,.45,1.2,.35);l+=vec3(1.,.28,.05)*uJaw.w*pow(1.-vQ.x,2.)*.22;o=vec4(fog(l,vP),0.);}`;
export const THROAT_VS = FRAME + OUT + `uniform mat4 uHead;uniform vec4 uJaw;layout(location=0) in vec2 aG;out vec3 vP;out vec2 vQ;
void main(){float a=aG.x*2.*PI,t=aG.y;float r=uJaw.y*(.93*(1.-t*.72)+.03*sin(t*42.));vP=(uHead*vec4(cos(a)*r,sin(a)*r,-t*uJaw.z*1.35+.2,1.)).xyz;vQ=vec2(aG.x,t);gl_Position=PROJ(vP);}`;
export const THROAT_FS = FRAME + SKY + `in vec3 vP;in vec2 vQ;out vec4 o;uniform sampler2D tWorm;uniform vec4 uJaw;
void main(){vec4 t=texture(tWorm,vec2(vQ.x*5.,vQ.y*2.5));float k=vQ.y*9.,rw=floor(k),f=fract(k);
 float th=abs(fract(vQ.x*(34.-rw*2.)+rw*.5)-.5)*2.;float tooth=smoothstep(.0,.10,(1.-th)*.95-f)*step(vQ.y,.88);
 vec3 c=mix(vec3(.022,.006,.005),vec3(.15,.040,.026),t.z)*(1.-.75*smoothstep(.0,.5,1.-f)*.6);c=mix(c,vec3(.46,.36,.23)*(.35+.65*(1.-f)),tooth*(.95-.6*vQ.y));
 c*=(uAmb.rgb*1.1+uSunC.rgb*.16)*pow(1.-vQ.y*.92,1.6);
 c+=vec3(1.,.22,.035)*uJaw.w*(smoothstep(.45,1.,vQ.y)*1.25*(.4+t.z)*(1.-tooth*.8)+.018);o=vec4(fog(c,vP),0.);}`;
// Kolce na grzbiecie
export const SPINE_VS = FRAME + OUT + CURVE + `layout(location=0) in vec3 aV;layout(location=1) in vec4 iB;out vec3 vP,vN;out vec2 vQ;
void main(){float d=iB.x,a=iB.y;vec4 c=cv(d,0);vec3 U=normalize(cv(d,1).xyz),R=normalize(cv(d,2).xyz);vec3 T=cross(U,R),rd=R*cos(a)+U*sin(a),ta=U*cos(a)-R*sin(a);
 vec3 ax=normalize(rd*.75-T*(.70+iB.w*.3)+ta*(iB.w-.5)*.4),u=normalize(cross(ax,ta)),w=cross(ax,u);float t=aV.y,L=iB.z*uWs.x;
 vec3 b=c.xyz+rd*(uWo.y*prof(d)+.12*uWs.x);vP=b+ax*t*L-T*t*t*L*.35+(u*aV.x*1.5+w*aV.z)*(1.-t*.96)*L*.15;vN=normalize(u*aV.x+w*aV.z+ax*.15);vQ=vec2(t,iB.w);gl_Position=PROJ(vP);}`;
export const SPINE_FS = FRAME + SKY + SHADOW + LIGHT + `in vec3 vP,vN;in vec2 vQ;out vec4 o;void main(){vec3 N=normalize(vN),V=normalize(uCam.xyz-vP);
 vec3 c=mix(vec3(.050,.030,.022),vec3(.36,.25,.16),pow(vQ.x,1.6))*(.7+.5*vQ.y);o=vec4(fog(lit(c,N,V,shadowAt(vP,N),.5+.5*vQ.x,.38,1.4,.08),vP),0.);}`;
// Jeździec: części sztywne na kościach
export const RIDER_VS = FRAME + OUT + `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aC;uniform mat4 uB[14];out vec3 vP,vN,vO;out vec4 vC;
void main(){int b=int(aC.w+.5);mat4 m=uB[b];vP=(m*vec4(aP,1.)).xyz;vN=mat3(m)*aN;vC=vec4(aC.rgb,fract(aC.w+.25)-.25);vO=aP;gl_Position=PROJ(vP);}`;
export const RIDER_FS = FRAME + SKY + SHADOW + LIGHT + `in vec3 vP,vN,vO;in vec4 vC;out vec4 o;
void main(){vec3 N=normalize(vN),V=normalize(uCam.xyz-vP),G=N;
 if(vC.r>1.5){vec3 R=reflect(-V,N);float F=.10+.90*pow(1.-sat(dot(N,V)),4.);vec3 g=vec3(.16,.050,.010)*(uAmb.rgb+uSunC.rgb*.30*sat(dot(N,uSun.xyz)))+skyBase(R)*F*.8+uSunC.rgb*pow(sat(dot(R,uSun.xyz)),90.)*2.2;o=vec4(fog(g,vP),0.);return;}
 float w=texture(tNoise,vO.xy*vec2(2.1,.9)+vO.z*.7).r-.5,w2=texture(tNoise,vO.zy*vec2(6.,3.1)).r-.5;N=normalize(N+vec3(w,w2*.3,w)*.9);
 vec3 c=vC.rgb*(.82+.6*w+.35*w2);vec3 l=lit(c,N,V,shadowAt(vP,G),.75+.25*N.y,.7,.55,.18);float rim=pow(1.-sat(dot(N,V)),2.5);l+=(c*2.+.05)*uSunC.rgb*rim*sat(dot(-V,uSun.xyz)*.7+.45)*.55;o=vec4(fog(l,vP),0.);}`;
// Szal: wstęga z falami i prześwitem
export const SCARF_VS = FRAME + OUT + `layout(location=0) in vec3 aG;uniform vec4 uN[48];uniform vec4 uSc;out vec3 vP,vN;out vec3 vQ;
vec3 nd(float t,int k){float f=clamp(t,0.,1.)*22.99;int i=int(f);float u=f-float(i);vec3 a=uN[k+max(i-1,0)].xyz,b=uN[k+i].xyz,c=uN[k+min(i+1,23)].xyz,d=uN[k+min(i+2,23)].xyz;
 return .5*((2.*b)+(c-a)*u+(2.*a-5.*b+4.*c-d)*u*u+(3.*b-a-3.*c+d)*u*u*u);}
void main(){float t=aG.x,s=aG.y;int k=int(aG.z+.5)*24;vec3 p=nd(t,k),T=normalize(nd(t+.02,k)-nd(t-.02,k)+1e-4);
 float q=uSc.x*(9.+aG.z*2.)-t*(13.-aG.z*3.)+aG.z*2.;float tw=sin(q)*.55*t+sin(q*.53+1.3)*.45+.35;vec3 S=normalize(cross(T,vec3(0,1,0))+1e-4),U=cross(S,T);S=S*cos(tw)+U*sin(tw);U=cross(S,T);
 float w=mix(.16,.34,smoothstep(0.,.22,t))*(1.-.38*t)*uSc.y*(1.-aG.z*.18);float fo=(sin(s*6.+q*1.7)*.055+sin(s*11.-q*1.1+t*9.)*.022)*smoothstep(0.,.25,t)*uSc.y;
 vP=p+S*s*w+U*fo;vN=normalize(U-S*(cos(s*6.+q*1.7)*.62+cos(s*11.-q*1.1+t*9.)*.40)-T*cos(q)*.3);vQ=vec3(t,s,aG.z);gl_Position=PROJ(vP);}`;
export const SCARF_FS = FRAME + SKY + SHADOW + LIGHT + `in vec3 vP,vN;in vec3 vQ;out vec4 o;void main(){vec3 N=normalize(vN),V=normalize(uCam.xyz-vP);if(dot(N,V)<0.)N=-N;
 float n=texture(tNoise,vec2(vQ.y*.5+vQ.z*.4,vQ.x*4.)).r;vec3 c=mix(vec3(.17,.006,.008),vec3(.40,.022,.016),n);c*=1.-.45*smoothstep(.90,.96,abs(vQ.y))*step(abs(vQ.y),.985);c=mix(c,vec3(.75,.40,.12),smoothstep(.955,.965,vQ.x)*smoothstep(.985,.975,vQ.x)*.8);
 float sh=shadowAt(vP,N);vec3 l=lit(c,N,V,sh,.95,.6,.8,.25);l+=c*uSunC.rgb*sat(-dot(N,uSun.xyz))*sh*.55;o=vec4(fog(l,vP),0.);}`;
// Lina zwrócona do kamery
export const ROPE_VS = FRAME + OUT + `layout(location=0) in vec2 aG;uniform vec4 uA,uE;uniform vec4 uRp;out vec3 vP;out vec3 vS;out vec2 vQ;
void main(){float t=aG.x;vec3 p=mix(uA.xyz,uE.xyz,t),D=normalize(uE.xyz-uA.xyz);float sg=4.*t*(1.-t);p.y-=sg*uRp.x;p+=cross(D,vec3(0,1,0))*sin(t*18.+uRp.y*31.)*.05*uRp.z*sg;
 #ifdef SH
 vec3 S=normalize(cross(D,uSun.xyz));
 #else
 vec3 S=normalize(cross(D,uCam.xyz-p));
 #endif
 vP=p+S*aG.y*uRp.w;vS=S;vQ=vec2(t*distance(uA.xyz,uE.xyz),aG.y);gl_Position=PROJ(vP);}`;
export const ROPE_FS = FRAME + SKY + SHADOW + LIGHT + `in vec3 vP;in vec3 vS;in vec2 vQ;out vec4 o;void main(){vec3 V=normalize(uCam.xyz-vP),N=normalize(vS*vQ.y+V*sqrt(max(0.,1.-vQ.y*vQ.y)));
 float tw=.5+.5*sin((vQ.x*9.+vQ.y*1.1)*6.2831);vec3 c=mix(vec3(.20,.125,.062),vec3(.72,.56,.34),tw);o=vec4(fog(lit(c,N,V,shadowAt(vP,N),.9,.7,.5,.2),vP),0.);}`;
