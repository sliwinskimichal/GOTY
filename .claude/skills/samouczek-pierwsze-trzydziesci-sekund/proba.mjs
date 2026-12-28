// Prawdziwa fizyka i prawdziwy początek trasy, trzy osoby: jedna nie dotyka ekranu, druga gra jak nowicjusz, trzecia jak mistrz. Przepis przestawia tylko rzeczy z pierwszych 1200 metrów, w pamięci, bez zmiany plików gry.
import { gra } from '../../warsztat/sceny/uczen.mjs';
import { audyt } from './kod.mjs';
const OSOBY = { bierna: null, nowicjusz: { lag: .3, pump: false }, mistrz: {} };
const NIC = { steer: 0, dive: false, spur: false };
// zmien(L): poprawka poziomu przed startem. → { osoba: [{ t, co, rodzaj }] }
export async function jazdy(zmien = () => {}, ile = 45) {
  const { T, Course, makeLevel, Sim, Bot } = await gra(), w = {};
  for (const [o, bot] of Object.entries(OSOBY)) { const L = makeLevel(); zmien(L); L.solids.sort((a, b) => a.s - b.s).forEach((e, i) => { e.id = i; }); L.amber.sort((a, b) => a.s - b.s); const C = new Course(T.h, L.flats), m = new Sim(C, L), b = bot && new Bot(m, bot), ev = []; m.v = 30; for (let t = 0; t < ile && !m.dead; t += 1 / 60) { m.step(1 / 60, b ? b.run(1 / 60) : NIC); for (const e of m.ev) if (['amber', 'smash', 'leap', 'dive', 'spur', 'bell', 'crash', 'say', 'strike'].includes(e.t)) ev.push({ t, co: e.t, rodzaj: e.t === 'smash' ? e.key || e.e?.k : e.t === 'say' ? e.id : undefined, s: m.s }); m.ev.length = 0; } w[o] = ev; }
  return w;
}
const usun = (L, a, b) => { L.solids = L.solids.filter((e) => e.s < a || e.s > b); L.amber = L.amber.filter((e) => e.s < a || e.s > b); L.prompts = L.prompts.filter((e) => e.s < a || e.s > b); };
export const POCZATKI = {
  'zwykła wersja (najpierw pusta droga i napisy)': (L) => { usun(L, 0, 1100); for (const [s, id] of [[70, 'steer'], [330, 'ram'], [600, 'dive'], [870, 'leap']]) L.prompts.push({ s, id, done: false }); L.solids.push({ k: 'tower', u: 0, s: 1100, r: 6.2, h: 56, w: 10, hit: false }); },
  'dziś w grze': () => {},
  'pierwsza wieża wcześniej, reszta jak dziś': (L) => { for (const e of L.solids) if (e.s === 690) e.s = 260; for (const e of L.prompts) if (e.id === 'ram') e.s = 75; },
  przepis: (L) => {
    const A = L.amber.filter((q) => q.s < 500); usun(L, 60, 1100); L.amber.push(...A); const K = (u, s, h) => L.solids.push({ k: 'column', u, s, r: 2.6, h, hit: false });
    K(0, 236, 18); K(26, 296, 24); K(31, 312, 15); L.solids.push({ k: 'tower', u: -27, s: 505, r: 6.2, h: 56, w: 10, hit: false }, { k: 'wall', u: 0, s: 700, len: 60, h: 7, r: 3, hit: false }); L.prompts.push({ s: 70, id: 'steer', done: false }, { s: 335, id: 'ram', done: false }); L.prompts.sort((a, b) => a.s - b.s); L.strikes.unshift({ s: 930, u: -62, done: 0 });
  },
};
export async function zmierz(z) { const w = await jazdy(z), n = audyt(w.nowicjusz, w.bierna), m = audyt(w.mistrz, w.bierna); return { n, m, w }; }
export default {
  pytanie: 'Co musi się wydarzyć w pierwszej połowie minuty, żeby każdy zobaczył skutek i poczuł, że to jego skutek?',
  miary: [{ n: 'pierwsze kruszenie u kogoś, kto nie dotyka ekranu', j: 's', cel: '<', prog: 7 }, { n: 'pierwsze kruszenie u nowej osoby, która gra', j: 's', cel: '<', prog: 7 }, { n: 'pierwszy skutek własnego ruchu', j: 's', cel: '<', prog: 5 }, { n: 'najdłuższa przerwa bez niczego nowego w pierwszych 30 s u nowej osoby', j: 's', cel: '<', prog: 6 }, { n: 'różne rzeczy poznane w 30 s' }, { n: 'zderzenia w pierwszych 27 s', cel: '<', prog: 1 }],
  warianty: Object.fromEntries(Object.entries(POCZATKI).map(([k, z]) => [k, async () => { const { n, w } = await zmierz(z); return [n.skutekBierny, n.skutek, n.wlasny, n.luka, n.nowe, Object.values(w).reduce((s, l) => s + l.filter((q) => q.co === 'crash' && q.t < 27).length, 0)]; }])),
};
