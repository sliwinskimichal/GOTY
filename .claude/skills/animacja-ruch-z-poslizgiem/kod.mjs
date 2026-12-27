// Stopy nie jeżdżą po ziemi: faza kroku idzie z przebytej drogi, długość kroku z prędkości i długości nóg, a stopa w podporze jest przybita do miejsca, w którym stanęła.
const { sqrt, floor, sin, cos, PI, max, min, hypot } = Math;
// para kroków [m] z prędkości i wysokości biodra h (Alexander 1976: v = 0,25·√g·λ^1,67·h^−1,17, zależność wspólna dla ludzi, zwierząt i dinozaurów)
export const paraKrokow = (v, h = .92) => (max(v, .15) * h ** 1.17 / (.25 * sqrt(9.81))) ** (1 / 1.67);
export const krokiNaMinute = (v, h = .92) => 120 * v / paraKrokow(v, h);
// jaką część pary kroków stopa stoi: ok. 0,64 w spacerze i 0,37 w biegu; między 1,9 a 2,3 m/s spacer przechodzi w bieg i pojawia się chwila lotu
export const podpora = (v, h = .92) => { const n = v / sqrt(9.81 * h), q = max(0, min(1, (n - .62) / .14)), u = q * q * (3 - 2 * q); return (.69 - .11 * n) * (1 - u) + max(.28, .50 - .12 * n) * u; };
// Chód po dowolnej ścieżce. krok(x, z, kierunek rad, v, dt, wysokosc(x,z)) → { faza, biodra: obniżenie i wahanie [m], stopy: [{p:[x,y,z], stoi, k 0…1 w przenoszeniu}] }
export class Chod { constructor(h = .92, rozstaw = .10) { this.h = h; this.r = rozstaw; this.f = 0; this.s = [null, null]; this.v = 0; }
  krok(x, z, kat, v, dt, wys = () => 0) { const { h, r } = this, L = paraKrokow(v, h), b = podpora(v, h), pr = [sin(kat), cos(kat)], bok = [cos(kat), -sin(kat)]; if (v > .05) this.f += v * dt / L; const o = []; for (let i = 0; i < 2; i++) { const g = this.f + i * .5, k = g - floor(g), st = i ? 1 : -1, cel = (d) => { const p = [x + bok[0] * r * st + pr[0] * d, 0, z + bok[1] * r * st + pr[1] * d]; p[1] = wys(p[0], p[2]); return p; }; let s = this.s[i];
      if (!s) { s = this.s[i] = { p: cel(k < b ? L * b / 2 - k * L : 0), od: null, stoi: true }; }
      if (k < b || v <= .05) { if (!s.stoi) { s.stoi = true; s.p = s.do || s.p; s.p[1] = wys(s.p[0], s.p[2]); } o.push({ p: s.p.slice(), stoi: true, k: 0 }); } else { if (s.stoi) { s.stoi = false; s.od = s.p.slice(); } const q = (k - b) / (1 - b), e = q * q * (3 - 2 * q); s.do = cel(L * b / 2 + v * (1 - q) * (1 - b) * L / max(v, .15)); const p = s.od.map((a, c) => a + (s.do[c] - a) * e); p[1] += (.05 + .06 * min(1, v / 3)) * sin(PI * q) ** 1.2 * h / .92; s.p = p; o.push({ p: p.slice(), stoi: false, k: q }); } }
    return { faza: this.f, para: L, podpora: b, biodra: [-(.018 + .02 * min(1, v / 3)) * (1 + cos(4 * PI * this.f)) * h / .92, .02 * sin(2 * PI * this.f)], stopy: o }; } }
