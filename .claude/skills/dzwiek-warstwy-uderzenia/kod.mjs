// Duże uderzenie z czterech osobnych warstw: dół, ciało, trzask, ogon. Każda ma własne ziarno, więc kombinacje się nie powtarzają.
import { SR, TAU, nowy, los, Szum, F } from '../dzwiek-klocki/kod.mjs';
export function uderzenie({ moc = 1, z = 1, kamien = .6, sek = 1.8 } = {}) {
  const o = nowy(sek), R = los(z * 7919), S = new Szum(z * 31 + 7), A = new F(), B = new F(), C = new F(), f0 = 46 + 16 * R(), c0 = 260 + 240 * R(), dl = .5 + .5 * moc; A.set(c0, .8); B.set(3100 + 1500 * R(), .9); C.set(520, .6); let p = 0;
  const mod = Array.from({ length: 6 }, () => [420 * Math.pow(2, R() * 2.6), .02 + .05 * R(), .5 + R(), R() * 6]); // drgania pękającego kamienia
  for (let i = 0; i < o.length; i++) { const t = i / SR, n = S.b_(), r = S.roz(); p += TAU * f0 * (1 + 1.3 * Math.exp(-t / .035)) / SR;
    let s = Math.sin(p) * Math.exp(-t / (.16 * dl)) * .75; s += Math.tanh(Math.sin(p) * 3) * Math.exp(-t / (.07 * dl)) * .22;                      // dół z harmonicznymi na telefon
    s += A.bp(r) * 6.5 * Math.exp(-t / (.075 * dl)) * Math.min(1, t * 400);                                                                        // ciało
    s += B.bp(n) * 4.4 * (Math.exp(-t / .009) + .35 * Math.exp(-Math.abs(t - .027) / .007) + .06 * Math.exp(-t / .12)); for (const [f, d, a, q] of mod) s += kamien * a * .20 * Math.sin(TAU * f * t + q) * Math.exp(-t / d); // trzask
    s += C.lp(r) * .95 * Math.min(1, t * 12) * Math.exp(-t / (.42 * dl)); if (R() < 46 * Math.exp(-t / .5) / SR * 8) mod[Math.floor(R() * 6)][3] = R() * 6; // ogon
    o[i] = Math.tanh(s * (.7 + .5 * moc)) * Math.min(1, (o.length - i) / 2000); } return o; }
