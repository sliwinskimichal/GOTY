// Próba: ile nieba zasłania ziemi siedzący jeździec. Wzorzec: prawdziwa siatka oglądana ze 110 kierunków nieba. Stałe dobrane na trzech pozach, mierzone na pięciu.
import { bryly, kopia } from '../../warsztat/sceny/bryly.mjs';
import { niebo } from '../../warsztat/zaslanianie.mjs';
import { pamiec } from '../../warsztat/pamiec.mjs';
import { postac, model, POZY6, GRZBIET, grzbiet } from '../../warsztat/sceny/jezdziec.mjs';
import { kapsuly } from '../postac-szata-warstwy/kod.mjs';
import { dosiad } from '../postac-poza-dosiadu/kod.mjs';
import { PALETA3 } from '../postac-sylwetka-w-trzech-plamach/kod.mjs';
import { kapsulyCienia, CIEN_KAPSUL } from './kod.mjs';
const n = 36, X = 1.4, POZY = ['jazda', 'nurkowanie', 'skręt w lewo', 'luz', 'skręt w prawo'], P = [], N = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = -X + 2 * X * (i + .5) / n, l = Math.hypot(.1 * x, 1); P.push(x, GRZBIET(x) + .003, -X + 2 * X * (j + .5) / n); N.push(.1 * x / l, 1 / l, 0); }
const wzor = (p) => Float32Array.from(pamiec('postac-szata-warstwy', 'niebo' + p, () => ({ a: niebo(postac(POZY6[p]), P, N, { n: 110 }) })).a), kap = (p) => kapsulyCienia(kapsuly(model().J, dosiad(model().J, POZY6[p]).K));
const blad = async (lab, f) => { let m = 0; for (const p of POZY) { const w = wzor(p), d = await lab.licz(`${CIEN_KAPSUL} void main(){ vec2 q=-${X}+2.*${X}*gl_FragCoord.xy/R.xy; vec3 p=vec3(q.x,-.05*q.x*q.x+.003,q.y), n=normalize(vec3(.1*q.x,1.,0.)); o=vec4(${f},0,0,1); }`, { w: n, h: n, u: { uKap: [...kap(p)] } }); let s = 0, z = 0; for (let i = 0; i < w.length; i++) { s += Math.abs(d[i * 4] - w[i]); z += 1 - w[i]; } m = Math.max(m, s / z * 100); } return m; };
const PLAMA = '1.-.6*exp(-(q.x*q.x+(q.y+.2)*(q.y+.2))/.36)';
export default {
  pytanie: 'Czy ziemia pod postacią ciemnieje tak, jak pod prawdziwą bryłą, w każdej pozie?',
  miary: [{ n: 'błąd przyciemnienia ziemi w najgorszej z pięciu póz', j: '%', cel: '<', prog: 25 }],
  warianty: { 'zwykła wersja': async (lab) => [await blad(lab, '1.')], 'okrągła plama': async (lab) => [await blad(lab, PLAMA)], przepis: async (lab) => [await blad(lab, 'cienKapsul(p,n)')] },
  async obraz(lab) { const o = []; for (const poza of ['jazda', 'nurkowanie']) for (const t of [0, 1, 2]) { const K = [...kap(poza)].map((v) => v.toFixed(3)), c = CIEN_KAPSUL.replace('uniform vec4 uKap[10];', `const vec4 uKap[10]=vec4[10](${[...Array(10)].map((_, i) => `vec4(${K.slice(i * 4, i * 4 + 4)})`)});`);
    o.push({ plik: (await bryly(lab, { czesci: [{ M: postac(POZY6[poza]), miejsca: [kopia(0, 0, 0)] }, { M: grzbiet(), miejsca: [kopia(0, 0, 0, { los: [0, 0, 0, 1] })], bezCienia: true }], mat: `${PALETA3}${c} const vec3 NIEB=vec3(1.35,1.25,1.15); void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ if(los.w>.5){ vec2 q=pw.xz; m.alb=vec3(.30,.20,.13)*(.8+.4*fbm3(pw*5.,4)); m.szor=1.; float a=${['1.', PLAMA, 'cienKapsul(pw,m.N)'][t]}; m.swiec=m.alb*NIEB*(.6+.4*m.N.y)*a; m.alb=vec3(0.); return; } m.alb=paleta(int(e.z+.5),m)*mix(.72,1.22,e.y); m.swiec=m.alb*(NIEB*(.62+.38*m.N.y)+vec3(.30,.20,.12)*(.5-.5*m.N.y))*m.ao; m.alb=vec3(0.); m.szor=1.; }`, z: [1.7, 2.6, -2.7], na: [0, .42, 0], pole: 32, az: 335, el: 9, w: 270, h: 240, ss: 3, mgla: .003 })).plik, podpis: ['bez cienia kontaktowego', 'okrągła plama', 'przepis'][t] + ', ' + poza }); } lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 270, kol: 3 }); },
};
