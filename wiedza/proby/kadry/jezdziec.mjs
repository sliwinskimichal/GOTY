// Jeździec: postać z pola odległości, przodem w stronę -z, stopy w zerze, wysokość ok. 1,85 m.
import { nets, snap, shade } from '../../../sandworm/tools/rzezba/siatka.mjs';
import { sat, mix, ss, smin, smax, fbm, ell, box, cap, sph, tor } from '../../../sandworm/tools/rzezba/sdf.mjs';
import { zapisz } from './siatki.mjs';
const abs = Math.abs, hyp = Math.hypot;
const nogi = [[[-.10, .93, .07], [-.27, .53, -.24], [-.29, .13, -.16], [-.31, .05, -.36]], [[.10, .93, .07], [.28, .50, -.06], [.31, .13, .20], [.35, .05, .02]]];
const rece = [[[-.21, 1.45, .10], [-.37, 1.17, -.04], [-.20, 1.08, -.40]], [[.21, 1.45, .10], [.37, 1.19, -.06], [.20, 1.10, -.42]]];
export function jezdziec(x, y, z) {
  let d = 1e9; const f1 = fbm(x * 9, y * 5, z * 9, 3) * .02;
  for (const [h, k, a, p] of nogi) { let l = smin(cap(x, y, z, h, k, .115, .118), cap(x, y, z, k, a, .118, .058), .06); l -= .014 * Math.sin(y * 34 + x * 9) * ss(.18, .30, y) * ss(.85, .55, y); const but = smin(cap(x, y, z, [a[0], .28, a[2] - .01], a, .062, .056), cap(x, y, z, [a[0], .055, a[2] + .02], p, .052, .042), .04); d = Math.min(d, l, Math.max(but, -y)); }
  d = smin(d, cap(x, y, z, [0, .95, .08], [0, 1.18, .10], .150, .145), .05); d = smin(d, ell(x, y, z, 0, 1.33, .10, .195, .20, .135), .06); d = smin(d, cap(x, y, z, [-.17, 1.455, .10], [.17, 1.455, .10], .068), .06);
  for (const [s, e, h] of rece) { let r = smin(cap(x, y, z, s, e, .070, .058), cap(x, y, z, e, h, .062, .040), .03); r -= .008 * Math.sin(hyp(x - e[0], y - e[1], z - e[2]) * 60); d = smin(d, r, .03); d = Math.min(d, sph(x, y, z, h[0], h[1], h[2], .048)); }
  d = Math.min(d, abs(hyp(x / 1.08, (z - .09)) - .158) + abs(y - 1.0) * .0 - .012 + Math.max(0, abs(y - 1.0) - .035)); // pas
  // Opończa: od barków do bioder, z tyłu odwiewana, w fałdach
  if (y > .55 && y < 1.62) { const t = sat((1.53 - y) / .86), a = Math.atan2(x, z - .1), rx = mix(.115, .335, Math.pow(t, .55)), rz = mix(.115, .255, Math.pow(t, .6)), cz = .10 + .12 * t * t, q = hyp(x / rx, (z - cz) / rz) || 1e-6, fal = (.018 + .040 * t) * Math.sin(a * 9 + 2.2 * Math.sin(y * 5 + a) + t * 2) + .02 * t * Math.sin(a * 17 + y * 9); let c = abs((q - 1) * Math.min(rx, rz) * .85 - fal) - .017; const dol = .70 + .10 * Math.sin(a * 3 + .7) + .05 * Math.sin(a * 8) + .30 * ss(.2, -.25, z - .1); c = Math.max(c, dol - y, y - 1.56); d = Math.min(d, c * .8); }
  // Kaptur i zawój
  { let k = ell(x, y, z, 0, 1.735, .035, .128, .155, .150); k = smin(k, ell(x, y, z, 0, 1.61, .115, .165, .15, .135), .07); k -= .008 * Math.sin(y * 46 + x * 12 + z * 8); k = Math.max(k, -ell(x, y, z, 0, 1.70, -.16, .088, .105, .10)); d = Math.min(d, k); d = Math.min(d, tor(x, z - .07, y - 1.545, .118, .040) - .010 * Math.sin(Math.atan2(x, z) * 11 + y * 30)); }
  // Zwinięty koc, sakwa, tyczka z hakiem
  d = Math.min(d, cap(x, y, z, [-.23, 1.045, .285], [.23, 1.045, .285], .066) - .004 * Math.sin(x * 70)); d = Math.min(d, box(x, y, z, .235, .93, .13, .052, .085, .070, .02));
  { const A = [-.40, .62, .30], B = [.47, 2.02, .235]; let t = cap(x, y, z, A, B, .014); const u = x - .47, v = y - 2.02, w = z - .235; const kat = Math.atan2(v, u); if (kat > -1.2 && kat < 2.4) t = Math.min(t, hyp(hyp(u + .10, v - .02) - .105, w) - .014); d = Math.min(d, t); }
  return Math.max(d, -y) - f1 * .4;
}
const OP = 0, SP = 1, SK = 2, ME = 3, KA = 4; // opończa, spodnie, skóra, metal, kaptur
function czesc(x, y, z) {
  if (abs(x) > .02 && cap(x, y, z, [-.40, .62, .30], [.47, 2.02, .235], .014) < .006) return ME; if (x > .33 && y > 1.88) return ME; if (y > 1.56 && hyp(x, z - .05) < .24) return KA; if (y < .30) return SK; if (cap(x, y, z, [-.24, 1.045, .285], [.24, 1.045, .285], .066) < .012) return SK; if (x > .17 && y > .82 && y < 1.03 && z > .05 && z < .22 && x < .30) return SK; if (hyp(x, z + .41) < .28 && y < 1.2 && y > 1.0 && z < -.33) return SK; if (y < .98) { const a = Math.atan2(x, z - .1); return y > .70 + .10 * Math.sin(a * 3 + .7) + .30 * ss(.2, -.25, z - .1) - .06 && hyp(x, z - .15) > .19 ? OP : SP; } return OP;
}
const B = [[.66, .55, .40, .95, 0, .10], [.13, .105, .10, .95, 0, 0], [.22, .105, .05, .6, 0, 0], [.75, .55, .30, .35, 1, 0], [.60, .49, .36, .95, 0, 0]];
export function zrob(plik, h = .0115) { const lo = [-.55, -.02, -.55], hi = [.62, 2.2, .55], M = nets(jezdziec, lo, hi, h); snap(M, jezdziec, h); shade(M, jezdziec, h * 2.2, 0, czesc); const n = M.P.length / 3, C = new Float32Array(n * 6); for (let i = 0; i < n; i++) { const b = B[M.K[i]], x = M.P[i * 3], y = M.P[i * 3 + 1], z = M.P[i * 3 + 2], k = mix(.7, 1, M.A[i]) * (.86 + .5 * (fbm(x * 14, y * 14, z * 14, 3) + .5) * .5 + .1) * mix(1.0, .72, ss(.25, 0, y)); for (let c = 0; c < 3; c++) C[i * 6 + c] = Math.min(.95, b[c] * k); C[i * 6 + 3] = b[3]; C[i * 6 + 4] = b[4]; C[i * 6 + 5] = b[5]; } console.log('jeździec', M.T.length / 3); return zapisz(plik, { P: M.P, N: M.N, C, T: M.T }); }
if (process.argv[1] && process.argv[1].endsWith('jezdziec.mjs')) zrob(process.argv[2]);
