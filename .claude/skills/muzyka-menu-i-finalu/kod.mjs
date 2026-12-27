// Mały dyrygent: skleja nuty z gotowych instrumentów i liczy dwa utwory z tego samego motywu: wejście (cicho, pętla bez szwu) i finał (pełna orkiestra).
import { SR, cl, mix, los } from '../dzwiek-klocki/kod.mjs';
import { ORKIESTRA, rola } from '../muzyka-instrumenty-ze-swiata/kod.mjs';
import { nuta } from '../muzyka-skala-i-nastroj/kod.mjs';
import { MOTYW, PRZEKSZTALCENIA as P } from '../muzyka-motyw-przewodni/kod.mjs';
import { rytm } from '../muzyka-beben-wschodni/kod.mjs';
import { takt, FIGURA } from '../muzyka-ostinato/kod.mjs';
import { Reka } from '../muzyka-ludzka-niedokladnosc/kod.mjs';
import { beben } from '../dzwiek-beben-blona/kod.mjs';
import { slyszalny } from '../dzwiek-bas-na-telefonie/kod.mjs';
import { struna } from '../dzwiek-struna-lina/kod.mjs';
import { kamien } from '../dzwiek-kamienny-flet/kod.mjs';
import { chor } from '../dzwiek-chor-samogloski/kod.mjs';
import { dzwon } from '../dzwiek-dzwon-niestrojny/kod.mjs';
import { wydma } from '../dzwiek-spiewajaca-wydma/kod.mjs';
import { poglos } from '../dzwiek-poglos-skaly/kod.mjs';
import { wyrownaj } from '../dzwiek-glosnosc-docelowa/kod.mjs';
export class Partytura { constructor(sek, o = {}) { this.n = Math.round(sek * SR); this.petla = !!o.petla; this.L = new Float32Array(this.n + (this.petla ? 0 : SR * 3)); this.R = new Float32Array(this.L.length); this.W = new Float32Array(this.L.length); this.pam = new Map(); }
  // dźwięk x od chwili t, głośność g, strona p (−1..1), udział pogłosu w; w pętli ogon wraca na początek
  graj(x, t, g = 1, p = 0, w = .3) { const a = Math.round(t * SR), N = this.L.length, l = g * Math.cos((p * .5 + 1) * Math.PI / 4), r = g * Math.sin((p * .5 + 1) * Math.PI / 4); for (let i = 0; i < x.length; i++) { let k = a + i; if (k >= N) { if (!this.petla) break; k %= N; } if (k < 0) k += N; this.L[k] += x[i] * l; this.R[k] += x[i] * r; this.W[k] += x[i] * g * w; } }
  z(klucz, f) { if (!this.pam.has(klucz)) this.pam.set(klucz, f()); return this.pam.get(klucz); }
  gotowe(lufs, rt = 2.4, jas = .42) { let W = this.W; const N = this.L.length; if (this.petla) { W = new Float32Array(N * 2); W.set(this.W); W.set(this.W, N); } const [a, b] = poglos(W, W, rt, jas), o = this.petla ? N : 0; for (let i = 0; i < N; i++) { this.L[i] += a[i + o] * .55; this.R[i] += b[i + o] * .55; } return wyrownaj(this.L, this.R, lufs, .84); } }
const T = 146.83, B4 = (bpm) => 60 / bpm;
export function menu() { const b = B4(52), sek = 16 * b, p = new Partytura(sek, { petla: true }); const dr = wydma(T / 2, sek, (t) => .35 + .3 * Math.sin(Math.PI * 2 * t / sek - 1.2), 5); p.graj(dr, 0, .5, 0, .2); let t = 1; for (const M of [MOTYW, P.odpowiedz(MOTYW)]) { for (const [s, d] of M) { p.graj(kamien(nuta('bayati', s, T * 4 / 2), d * b * 1.05, { at: .09, rel: .3 }), t * b, .5, .25, .8); t += d; } t += 2; } p.graj(struna(T, 2.6), 7.5 * b, .22, -.4, .6); p.graj(struna(T * 1.5, 2.6), 15.2 * b, .18, -.4, .6); return p.gotowe(-23, 3, .3); }
export function final() { const b = B4(104), p = new Partytura(16 * 4 * b * .5 + 4), R = los(8), r = new Reka(los(2)), D = { dum: slyszalny(beben(118, .5, { wyb: .2, sz: 1.1, sk: 2100, op: .1, poz: .22 }), 118, .7), tek: beben(118, .4, { wyb: .16, sz: 1.3, sk: 3400, op: .04, poz: .86 }), ka: beben(122, .3, { wyb: .12, sz: 1, sk: 3000, op: .03, poz: .8 }) }, S = ORKIESTRA.serce.graj(55); for (const u of rytm('saidi', 8, R)) { const q = r.nuta(); p.graj(D[u.co], u.t * b / 4 + q.ms / 1000, u.sila * .5 * q.sila, u.co === 'dum' ? 0 : .3, .25); } for (let k = 0; k < 8; k++) { p.graj(S, k * 4 * b, .8, 0, .15); for (const n of takt(FIGURA, k)) { const q = r.nuta(), f = nuta('bayati', n.stopien, T); p.graj(p.z('l' + n.stopien, () => struna(f, .7, { poz: .16 })), (k * 4 + n.q * .5) * b + q.ms / 1000, .3 * n.sila, -.45, .3); } }
  let t = 0; for (const [i, M] of [P.wolny(MOTYW), P.wolny(P.odpowiedz(MOTYW))].entries()) { t = i * 16; for (const [s, d] of M) { const f = nuta('bayati', s, T); p.graj(chor(f, d * b * 1.02, i ? ['o', 'a'] : ['u', 'o'], { ile: 5, at: .12, rel: .35 }), t * b, .42 + i * .16, .1, .6); if (i) p.graj(kamien(f * 4, d * b, {}), t * b, .22, .35, .6); t += d; } } p.graj(dzwon(T * 2, 6), 32 * b, .55, 0, .6); p.graj(S, 32 * b, .9, 0, .4); p.graj(chor(T, 3.4, ['o', 'a'], { ile: 5, at: .2, rel: 1.6 }), 32 * b, .5, 0, .7); return p.gotowe(-16, 3.2, .4); }
