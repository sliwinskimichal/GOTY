// Ręka, która trzyma punkt mimo ruchu ciała: bark sięga za dłonią, łokieć nigdy nie strzela do prosta i nie przeskakuje na drugą stronę.
const { hypot, sqrt, min, max, exp } = Math, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dod = (a, b, t = 1) => [a[0] + b[0] * t, a[1] + b[1] * t, a[2] + b[2] * t], il = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], je = (v) => { const l = hypot(...v) || 1; return v.map((x) => x / l); };
// zwykłe dwie kości: środek stawu między a i c, zgięty w stronę bieguna
export function dwieKosci(a, c, l1, l2, biegun) { const v = sub(c, a), d = min(max(hypot(...v), abs(l1 - l2) + 1e-4), l1 + l2 - 1e-5), w = je(v), x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = sqrt(max(l1 * l1 - x * x, 0)), b = je(dod(biegun, w, -il(biegun, w))); return dod(dod(a, w, x), b, h); }
const abs = Math.abs;
// odległość barku od dłoni, która zbliża się do pełnej długości łagodnie, zamiast w nią uderzać; m – od ilu metrów przed końcem zaczyna mięknąć
export const miekko = (d, L, m = .05) => { const s = L - m; return d <= s ? d : s + m * (1 - exp(-(d - s) / m)); };
// Stan jednej ręki między klatkami. l1, l2 – długości ramienia i przedramienia, s: −1 lewa, 1 prawa
export class Reka { constructor(l1, l2, s) { Object.assign(this, { l1, l2, s, bieg: null, w: [0, 0, 0] }); }
  // bark, cel: punkty w metrach; przod, gora, bok: osie klatki piersiowej; dt w sekundach. Zwraca {bark, lokiec, nadg, brak}; brak – ile metrów musi oddać reszta ciała
  krok(bark, cel, [bok, gora, przod], dt) { const L = this.l1 + this.l2, v0 = sub(cel, bark), d0 = hypot(...v0), kr = je(v0);
    // bark (łopatka) rusza się razem z dłonią: do 7 cm w przód i w górę, zanim ręka się wyprostuje
    const c = max(0, min(1, (d0 / L - .72) / .33)), gor = max(0, il(kr, gora)), cw = dod(dod([0, 0, 0], kr, .07 * c), gora, .045 * gor), k = 1 - exp(-dt * 14); this.w = dod(this.w, sub(cw, this.w), k); const b = dod(bark, this.w);
    const v = sub(cel, b), d = hypot(...v), dm = miekko(d, L), n = dod(b, je(v), dm), brak = d - dm;
    // łokieć: na zewnątrz i w dół, tym wyżej, im wyżej dłoń; kierunek zmienia się najwyżej o tyle, ile zdąży mięsień
    const wy = il(kr, gora), cl = je(dod(dod(bok.map((q) => q * this.s * (.75 + .5 * max(0, wy))), gora, -.85 + .9 * max(0, wy)), przod, -.25)), w = je(v), rz = je(dod(cl, w, -il(cl, w))); if (!this.bieg) this.bieg = rz; const st = je(dod(this.bieg, w, -il(this.bieg, w))), g = je(dod(st, sub(rz, st), 1 - exp(-dt * 9))); this.bieg = g;
    return { bark: b, lokiec: dwieKosci(b, n, this.l1, this.l2, g), nadg: n, brak }; } }
