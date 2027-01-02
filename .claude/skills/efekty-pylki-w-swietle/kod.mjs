// Drobiny kurzu w powietrzu: widać je tylko w słońcu i głównie pod słońce, bo pył rozprasza światło do przodu. Same rysują snopy światła między kolumnami, bez liczenia mgły.
// Wszystko liczy karta: każda drobina ma stałe miejsce w pudełku, które jedzie z kamerą i zawija się na brzegach. Żadnych narodzin i śmierci, więc nic nie wyskakuje.
export const DOMYSLNE = { pudlo: [13, 6.5, 13], dal: 6.5, wiatr: [.16, .03, .07], wir: .3, sila: 2.4 }; // pudełko w metrach, jak daleko przed kamerą leży jego środek, prąd powietrza m/s, błądzenie m
// n drobin: [x, y, z w pudełku 0…1, los], [wielkość w mm, tempo błądzenia (wolne: szybsze drobiny wyglądają jak owady), –, –]
export const drobiny = (los, n = 5000) => new Float32Array(Array.from({ length: n }, () => [los(), los(), los(), los(), 2 + 5 * los() ** 4, .12 + .22 * los(), 0, 0, 0, 0, 0, 0]).flat());
// slonce(p): 1 tam, gdzie dochodzi słońce, 0 w cieniu (w grze: odczyt z mapy cieni). Cztery odczyty obok siebie dają miękki brzeg snopa: bez nich drobiny gasną w jednej klatce
export const VS = (slonce) => `uniform vec3 uPud,uSrod,uWia;uniform float uWir,uMin;out vec2 vU;out float vA;${slonce}
// udział światła wysyłanego przez drobinę w stronę oka: pod słońce setki razy więcej niż ze słońcem za plecami; dno daje odbicie od nieba
float faza(float c){float g=.78,a=1.+g*g-2.*g*c;return .0055*(1.-g*g)/pow(a,1.5)+.0009;}
void main(){vU=aP;vA=0.;vec3 q=i0.xyz*uPud+uWia*T+uWir*vec3(sin(T*i1.y+i0.w*40.)+.5*sin(T*i1.y*2.3+i0.w*71.),.6*sin(T*i1.y*.8+i0.w*23.),cos(T*i1.y*.9+i0.w*57.)),a=uSrod-uPud*.5;vec3 f=fract((q-a)/uPud),p=a+f*uPud;
 vec3 b=smoothstep(vec3(0),vec3(.08),f)*(1.-smoothstep(vec3(.92),vec3(1),f));vec4 k=ekran(p);float z=k.w;vec3 d=normalize(p-uOko);
 float r=i1.x*.001*uF0/max(z,.4),m=max(r,uMin*.5),s=.25*(slonce(p+vec3(.09,.05,0.))+slonce(p-vec3(.09,.05,0.))+slonce(p+vec3(.05,-.09,0.))+slonce(p-vec3(.05,-.09,0.))),j=faza(dot(d,uSun))*s*b.x*b.y*b.z*smoothstep(1.1,2.8,z)*exp(-z*.035);
 vA=j*min(1.,r*r/(m*m)*5.);if(vA<4e-6||z<.4){gl_Position=vec4(2,2,2,1);return;}k.xy+=aP*m*2.2/(R*.5)*z;gl_Position=k;}`;
export const FS = `uniform float uSila;in vec2 vU;in float vA;out vec4 o;void main(){float r=dot(vU,vU);if(r>1.)discard;o=vec4(uSunC*vec3(1.,.84,.60)*(1.-r)*(1.-r)*min(vA*uSila*60.,2.5),0.);}`;
// oko i przód: kamera; zwraca wartości dla shadera
export const u = (oko, przod, o = {}) => { const k = { ...DOMYSLNE, ...o }; return { uPud: k.pudlo, uSrod: oko.map((v, i) => v + przod[i] * k.dal), uWia: k.wiatr, uWir: k.wir, uMin: 1.7, uSila: k.sila }; };
