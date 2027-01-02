// Ślad po uderzeniu na dowolnym kształcie: pęknięcia, plama, wgniecenie. Każdy piksel sam odczytuje z głębi, na jakim miejscu świata leży, więc odcisk kładzie się na ziemię, stopień i gruz bez osobnej siatki i bez migotania.
// Rysuj po terenie i budowlach, a przed czerwiem i jeźdźcem: wtedy nie wejdzie na postacie i nie potrzebuje żadnej maski.
// i0 [x, y, z środka, promień m], i1 [kierunek od powierzchni x, y, z, grubość m], i2 [obrót, los, chwila powstania, po ilu sekundach zasypany (0 = zostaje)]
export const VS = `out vec3 vD;flat out vec4 vA,vB,vC;void main(){vec3 p=karta(i0.xyz,aP,(i0.w+i1.w)*1.12)-uF*min(i0.w,dot(i0.xyz-uOko,uF)*.5);gl_Position=ekran(p);float z=dot(p-uOko,uF);vD=(p-uOko)/z;if(z<.3||T<i2.z)gl_Position=vec4(2,2,2,1);vA=i0;vB=i1;vC=i2;}`;
// wzór: głębokość pęknięcia 0…1 w miejscu q (−1…1). Promieniste rysy o różnej długości, cieńsze ku końcom, i zmiażdżony środek
export const WZOR = `float ho(float n){return fract(sin(n*12.9898)*43758.5453);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(0,1,57,58)+i.x+i.y*57.)*43758.5453);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
float rysa(vec2 q,float l){float r=length(q),m=0.;if(r>1.)return 0.;for(int i=0;i<9;i++){float k=float(i)+l*9.,a=(float(i)+.7*ho(k))*.6981,d=.45+.55*ho(k+3.1);vec2 e=vec2(cos(a),sin(a));float t=dot(q,e);if(t<0.||t>d)continue;float s=dot(q,vec2(-e.y,e.x))+.07*(no(vec2(t*5.+k,k))-.5)*(t*3.)+.022*(no(vec2(t*19.,k*2.))-.5),w=.030*(1.-t/d)+.004;m=max(m,1.-smoothstep(w*.5,w,abs(s)));float b=t-d*(.35+.3*ho(k+7.)),g=s-sign(ho(k+5.)-.5)*b*.75;if(b>0.&&b<d*.4)m=max(m,(1.-smoothstep(.006,.013,abs(g+.02*(no(vec2(b*17.,k))-.5))))*(1.-b/(d*.4)));}
 return max(m,(1.-smoothstep(.10,.17+.08*no(q*9.+l*7.),r))*(.55+.45*no(q*23.)));}`;
// slonce(p): 1 w słońcu, 0 w cieniu (w grze odczyt z mapy cieni); bez tego brzegi rys świecą także w cieniu
export const FS = (slonce = 'float slonce(vec3 p){return 1.;}') => WZOR + slonce + `in vec3 vD;flat in vec4 vA,vB,vC;out vec4 o;
vec3 miejsce(ivec2 k){ivec2 g=clamp(k,ivec2(0),ivec2(R)-1);vec2 q=(vec2(g)+.5-R*.5)/uF0;return uOko+(uF+uP*q.x+uG*q.y)*texelFetch(tGl,g,0).r;}
void main(){ivec2 k=ivec2(gl_FragCoord.xy);vec3 p=miejsce(k),n=vB.xyz,d=p-vA.xyz;float h=dot(d,n);vec3 bok=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),dr=cross(n,bok);vec2 q=vec2(dot(d,bok),dot(d,dr))/vA.w;float c=cos(vC.x),s=sin(vC.x);q=mat2(c,s,-s,c)*q;
 if(dot(q,q)>1.||abs(h)>vB.w)discard;
 // pochylenie powierzchni z głębi: z dwóch sąsiadów wybieram bliższego, bo na krawędziach różnica głębi kłamie
 vec3 a=miejsce(k+ivec2(1,0))-p,b=p-miejsce(k-ivec2(1,0)),e=miejsce(k+ivec2(0,1))-p,f=p-miejsce(k-ivec2(0,1));vec3 x=dot(a,a)<dot(b,b)?a:b,y=dot(e,e)<dot(f,f)?e:f,N=normalize(cross(y,x));if(dot(N,p-uOko)>0.)N=-N;
 float st=smoothstep(.45,.75,dot(N,n)),gr=1.-smoothstep(vB.w*.7,vB.w,abs(h)),t=T-vC.z,ro=min(1.,.35+t*14.);if(dot(q,q)>ro*ro)discard;float za=vC.w>0.?clamp(t/vC.w,0.,1.):0.;
 vec2 sl=vec2(dot(uSun,bok),dot(uSun,dr));sl=mat2(c,s,-s,c)*sl;float g=rysa(q,vC.y),j=rysa(q-normalize(sl+1e-5)*.014,vC.y),ok=st*gr*(1.-smoothstep(0.,.3,za-max(g,j)*.7)); // płytkie końce rys znikają pod piaskiem pierwsze
 float pl=(1.-smoothstep(.25,1.,length(q)+.35*(no(q*6.+vC.y*9.)-.5)))*.30*(1.-za),ci=clamp(g*.86*ok+pl*st*gr,0.,.9),sw=max(0.,j-g)*.55*ok*max(0.,dot(N,uSun))*slonce(p); // dalszy brzeg rysy łapie słońce
 o=vec4(vec3(.055,.030,.018)*ci+uSunC*vec3(.62,.38,.18)*sw,clamp(ci+sw*.8,0.,1.));}`;
export const odcisk = ({ p = [0, 0, 0], R = 4, kier = [0, 1, 0], grub = 1.2, obrot = 0, los = .3, od = 0, zasyp = 0 } = {}) => [...p, R, ...kier, grub, obrot, los, od, zasyp];
