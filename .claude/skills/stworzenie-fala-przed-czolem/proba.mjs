import { FALA } from './kod.mjs';
import { BRUZDA } from '../piasek-bruzda-z-walami/kod.mjs';
import { nurt, kadr, klatka, zmiana, przekroj } from '../../warsztat/sceny/nurt.mjs';
// głowa na z = 0, ciało płynie płytko: oś 0,9 m nad piaskiem, prędkość 46 m/s
const OS = 'vec2 os(float z){ return vec2(0.,.9-.9*smoothstep(-6.,3.,z)); }', PROM = 'float prom(float z){ return z>4.?0.:4.6*sqrt(clamp((4.-z)/9.,0.,1.)); }', C = '.9';
// rów za ciałem jest w każdym wariancie ten sam co dziś w grze: 1,9 m w dół, wały 1,55 m
const ROW = 'float row(vec2 p){ float w=abs(p.x), k=smoothstep(2.,-8.,p.y); return k*(-1.9*smoothstep(5.2,2.,w)+1.55*exp(-kw((w-6.9)/2.1))); }';
export const WAR = {
  dzis: { piasek: ROW + ' float piasek(vec2 p){ return row(p); }' },
  garb: { piasek: ROW + ' float piasek(vec2 p){ return max(row(p),2.4*exp(-dot(p-vec2(0.,3.),p-vec2(0.,3.))/34.)); }' },
  przepis: { piasek: ROW + FALA + ' float piasek(vec2 p){ float f=falaCzola(p,46.,.45,4.6); return max(row(p),0.)+min(row(p),0.)*smoothstep(1.,-5.,p.y)+f*(1.+.16*szum(p*.55)); }', ruszony: 'float ruszony(vec2 p){ return clamp(falaCzola(p,46.,.45,4.6)*1.2+smoothstep(9.,5.,abs(p.x))*smoothstep(3.,-4.,p.y),0.,1.); }' },
};
const SC = (w) => nurt({ os: OS, prom: PROM, pyl: '.3', ...WAR[w] }), GRA = kadr({ z: [-3.2, 11.5, -32], na: [0, 2.6, 19], pole: 68.75, az: 62, el: 24, zasieg: 260, mgla: .003 }), BOK = kadr({ z: [23, 9, 17], na: [0, .5, -3], pole: 42, az: 118, el: 22, zasieg: 160, mgla: .004 });
export async function ocen(lab, w) { const q = { w: 206, h: 458, u: GRA }, a = await klatka(lab, SC(w), q), b = w === 'dzis' ? a : await klatka(lab, SC('dzis'), q); let st = 0; for (const z of [2, 4, 6, 8]) st = Math.max(st, (await przekroj(lab, WAR[w].piasek, z)).stok); const przod = await przekroj(lab, WAR[w].piasek.replace(/float piasek\(vec2 p\)/, 'float piasekO(vec2 p)') + ' float piasek(vec2 p){ return piasekO(vec2(0.,p.x)); }', 0); let od = 0; for (let i = 1; i < przod.h.length; i++) { const z = (i / przod.h.length * 2 - 1) * 26; if (z > 5) od = Math.max(od, Math.abs(przod.h[i] - przod.h[i - 1]) / przod.dx); }
  // piasek w wałach obok głowy: tyle ciało musiało odsunąć na tej długości
  const obok = await przekroj(lab, WAR[w].piasek, -1); return [w === 'dzis' ? 0 : zmiana(a.L, b.L), Math.max(st, Math.atan(od) * 180 / Math.PI), obok.pole, a.skora]; }
export default { pytanie: 'Czy widać, że głowa orze piasek, a nie sunie po nim?', miary: [{ n: 'kadr gry zmieniony przez falę', j: '%', cel: '>', prog: 2 }, { n: 'najstromszy stok fali', j: '°', cel: '<', prog: 42 }, { n: 'piasek wypchnięty obok głowy', j: 'm²', cel: '>', prog: 8 }, { n: 'ciało w kadrze', j: '%' }], warianty: { 'sam rów za ciałem (dziś)': (lab) => ocen(lab, 'dzis'), 'okrągły garb przed głową': (lab) => ocen(lab, 'garb'), 'przepis': (lab) => ocen(lab, 'przepis') },
  async obraz(lab) { const o = []; for (const [w, n] of [['dzis', 'dziś'], ['garb', 'okrągły garb'], ['przepis', 'przepis']]) o.push({ plik: await lab.rysuj(SC(w), { w: 400, h: 300, u: BOK }), podpis: n + ', z boku' }); for (const [w, n] of [['dzis', 'dziś'], ['garb', 'okrągły garb'], ['przepis', 'przepis']]) o.push({ plik: await lab.rysuj(SC(w), { w: 400, h: 300, u: { ...GRA, uF: .8 } }), podpis: n + ', z kamery gry' }); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 330, kol: 3, limit: 88000 }); } };
