// Próba: światło na fałdzie w dziewięciu ustawieniach słońca wobec policzonej warstwy włókien, a do tego splot wobec skanu prawdziwego lnu (Poly Haven, rough_linen, CC0).
import { bryly, kopia, grunt } from '../../warsztat/sceny/bryly.mjs';
import { WZORY } from '../piasek-klocki-wzorow/kod.mjs';
import { cechy, roznica } from '../../warsztat/faktura.mjs';
import { PALETA3 } from '../postac-sylwetka-w-trzech-plamach/kod.mjs';
import { model, postac, POZY6 } from '../../warsztat/sceny/jezdziec.mjs';
import { TKANINA } from './kod.mjs';
const SW = 'const vec3 SL=vec3(3.35,2.45,1.42), NB=vec3(.35,.38,.58);';
// wzorzec: walec z warstwą włókien rzadszą ku górze, promień przez 96 próbek, do słońca przez 24
const WZORZEC = `${SW} uniform float tau; const float H=.05; float kw(float x){ return x*x; }
float gest(vec2 p){ float h=(length(p)-1.)/H; return h<0.||h>1.?0.:3.*tau/H*kw(1.-h); }
float dosl(vec2 p, vec2 s){ float b=dot(p,s), c=dot(p,p)-1.; if(b<0.&&b*b-c>0.) return 0.; float d=-b+sqrt(max(b*b-dot(p,p)+kw(1.+H),0.)), t=0.; for(int i=0;i<24;i++) t+=gest(p+s*d*(float(i)+.5)/24.)*d/24.; return exp(-t); }
void main(){ float x=(gl_FragCoord.x/R.x*2.-1.)*.995, a=(floor(gl_FragCoord.y)+.5)/R.y*2.9; vec2 s=vec2(sin(a),cos(a)); vec3 alb=vec3(.42,.34,.23), af=min(alb*1.35,vec3(.9)), L=vec3(0.); float g=sqrt(kw(1.+H)-x*x), k=sqrt(1.-x*x), dl=g-k, T=1.;
 for(int i=0;i<96;i++){ vec2 p=vec2(x,g-dl*(float(i)+.5)/96.); float q=gest(p)*dl/96., h=(length(p)-1.)/H, hg=.199/pow(1.2025+.9*s.y,1.5); L+=T*(1.-exp(-q))*af*(SL*mix(.25,hg,.7)*dosl(p,s)*1.35+NB*(.55+.35*h)); T*=exp(-q); }
 vec2 p=vec2(x,k); o=vec4(L+T*alb*(SL*max(dot(p,s),0.)*dosl(p*1.0001,s)+NB*.9),1.); }`;
const WAR = (f, w = '') => `${WZORY}${TKANINA}${SW} uniform float tau; ${w} void main(){ float x=(gl_FragCoord.x/R.x*2.-1.)*.995, a=(floor(gl_FragCoord.y)+.5)/R.y*2.9; vec3 S=vec3(sin(a),0.,cos(a)), N=vec3(x,0.,sqrt(1.-x*x)), V=vec3(0,0,1), alb=vec3(.42,.34,.23); o=vec4(${f},1.); }`;
const blad = async (lab, f) => { let s = 0, z = 0; for (const tau of [.1, .3]) { const a = await lab.licz(WZORZEC, { w: 160, h: 9, u: { tau } }), b = await lab.licz(WAR(f), { w: 160, h: 9, u: { tau } }); for (let i = 0; i < a.length; i += 4) { const l = (d) => .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]; s += Math.abs(l(a) - l(b)); z += l(a); } } return s / z * 100; };
// budowa prawdziwego lnu policzona ze skanu; druga część tego samego skanu różni się o 5
const LEN = { b: [0, .003, .006, .069, .2, .298, .419, .006], an: [.08, .79, .23, .35, .05, -.33, -.39, -.43], sk: .14, ku: -.09 };
const budowa = async (lab, h) => { const d = await lab.licz(`${WZORY}${TKANINA} void main(){ vec2 u=gl_FragCoord.xy/512.*.108; o=vec4(${h},0,0,1); }`, { w: 512, h: 512 }), a = new Float32Array(512 * 512); for (let i = 0; i < a.length; i++) a[i] = d[i * 4]; return roznica(cechy(a, 512), LEN); };
const LAM = 'alb*(SL*max(dot(N,S),0.)+NB*.9)';
export default {
  pytanie: 'Czy len wygląda jak miękki materiał, a nie jak glina, w każdym ustawieniu słońca?',
  miary: [{ n: 'błąd światła na fałdzie wobec policzonej warstwy włókien', j: '%', cel: '<', prog: 5 }, { n: 'różnica budowy splotu od skanu lnu (dwie części tego samego skanu: 5)', j: '' }],
  warianty: { 'zwykła wersja': async (lab) => [await blad(lab, LAM), await budowa(lab, 'fbm(u*900.,4)')], 'świecąca krawędź': async (lab) => [await blad(lab, LAM + '+.5*pow(1.-N.z,4.)'), await budowa(lab, 'sin(u.x*5236.)*sin(u.y*5236.)')], przepis: async (lab) => [await blad(lab, 'tkaninaS(alb,N,V,S,SL,NB,1.,tau)'), await budowa(lab, 'splot(u,.0006)')] },
  async obraz(lab) { const M = postac(POZY6.jazda), o = [], mat = (typ) => `${PALETA3}${TKANINA} void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ int k=int(e.z+.5); m.alb=paleta(k,m)*mix(.72,1.22,e.y); if(k>2) return; vec3 V=normalize(uC-pw), N=m.N, nie=NB*max(.5+.5*N.y+.42*dot(N.xz,normalize(uS.xz)),.08)*m.ao+SL*uS.y*PI_*(.5-.5*N.y)*.55*m.ao; float c=cienM(pw+N*.02); ${typ === 0 ? 'return;' : typ === 1 ? 'm.swiec=vec3(.5)*pow(1.-max(dot(N,V),0.),4.); return;' : `vec3 a=abs(N); vec2 u=a.x>a.z?p.zy:p.xy; vec3 g=splotG(u,.0022,length(uC-pw)*uF/600.); vec3 Q=normalize(N-.55*(a.x>a.z?vec3(0.,g.y,g.x):vec3(g.x,g.y,0.))); m.swiec=tkaninaS(m.alb*mix(.80,1.12,g.z),Q,V,uS,SL,nie,c,.16); m.alb=vec3(0.); m.szor=1.;`} }`;
    for (const [az, el, n] of [[335, 12, 'pod światło'], [205, 30, 'ze słońcem']]) for (const t of [0, 1, 2]) o.push({ plik: (await bryly(lab, { czesci: [{ M, miejsca: [kopia(0, 0, 0)] }], ziemia: grunt((x) => -.05 * x * x, { r: 40, n: 60 }), mat: mat(t), z: [.5, 1.9, -2.6], na: [0, 1.02, 0], pole: 26, az, el, w: 270, h: 270, ss: 3, mgla: .003 })).plik, podpis: ['glina', 'świecąca krawędź', 'przepis'][t] + ', ' + n }); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 270, kol: 3 }); },
};
