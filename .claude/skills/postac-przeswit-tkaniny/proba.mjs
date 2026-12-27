// Próba: pofałdowana zasłona pod światło. Wzorzec liczy słońce przez kolejne warstwy i światło odbijane między fałdami (192 promienie na punkt).
import { bryly, kopia, grunt } from '../../warsztat/sceny/bryly.mjs';
import { postac, POZY6 } from '../../warsztat/sceny/jezdziec.mjs';
import { PALETA3 } from '../postac-sylwetka-w-trzech-plamach/kod.mjs';
import { TKANINA } from '../postac-material-tkaniny/kod.mjs';
import { WZORY } from '../piasek-klocki-wzorow/kod.mjs';
import { PRZESWIT } from './kod.mjs';
const WSP = `${WZORY} const vec3 SL=vec3(3.35,2.45,1.42), NB=vec3(.35,.38,.58), ALB=vec3(.42,.34,.23); const float TT=.22; uniform vec4 uZ;
float zas(float x){ return uZ.x*sin(x*uZ.y)+uZ.z*sin(x*uZ.w+1.3)+.012*sin(x*19.+.4); } float dz(float x){ return (zas(x+.0005)-zas(x-.0005))*1000.; }
vec3 nor(float x){ return normalize(vec3(-dz(x),0.,1.)); }
// ile razy promień (x,z) przecina zasłonę; pierwsze trafienie w h
int przeciecia(vec2 p, vec2 d, out float h){ float l=length(d); h=-9.; if(l<1e-3) return 0; d/=l; float a=p.y-zas(p.x); int n=0; for(int i=1;i<=120;i++){ vec2 q=p+d*.0045*float(i); float b=q.y-zas(q.x); if(a*b<0.){ if(n==0) h=q.x; n++; } a=b; if(abs(q.y)>.075) break; } return n; }
vec3 KOL(){ vec3 k=ALB/ALB.r; return TT*pow(k,vec3(1.15)); }
vec3 sl(vec3 p, vec3 S, vec3 n){ float h, e=sign(dot(n,S)); int c=przeciecia(p.xz+n.xz*e*.0015,S.xz,h); return SL*pow(KOL()*1.2,vec3(float(c))); }
// światło wychodzące z punktu zasłony na stronę o normalnej n: słońce odbite albo przepuszczone, do tego stałe tło
vec3 wych(float x, vec3 n, vec3 S){ vec3 p=vec3(x,0.,zas(x)); float ns=dot(n,S); vec3 E=sl(p,S,n); return (ns>0.?ALB*E*ns:KOL()*E*-ns)+ALB*NB*.7; }
vec3 kier(int i, int n, vec3 N, float r){ float u=(float(i)+.5)/float(n), f=6.28318*fract(float(i)*.618034+r), s=sqrt(u), c=sqrt(1.-u); vec3 t=normalize(cross(N,vec3(0,1,0))), b=cross(N,t); return normalize(t*s*cos(f)+b*s*sin(f)+N*c); }
vec3 srod(vec3 p, vec3 n, vec3 S, float r){ vec3 E=vec3(0.); const int K=96; for(int i=0;i<K;i++){ vec3 d=kier(i,K,n,r); float h; int c=przeciecia(p.xz+n.xz*.0015,d.xz,h); if(c>0){ vec3 m=nor(h); if(dot(m,d)>0.) m=-m; E+=wych(h,m,S); } else E+=NB*mix(.5,1.2,step(0.,d.y)); } return E/float(K); }
vec3 SLO(float r){ float a=radians(12.+160.*r), e=radians(24.); return vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e)); }`;
// stałe w kod.mjs dobrane na zasłonie STROJENIE, a mierzone na innej: ZASLONA
export const STROJENIE = [.034, 42, .016, 71], ZASLONA = [.026, 55, .020, 33];
const PUNKT = 'float x=gl_FragCoord.x/R.x*.9, w=(floor(gl_FragCoord.y)+.5)/R.y; vec3 S=SLO(w), N=nor(x), p=vec3(x,0.,zas(x)); float r=fract(x*917.3+w*71.);';
const WZORZEC = `${WSP} void main(){ ${PUNKT} float ns=dot(N,S); vec3 E=sl(p,S,N); o=vec4(ALB*(E*max(ns,0.)+srod(p,N,S,r))+KOL()*(E*max(-ns,0.)+srod(p,-N,S,r)),1.); }`;
// tanie wersje dostają tylko to, co ma karta w grze: normalną, zagłębienie i zero-jedynkowy cień od strony słońca
const TANIO = (f) => `${WSP}${PRZESWIT} void main(){ ${PUNKT} float ns=dot(N,S), h; int c=przeciecia(p.xz+S.xz*.012,S.xz,h); float cz=c==0?1.:0., cp=przeciecia(p.xz+N.xz*.0015,S.xz,h)==0?1.:0., ao=clamp(.60+8.*(zas(x)-.5*(zas(x+.03)+zas(x-.03))),.15,1.); vec3 od=ALB*(SL*max(ns,0.)*cp+NB*.9*ao); o=vec4(${f},1.); }`;
const blad = async (lab, f) => { const a = await lab.licz(WZORZEC, { w: 256, h: 8, u: { uZ: ZASLONA } }), b = await lab.licz(TANIO(f), { w: 256, h: 8, u: { uZ: ZASLONA } }); let s = 0, z = 0; for (let i = 0; i < a.length; i += 4) for (let k = 0; k < 3; k++) { const v = [.2126, .7152, .0722][k] + .1; s += Math.abs(a[i + k] - b[i + k]) * v; z += a[i + k] * v; } return s / z * 100; };
export default {
  pytanie: 'Czy materiał pod światło świeci jak prawdziwy, zamiast być czarną plamą albo lampą?',
  miary: [{ n: 'błąd światła na pofałdowanej zasłonie wobec wzorca', j: '%', cel: '<', prog: 12 }],
  warianty: { 'zwykła wersja': async (lab) => [await blad(lab, 'od')], 'stałe świecenie od tyłu': async (lab) => [await blad(lab, 'od+ALB*.55*step(ns,0.)')], przepis: async (lab) => [await blad(lab, 'od+przeswit(ALB,N,S,SL,NB,cz,TT,1.,ao)')] },
  async obraz(lab) { const M = postac(POZY6.jazda), o = [], mat = (t) => `${PALETA3}${TKANINA}${PRZESWIT} void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ int k=int(e.z+.5); m.alb=paleta(k,m)*mix(.72,1.22,e.y); if(k>2) return; vec3 V=normalize(uC-pw), N=m.N, nie=NB*max(.5+.5*N.y+.42*dot(N.xz,normalize(uS.xz)),.08)*m.ao+SL*uS.y*PI_*(.5-.5*N.y)*.55*m.ao; float c=cienM(pw+N*.02); vec3 a=m.alb; m.swiec=tkaninaS(a,N,V,uS,SL,nie,c,.16); ${t ? `float wolne=k==1?1.:.45; ${t === 1 ? 'm.swiec+=a*.55*step(dot(N,uS),0.);' : 'm.swiec+=przeswit(a,N,uS,SL,nie,cienM(pw+uS*.05),.22*wolne,1.,m.ao);'}` : ''} m.alb=vec3(0.); m.szor=1.; }`;
    for (const [az, el, z] of [[330, 16, [.5, 1.9, -2.6]], [350, 9, [-1.7, 1.5, -2.2]]]) for (const t of [0, 1, 2]) o.push({ plik: (await bryly(lab, { czesci: [{ M, miejsca: [kopia(0, 0, 0)] }], ziemia: grunt((x) => -.05 * x * x, { r: 40, n: 60 }), mat: mat(t), z, na: [0, 1.02, 0], pole: 27, az, el, w: 250, h: 250, ss: 3, mgla: .003 })).plik, podpis: ['bez prześwitu', 'stałe świecenie', 'przepis'][t] }); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 220, kol: 6 }); },
};
export { WZORZEC, TANIO };
