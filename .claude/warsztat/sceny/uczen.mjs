// Uczeń: nowa osoba w pierwszych minutach „Przed burzą”. Fizyka, trasa i przejazdy są prawdziwe (gra tylko czytana). Pamięć człowieka to model z szerokimi zakresami założeń, dlatego wniosek liczy się dopiero wtedy, gdy powtarza się prawie we wszystkich zestawach.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { dziennik } from '../dziennik.mjs';
import { poziom } from '../poziom.mjs';
const J = new URL('../../../sandworm/src/js/', import.meta.url);
let G = null;
export async function gra() {
  if (G) return G;
  const [{ buildTerrain, finish }, { Course }, { makeLevel }, { Sim, Bot }] = await Promise.all(['terrain', 'course', 'level', 'sim'].map((n) => import(new URL(n + '.js', J).href)));
  return (G = { T: finish(buildTerrain()), Course, makeLevel, Sim, Bot });
}
export const los = (z) => () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const normalny = (r) => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.283185 * r());
const ciasno = (v, a, b) => Math.max(a, Math.min(b, v));

// Jedna przeszkoda w pustym poziomie. k: 'slab' (zanurkuj) albo 'ridge' (zanurkuj i puść, czerw przeskoczy).
// gracz({ t: sekundy do przeszkody, v, czas: sekundy na zegarku, m }) → { dive, tempo = 1 }. → { ok, czas, gra: sekundy gry, zwolnione: sekundy zegarka w zwolnionym czasie }
const TRASY = {};
export async function podejscie(k, gracz, { v = 60, od = 5, S = 1400, dt = 1 / 60 } = {}) {
  const { T, Course, Sim } = await gra(), e = k === 'slab' ? { k, u: 0, s: S, len: 270, clear: 4.8, h: 10.8, r: 6, hit: false } : { k, u: 0, s: S, len: 270, h: 5.5, r: 4, hit: false };
  const L = { solids: [e], amber: [], prompts: [], strikes: [], bells: [], mesas: [], events: [], flats: [k === 'slab' ? [S, 130, .3] : [S, 150, .38]] }, C = TRASY[k + S] ||= new Course(T.h, L.flats), m = new Sim(C, L);
  m.s = S - v * od; m.x = C.center(m.s); m.psi = C.tangent(m.s); m.v = v; m.y = C.body(m.x, m.s) + .9; m.S = m.s - 700; m.pi = 511;
  for (let i = 0; i < 512; i++) { const d = (511 - i) * .75; m.ps[i] = m.s - d; m.px[i] = C.center(m.s - d); m.py[i] = C.body(m.px[i], m.ps[i]) + .9; }
  let czas = 0, zwolnione = 0, ok = true;
  for (let i = 0; i < 4000 && m.s < S + 45; i++) {
    const { dive = false, tempo = 1 } = gracz({ t: (S - m.s) / m.v, v: m.v, czas, m }) || {}; czas += dt; if (tempo < .99) zwolnione += dt;
    m.step(dt * tempo, { steer: ciasno(-(m.x - C.center(m.s)) * .055 - (m.psi - C.tangent(m.s + 18)) * 1.1 - m.psiV * .15, -1, 1), dive, spur: false });
    if (m.ev.some((q) => q.t === 'crash')) { ok = false; break; } m.ev.length = 0;
  }
  return { ok, czas, gra: m.time, zwolnione };
}

