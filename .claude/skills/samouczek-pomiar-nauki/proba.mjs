// Osiem osób przechodzi pierwsze cztery i pół minuty prawdziwej trasy w wersji gry, w której zepsuto jedną lekcję. Zadanie: z samego zapisu wskazać, która to i dlaczego. Ręka i pamięć to modele, okna udanego ruchu pochodzą z fizyki gry.
import { okna, uda, rece, zestawy, Reka, Glowa, los, normalny } from '../../warsztat/sceny/uczen.mjs';
import { okazje } from '../samouczek-gasnace-podpowiedzi/proba.mjs';
import { Zapis, odczytaj, raport } from './kod.mjs';
const K = { nurkuj: 'slab', skocz: 'ridge' };
export const USTERKI = { 'nic nie zepsute': null, 'skok: niezrozumiałe słowa': ['skocz', 'slowa'], 'nurkowanie: niezrozumiałe słowa': ['nurkuj', 'slowa'], 'nurkowanie: płytę widać za późno': ['nurkuj', 'pozno'], 'skok: próg widać za późno': ['skocz', 'pozno'], 'skok: za dokładny dla ręki': ['skocz', 'reka'], 'nurkowanie: zapominane': ['nurkuj', 'pamiec'], 'skok: zapominany': ['skocz', 'pamiec'] };
export async function osoba(u, ph, pg, r) {
  const O = (await okazje()).filter((q) => K[q.co]), z = new Zapis(), usterka = USTERKI[u], zle = (ruch, p) => usterka && usterka[0] === ruch && usterka[1] === p, w = [];
  const G = {}, H = {}; for (const ruch of Object.keys(K)) { G[ruch] = new Glowa({ ...pg, ...(zle(ruch, 'slowa') ? { czyta: .12, uczy: .3, zBledu: .12 } : {}), ...(zle(ruch, 'pamiec') ? { pamiec: 6, rosnie: 1.02 } : {}) }, r); H[ruch] = new Reka({ ...ph, ...(zle(ruch, 'reka') ? { drzy: ph.drzy + .45 } : {}) }, r); }
  const razy = {};
  for (const q of O) {
    const n = (razy[q.co] = (razy[q.co] || 0) + 1), pomoc = n === 1, g = G[q.co], h = H[q.co], wie = r() < g.wie(q.co, q.t) || (pomoc && r() < g.p.czyta) || (!pomoc && !g.k[q.co] && r() < g.p.zgaduje);
    if (!wie) { z.proba(q.co, q.t, { ok: false, pomoc }); w.push({ s: q.s, ok: false }); if (r() < g.p.zBledu) g.k[q.co] = { S: g.p.pamiec * .5, t: q.t }; continue; }
    let ok = h.proba(K[q.co], pomoc), [a, d] = h.ost; if (!pomoc && zle(q.co, 'pozno')) { a = Math.min(a, (q.co === 'nurkuj' ? .3 : 1.4) + .12 * normalny(r)); ok = a > 0 && uda(K[q.co], a, d); }
    z.proba(q.co, q.t, { ok, nacisk: a, trzymanie: d, pomoc }); w.push({ s: q.s, ok }); if (ok) { const m = g.k[q.co]; if (m) { m.S *= g.p.rosnie; m.t = q.t; } else if (r() < g.p.uczy) g.k[q.co] = { S: g.p.pamiec, t: q.t }; }
  }
  return { tekst: z.tekst(), w, O };
}
// narzędzia: z grupy przejazdów → [ruch, powód] albo null (nic nie zepsute)
const mapaMiejsc = (g) => { const n = {}; for (const p of g) p.w.forEach((q, i) => { if (!q.ok) n[p.O[i].co + '|' + q.s] = (n[p.O[i].co + '|' + q.s] || 0) + 1; }); const b = Object.entries(n).sort((a, c) => c[1] - a[1])[0]; return b && b[1] > g.length * .6 ? [b[0].split('|')[0], null] : null; };
const lejek = (g) => { const n = {}; for (const p of g) p.w.forEach((q, i) => { const c = p.O[i].co; n[c] ||= [0, 0]; n[c][1]++; if (!q.ok) n[c][0]++; }); const b = Object.entries(n).map(([k, [a, c]]) => [k, a / c]).sort((a, c) => c[1] - a[1])[0]; return b[1] > .5 ? [b[0], null] : null; };
export const NARZEDZIA = { 'zwykła wersja (mapa miejsc, w których ludzie giną)': mapaMiejsc, 'odsetek porażek na ruch': lejek, przepis: (g) => { const w = raport(g.map((p) => odczytaj(p.tekst))); return w.length ? [w[0].ruch, w[0].powod] : null; } };
let KOH = null;
async function kohorty(ile, n) { const k = ile + '|' + n; if (KOH?.k === k) return KOH.w; await okna(); const PH = rece(40, 5), PG = zestawy(40, 6), w = []; for (const u of Object.keys(USTERKI)) for (let i = 0; i < ile; i++) { const r = los(900 + i * 7 + u.length * 131), g = []; for (let j = 0; j < n; j++) g.push(await osoba(u, PH[Math.floor(r() * 40)], PG[Math.floor(r() * 40)], r)); w.push({ u, g }); } KOH = { k, w }; return w; }
export async function zmierz(f, { ile = 60, n = 8 } = {}) {
  const w = await kohorty(ile, n); let tr = 0, ruch = 0, zeps = 0, alarm = 0, zdr = 0, dl = 0, os = 0; const m = {};
  for (const { u, g } of w) { const c = USTERKI[u], a = f(g); for (const p of g) { dl += p.tekst.length; os++; } if (!c) { zdr++; if (a) alarm++; continue; } zeps++; const t = a && a[0] === c[0], p = t && a[1] === c[1]; if (t) ruch++; if (p) tr++; (m[u] ||= {})[a ? a.join(' ') : 'nic'] = (m[u][a ? a.join(' ') : 'nic'] || 0) + 1; }
  return { trafne: tr / zeps * 100, ruch: ruch / zeps * 100, alarm: alarm / zdr * 100, znaki: dl / os, m };
}
export default {
  pytanie: 'Czy z ośmiu przejazdów widać, której lekcji ludzie nie rozumieją i co w niej poprawić?',
  miary: [{ n: 'trafnie wskazana lekcja i przyczyna (8 osób)', j: '%', cel: '>', prog: 75 }, { n: 'trafnie wskazana sama lekcja', j: '%' }, { n: 'fałszywy alarm, gdy nic nie jest zepsute', j: '%', cel: '<', prog: 15 }, { n: 'długość zapisu jednej osoby', j: 'znaków' }],
  warianty: Object.fromEntries(Object.entries(NARZEDZIA).map(([k, f]) => [k, async () => { const w = await zmierz(f); return [w.trafne, w.ruch, w.alarm, k === 'przepis' ? w.znaki : null]; }])),
};
