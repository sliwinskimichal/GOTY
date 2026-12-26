// Trasa: profile 1D wzdłuż drogi s (metry). Te same tablice trafiają do shadera terenu.
import { sat, lerp, sstep } from './math.js';
import { tileH, CELL } from './terrain.js';
export const S0 = -1024, DS = 8, CN = 2112;            // zakres: -1024 .. 15872 m
export const GATE = 14000, END = 14000;
export const ACTS = [
  { s: 0, n: 'I', name: 'Zew' },
  { s: 2400, n: 'II', name: 'Miasto bez imion' },
  { s: 5600, n: 'III', name: 'Bazaltowe kły' },
  { s: 8800, n: 'IV', name: 'Oko burzy' },
  { s: 11800, n: 'V', name: 'Wrota' },
];
export const actAt = (s) => { let i = 0; while (i < 4 && s >= ACTS[i + 1].s) i++; return i; };

function keys(k, s) { // gładka interpolacja klatek [s, wartość]
  if (s <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (s < k[i][0]) return lerp(k[i - 1][1], k[i][1], sstep(k[i - 1][0], k[i][0], s));
  return k[k.length - 1][1];
}
const AMP = [[-1024, 0.8], [-420, 0.7], [-150, 0.16], [230, 0.16], [520, 0.75], [2300, 0.8], [2600, 0.6], [5400, 0.72], [5900, 0.62], [8700, 0.66], [9200, 0.9], [10100, 0.8], [10250, 0.35], [10700, 0.35], [10900, 0.9], [11700, 0.8], [12100, 0.95], [13500, 0.8], [13850, 0.25], [14120, 0.1], [14300, 0.02], [15872, 0.02]];
const WID = [[-1024, 130], [2400, 125], [5500, 120], [5800, 88], [8500, 88], [8900, 120], [10100, 110], [10240, 60], [10720, 60], [10900, 115], [12800, 110], [13700, 80], [13960, 34], [14060, 34], [14400, 300], [15872, 300]];
const VAL = [[-1024, 20], [2400, 24], [5500, 26], [5900, 46], [8500, 46], [9000, 24], [11700, 24], [12200, 30], [13700, 40], [13900, 30], [14060, 10], [14300, 0], [15872, 0]];

export class Course {
  constructor(h, flats = []) {
    this.h = h; const n = CN; this.C = new Float32Array(n); this.A = new Float32Array(n); this.W = new Float32Array(n); this.V = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const s = S0 + i * DS, e = sstep(250, 900, s) * (1 - sstep(12900, 13700, s));
      this.C[i] = e * (125 * Math.sin(s / 1130) + 52 * Math.sin(s / 510 + 1.1));
      let a = keys(AMP, s);
      for (const f of flats) { const d = Math.abs(s - f[0]) / f[1]; if (d < 1) a *= 1 - (1 - f[2]) * (1 - sstep(0.35, 1, d)); }
      this.A[i] = a; this.W[i] = keys(WID, s); this.V[i] = keys(VAL, s);
    }
  }
  at(a, s) { const f = (s - S0) / DS, i = Math.max(0, Math.min(CN - 2, Math.floor(f))), t = sat(f - i); return a[i] + (a[i + 1] - a[i]) * t; }
  center(s) { return this.at(this.C, s); }
  tangent(s) { return Math.atan2(this.center(s + 12) - this.center(s - 12), 24); }
  // Wysokość gruntu w świecie (x, s).
  height(x, s) {
    const d = Math.max(0, Math.abs(x - this.center(s)) - this.at(this.W, s)) / 150;
    const v = d <= 0 ? 0 : d < 1 ? d * d * (3 - 2 * d) : 1;
    return tileH(this.h, x, s) * this.at(this.A, s) + v * this.at(this.V, s);
  }
  // Wygładzona wysokość pod ciężkim ciałem czerwia.
  body(x, s) { return (this.height(x, s) * 2 + this.height(x, s + 9) + this.height(x, s - 9) + this.height(x + 5, s) + this.height(x - 5, s)) / 6; }
  slope(x, s, dx, ds) { return (this.body(x + dx * 7, s + ds * 7) - this.body(x - dx * 7, s - ds * 7)) / 14; }
}