// Okno udanego ruchu: naciśnięcie t1 sekund przed przeszkodą, trzymanie przez h sekund. Siatka co 0,1 s, trzy prędkości
const SIATKA = { t: 36, h: 30, v: [48, 60, 75] };
let O = null;
export async function okna() {
  if (O) return O; const h = crypto.createHash('sha1').update(JSON.stringify(SIATKA)); for (const n of ['terrain', 'course', 'sim']) h.update(fs.readFileSync(new URL(n + '.js', J))); h.update(podejscie.toString());
  const d = path.join(os.tmpdir(), 'goty-pamiec'), p = path.join(d, 'okna-' + h.digest('hex').slice(0, 12)); if (fs.existsSync(p)) { const b = fs.readFileSync(p), n = SIATKA.t * SIATKA.h; O = {}; ['slab', 'ridge'].forEach((k, i) => SIATKA.v.forEach((v, j) => { O[k + v] = new Uint8Array(b.subarray((i * 3 + j) * n, (i * 3 + j + 1) * n)); })); return O; }
  O = {};
  for (const k of ['slab', 'ridge']) for (const v of SIATKA.v) { const a = new Uint8Array(SIATKA.t * SIATKA.h); for (let j = 0; j < SIATKA.h; j++) for (let i = 0; i < SIATKA.t; i++) { let od = null; a[j * SIATKA.t + i] = (await podejscie(k, ({ t, m }) => { if (od === null && t <= i * .1) od = m.time; return { dive: od !== null && m.time - od < (j + 1) * .1 }; }, { v, od: 3.8, dt: 1 / 50 })).ok ? 1 : 0; } O[k + v] = a; }
  fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(p + process.pid, Buffer.concat(Object.values(O).map((a) => Buffer.from(a)))); fs.renameSync(p + process.pid, p); return O;
}
// czy ruch się uda, bez puszczania fizyki od nowa (po okna())
export const uda = (k, t1, h, v = 60) => { const q = SIATKA.v.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a)), i = Math.round(t1 * 10), j = Math.round(h * 10) - 1; return i >= 0 && j >= 0 && i < SIATKA.t ? !!O[k + q][Math.min(SIATKA.h - 1, j) * SIATKA.t + i] : false; };

// Kiedy w prawdziwym przejeździe trzeba czego użyć: [{ s, t, co }]. co: ster, taranuj, nurkuj, skocz, ostroga, omin, krag, dziki
export const NOWICJUSZ = { lag: .3, pump: false };
export async function potrzeby(bot = NOWICJUSZ, ile = 270) {
  const d = await dziennik({ bot, od: 0, ile, wznow: true }), P = await poziom(), w = [], T = (s) => { let i = 0; while (i < d.n - 1 && d.s[i] < s) i++; return i * d.dt; };
  const co = { slab: 'nurkuj', ridge: 'skocz', fang: 'omin', tower: 'taranuj', wall: 'taranuj', column: 'taranuj' };
  for (const r of P.rzeczy) { const c = co[r.k]; if (!c || (r.k === 'fang' && P.rzeczy.some((q) => q.k === 'slab' && Math.abs(q.s - r.s) < 1))) continue; w.push({ s: r.s, u: r.u, k: r.k, co: c }); }
  for (let i = 0; i < 11; i++) w.push({ s: 8960 + i * 50, co: 'krag' }); for (let i = 0; i < 9; i++) w.push({ s: 10950 + i * 46, co: 'krag' });
  w.push({ s: 7780, co: 'dziki' }, { s: 11130, co: 'dziki' }); w.sort((a, b) => a.s - b.s); for (const q of w) q.t = T(q.s);
  return { lista: w, T, d };
}

// Założenia o człowieku: dolna i górna granica. czyta – jaka część osób odczyta słowa i zrobi, co mówią, znak – jakiej części z nich, jeśli kiedyś umiały, wystarczy sam znak. pamiec – po ilu sekundach zostaje połowa po pierwszym udanym razie, rosnie – ile razy dłużej po każdym samodzielnym powtórzeniu. Osobno skupione (0–1): o ile mniej daje powtórka zaraz po poprzedniej
export const ZAKRES = { czyta: [.5, .95], znak: [.3, .95], uczy: [.4, .9], zBledu: [.15, .6], zgaduje: [.03, .2], myli: [.02, .12], pamiec: [30, 400], rosnie: [1.5, 3] };
// n zestawów założeń rozłożonych równo po całym zakresie (kostka łacińska)
export function zestawy(n = 40, ziarno = 7) {
  const r = los(ziarno), K = Object.keys(ZAKRES), kol = K.map(() => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; });
  return Array.from({ length: n }, (_, i) => Object.fromEntries(K.map((k, j) => { const [a, b] = ZAKRES[k], q = (kol[j][i] + r()) / n; return [k, b / a > 5 ? a * (b / a) ** q : a + (b - a) * q]; })));
}
// Głowa jednej osoby. umie: co znała, zanim zaczęła grać
export class Glowa {
  constructor(p, r, umie = []) { this.p = p; this.r = r; this.k = {}; for (const c of umie) this.k[c] = { S: 1e9, t: 0 }; }
  wie(co, t) { const q = this.k[co]; return q ? 2 ** (-(t - q.t) / q.S) : 0; }
  // podpowiedź 0 – nic, 1 – sam znak (przypomina temu, kto już raz umiał), 2 – słowa. → { ok, sam: udałoby się bez podpowiedzi }
  proba(co, t, podpowiedz = 0, przyczyna = true) {
    const { p, r } = this, q = this.k[co], pamieta = r() < this.wie(co, t), sam = pamieta && r() >= p.myli; let ok = sam, czym = pamieta ? 'pamiec' : 'nic';
    if (!pamieta && podpowiedz && (podpowiedz === 2 || q) && r() < p.czyta * (podpowiedz === 2 ? 1 : p.znak)) { ok = r() >= p.myli; czym = 'podpowiedz'; } else if (!pamieta) ok = r() < p.zgaduje;
    if (ok) { if (q) { const od = 1 - (p.skupione || 0) * (1 - Math.min(1, 2 * (t - q.t) / q.S)); q.S *= 1 + (p.rosnie - 1) * (czym === 'pamiec' ? 1 : .4) * od; q.t = t; } else if (r() < p.uczy) this.k[co] = { S: p.pamiec, t }; } else if (przyczyna && r() < p.zBledu) { if (q) q.t = t; else this.k[co] = { S: p.pamiec * .5, t }; }
    return { ok, sam };
  }
}

