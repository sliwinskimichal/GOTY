import { przesada, wyostrz } from './kod.mjs';
import { plama, Oko } from '../../warsztat/sceny/plamy.mjs';
import { model, POZY6 } from '../../warsztat/sceny/jezdziec.mjs';
import { dosiad } from '../postac-poza-dosiadu/kod.mjs';
import { kapsuly } from '../postac-szata-warstwy/kod.mjs';
const STANY = ['jazda', 'mocny ciąg', 'nurkowanie', 'skręt w lewo', 'skręt w prawo'], KAT = [0, 8.1, -14.2], ZAKRES = [[10, 330], [0, 1], [-1.5, 1.5], [-4.2, 4.2]];
const liczby = (n) => { const o = POZY6[n]; return [o.sila, o.kuc ?? .3, o.skret || 0, (o.a || [0])[0]]; }, SPOCZ = liczby('jazda');
export function sylwetka(v, px) { const { J } = model(), w = Math.ceil(px * 1.7), D = Math.hypot(...KAT); return plama(kapsuly(J, dosiad(J, { sila: v[0], kuc: v[1], skret: v[2], a: [v[3], 0, 0] }).K), { z: [0, .85 + KAT[1], KAT[2]], na: [0, .85, 0], w, h: w, pole: 2 * Math.atan(w / px * 1.8 / 2 / D) * 180 / Math.PI }); }
export const ROZMIARY = [107, 54, 38, 27];
// dalej stoi, więc jest też bledsza: ta sama mgła co w grze (0,0042 na metr), 107 px to 17 m od kamery
const kontrast = (px) => .18 * Math.exp(-.0042 * 17 * 107 / px);
export const WAR = { stala: () => 1, duza: () => 1.9, przepis: (px) => przesada(px) };
export function czytelnosc(px, k, n = 30) { const W = Object.fromEntries(STANY.map((s) => [s, sylwetka(wyostrz(liczby(s), SPOCZ, k, ZAKRES), px)])), oko = Oko(W, { luz: 1, kontrast: kontrast(px) }); let ok = 0; for (const s of STANY) for (let i = 0; i < n; i++) if (oko(W[s]) === s) ok++; return ok / n / STANY.length * 100; }
export function ocen(w) { const p = ROZMIARY.map((r) => czytelnosc(r, WAR[w](r))); return [Math.min(p[2], p[3]), WAR[w](107) * 100 - 100, ...p]; }
export default { pytanie: 'Czy poza dobrana w zbliżeniu jest czytelna, gdy postać ma na ekranie centymetr?',
  miary: [{ n: 'stan odczytany z sylwetki, gorszy z 38 i 27 px', j: '%', cel: '>', prog: 75 }, { n: 'przerysowanie w normalnym rozmiarze gry (107 px)', j: '%', cel: '<', prog: 5 }, { n: 'odczytany przy 107 px', j: '%' }, { n: 'przy 54 px', j: '%' }, { n: 'przy 38 px', j: '%' }, { n: 'przy 27 px', j: '%' }],
  warianty: { 'ta sama poza z każdej odległości': () => ocen('stala'), 'zawsze mocno przerysowana': () => ocen('duza'), 'przepis: przesada rośnie z odległością': () => ocen('przepis') } };
