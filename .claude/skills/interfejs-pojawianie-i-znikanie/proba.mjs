// Dwa prawdziwe przejazdy klatka po klatce: kiedy który wskaźnik jest graczowi potrzebny, kiedy go widać i ile razy miga.
import { dziennik } from '../../warsztat/dziennik.mjs';
import { poziom } from '../../warsztat/poziom.mjs';
import { Widocznosc, potrzeby } from './kod.mjs';
const CO = ['burza', 'chwyt', 'bursztyn', 'seria'];
let Q = null; const dane = async () => Q || (Q = (async () => { const L = await poziom(), R = L.rzeczy.filter((r) => ['tower', 'wall', 'arch', 'column', 'rib'].includes(r.k)).sort((a, b) => a.s - b.s), W = []; for (const bot of [{}, { lag: .3, pump: false }]) { const D = await dziennik({ bot, wznow: true }), Sp = new Uint8Array(D.n); let j = 0; for (const e of D.ev) if (e.t === 'spur') for (let k = e.k; k < Math.min(D.n, e.k + 70); k++) Sp[k] = 1; const przed = new Float32Array(D.n).fill(99); for (let k = 0; k < D.n; k++) { while (j < R.length && R[j].s < D.s[k]) j++; if (j > 0 && D.s[k] < R[Math.max(0, j - 1)].s - 400) { j = 0; while (j < R.length && R[j].s < D.s[k]) j++; } for (let i = j; i < R.length && R[i].s < D.s[k] + 3 * D.v[k]; i++) { const bok = Math.abs(D.x[k] + (R[i].s - D.s[k]) * (k ? (D.x[k] - D.x[k - 1]) / Math.max(.01, D.s[k] - D.s[k - 1]) : 0) - R[i].x); if (bok < 9) { przed[k] = (R[i].s - D.s[k]) / D.v[k]; break; } } }
    // potrzeba liczona niezależnie od przepisu: burza bliżej niż 300 m; chwyt poniżej 50, przez 1,5 s po stracie i 2 s przed uderzeniem; bursztyn w czasie ostrogi; seria, dopóki trwa
    const N = CO.map(() => new Uint8Array(D.n)); let st = 99; for (let k = 1; k < D.n; k++) { st = D.grip[k] < D.grip[k - 1] - 2 ? 0 : st + D.dt; N[0][k] = D.gap[k] < 300 ? 1 : 0; N[1][k] = D.grip[k] < 50 || st < 1.5 || przed[k] < 2 ? 1 : 0; N[2][k] = Sp[k]; N[3][k] = D.chain[k] >= 2 ? 1 : 0; } W.push({ D, N, przed, Sp }); } return W; })());
const stale = (seria) => () => (k, q, j) => (j === 3 && !seria ? 0 : 1);
export const WAR = {
  'zwykła wersja (wszystko zawsze)': stale(true),
  'dziś w grze': stale(false),
  'dwie sekundy po każdej zmianie': () => { const t = [9, 9, 9, 9], p = [null, null, null, null]; return (k, { D }, j) => { const v = [Math.round(D.gap[k] / 10), Math.round(D.grip[k]), Math.round(D.fuel[k]), D.chain[k]][j]; t[j] = v !== p[j] ? 0 : t[j] + D.dt; p[j] = v; return t[j] < 2 ? 1 : 0; }; },
  przepis: () => { const W = CO.map(() => new Widocznosc(null)), f = potrzeby(); let ost = -1, P = null; return (k, { D, przed, Sp }, j) => { if (k !== ost) { ost = k; P = f({ gap: D.gap[k], grip: D.grip[k], fuel: D.fuel[k], ostroga: Sp[k], chain: D.chain[k] }, przed[k]); } return W[j].krok(P[CO[j]], D.dt); }; },
};
async function zmierz(f, pisz) { let ok = 0, trz = 0, nie = 0, zb = 0, idealnie = 0, wid = 0, wsz = 0, poj = 0, min = 0, czyste = 0, kl = 0, naj = 1e9; const poj4 = [0, 0, 0, 0], wid4 = [0, 0, 0, 0]; for (const q of await dane()) { const g = f(), pop = [0, 0, 0, 0], od = [0, 0, 0, 0]; min += q.D.n * q.D.dt / 60; for (let k = 1; k < q.D.n; k++) { let ile = 0; for (let j = 0; j < 4; j++) { const v = g(k, q, j) >= .5 ? 1 : 0; if (q.N[j][k]) { trz++; ok += v; } else { nie++; zb += v; } wid += v; wid4[j] += v; wsz++; ile += v; if (v && !pop[j]) { poj++; poj4[j]++; od[j] = k; } if (!v && pop[j]) naj = Math.min(naj, (k - od[j]) * q.D.dt); pop[j] = v; } kl++; if (!ile) czyste++; if (!q.N.some((n) => n[k])) idealnie++; } } if (pisz) console.log(CO.map((c, j) => `${c}: widać ${(wid4[j] / kl * 100).toFixed(0)}%, ${(poj4[j] / min).toFixed(1)}/min`).join('; ')); if (pisz) console.log('najwięcej możliwego czystego kadru', (idealnie / kl * 100).toFixed(1)); return [zb / nie * 100, ok / trz * 100, poj / min, czyste / kl * 100, naj > 1e8 ? null : naj]; }
export { zmierz };
export default {
  pytanie: 'Czy wskaźnik jest na ekranie zawsze wtedy, gdy trzeba, i nigdy wtedy, gdy nie trzeba?',
  miary: [{ n: 'chwile bez potrzeby, w których wskaźnik i tak widać', j: '%', cel: '<', prog: 20 }, { n: 'chwile potrzeby, w których wskaźnik widać', j: '%', cel: '>', prog: 97 }, { n: 'pojawienia wszystkich wskaźników na minutę', cel: '<', prog: 12 }, { n: 'część jazdy z zupełnie czystym kadrem', j: '%' }, { n: 'najkrótsze pojawienie', j: 's' }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, v]) => [k, () => zmierz(v)])),
};
