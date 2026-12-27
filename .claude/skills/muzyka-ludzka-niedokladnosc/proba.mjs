import { Reka } from './kod.mjs';
import { los } from '../dzwiek-klocki/kod.mjs';
const N = 2048, mierz = (lab, D) => { const m = lab.srednia(D), s = lab.rozrzut(D), a = (k) => { let q = 0; for (let i = 0; i < N - k; i++) q += (D[i] - m) * (D[i + k] - m); return s ? q / (N - k) / s ** 2 : 0; }; let naj = 0; for (let i = 0; i + 64 <= N; i += 64) naj = Math.max(naj, Math.abs(lab.srednia(D.slice(i, i + 64)))); return [a(1), s, naj]; };
const R = los(2);
export default { pytanie: 'Czy odchyłki rytmu przypominają rękę muzyka, a nie losowanie?', miary: [{ n: 'podobieństwo sąsiednich odchyłek', cel: '>', prog: .3 }, { n: 'rozrzut', j: 'ms', cel: '>', prog: 5 }, { n: 'odpłynięcie od rytmu (średnia z 64 nut)', j: 'ms', cel: '<', prog: 8 }],
  warianty: { 'równo z siatką': async (lab) => mierz(lab, new Array(N).fill(0)), 'każda nuta losowana osobno': async (lab) => mierz(lab, Array.from({ length: N }, () => (R() + R() + R() - 1.5) * 18)), 'przepis': async (lab) => { const r = new Reka(los(2)); return mierz(lab, Array.from({ length: N }, () => r.nuta().ms)); } } };
