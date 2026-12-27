// Przyciszanie: ważny dźwięk odsuwa resztę, ale nie głębiej niż dno.
import { SR, cl } from '../dzwiek-klocki/kod.mjs';
export function obwiednia(L, R, at = .01, rel = .35) { const e = new Float32Array(L.length); let v = 0; const a = Math.exp(-1 / SR / at), r = Math.exp(-1 / SR / rel); for (let i = 0; i < e.length; i++) { const x = Math.max(Math.abs(L[i]), Math.abs(R[i])); v = x > v ? x + (v - x) * a : x + (v - x) * r; e[i] = v; } return e; }
// L,R – to, co ma ustąpić; e – obwiednia ważniejszego dźwięku; dno w dB
export function przycisz(L, R, e, o = {}) { const dno = Math.pow(10, (o.dno ?? -9) / 20), pr = o.prog ?? .06, st = o.stos ?? 5; for (let i = 0; i < L.length; i++) { const x = e[i] / pr, g = x > 1 ? Math.max(dno, Math.pow(x, 1 / st - 1)) : 1; L[i] *= g; R[i] *= g; } }
