// Melodia z oddechem: frazy 1,8–4 s, między nimi cisza, ozdobniki na początku długich nut, koniec na spokojnym stopniu.
import { MOTYW, PRZEKSZTALCENIA as P } from '../muzyka-motyw-przewodni/kod.mjs';
import { SKALE } from '../muzyka-skala-i-nastroj/kod.mjs';
const spokoj = (sk, s) => { const N = SKALE[sk].napiecie; return N[((s % N.length) + N.length) % N.length]; };
// zwraca nuty {t, d, stopien, ozdoba?} w ćwierćnutach
export function melodia(uderzen, los, skala = 'bayati') { const W = []; let t = 0, k = 0; while (t < uderzen - 3) { let M = k % 3 === 0 ? MOTYW : k % 3 === 1 ? P.odpowiedz(MOTYW) : P.wyzej(MOTYW, los() < .5 ? 1 : 2); if (k % 4 === 3) M = P.ozdobiony(M); if (los() < .3) M = M.slice(0, 4); const L = M.length - 1; let e = M[L][0]; if (spokoj(skala, e) > .2) e = [e - 1, e + 1, e - 2].sort((a, b) => spokoj(skala, a) - spokoj(skala, b))[0]; const u = t; for (const [i, [s, d]] of M.entries()) { W.push({ t, d: i === L ? d * .8 : d * .96, stopien: i === L ? e : s, ozdoba: d >= 1 && los() < .4 ? [s + 1, .11] : null, wibrato: d >= 1 }); t += d; } const dl = t - u; t = Math.ceil((t + dl * (.35 + .3 * los())) / 2) * 2; k++; } return W; }
