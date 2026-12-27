import { Pozy, JEZDZIEC, POZY, cele, zCelow } from './kod.mjs';
import { Przejscie } from '../animacja-mieszanie-stanow/kod.mjs';
import { kosci } from '../postac-szkielet-kosci/kod.mjs';
import { nastaw, krokW } from '../animacja-sprezyna-tlumiona/kod.mjs';
import { przejazd } from '../../warsztat/przejazd.mjs';
import { plama, Oko } from '../../warsztat/sceny/plamy.mjs';
import { model, POZY6 } from '../../warsztat/sceny/jezdziec.mjs';
import { dosiad } from '../postac-poza-dosiadu/kod.mjs';
import { pasek, sylwetki } from '../../warsztat/sceny/pasek.mjs';
import { kapsuly } from '../postac-szata-warstwy/kod.mjs';
const { max, min, abs, exp } = Math, NAZWY = JEZDZIEC.map((q) => q[0]), DAWNE = { nurkowanie: 'nurkowanie', skok: 'mocny ciąg', 'skręt w prawo': 'skręt w prawo', 'skręt w lewo': 'skręt w lewo', jazda: 'jazda' };
// jeździec 107 px CSS wysokości, widziany z kamery gry; poza opisana pięcioma liczbami: siła liny, przysiad, skręt, wychylenie w bok
const WYS = 107, OKNO = 170, KAM = { z: [0, .85 + 8.1, -14.2], na: [0, .85, 0], w: OKNO, h: OKNO, pole: 2 * Math.atan(OKNO / WYS * 1.8 / 2 / Math.hypot(8.1, 14.2)) * 180 / Math.PI };
const liczby = (n) => { const o = POZY6[DAWNE[n] || n]; return [o.sila, o.kuc ?? .3, o.skret || 0, (o.a || [0])[0]]; }; const pam = new Map();
export const sylwetka = (v) => { const q = [Math.round(v[0] / 6) * 6, Math.round(v[1] * 25) / 25, Math.round(v[2] * 12) / 12, Math.round(v[3] * 6) / 6], k = q.join(); if (!pam.has(k)) { const { J } = model(); pam.set(k, plama(kapsuly(J, dosiad(J, { sila: q[0], kuc: q[1], skret: q[2], a: [q[3], 0, 0] }).K), KAM)); } return pam.get(k); };
const st = (r, i) => ({ przechyl: r.k[i * 9 + 4], tempo: i ? (r.k[i * 9 + 4] - r.k[i * 9 - 5]) / r.dt : 0, wLocie: r.k[i * 9 + 6] > 0, nurkuje: r.k[i * 9 + 7] > 0 });
const prawda = (s) => (s.nurkuje ? 'nurkowanie' : s.wLocie ? 'skok' : s.przechyl > .12 ? 'skręt w prawo' : s.przechyl < -.12 ? 'skręt w lewo' : 'jazda');
// ile powierzchni mają wspólnej dwie sylwetki ustawione w tym samym miejscu
export const wspolne = (a, b) => { let p = 0, q = 0; for (let i = 0; i < a.m.length; i++) { p += min(a.m[i], b.m[i]); q += max(a.m[i], b.m[i]); } return p / q; };
export const WAR = {
  // jak dziś: przechył i przysiad jadą za sygnałem jedną wygładzoną liczbą, siła przechyłu zależy od siły skrętu
  ciagle: () => { let v = liczby('jazda'); return (s, dt) => { const k = 1 - exp(-9 * dt), p = max(-1, min(1, s.przechyl / .5)), c = [s.wLocie ? 235 : 120 + 40 * abs(p), s.nurkuje ? .95 : s.wLocie ? .1 : .3, p, p * 2.5]; v = v.map((x, i) => x + (c[i] - x) * k * (i > 1 ? .8 : 1)); return [v, null]; }; },
  natychmiast: () => { const s = liczby('jazda').map((x) => ({ x, v: 0 })), n = nastaw(.18); return (q, dt) => { const p = prawda(q); return [krokW(s, liczby(p), n, dt).slice(), p]; }; },
  przepis: () => { const { J } = model(), P = new Pozy(JEZDZIEC), T = new Przejscie(), C = Object.fromEntries(NAZWY.map((n) => [n, cele(POZY[n](J))])); return (q, dt) => { const p = P.krok(q, dt); if (P.zmiana) T.zmien(p === 'jazda' ? .20 : .16); return [{ K: zCelow(J, T.krok(C[p], dt)) }, p]; }; },
};
// stany krótsze niż 0,15 s pomijamy we wszystkich wariantach: nikt ich nie zdąży przeczytać
export async function ocen(w, { co = 12, ile = 50, od: start = 14 } = {}) { const r = await przejazd({ od: start, ile: 50 }), T = Array.from({ length: r.n }, (_, i) => prawda(st(r, i))), dl = new Float32Array(r.n); for (let i = 0; i < r.n;) { let j = i; while (j < r.n && T[j] === T[i]) j++; dl.fill((j - i) * r.dt, i, j); i = j; } const f = WAR[w](), { J } = model(), rys = (v) => (v.K ? plama(kapsuly(J, v.K), KAM) : sylwetka(v)), WZ = Object.fromEntries(NAZWY.map((n) => [n, w === 'przepis' ? rys({ K: kosci(J, POZY[n](J)) }) : sylwetka(liczby(n))])), oko = Oko(WZ); let ok = 0, n = 0, zm = [], pop = null, od = 0, wid = 0; for (let i = 0; i < min(r.n, ile / r.dt); i++) { const s = st(r, i), [v, p] = f(s, r.dt), t = p ?? prawda({ ...s, przechyl: v[2] * .5 }); if (t !== pop) { if (pop) zm.push(i - od); pop = t; od = i; } if (i % co === 0 && dl[i] >= .15) { n++; const z = oko(rys(v)); if (z === T[i]) ok++; if (z !== 'jazda') wid++; } } const min_ = r.n * r.dt / 60; let pod = 0; for (const a of NAZWY) for (const b of NAZWY) if (a < b) pod = max(pod, wspolne(WZ[a], WZ[b])); return [ok / n * 100, pod * 100, zm.filter((q) => q * r.dt < .3).length / min_, zm.length / min_, wid / n * 100]; }
export default { pytanie: 'Czy ciągłe, płynne wychylanie postaci mówi graczowi, co się dzieje, czy lepsze jest kilka wyraźnych póz?',
  miary: [{ n: 'gracz jednym spojrzeniem odczytuje stan z sylwetki', j: '%', cel: '>', prog: 90 }, { n: 'dwie najbardziej podobne pozy: wspólna część sylwetek', j: '%', cel: '<', prog: 50 }, { n: 'pozy krótsze niż 0,3 s (mrugnięcia)', j: '/min', cel: '<', prog: 10 }, { n: 'zmiany pozy', j: '/min' }],
  warianty: { 'ciągłe wychylanie, jak dziś': async () => (await ocen('ciagle')).slice(0, 4), 'poza zmienia się z każdym sygnałem': async () => (await ocen('natychmiast')).slice(0, 4), 'przepis: pozy różnej wielkości, z wyprzedzeniem i bez mrugania': async () => (await ocen('przepis')).slice(0, 4) },
  async obraz(lab) { const { J } = model(), dawna = (n) => { const o = POZY6[DAWNE[n]]; return dosiad(J, { ...o, kuc: o.kuc ?? .3 }).K; }, kol = ['jazda', 'skręt w lewo', 'nurkowanie', 'skok']; pasek(lab.tmp + '/a.pgm', sylwetki(J, kol.map(dawna))); pasek(lab.tmp + '/b.pgm', sylwetki(J, kol.map((n) => kosci(J, POZY[n](J))))); lab.arkusz(lab.dir + '/wynik.webp', [{ plik: lab.tmp + '/a.pgm', podpis: 'dotychczasowe: jazda, skręt, nurkowanie, skok' }, { plik: lab.tmp + '/b.pgm', podpis: 'przepis: jazda, skręt, nurkowanie, skok' }], { szer: 600, kol: 1 }); } };
