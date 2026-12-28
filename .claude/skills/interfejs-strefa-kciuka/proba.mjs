// Geometria dłoni na dziesięciu kadrach z trasy: co leży pod kciukami w czasie jazdy. Prawy kciuk rozkłada czas jak w prawdziwym przejeździe (84% nurkowanie), lewy trzyma pływającą gałkę.
import fs from 'node:fs';
import path from 'node:path';
import { ekran, OPIS } from '../../warsztat/sceny/ekran.mjs';
import { TRASA, rzutnia } from '../../warsztat/sceny/hud.mjs';
import { poziom } from '../../warsztat/poziom.mjs';
import { zaslania, rozloz, luk, MM } from './kod.mjs';
const w = 412, h = 915, los = (z) => () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pros = (x, y, W, H) => { const P = []; for (let j = .1; j < 1; j += .2) for (let i = .02; i < 1; i += .06) P.push([x + W * i, y + H * j]); return P; }, obrecz = (b, r, a = 0, c = Math.PI * 2) => Array.from({ length: 40 }, (_, i) => [b.x + Math.cos(a + (c - a) * i / 40) * r, b.y + Math.sin(a + (c - a) * i / 40) * r]);
const PAD = [{ id: 'nurkuj', x: 326, y: 836, r: 36 }, { id: 'ostroga', x: 252, y: 790, r: 36 }, { id: 'spojrz', x: 372, y: 768, r: 28 }], DZ = [{ id: 'nurkuj', x: 334, y: 831, r: 58 }, { id: 'ostroga', x: 256, y: 745, r: 44 }, { id: 'spojrz', x: 364, y: 725, r: 24 }], PR = rozloz(w, h, [{ id: 'nurkuj', r: 58 }, { id: 'ostroga', r: 44 }, { id: 'spojrz', r: 29 }]), LU = luk(PR[1], w, h);
// dane: nazwa → punkty na ekranie; gałka: środek i rozrzut miejsca, w którym leży lewy kciuk
export const WAR = {
  'zwykła wersja': { prz: PAD, galka: [90, 770, 6, 6], dane: { chwyt: pros(116, 862, 180, 12), burza: pros(116, 832, 90, 24), bursztyn: obrecz(PAD[1], 40) } },
  'dziś w grze': { prz: DZ, galka: [105, 745, 22, 28], dane: { chwyt: pros(18, 142, 162, 9), burza: pros(18, 84, 80, 40), bursztyn: pros(214, 142, 112, 9) } },
  przepis: { prz: PR, galka: [105, 770, 20, 24], dane: { chwyt: pros(18, 60, 170, 10), burza: pros(18, 24, 80, 20), bursztyn: obrecz(LU, LU.r, LU.od, LU.do) } },
};
export async function zmierz(U) { const P = await poziom(), R = los(7), G = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.283185 * R()), n = 240, D = Object.fromEntries(Object.keys(U.dane).map((k) => [k, 0])), J = []; let bur = 0, bn = 0, sw = 0; const srodek = Object.fromEntries(U.prz.map((b) => [b.id, b]));
  // ważne miejsca kadru: jeździec, trasa od 0,4 do 3 s przed głową i przeszkody w tym samym czasie
  const W = TRASA.map((k) => { const o = OPIS[k], q = rzutnia(k), Z = [], j = o.jezdziec; for (let y = j[1]; y < j[3]; y += 8) for (let x = j[0]; x < j[2]; x += 8) Z.push([x, y]); for (let t = .4; t <= 3; t += .1) { const s = o.s + o.v * t, x = P.trasa(s); for (const u of [-9, -4.5, 0, 4.5, 9]) { const a = q(x + u, P.wysokosc(x + u, s), s); if (a.x > 0 && a.x < w && a.y > 0 && a.y < h) Z.push([a.x, a.y]); } } return Z; });
  for (let i = 0; i < n; i++) { const r = R(), id = r < .84 ? 'nurkuj' : r < .95 ? 'ostroga' : 'spojrz', b = srodek[id], pr = zaslania(w, h, 'prawa', b.x + G() * 14, b.y + G() * 14), le = zaslania(w, h, 'lewa', U.galka[0] + G() * U.galka[2], U.galka[1] + G() * U.galka[3]), z = (p) => pr(...p) || le(...p); for (const [k, p] of Object.entries(U.dane)) { const v = p.filter(z).length / p.length * 100; D[k] += v / n; if (k === 'bursztyn' && id === 'ostroga') { bur += v; bn++; } } const Z = W[i % W.length]; J.push(Z.filter(z).length / Z.length * 100); }
  const [a, b] = [srodek.nurkuj, srodek.ostroga]; sw = Math.hypot(a.x - b.x, a.y - b.y) * MM; J.sort((x, y) => x - y); return [Object.values(D).reduce((x, y) => x + y) / 3, bur / bn, J[Math.floor(n * .95)], sw]; }
export default {
  pytanie: 'Czego nie widać spod kciuków, gdy gra się dwiema rękami w pionie?',
  miary: [{ n: 'wskaźniki zasłonięte kciukami (średnio w czasie jazdy)', j: '%', cel: '<', prog: 3 }, { n: 'zapas bursztynu zasłonięty, gdy palec trzyma ostrogę', j: '%', cel: '<', prog: 10 }, { n: 'jeździec i trasa pod kciukami w najgorszych 5% chwil', j: '%', cel: '<', prog: 8 }, { n: 'droga kciuka między nurkowaniem a ostrogą', j: 'mm', cel: '<', prog: 20 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, U]) => [k, () => zmierz(U)])),
  async obraz(lab) { const L = []; for (const [k, U] of Object.entries(WAR)) for (const id of ['nurkuj', 'ostroga']) { const b = U.prz.find((q) => q.id === id), pr = zaslania(w, h, 'prawa', b.x, b.y), le = zaslania(w, h, 'lewa', U.galka[0], U.galka[1]); let c = ''; for (let y = 6; y < h; y += 6) { let od = -1; for (let x = 0; x <= w; x += 3) { const z = x < w && (pr(x, y) || le(x, y)); if (z && od < 0) od = x; if (!z && od >= 0) { c += `<rect x=${od} y=${y - 6} width=${x - od} height=6.5 />`; od = -1; } } } const p = await ekran({ obraz: 'trasa-6', html: `<svg style="position:absolute;inset:0" width=${w} height=${h}>${U.prz.map((q) => `<circle cx=${q.x} cy=${q.y} r=${q.r} fill="rgba(36,18,8,.42)" stroke="#f8ecd6" stroke-width=2 />`).join('')}${Object.values(U.dane).map((D) => D.map((q) => `<circle cx=${q[0]} cy=${q[1]} r=3.4 fill="#ffb84d" />`).join('')).join('')}<g fill="rgba(214,160,130,.72)">${c}</g></svg>` }), q = path.join(lab.tmp, `sk-${L.length}.png`); fs.writeFileSync(q, await p.screenshot()); await p.context().close(); L.push({ plik: q, podpis: `${k}: ${id}` }); } return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L, { szer: 230, kol: 6 }); },
};
