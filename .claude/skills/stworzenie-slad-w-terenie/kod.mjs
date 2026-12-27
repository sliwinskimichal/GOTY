// Ślad opowiada, co tu przeszło: koryto o szerokości styku, piasek w wałach, odcisk każdego segmentu: koryto rozszerza się i pogłębia, a potem urywa stromą ścianką od strony, w którą szło ciało, przerwa na skok i wydłużony lej lądowania. Wiatr zasypuje go od najdrobniejszych szczegółów.
import { BRUZDA } from '../piasek-bruzda-z-walami/kod.mjs';
export const SLAD = `${BRUZDA}
// styk: c – wysokość osi nad piaskiem w chwili przejścia, R – promień → (połowa szerokości, głębokość)
vec2 slStyk(float c, float R){ float a=clamp(c/R,-1.,1.02); if(a>1.) return vec2(0.); float b=a<0.?R*1.05:R*sqrt(max(0.,1.-a*a))*1.05; return vec2(b+.2*R*smoothstep(1.,.8,a),min(.44*R,(1.-a)*R*.62)); }
// odcisk segmentów: piła o okresie dl. z rośnie w stronę, w którą szło ciało: grzbiet narasta łagodnie, urywa się stromo
float slSegment(float z, float dl){ float f=fract(z/dl); return smoothstep(0.,.80,f)*(1.-smoothstep(.84,1.,f)); }
// d – metry od osi śladu, z – metry wzdłuż drogi, c – oś ciała nad piaskiem przy przejściu, skret −1…1 (dodatni: w prawo), wiek w sekundach
float slad(float d, float z, float c, float R, float skret, float wiek){ vec2 q=slStyk(c,R); if(q.x<.05) return 0.; float drob=exp(-wiek/28.), duz=exp(-wiek/160.), sg=slSegment(z,7.4)-.45, r=q.x*(1.+.25*(1.-duz))*(1.+.20*sg*drob); vec2 b=bruzda(d,r,q.y*duz); float wal=1.10*max(b.x,0.)*(1.+.45*skret*sign(d))*mix(1.,grudki(z,d,r),drob), a=abs(d)/r; float seg=-sg*.40*q.y*drob*smoothstep(1.02,.62,a); return min(b.x,0.)+wal+seg; }
// lądowanie: lej wydłużony wzdłuż lotu, piasek wyrzucony do przodu. p – (w bok, wzdłuż lotu) od miejsca zetknięcia, sila 0…1
float slLadowanie(vec2 p, float R, float sila, float wiek){ float drob=exp(-wiek/160.); p.y-=.35*R; vec2 q=vec2(p.x,p.y/(1.55+.5*sila))/(R*(1.35+.5*sila)); float r=length(q), k=atan(q.x,q.y); float g=-.40*R*sila*smoothstep(1.02,.0,r)*(1.-.3*smoothstep(0.,1.,q.y)); float w=.24*R*sila*exp(-kw((r-1.12)/.20))*(.10+1.1*kw(.5+.5*cos(k)))*(1.+.35*szum(vec2(k*3.1,r*2.))); return (g+w)*drob; }
`;
