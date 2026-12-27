import { NURKOWANIE } from './kod.mjs';
import { nurt, kadr, klatka, zmiana, przekroj } from '../../warsztat/sceny/nurt.mjs';
// ciało wchodzi w piasek pod kątem 32° i sunie z prędkością 30 m/s. Ogon znika w chwili uT = 0; miejsce z: ciało minęło je uT − (z0 − z)/30 s temu
const V = 30, SK = Math.tan(32 * Math.PI / 180);
const RUCH = `uniform float uT; float cz(float z){ return 3.4-.625*(z+4.); } float od(float z){ return uT-(z+4.)*1.18/${V.toFixed(1)}+.55; } float ogon(){ return uT*${V.toFixed(1)}/1.18-4.; }`;
const OS = 'vec2 os(float z){ return vec2(0.,cz(z)); }', PROM = 'float prom(float z){ float k=z-ogon(); return k<0.||z<-26.?0.:4.6*sqrt(clamp(k/16.,0.,1.)); }';
const SLAD = (f) => `${RUCH} float okno(float z){ return smoothstep(-9.,-4.,z)*smoothstep(34.,24.,z); } ${f}`;
export const WAR = {
  dzis: { piasek: SLAD('float piasek(vec2 p){ float r=length(vec2(p.x,p.y-1.))/13.; return -1.3*smoothstep(.55,0.,r)+1.6*exp(-kw((r-.62)/.13)); }'), ruszony: 'float ruszony(vec2 p){ return smoothstep(13.,9.,length(vec2(p.x,p.y-1.))); }' },
  znika: { piasek: SLAD('float piasek(vec2 p){ return 0.; }') },
  przepis: { piasek: SLAD(`${NURKOWANIE} float piasek(vec2 p){ float z=p.y, c=cz(z), t=od(z), o=okno(z); return o*nurkuje(p.x,t,4.6,c)*(1.+.12*szum(p*.5)); }`), ruszony: 'float ruszony(vec2 p){ return okno(p.y)*smoothstep(13.,8.,abs(p.x)); }' },
};
const SC = (w) => nurt({ os: OS, prom: PROM, pyl: '.45', ...WAR[w] }), KAM = kadr({ z: [21, 14, -19], na: [-.5, -.6, 4], pole: 42, az: 118, el: 19, zasieg: 150, mgla: .004 }), Q = (t, w = 200, h = 150) => ({ w, h, u: { ...KAM, uT: t } });
// jak długo po zniknięciu ciała kadr różni się od końcowego na ponad 0,5% powierzchni
export async function ocen(lab, w) { const f = SC(w), K = []; for (let t = 0; t < 3; t += .15) K.push([t, await klatka(lab, f, Q(t))]); const kon = (await klatka(lab, f, Q(4.5))).L, t0 = K.find((k) => k[1].skora < .05)?.[0] ?? 0; let trwa = 0; for (const [t, k] of K) if (t >= t0 && zmiana(k.L, kon, .03) > .5) trwa = t - t0 + .15; const P = []; for (const t of [.15, .6, 1.2, 3]) P.push(await przekroj(lab, WAR[w].piasek, 1, { uT: t })); const p = P.at(-1); return [trwa, p.stok, 100 * p.ujemne / (Math.PI * 4.6 * 4.6), P[0].ujemne ? 100 * (1 - p.ujemne / P[0].ujemne) : 0]; }
export default { pytanie: 'Czy ziemia zamyka się za ogonem, czy tylko ogon znika?', miary: [{ n: 'piasek płynie jeszcze po zniknięciu ogona', j: 's', cel: '>', prog: .6 }, { n: 'najstromsza ściana leja po 3 s', j: '°', cel: '<', prog: 35 }, { n: 'lej po ciele wobec przekroju ciała', j: '%' }, { n: 'lej wypełnia się w 3 s o', j: '%' }], warianty: { 'krater ze stempla (dziś)': (lab) => ocen(lab, 'dzis'), 'ogon po prostu znika': (lab) => ocen(lab, 'znika'), 'przepis': (lab) => ocen(lab, 'przepis') },
  async obraz(lab) { const o = []; for (const [w, n] of [['dzis', 'dziś'], ['przepis', 'przepis']]) for (const t of [-.5, .1, .35, 1.6]) o.push({ plik: await lab.rysuj(SC(w), Q(t, 400, 300)), podpis: `${n}, ${t.toFixed(2).replace('.', ',')} s` }); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 250, kol: 4, limit: 88000 }); } };
