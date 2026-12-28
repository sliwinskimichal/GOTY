// Gdzie na ekranie leży pasek z lekcją i słowa ratunku: ten sam pas co komunikaty, ale nigdy na mnożniku ani na miejscu przejazdu. Prawdziwy interfejs i prawdziwa trasa, cztery ekrany.
import { lab } from '../../../../.claude/warsztat/lab.mjs';
import { W, H } from '../../../../.claude/skills/samouczek-bez-slow/kod.mjs';
import { strona } from '../interfejs/proba.mjs';
// M: miejsca() z interfejs-uklad-poziomy. Pion: na środku pod serią, na niskim telefonie mniejszy, żeby nie zszedł na horyzont. Poziom: przy lewej krawędzi, bo środek należy do przeszkody
export const miejscePaska = (M) => { const y = M.gora.seria + 8, pion = M.h > M.w, k = pion ? Math.max(.6, Math.min(1, (M.h * .34 - y) / H)) : 1; return { x: pion ? (M.w - W * k) / 2 : M.x0, y, k }; };
export const EKRANY = [['pion 412×915', [412, 915], {}], ['pion 360×640', [360, 640], {}], ['poziom 852×393', [852, 393], { wciecia: { left: 59, right: 59, bottom: 21 } }], ['poziom 667×375', [667, 375], {}]];
// udział chwil z lekcją, w których prostokąt paska zasłania mnożnik i serię, miejsce przejazdu (szerokość ciała czerwia) albo wchodzi pod kciuk
export async function zaslanianie() {
  await (await lab.strona(64, 64)).context().close(); const w = {};
  for (const [n, q] of await Promise.all(EKRANY.map(async ([n, r, o]) => { const p = await strona(r, o), d = await p.evaluate(async () => {
    const { przejazd } = await import('/wiedza/proby/pary/interfejs/gra.mjs'), { Hud } = await import('/wiedza/proby/pary/interfejs/hud.mjs'), { zaslania } = await import('/.claude/skills/interfejs-strefa-kciuka/kod.mjs'), { M } = new Hud(document.getElementById('hud'), { uz: {}, teksty: [] }), w = innerWidth, h = innerHeight, L = [], lw = zaslania(w, h, 'lewa', 118, h - 118), pw = zaslania(w, h, 'prawa', w - 78, h - 82);
    let i = 0; for (const m of przejazd({ bot: { lag: .3, pump: false }, ile: 45 })) { if (m.s > 1830) break; const e = [[1400, 276], [1805, 327]].find(([s, d]) => m.s > s - d && m.s < s); if (!e || i++ % 5) continue; const r = m.rzeczy.find((q) => q.s === e[0]), a = m.rzut(m.x - 5, r.y - 6, r.s), b = m.rzut(m.x + 5, r.y + 5, r.s); L.push([Math.min(a.x, b.x), b.y, Math.max(a.x, b.x), a.y]); }
    const kc = []; for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) if (lw(x, y) || pw(x, y)) kc.push([x, y]); return { M: { gora: M.gora, x0: M.x0, x1: M.x1, w: M.w, h: M.h }, L, kc }; }); await p.context().close(); return [n, d]; }))) {
    const M = q.M, na = (a, b) => Math.min(a[2], b[2]) > Math.max(a[0], b[0]) && Math.min(a[3], b[3]) > Math.max(a[1], b[1]), licz = ({ x, y, k }) => { const r = [x, y, x + W * k, y + H * k], seria = [M.w / 2 - 70, M.gora.paski, M.w / 2 + 70, M.gora.seria]; return { mnoznik: na(r, seria) ? 100 : 0, przejazd: q.L.filter((z) => na(r, z)).length / q.L.length * 100, kciuk: q.kc.some(([a, b]) => a > r[0] && a < r[2] && b > r[1] && b < r[3]) ? 100 : 0 }; };
    w[n] = { wprost: licz({ x: (M.w - W) / 2, y: M.gora.paski + 10, k: 1 }), podSeria: licz({ x: (M.w - W) / 2, y: M.gora.seria + 8, k: 1 }), regula: licz(miejscePaska(M)), gdzie: miejscePaska(M) }; }
  return w;
}
