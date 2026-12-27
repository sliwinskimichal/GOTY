// Dźwięki z tonem (uderzenia, kamienie, liny, znajdźki) dostają wysokość z tej samej skali co muzyka.
export const SKALE = { bayati: [0, 150, 300, 500, 700, 800, 1000], hidzaz: [0, 100, 400, 500, 700, 800, 1000], pentatonika: [0, 300, 500, 700, 1000] }; // centy od toniki
export function dostroj(f, tonika = 146.83, skala = SKALE.bayati) { const c = 1200 * Math.log2(f / tonika), o = Math.floor(c / 1200), r = c - o * 1200; let b = 1200, w = 0; for (const s of [...skala, 1200]) if (Math.abs(r - s) < b) { b = Math.abs(r - s); w = s; } return tonika * Math.pow(2, (o * 1200 + w) / 1200); }
// najbezpieczniejsze stopnie do częstych efektów: tonika, kwarta, kwinta, oktawa
export const OPORY = [0, 500, 700];
