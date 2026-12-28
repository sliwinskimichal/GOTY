// Prawdziwe zderzenia botów z błędami i ostatnia chwila ratunku dla każdego z nich, a obok czysty przejazd, w którym każde ostrzeżenie jest tylko hałasem.
import fs from 'node:fs';
import path from 'node:path';
import { reakcja, czysty } from '../../warsztat/sceny/reakcja.mjs';
import { ekran, OPIS } from '../../warsztat/sceny/ekran.mjs';
import { rzutnia, TRASA } from '../../warsztat/sceny/hud.mjs';
import { poziom } from '../../warsztat/poziom.mjs';
import { tor, Ostrzezenie, znak, ODRUCH } from './kod.mjs';
const CO = { fang: 'omin', slab: 'nurkuj', ridge: 'skocz' }, R = 4;
// równanie skrętu przepisane z gry: ster → kąt → droga
const krokGry = (C) => (q, dt) => { for (let i = 0; i < 3; i++) { const d = dt / 3, k = (l) => 1 - Math.exp(-l * d); q.st += (q.ster - q.st) * k(10); const tg = C.styczna(q.s + 18) + q.st * .62; q.psiV += ((tg - q.psi) * (q.air ? 2.2 : 5) - q.psiV) * k(8); q.psi += q.psiV * d; q.s += q.v * Math.cos(q.psi) * d; q.x += q.v * Math.sin(q.psi) * d; } };
let D = null; const dane = async () => D || (D = await (async () => { const W = await reakcja(), C = await czysty(), G = C.G.map((g) => ({ ...g, r: g.r + (g.k === 'fang' ? R : 0), co: CO[g.k] })); return { W, C, G }; })());
const robi = (h) => (h.diving ? 'nurkuj' : h.air ? 'skocz' : null), wPasie = (h, g, u) => Math.abs(h.x - g.x) < g.r + u;
export const WAR = {
  'zwykła wersja': () => (h, G) => G.filter((g) => g.s > h.s && g.s - h.s < 60 && wPasie(h, g, 6)).slice(0, 2),
    'stała odległość 200 m': () => (h, G) => G.filter((g) => g.s > h.s && g.s - h.s < 200 && wPasie(h, g, 6)).slice(0, 2),
  'dwie sekundy przed, na wprost': () => (h, G) => G.filter((g) => g.s > h.s && (g.s - h.s) / h.v < 2 && wPasie(h, g, 3)).slice(0, 2),
  przepis: (C) => { const o = new Ostrzezenie(), k = krokGry(C); return (h, G) => o.krok(tor(h, k), G, robi(h), 1 / 30).map((w) => w.rzecz); },
};
async function zmierz(f) { const { W, C, G } = await dane(); let ok = 0; for (const w of W) { const o = f(C), cel = w.rzecz, T = w.H[w.H.length - 1].t; let od = 0; for (const h of w.H) { const r = o(h, G); if (!od && T - h.t < 5 && r.some((q) => Math.abs(q.s - cel.s) < 1 && q.k === cel.k)) od = T - h.t; } if (od >= w.trzeba + ODRUCH) ok++; }
  const o = f(C); let n = 0, b = [], cz = 0; const t0 = performance.now(); for (const h of C.H) { const r = o(h, G); n += r.filter((q) => !b.includes(q)).length; if (r.length) cz++; b = r; } const ms = (performance.now() - t0) / C.H.length; return [100 - ok / W.length * 100, n / (C.H.length / 30) * 60, cz / C.H.length * 100, ms * 1000]; }
export default {
  pytanie: 'Czy gracz dowiaduje się o przeszkodzie na czas, i czy ostrzeżenia nie krzyczą bez powodu?',
  miary: [{ n: 'zderzenia bez ostrzeżenia albo z ostrzeżeniem za późnym', j: '%', cel: '<', prog: 10 }, { n: 'ostrzeżenia na minutę w czystym przejeździe', cel: '<', prog: 6 }, { n: 'część czystego przejazdu z ostrzeżeniem na ekranie', j: '%', cel: '<', prog: 12 }, { n: 'koszt jednego sprawdzenia', j: 'µs' }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, f]) => [k, () => zmierz(f)])),
  async obraz(lab) { const { G } = await dane(), P = await poziom(), L = []; for (const n of TRASA) { const o = OPIS[n], q = rzutnia(n), W = G.map((g) => { const x = g.co === 'omin' ? g.x : P.trasa(g.s); return { g, ...q(x, P.wysokosc(x, g.s) + 7, g.s), za: (g.s - o.s) / o.v }; }).filter((w) => w.z > 0 && w.za > .3 && w.za < 3.4 && w.x > 40 && w.x < 372 && w.y > 200 && w.y < 640).slice(0, 2); if (!W.length || L.length === 4) continue; const p = await ekran({ obraz: n, html: `<svg style="position:absolute;inset:0" width=412 height=915>${W.map((w) => znak(w.x, w.y, 34, w.g.co, w.za, w.g.x < P.trasa(w.g.s) ? 1 : -1)).join('')}</svg>` }), f = path.join(lab.tmp, n + '.png'); fs.writeFileSync(f, await p.screenshot({ clip: { x: 0, y: 150, width: 412, height: 520 } })); await p.context().close(); L.push({ plik: f, podpis: W.map((w) => `${{ omin: 'omiń', skocz: 'skocz', nurkuj: 'nurkuj' }[w.g.co]} ${w.za.toFixed(1)} s`).join(', ') }); } return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L, { szer: 300, kol: 4 }); },
};
