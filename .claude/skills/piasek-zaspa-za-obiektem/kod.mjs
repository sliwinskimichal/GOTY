// Piasek wokół kamienia lub posągu: wymyty rów z przodu i po bokach, a z tyłu długa zaspa zwężająca się w klin, o ścianach pod kątem zsypu.
export const ZASPA = `
// p – metry względem środka obiektu, w – kierunek wiatru, r – połowa szerokości, H – wysokość obiektu; zwraca zmianę wysokości piasku
float zaspa(vec2 p, vec2 w, float r, float H){ vec2 q=vec2(dot(p,w),dot(p,vec2(-w.y,w.x)))/r; float a=length(q), c=q.x/max(a,.001), s=min(H/r,1.3); if(a>9.) return 0.;
  float row=-.21*s*exp(-kw((a-1.18)/.40))*smoothstep(.75,-.35,c); // podkowa wymyta z przodu i po bokach
  float echo=.10*s*exp(-kw((q.x+2.5)/.75)-kw(q.y/1.6)); // niska wydma przed obiektem
  float L=3.2+2.6*s, x=clamp((q.x-.35)/L,0.,1.), b=1.02*(1.-x)*(.86+.14*s), kl=.60*(b-abs(q.y+.10*sin(q.x*.9))); float k=.10; kl=kl>k?kl:(kl>-k?(kl+k)*(kl+k)/(4.*k):0.); // klin za obiektem, przekrój trójkątny
  return r*(row+echo+kl*smoothstep(-.2,.75,q.x)*step(q.x,L+.5)); }
`;
