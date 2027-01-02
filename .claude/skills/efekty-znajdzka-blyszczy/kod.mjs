// Bursztyn do zbierania, widoczny z daleka w każdym świetle: nasycony środek, podkład z własną barwą (ciemniejszy od jasnego piasku, jaśniejszy od burzy) i błysk, który biegnie wzdłuż rzędu w stronę jazdy.
// Kryształ to dziesięć płaszczyzn liczonych w pikselu: znamy grubość bursztynu po drodze promienia, więc cienkie krawędzie są miodowe, a środek ciemnopomarańczowy, jak w prawdziwym
export const ROZMIAR = [.62, 1.25]; // pół szerokości i pół wysokości w metrach, jak dziś w grze
export const FALA = { okres: 1.6, krok: .07, trwa: .14 }; // co ile sekund, ile opóźnienia na sztukę, jak długo błyszczy jedna
// jasność błysku sztuki o numerze nr w rzędzie (0 = najbliższa gracza) w chwili t: 0…1. Fala ucieka od gracza, więc pokazuje kierunek jazdy
export const blysk = (t, nr, f = FALA) => { const u = (((t - nr * f.krok) % f.okres) + f.okres) % f.okres / f.trwa; return u < 1 ? Math.sin(Math.PI * u) ** 2 : 0; };
// dalej niż 112 m od kamery kryształ rośnie razem z odległością, więc na ekranie nie schodzi poniżej 1,3 stopnia (14 px CSS); bliżej ma prawdziwy rozmiar
export const skala = (z) => Math.min(3.4, Math.max(1, z / 112));
export const GLSL = `float skala(float z){return clamp(z/112.,1.,3.4);}
float blysk(float t,float nr){float u=mod(t-nr*${FALA.krok},${FALA.okres})/${FALA.trwa};float s=sin(3.14159*min(u,1.));return s*s;}
// p, d: początek i kierunek promienia w metrach od środka kryształu, ob: obrót, sl: kierunek do słońca, pe: jego światło, ot: światło nieba. Zwraca barwę i krycie (0 lub 1)
vec4 krysztal(vec3 p,vec3 d,float ob,vec3 sl,vec3 pe,vec3 ot){float c=cos(ob),s=sin(ob);mat3 M=mat3(c,0.,-s,0.,1.,0.,s,0.,c);p=M*p/vec3(.62,1.25,.62);d=M*d/vec3(.62,1.25,.62);sl=M*sl;float a=-1e3,b=1e3;vec3 na=vec3(0),nb=vec3(0);
 for(int i=0;i<11;i++){vec3 n;float o;if(i<5){float f=float(i)*1.2566+.3;n=vec3(cos(f),.10*(mod(float(i),2.)*2.-1.),sin(f));o=.80;}else if(i<8){float f=float(i)*2.0944;n=vec3(cos(f)*.75,.66,sin(f)*.75);o=.74;}else{float f=float(i)*2.0944+.8;n=vec3(cos(f)*.80,-.60,sin(f)*.80);o=.76;}float v=dot(n,d),t=(o-dot(n,p))/v;if(v<0.){if(t>a){a=t;na=n;}}else if(t<b){b=t;nb=n;}}
 if(a>b)return vec4(0);na=normalize(na/vec3(.62,1.25,.62));nb=normalize(nb/vec3(.62,1.25,.62));float g=b-a;vec3 q=p+d*(a+b)*.5,V=normalize(d*vec3(.62,1.25,.62));
 float pe2=abs(sin(q.y*3.1+q.x*4.+1.7)*sin(q.z*5.+q.y*2.)),f=pow(1.-max(dot(-V,na),0.),4.); // smuga wewnątrz: stare pęknięcie w żywicy
 vec3 T=exp(-vec3(.13,1.05,3.6)*(g*1.15+.38)*(1.+.5*smoothstep(.55,.95,pe2))),sw=ot*1.5+pe*(.30+.85*max(dot(nb,sl),0.)+1.3*pow(max(dot(V,sl),0.),3.)); // słońce wchodzi tylną ścianą i wychodzi do oka, zabarwione po drodze
 return vec4(sw*T*vec3(1.05,.95,.6)+ot*f*.9+pe*9.*pow(max(dot(reflect(V,na),sl),0.),90.),1.);}
// podkład: krycie i własna barwa, więc ściemnia jasny piasek, a rozjaśnia burzę. r: odległość od środka w metrach, z: od kamery (z bliska wystarcza sam kryształ, więc podkład prawie znika)
vec4 podklad(float r,float z){float g=(1.-smoothstep(.7,2.5,r))*mix(.22,1.,smoothstep(35.,100.,z));return vec4(vec3(.44,.115,.008)*g*.85,g*.80);}
// gwiazdka: q w metrach, w: najmniejsza szerokość promienia w metrach (jeden piksel ekranu), k: siła 0…1
vec3 gwiazdka(vec2 q,float w,float k){vec2 a=abs(q);float l=min(2.3,max(1.9,w*9.)),x=exp(-a.y*a.y/(w*w*.4))*max(0.,1.-a.x/l)+exp(-a.x*a.x/(w*w*.4))*max(0.,1.-a.y/l)*1.25+.8*exp(-dot(q,q)/(w*w*2.));return vec3(6.,3.7,1.3)*x*k;}`;
// karta: i0 [x, y, z środka, nr w rzędzie], i1 [los, –, –, –]
export const VS = `float skala(float z){return clamp(z/112.,1.,3.4);}out vec2 vQ;flat out vec2 vN;out float vZ;out vec3 vO,vD;void main(){vec3 c=i0.xyz+vec3(0.,sin(T*2.2+i1.x*20.)*.2,0.);vZ=dot(c-uOko,uF);float k=skala(vZ);vec3 p=c+(uP*aP.x+uG*aP.y)*2.6*k;vQ=aP*2.6;vN=vec2(i0.w,i1.x);vO=(uOko-c)/k;vD=(p-uOko)/k;gl_Position=ekran(p);}`;
export const FS = GLSL + `in vec2 vQ;flat in vec2 vN;in float vZ;in vec3 vO,vD;out vec4 o;void main(){float px=vZ/uF0/skala(vZ);if(glebia()<vZ-1.2)discard;vec4 k=vec4(0);vec3 d=normalize(vD);for(int i=0;i<4;i++){vec2 e=(vec2(float(i&1),float(i>>1))-.5)*.5*px;k+=.25*krysztal(vO,normalize(vD+uP*e.x+uG*e.y),T*1.6+vN.y*6.28,uSun,uSunC,uAmb);}vec4 b=podklad(length(vQ),vZ)*clamp((glebia()-vZ)/1.2+.5,0.,1.);o=b*(1.-k.a)+k;o.rgb+=gwiazdka(vQ-vec2(.18,.55),max(.05,px),blysk(T,vN.x));if(o.a<.004&&o.g<.01)discard;float m=exp(-vZ*uDen*.5);o.rgb=o.rgb*m+uHaze*.8*o.a*(1.-m);}`;
// n sztuk w równym odstępie od punktu p w kierunku k
export const rzad = (los, { p = [0, 1.8, 0], k = [0, 0, 1], n = 6, co = 12 } = {}) => new Float32Array(Array.from({ length: n }, (_, i) => [p[0] + k[0] * co * i, p[1] + k[1] * co * i, p[2] + k[2] * co * i, i, los(), 0, 0, 0, 0, 0, 0, 0]).flat());
