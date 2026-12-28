// Mówi, której lekcji ludzie nie rozumieją i dlaczego, z zapisu kilku przejazdów. Zapis zostaje na telefonie. Osoba testująca sama kopiuje jedną linijkę tekstu i ją przysyła.
import { rada } from '../samouczek-bezpieczna-porazka/kod.mjs';
const ZNAK = { ok: '+', nic: '0', wcisnij: 'w', trzymaj: 't', pusc: 'p' }, Z2 = Object.fromEntries(Object.entries(ZNAK).map(([a, b]) => [b, a]));
export class Zapis {
  constructor() { this.l = []; }
  // po każdej przeszkodzie. t – sekunda jazdy, nacisk i trzymanie w sekundach (nacisk null: nic nie nacisnął), pomoc – gra podpowiadała.
  // sam: co zrobiłby bez pomocy ('nic' | 'wcisnij' | 'trzymaj' | 'pusc'). Bez tego gra, która ratuje w ostatniej chwili, zapisuje same sukcesy
  proba(ruch, t, { ok, nacisk = null, trzymanie = 0, pomoc = false, sam = null }) { this.l.push([ruch, Math.round(t), sam || (ok ? 'ok' : nacisk === null ? 'nic' : rada(ruch, nacisk, trzymanie) || 'pusc'), pomoc ? (ok ? '!' : '?') : '']); }
  // na przykład „1n29.+s38.p!n74.0?s85.t”: ruch, sekunda, co zrobił sam; wykrzyknik – pomoc uratowała, pytajnik – nawet pomoc nie wystarczyła
  tekst() { return '1' + this.l.map(([r, t, w, p]) => r[0] + t + '.' + ZNAK[w] + p).join(''); }
}
export const odczytaj = (s) => [...s.slice(1).matchAll(/([ns])(\d+)\.([+0wtp])([!?]?)/g)].map((m) => ({ ruch: m[1] === 'n' ? 'nurkuj' : 'skocz', t: +m[2], w: Z2[m[3]], pomoc: !!m[4], padl: m[4] === '?' || (!m[4] && m[3] !== '+') }));
// Kiedy gra ratuje: czy ktoś zrobił to sam (po – prawdziwe sekundy od początku ratunku do właściwego ruchu, null: nie zrobił). Kto rusza szybciej, niż da się przeczytać dwa słowa, wiedział, tylko się spóźnił
export const samodzielnie = (co, po) => (po !== null && po < .15 ? 'ok' : co === 'pusc' ? 'pusc' : po !== null && po < .75 ? 'wcisnij' : 'nic');
const MIN = 6;
// udział; z mniej niż sześciu prób nie wyciąga się wniosku
const cz = (l, f) => (l.length < MIN ? 0 : l.filter(f).length / l.length), nic = (q) => q.w === 'nic';
// Ile jest jeszcze zwyczajne: górna granica z grup, w których nic nie zepsuto (model). W prawdziwej grze zastąp liczbami z pierwszej własnej rundy testów
export const NORMA = { nurkuj: { slowa: .6, pamiec: .75, pozno: .27, reka: .45 }, skocz: { slowa: .6, pamiec: .75, pozno: .7, reka: .45 } };
export const CO_ZROBIC = { slowa: 'nie rozumie słów: zmień tekst albo znak', pamiec: 'zapomina: przypomnij wcześniej', pozno: 'widzi za późno: pokaż przeszkodę wcześniej', reka: 'wie, ale nie trafia: poszerz okno ruchu albo daj więcej prób' };
// Cztery podpisy. slowa: przy pierwszym spotkaniu nic nie robi, choć gra podpowiada (liczone na osobę). pamiec: nic nie robi, choć ruch już raz wyszedł. pozno: naciska za późno. reka: naciska w porę, ale trzyma za krótko albo za długo, także przy trzeciej próbie i później
export function podpisy(przejazdy, ruch) {
  const wl = []; let nowi = 0, nie = 0; for (const p of przejazdy) { let n = 0, wyszlo = false; const q0 = p.find((q) => q.ruch === ruch); if (q0) { nowi++; if (q0.pomoc && nic(q0) && q0.padl) nie++; } for (const q of p) { if (q.ruch !== ruch) continue; if (!q.pomoc || q.w !== 'ok') wl.push({ ...q, n: n++, wyszlo }); if (q.w === 'ok') wyszlo = true; } }
  const wc = wl.filter((q) => !nic(q)); return { slowa: nowi ? nie / nowi : 0, pamiec: cz(wl.filter((q) => q.wyszlo), nic), pozno: cz(wc, (q) => q.w === 'wcisnij'), reka: cz(wc.filter((q) => q.n >= 2), (q) => q.w === 'trzymaj' || q.w === 'pusc') };
}
// przejazdy: [[{ ruch, t, w, pomoc }]] → [{ ruch, powod, ile, sila }], najgorsze na początku. Pusta lista: nic nie odstaje od zwykłych kłopotów nowej osoby
export function raport(przejazdy, norma = NORMA) {
  const w = []; for (const ruch of Object.keys(norma)) { const s = podpisy(przejazdy, ruch); for (const [powod, ile] of Object.entries(s)) { const g = norma[ruch][powod]; if (ile > g) w.push({ ruch, powod, ile, sila: (ile - g) / (1 - g) }); } } return w.sort((a, b) => b.sila - a.sila);
}
