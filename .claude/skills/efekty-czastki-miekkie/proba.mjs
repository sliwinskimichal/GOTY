import path from 'node:path';
import { efekt } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import { BRYLA } from '../efekty-czastki-oswietlone/kod.mjs';
import * as M from './kod.mjs';
// Dwanaście kłębów o promieniu 1,5–5 m wciśniętych w piasek i w mur na różną głębokość. Prawda: marsz przez bryłę tylko do miejsca, w którym zaczyna się ziemia albo mur.
const MUR = [{ s: [0, 3, 22], p: [16, 3, 1.5] }, { s: [17, 8, -4], p: [3, 8, 3] }], SC = (o = {}) => ({ h: 420, na: [0, 4, 0], klocki: MUR, akt: AKTY.III, ...o });
const KL = [[-12, .4, -12, 2.6], [-3, -1.2, -14, 3.4], [6, 1.4, -13, 2], [13.2, 1, -6, 3], [-15, 1, 3, 4], [-5, -.8, 2, 2.4], [3, 2.2, 4, 3.6], [11, 5, -3, 3.4], [-11, 2, 19.5, 4], [-1, 4.4, 20.2, 3], [8, .5, 18, 5], [0, .4, -24, 1.5]], INST = new Float32Array(KL.flatMap(([x, y, z, r], i) => [x, y, z, r, i % 4, i * 1.3, 0, 0]));
const VS = (z = '') => M.VS_Z + `out vec2 vU;flat out vec2 vI;out vec3 vP;out float vZ;void main(){vU=aP*1.02;vI=vec2(i1.x,i0.w);vP=karta(i0.xyz,vU,i0.w);vec4 q=ekran(vP);vZ=q.w;gl_Position=${z ? 'przysun(q,i0.w)' : 'q'};}`;
// pełne krycie kłębu bez sceny i światło takie samo we wszystkich wariantach, żeby różnił się tylko styk
const FS = (styk) => BRYLA + M.GLSL + `in vec2 vU;flat in vec2 vI;in vec3 vP;in float vZ;out vec4 o;void main(){float h2=1.-dot(vU,vU);if(h2<=0.)discard;float h=sqrt(h2),d=2.*h/24.,t=0.,zs=glebia(),r=vI.y,li=0.,P=0.;bool PR=${styk === 'prawda'};for(int i=0;i<24;i++){vec3 p=vec3(vU,h-(float(i)+.5)*d);if(PR&&vZ-p.z*r>zs)break;float g=gest(p,vI.x);li+=exp(-t*4.5)*g*d*(.5+.5*p.y);P+=exp(-t*4.5)*g*d;t+=g*d;}float a=1.-exp(-t*4.5);if(P>0.)li/=P;${styk === 'prawda' ? '' : styk}a*=.96;if(a<.002)discard;o=vec4(vec3(.8,.52,.27)*(uSunC*(.15+.75*li)+uAmb*.5)*a,a);}`;
const WAR = {
  'zwykła wersja': { z: '', f: 'a*=clamp((zs-vZ)/(r*.4+.3),0.,1.);' }, // gra dziś: zanik od płaszczyzny karty w głąb
  'ostre cięcie': { z: '', f: '' }, 'zanik na 1 metrze, karta przysunięta': { z: 1, f: 'a*=clamp((zs-vZ+r)/1.,0.,1.);' },
  'przepis bez tekstury głębi': { z: 1, f: 'a=styk(a,vU,vZ,min(ziemia(vP,uOko,uF,0.),1e4),r);' }, przepis: { z: 1, f: 'a=styk(a,vU,vZ,zs,r);' } };
const W = (n) => [{ vs: VS(WAR[n]?.z ?? 1), fs: FS(n === 'prawda' ? 'prawda' : WAR[n].f), na: 2, inst: INST }];
const wariant = (n) => async (lab) => {
  const e = await efekt(lab, SC()), p = await e.krycie(0, W('prawda')), v = await e.krycie(0, W(n)); await e.zamknij();
  // liczone wszędzie tam, gdzie prawda albo wariant kryje ponad 2%; szew: skok krycia między wierszami ponad 15%, o 80% większy niż w prawdzie
  let s = 0, m = 0, szew = 0, sp = 0; for (let y = 1; y < p.h; y++) for (let x = 0; x < p.w; x++) { const i = y * p.w + x; if (p[i] < .02 && v[i] < .02) continue; s += Math.abs(p[i] - v[i]); m++; const a = Math.abs(v[i] - v[i - p.w]), c = Math.abs(p[i] - p[i - p.w]); if (a > .15 && a > c * 1.8) szew++; sp++; } return [100 * s / m, 1000 * szew / sp, n.includes('bez tekstury') || n.startsWith('ostre') ? 0 : 1]; };
export default {
  pytanie: 'Kłąb pyłu wchodzi w ziemię i w mur. Jak ukryć cięcie, nie gasząc całego kłębu?',
  miary: [{ n: 'błąd krycia względem prawdziwej bryły (% średnio na kłębach)', cel: '<', prog: 5 }, { n: 'ostrych szwów, których nie ma w prawdzie (na 1000 pikseli)', cel: '<', prog: 3 }, { n: 'odczytów głębi na piksel' }],
  warianty: Object.fromEntries(Object.keys(WAR).map((n) => [n, wariant(n)])),
  async obraz(lab) { const o = []; for (const [n, t] of [['prawda', 'prawdziwa bryła'], ['zwykła wersja', 'dziś'], ['ostre cięcie', 'ostre cięcie'], ['przepis', 'przepis']]) { const e = await efekt(lab, SC({ ss: 2 })); o.push({ plik: await e.plik(0, W(n), path.join(lab.tmp, `m${o.length}.png`)), podpis: t }); await e.zamknij(); } lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 412, kol: 2 }); },
};
