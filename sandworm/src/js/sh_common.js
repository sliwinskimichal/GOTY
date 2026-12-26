// Wspólne fragmenty GLSL: ramka stałych, niebo, mgła, cienie, teren.
export const FRAME = `
layout(std140) uniform Frame{
 mat4 uVP;mat4 uIVP;mat4 uPVP;mat4 uSh0;mat4 uSh1;
 vec4 uCam;    // xyz, czas
 vec4 uCamF;   // kierunek patrzenia, tan(fov/2)
 vec4 uCamR;   // prawo, proporcje
 vec4 uCamU;   // góra, błysk (0..1)
 vec4 uSun;    // kierunek, tan(wysokości)
 vec4 uSunC;   // barwa światła, mieszanka azymutów horyzontu
 vec4 uAmb;    // światło nieba, moc odbicia od piasku
 vec4 uHaze;   // mgiełka przy horyzoncie, gęstość
 vec4 uGlow;   // poświata słońca, zanik z wysokością
 vec4 uMid;    // niebo nisko, ostrość horyzontu
 vec4 uZen;    // zenit, chmury
 vec4 uStorm;  // czoło burzy z (lokalnie), środek x, przyciemnienie, wnętrze 0..1
 vec4 uStA;    // barwa burzy w świetle, wysokość ściany
 vec4 uStB;    // barwa burzy w cieniu, energia błyskawic
 vec4 uWind;   // kierunek xz, prędkość, podmuch
 vec4 uOrg;    // s początku układu, okno śladu cx, cs, mokre solnisko
 vec4 uFl;     // błyskawica xyz, moc
 vec4 uView;   // szerokość, wysokość, 1/w, 1/h
 vec4 uGate;   // z wrót lokalnie, x wrót, dystans, poziom jakości
 vec4 uStC;    // burza: otulenie boków, włączona, krycie, odsunięcie
};
const float PI=3.14159265;
float sat(float x){return clamp(x,0.,1.);} vec3 sat(vec3 x){return clamp(x,vec3(0),vec3(1));}
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h31(float p){vec3 q=fract(vec3(p)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
`;
export const SKY = `
uniform sampler2D tNoise;
vec3 skyBase(vec3 d){
 float y=max(d.y,0.),mu=max(dot(d,uSun.xyz),0.);
 vec3 c=mix(uMid.rgb,uZen.rgb,smoothstep(.015,.58,y));
 c=mix(uHaze.rgb,c,1.-exp(-y*uMid.w));
 c+=uGlow.rgb*(pow(mu,5.)*.22+pow(mu,40.)*.42);
 return c;
}
vec3 fogCol(vec3 d){return skyBase(normalize(vec3(d.x,max(d.y,0.)*.5+.01,d.z)));}
vec3 fog(vec3 c,vec3 wp){
 vec3 v=wp-uCam.xyz;float L=length(v);vec3 d=v/L;float hf=uGlow.w,q=v.y*hf;
 float k=abs(q)>.002?(1.-exp(-q))/q:1.;
 float f=1.-exp(-L*uHaze.w*exp(-max(uCam.y,0.)*hf)*k);
 c=mix(c,fogCol(d),sat(f));
 if(uFl.w>0.){float e=length(wp-uFl.xyz);c+=vec3(.62,.72,1.)*uFl.w*exp(-e*e*.00008)*.35*sat(f+.15);}
 return c;
}`;
// Pole burzy: ujemne w środku chmury. Wspólne dla samej chmury i dla brył, które w niej znikają.
export const WALL = `uniform sampler3D tVol;
float base(vec3 p){float d=max(abs(p.x-uStorm.y)-150.,0.)/270.,h=sat(p.y/uStA.w);float F=uStorm.x-min(d*d*230.,1700.)*uStC.x-uStC.w+h*h*h*170.-sin(h*2.7)*74.;
 float dz=(F-p.z)*(.90-.28*uStC.x),H=uStA.w*(.62+.76*texture(tNoise,vec2(p.x*.00037,.31+uCam.w*.0011)).r),dy=(p.y-H)*.9,k=max(150.-abs(dz-dy),0.)/150.;return max(dz,dy)+k*k*37.;}
float disp(vec3 p){vec3 q=vec3(p.x,p.y*.86-uCam.w*7.5,p.z+uCam.w*4.);float a=texture(tVol,q*(1./640.)).r,b=texture(tVol,q*(1./212.)+vec3(.3,uCam.w*.012,.1)).r;return ((a-.42)*205.+(b-.42)*74.)*mix(1.,.42,smoothstep(.55,1.05,p.y/uStA.w));}
`;
// Bryła albo grzbiet wydmy schowany w burzy bierze jej barwę z tła. Bez tego jasne krawędzie przebijają przez chmurę.
export const VEIL = WALL + `uniform sampler2D tBk;
vec3 veil(vec3 c,vec3 p){float e=max(abs(p.x-uStorm.y)-150.,0.)/270.;if(uStC.y<.5||uStorm.x-min(e*e*230.,1700.)*uStC.x-uStC.w-p.z>420.)return c;float b=base(p);if(b>180.)return c;vec4 s=texture(tBk,gl_FragCoord.xy*uView.zw);if(s.a<.02)return c;
 vec3 q=p-normalize(p-uCam.xyz)*38.;float f=min(b-disp(p),base(q)-disp(q));return mix(c,s.rgb/s.a,smoothstep(2.,-24.,f)*s.a);}
`;
export const SHADOW = `
uniform sampler2DShadow tSh0,tSh1;
float shadowAt(vec3 wp,vec3 n){
 float px=1./float(textureSize(tSh0,0).x);vec3 q=(uSh0*vec4(wp+n*(.03+px*140.),1.)).xyz*.5+.5;
 if(all(lessThan(abs(q.xy-.5),vec2(.485)))&&q.z<1.){
  float s=0.;q.z-=.00005+px*.16;
  #if QUAL>1
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)s+=texture(tSh0,vec3(q.xy+vec2(i,j)*px*1.35,q.z));
  return s/9.;
  #else
  s+=texture(tSh0,vec3(q.xy+vec2(-.6,-.6)*px,q.z));s+=texture(tSh0,vec3(q.xy+vec2(.6,-.6)*px,q.z));s+=texture(tSh0,vec3(q.xy+vec2(-.6,.6)*px,q.z));s+=texture(tSh0,vec3(q.xy+vec2(.6,.6)*px,q.z));
  return s*.25;
  #endif
 }
 q=(uSh1*vec4(wp+n*1.1,1.)).xyz*.5+.5;
 if(all(lessThan(abs(q.xy-.5),vec2(.49)))&&q.z<1.){
  float px=1./float(textureSize(tSh1,0).x);q.z-=.0012;
  float s=texture(tSh1,vec3(q.xy+vec2(-.5,.2)*px,q.z))+texture(tSh1,vec3(q.xy+vec2(.5,-.2)*px,q.z));
  vec2 e=smoothstep(vec2(.49),vec2(.42),abs(q.xy-.5));return mix(1.,s*.5,e.x*e.y);
 }
 return 1.;
}`;
export const TERR = `
uniform sampler2D tH;uniform sampler2D tCourse;
float tileH(vec2 p){vec2 t=p*.5,i=floor(t),f=t-i;ivec2 a=ivec2(i),m=ivec2(1023),b=(a+1)&m;a=a&m;
 return mix(mix(texelFetch(tH,a,0).r,texelFetch(tH,ivec2(b.x,a.y),0).r,f.x),mix(texelFetch(tH,ivec2(a.x,b.y),0).r,texelFetch(tH,b,0).r,f.x),f.y);}
vec4 course(float s){float f=clamp((s+1024.)/8.,0.,2110.),i=floor(f);return mix(texelFetch(tCourse,ivec2(int(i),0),0),texelFetch(tCourse,ivec2(int(i)+1,0),0),f-i);}
float groundH(vec2 p){vec4 c=course(p.y);float e=min(max(abs(p.x-c.x)-c.z,0.)/150.,1.);return tileH(p)*c.y+e*e*(3.-2.*e)*c.w;}
`;
// Światło: słońce z miękkim przejściem, niebo półkulą, odbicie od piasku, obrys.
export const LIGHT = `
vec3 lit(vec3 alb,vec3 N,vec3 V,float sh,float ao,float rough,float spec,float wrap){
 vec3 L=uSun.xyz;float nl=dot(N,L),d=sat((nl+wrap)/(1.+wrap));
 vec3 amb=uAmb.rgb*(.55+.45*N.y)+uSunC.rgb*uAmb.w*vec3(1.,.72,.45)*sat(.5-.5*N.y)*.5;
 vec3 c=alb*(uSunC.rgb*d*sh+amb*ao);
 vec3 H=normalize(L+V);float nh=sat(dot(N,H)),a=rough*rough,a2=a*a,q=nh*nh*(a2-1.)+1.;
 float D=a2/(PI*q*q),F=.04+.96*pow(1.-sat(dot(V,H)),5.);
 c+=uSunC.rgb*sat(nl)*sh*min(D*F*.25,4.)*spec;
 return c;
}`;
