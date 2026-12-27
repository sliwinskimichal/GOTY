import { Masa, wielkosc, okres } from './kod.mjs';
import { przejazd } from '../../warsztat/przejazd.mjs';
const DT = 1 / 60;
// Wariant: (cel przechyłu, dt) → przechył widoczny
export const WAR = { dzis: () => { let r = 0; return (c, dt) => (r += (c - r) * (1 - Math.exp(-5 * dt))); }, wolno: () => { let r = 0; return (c, dt) => (r += (c - r) * (1 - Math.exp(-1.35 * dt))); }, przepis: () => { const m = new Masa(); return (c, dt) => m.krok(c, dt); } };
// cel przechyłu w grze to skręt głowy × 0,75. Z przejazdu odzyskujemy go z zapisanego przechyłu (roll' = 5·(cel − roll))
const cele = (r) => Array.from({ length: r.n - 1 }, (_, i) => { const a = r.k[i * 9 + 4], b = r.k[i * 9 + 13]; return a + (b - a) / (1 - Math.exp(-5 * r.dt)); });
export async function ocen(w) { const f = WAR[w](), S = []; for (let i = 0; i < 600; i++) S.push(f(i > 0 ? 1 : 0, DT)); const od = S.findIndex((x) => x >= .1) * DT, t90 = S.findIndex((x) => x >= .9) * DT, mx = Math.max(...S), usp = (S.length - [...S].reverse().findIndex((x) => Math.abs(x - 1) > .02)) * DT;
  const pr = (t) => S[Math.round(t / DT) + 1] - S[Math.round(t / DT) - 1], naj = pr(.5) / pr(.2);
  // „okres”: czas od startu do spokoju to jeden cykl dużego ciała
  const r = await przejazd({ od: 14, ile: 50 }), g = WAR[w](), R = cele(r).map((c) => g(c, r.dt)); let J = 0; for (let i = 122; i < R.length; i++) J += Math.abs(R[i] - 2 * R[i - 1] + R[i - 2]) / DT / DT; J = J / (R.length - 122) * 57.3;
  return [wielkosc(usp), od * 1000, (mx - 1) * 100, naj, J]; }
export default { pytanie: 'Na jak wielkie zwierzę wygląda ruch, jeśli palec nadal ma czuć odpowiedź od razu?', miary: [{ n: 'wielkość ciała odczytana z czasu ruchu', j: 'm', cel: '>', prog: 12 }, { n: 'pierwsza widoczna zmiana po ruchu palca', j: 'ms', cel: '<', prog: 120 }, { n: 'przeciągnięcie za cel', j: '%', cel: '<', prog: 12 }, { n: 'ciało się rozpędza: prędkość po 0,5 s wobec 0,2 s', j: '×', cel: '>', prog: 1 }, { n: 'szarpanie przechyłu na przejeździe', j: '°/s²', cel: '<', prog: 60 }], warianty: { 'przechył jak dziś': () => ocen('dzis'), 'po prostu wolniej': () => ocen('wolno'), 'przepis': () => ocen('przepis') } };
export { okres };
