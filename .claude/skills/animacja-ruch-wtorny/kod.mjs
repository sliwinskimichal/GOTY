// Wszystko, co luźne (sakwa, koniec rzemienia, latarnia, gogle na szyi), to punkt na smyczy w szarpanym wagonie: leci swobodnie, a smycz pilnuje tylko, żeby nie odleciał dalej niż na swoją długość.
import { nastaw, krok } from '../animacja-sprezyna-tlumiona/kod.mjs';
const { hypot, max, min, exp } = Math;
// L – długość smyczy do środka ciężaru [m]; opor – ile razy na sekundę gaśnie prędkość: 0,5 latarnia, 1,2 sakwa, 2,5 pas materiału; plat – normalna ciała, za którą nie wolno wejść (np. [0,0,−1] dla pleców)
export class Wisior { constructor(L, { opor = 1.2, plat = null } = {}) { Object.assign(this, { L, opor, plat, d: [0, -L, 0], v: [0, 0, 0] }); }
  // a – przyspieszenie zaczepu w jego własnym układzie [bok, góra, przód] m/s²; g – ciężar w tym układzie. Zwraca wektor od zaczepu do ciężaru
  krok(a, dt, g = [0, -9.81, 0]) { const { L, d, v, plat: p } = this, n = max(1, Math.ceil(min(dt, .1) * 240 - .01)), h = min(dt, .1) / n, f = exp(-this.opor * h); for (let q = 0; q < n; q++) { for (let i = 0; i < 3; i++) { v[i] = (v[i] + (g[i] - a[i]) * h) * f; d[i] += v[i] * h; }
      const l = hypot(d[0], d[1], d[2]); if (l > L) { const r = (d[0] * v[0] + d[1] * v[1] + d[2] * v[2]) / l; for (let i = 0; i < 3; i++) { const u = d[i] / l; if (r > 0) v[i] -= u * r; d[i] = u * L; } }
      if (p) { const s = d[0] * p[0] + d[1] * p[1] + d[2] * p[2]; if (s < 0) { const b = v[0] * p[0] + v[1] * p[1] + v[2] * p[2]; for (let i = 0; i < 3; i++) { d[i] -= p[i] * s; if (b < 0) v[i] -= p[i] * b * 1.25; } } } } return d; } }
// Mała rzecz przyklejona do ciała, która tylko drży (sprzączka, kolec, ucho): sprężyna z odbiciem. Zwraca wychylenie w metrach
export class Drzenie { constructor(czas = .12, odbicie = .35, ile = .012) { this.n = nastaw(czas, odbicie); this.ile = ile; this.s = { x: 0, v: 0 }; } krok(a, dt) { return krok(this.s, -max(-1, min(1, a / 40)) * this.ile, this.n, dt); } }
