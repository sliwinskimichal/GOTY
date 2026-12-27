import { Oddech, objetosc } from './kod.mjs';
import { przejazd } from '../../warsztat/przejazd.mjs';
const DT = 1 / 60, R = 4.6;
// Wariant: funkcja (t, d) → {bok: o ile wystaje bok (m), os: o ile unosi się oś ciała (m), grzbiet: o ile unosi się miejsce jeźdźca (m)}
export const WAR = {
  dzis: () => { const f = (d, t) => .12 * Math.sin(d * .09 - t * 1.3); return { okres: 2 * Math.PI / 1.3, stan: (t) => ({ bok: (d) => 0, os: (d) => f(d, t), grzbiet: (d) => f(d, t) }) }; },
  rowno: () => ({ okres: 9, stan: (t) => { const q = .5 - .5 * Math.cos(t * 2 * Math.PI / 9), w = R * .045 * q; return { bok: () => w, os: () => w, grzbiet: () => 2 * w }; } }),
  przepis: () => { const o = new Oddech(); let T = 0; return { okres: 9, stan: (t) => { while (T < t - 1e-9) { o.krok(DT); T += DT; } const f = o.f; return { bok: (d) => { const p = o.f; o.f = f; const w = o.wypchniecie(d, Math.PI / 2); o.f = p; return w; }, os: (d) => o.wypchniecie(d, Math.PI), grzbiet: (d) => o.wypchniecie(d, Math.PI) + o.wypchniecie(d, 0) }; } }; },
};
// Ekran tytułowy: kamera 10,6 m przed jeźdźcem, pole 1,02 rad, bok ciała w tle 14 m dalej. 1 m to tyle pikseli CSS:
const PX = 915 / 2 / Math.tan(1.02 / 2) / 14;
export async function ocen(w) { const W = WAR[w](), B = [], O = [], G = []; for (let i = 0; i < 27 * 60; i++) { const s = W.stan(i * DT); B.push(s.bok(40)); O.push(s.os(40)); G.push(s.grzbiet(15)); } const roz = (a) => Math.max(...a) - Math.min(...a), od = B.slice(540, 1080), g = od.indexOf(Math.max(...od)), m = od.indexOf(Math.min(...od)); let wd = 0, wy = 0; for (let i = 1; i < 540; i++) { const q = od[i] - od[i - 1]; if (q > 1e-5) wd++; else if (q < -1e-5) wy++; }
  let as = 0; for (let i = 2; i < G.length; i++) as = Math.max(as, Math.abs(G[i] - 2 * G[i - 1] + G[i - 2]) / DT / DT);
  // przejazd: ile oddechów na minutę w spokoju i po ostrodze
  let tempo = 0; if (w === 'przepis') { const r = await przejazd({ od: 14, ile: 50 }), o = new Oddech(); let mn = 99, mx = 0; const sp = r.ev.filter((e) => e[1] === 'spur').map((e) => e[0]); for (let i = 0; i < r.n; i++) { o.krok(DT, { v: r.k[i * 9 + 3], ostroga: sp.some((s) => i >= s && i < s + 90) ? 1 : 0 }); mn = Math.min(mn, o.okres); mx = Math.max(mx, o.okres); } tempo = mx / mn; } else tempo = 1;
  return [roz(B) * PX, roz(O) * 100, wd && wy ? wy / wd : 0, as, tempo]; }
export default { pytanie: 'Czy w bezruchu widać, że olbrzym oddycha, a nie że unosi się na wodzie?', miary: [{ n: 'boki rozchodzą się na ekranie tytułowym', j: 'px CSS', cel: '>', prog: 4 }, { n: 'brzuch odrywa się od piasku', j: 'cm', cel: '<', prog: 4 }, { n: 'wydech dłuższy od wdechu', j: '×', cel: '>', prog: 1.2 }, { n: 'najsilniejsze szarpnięcie pod jeźdźcem', j: 'm/s²', cel: '<', prog: .5 }, { n: 'oddech przyspiesza przy wysiłku', j: '×', cel: '>', prog: 1.3 }], warianty: { 'cała oś faluje (dziś)': () => ocen('dzis'), 'całe ciało puchnie sinusem': () => ocen('rowno'), 'przepis': () => ocen('przepis') } };
export { objetosc };
