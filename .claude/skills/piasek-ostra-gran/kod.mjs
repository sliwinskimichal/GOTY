// Wydma z ostrą granią: łagodny stok od wiatru, prosty stok zawietrzny pod kątem zsypu, kręta linia szczytu, miękkie podnóże.
import { WZORY } from '../piasek-klocki-wzorow/kod.mjs';
export const WYDMA = `
// p w metrach, w – kierunek, w który wieje wiatr; zwraca (wysokość, 1 na stoku zawietrznym, odległość od grani w poziomie, dodatnia za granią, długość stoku zawietrznego po skosie)
vec4 wydma(vec2 p, vec2 w){ const float LAM=64., HM=14.5, TG=.637; // rozstaw, wysokość, tangens kąta zsypu 32,5°
  vec2 q=vec2(dot(p,w),dot(p,vec2(-w.y,w.x))); float kr=.30*szum(vec2(q.y*.013,q.x*.0045)+3.)+.10*szum(vec2(q.y*.041,q.x*.012)+9.);
  float u=q.x/LAM+kr, i=floor(u), f=u-i, H=HM*(.62+.38*szum(vec2(i*7.7+.5,q.y*.011)))*(.86+.14*szum(vec2(q.y*.03,i*3.3))); H=max(H,2.);
  float za=clamp(H/TG/LAM,.05,.34), gr=1.-za-.04, x, h, s=0.;
  if(f<gr){ x=f/gr; h=x*x*(1.9-.9*x); h=mix(h,x*x*(3.-2.*x),.45); } else { s=(f-gr)*LAM; h=1.-s*TG/H; float k=.10; h=h>k?h:(h>-k?(h+k)*(h+k)/(4.*k):0.); }
  return vec4(H*h+.35*szum(q*vec2(.05,.02)+21.)*smoothstep(0.,.5,f)*smoothstep(1.,.7,f), f<gr?0.:step(.001,h), (f-gr)*LAM, H*1.861); }
`;
export { WZORY };