// Ręka jednej osoby: kiedy naciska i jak długo trzyma. Uczy się na błędach tylko wtedy, gdy rozumie, co poszło źle. O tym, czy ruch się udał, decydują okna z prawdziwej fizyki (po okna())
export const REKA = { blad0: [.35, .9], rozumie: [.3, .9], czyta: [.5, .95], poprawka: [.4, .9], wprawa: [.6, .9], drzy: [.06, .18] };
const POCZATEK = { slab: [1.3, 1.2], ridge: [1.4, .8] }; // co wynika z samych słów „przytrzymaj” i „zanurkuj, potem puść”
let SRODEK = null; const udane = (k) => { if (!SRODEK) SRODEK = {}; if (SRODEK[k]) return SRODEK[k]; const w = []; for (let i = 0; i < 36; i++) for (let j = 1; j <= 30; j++) if (uda(k, i * .1, j * .1)) w.push([i * .1, j * .1]); return (SRODEK[k] = w); };
export function rece(n = 40, ziarno = 11) { const r = los(ziarno), K = Object.keys(REKA), kol = K.map(() => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }); return Array.from({ length: n }, (_, i) => Object.fromEntries(K.map((k, j) => [k, REKA[k][0] + (REKA[k][1] - REKA[k][0]) * (kol[j][i] + r()) / n]))); }
export class Reka {
  constructor(p, r) { this.p = p; this.r = r; this.k = {}; }
  #cel(k) { const q = this.k[k]; if (q) return q; const { p, r } = this, [a, h] = POCZATEK[k]; return (this.k[k] = { a: a + p.blad0 * normalny(r), h: Math.max(.1, h + p.blad0 * .7 * normalny(r)), s: p.blad0 * .5 }); }
  raz(k) { const q = this.#cel(k), s = this.p.drzy + q.s; return [q.a + s * normalny(this.r), Math.max(.1, q.h + s * normalny(this.r))]; }
  // jedna próba. pomoc – gra zwolniła i podpowiada, więc wychodzi, ale ręka uczy się z tego mało. powod – po błędzie gra mówi, co zmienić
  proba(k, pomoc = false, powod = false) {
    const { p, r } = this, q = this.#cel(k), [a, h] = this.raz(k), ok = pomoc || uda(k, a, h); this.ost = [a, h]; if (ok && !pomoc) { q.a = a; q.h = h; q.s *= p.wprawa; return true; }
    if (pomoc || r() < p.rozumie || (powod && r() < p.czyta)) { let b = null, d = 1e9; for (const [x, y] of udane(k)) { const o = Math.hypot(x - q.a, y - q.h); if (o < d) { d = o; b = [x, y]; } } const f = p.poprawka * (pomoc ? .5 : 1); q.a += (b[0] - q.a) * f + Math.sign(b[0] - q.a) * .15; q.h = Math.max(.1, q.h + (b[1] - q.h) * f + Math.sign(b[1] - q.h) * .15); q.s *= (1 + p.wprawa) / 2; } else { q.a += p.blad0 * normalny(r) * .5; q.h = Math.max(.1, q.h + p.blad0 * normalny(r) * .5); }
    return ok;
  }
  // szansa, że następna próba się uda
  umie(k, n = 40) { let w = 0; for (let i = 0; i < n; i++) { const [a, h] = this.raz(k); if (uda(k, a, h)) w++; } return w / n; }
}
