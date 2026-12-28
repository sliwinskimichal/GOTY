// Nowa rzecz dostaje ciszę: przed nią i zaraz po niej nic innego nie prosi o uwagę. Czasy w sekundach jazdy nowicjusza, nie w metrach.
export const CISZA = { przed: 5, po: 2 };
// co jeszcze dzieje się obok: różne rzeczy w oknie wokół t. lista: [{ t, co }]
export const obok = (lista, t, co, o = CISZA) => [...new Set(lista.filter((q) => q.co !== co && q.t > t - o.przed && q.t < t + o.po).map((q) => q.co))];
const ile = (lista, t, co, o) => lista.reduce((n, q) => n + (q.co !== co && q.t > t - o.przed && q.t < t + o.po ? 1 : 0), 0);
// Szuka dla każdej lekcji { co, t } najbliższej wolnej chwili, nie dalej niż naj sekund. Kolejność lekcji zostaje. droga – ile rzeczy wolno zabrać z trasy zamiast przesuwać lekcję o sekundę. Gdy wolnej chwili nie ma, mówi, co stamtąd zabrać.
// → [{ co, t, byla, usun: [co…] }]
export function rozsun(lekcje, reszta, { przed = CISZA.przed, po = CISZA.po, naj = 12, krok = .25, droga = 1, odstep = przed + po } = {}) {
  const o = { przed, po }, w = []; let ost = -1e9;
  for (const l of [...lekcje].sort((a, b) => a.t - b.t)) {
    let best = null; for (let d = 0; d <= naj; d += krok) for (const z of d ? [1, -1] : [1]) { const t = l.t + z * d; if (t < ost + odstep || t < przed / 2) continue; const n = ile(reszta, t, l.co, o) + d * droga; if (!best || n < best.n - 1e-9) best = { t, n }; }
    const t = best ? best.t : ost + odstep; w.push({ co: l.co, t, byla: l.t, usun: obok(reszta, t, l.co, o) }); ost = t;
  }
  return w;
}
