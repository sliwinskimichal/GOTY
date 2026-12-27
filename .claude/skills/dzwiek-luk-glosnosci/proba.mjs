import { poziom, warstwa } from './kod.mjs';
import { SR, nowy } from '../dzwiek-klocki/kod.mjs';
import { wiatr } from '../dzwiek-wiatr-predkosci/kod.mjs';
import { wydma } from '../dzwiek-spiewajaca-wydma/kod.mjs';
import { beben } from '../dzwiek-beben-blona/kod.mjs';
import { struna } from '../dzwiek-struna-lina/kod.mjs';
const T = 60, S = (() => { const o = { otoczenie: wiatr(T, () => .5, 4), dron: wydma(73.42, T, () => 1), perkusja: nowy(T), melodia: nowy(T) }; const b = [beben(82, .6), beben(118, .3, { wyb: .12, poz: .8 })], l = [146.83, 174.6, 196, 220].map((f) => struna(f, .9)); for (let t = 0, k = 0; t < T - 1; t += .288, k++) { const i0 = Math.round(t * SR), x = b[k % 4 ? 1 : 0], y = l[k * 7 % 4]; for (let i = 0; i < x.length && i0 + i < o.perkusja.length; i++) o.perkusja[i0 + i] += x[i]; if (k % 2) for (let i = 0; i < y.length && i0 + i < o.melodia.length; i++) o.melodia[i0 + i] += y[i]; } for (const n in o) { let e = 0; for (const v of o[n]) e += v * v; const g = .09 / Math.sqrt(e / o[n].length); o[n] = o[n].map((v) => v * g); } return o; })();
const mierz = async (lab, g) => { const o = nowy(T); for (let i = 0; i < o.length; i++) { const q = g(i / SR / T); let s = 0; for (const n in S) s += S[n][i] * q[n]; o[i] = s; } const r = await lab.ucho(o); return [r.zakres, r.dyn, r.lufs]; };
export default { pytanie: 'Czy gra ma cichą i głośną część, czy ścianę dźwięku od początku do końca?', miary: [{ n: 'zakres głośności', j: 'LU', cel: '>', prog: 8 }, { n: 'rozpiętość chwilowa', j: 'dB', cel: '>', prog: 14 }, { n: 'głośność całości', j: 'LUFS' }],
  warianty: { 'wszystkie warstwy stale': async (lab) => mierz(lab, () => ({ otoczenie: 1, dron: 1, perkusja: 1, melodia: 1 })), 'przepis': async (lab) => { return mierz(lab, (u) => { const d = poziom(u), g = Math.pow(10, d / 20) * 1.5, o = {}; for (const n in S) o[n] = n === 'otoczenie' ? Math.max(.2, g) : g * warstwa(n, d); return o; }); } } };
