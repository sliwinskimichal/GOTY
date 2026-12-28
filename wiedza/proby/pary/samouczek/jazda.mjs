// Jedna osoba jedzie początek prawdziwej trasy na prawdziwej fizyce, a uczy ją dzisiejsza gra albo Nauczyciel złożony z przepisów. Czy ruch się udał, mówi wyłącznie fizyka. Pamięć, ręka i czytanie to model z szerokimi założeniami, te same dla każdej wersji.
import { gra, los, normalny, okna, uda, rece, zestawy, Reka, Glowa, NOWICJUSZ } from '../../../../.claude/warsztat/sceny/uczen.mjs';
import { czytanie } from '../../../../.claude/skills/interfejs-teksty-krotkie/kod.mjs';
import { uklad } from '../../../../.claude/skills/samouczek-uczenie-ukladem/kod.mjs';
import { CISZA } from '../../../../.claude/skills/samouczek-jedna-rzecz-naraz/kod.mjs';
import { Nauczyciel } from './nauczyciel.mjs';
import { poczatek, wprost, MIEJSCA } from './poczatek.mjs';
const K = { nurkuj: 'slab', skocz: 'ridge' }, RUCH = { slab: 'nurkuj', ridge: 'skocz' }, OBRAZ = { nurkuj: [1.35, 1.75], skocz: [2.2, 1.2] }, OGL = 2.95, damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt);
// n osób: pamięć i rozumienie, ręka, dokładność rytmu, skłonność do jazdy za bursztynem
export function ludzie(n = 40, ziarno = 3) { const a = zestawy(n, ziarno), b = rece(n, ziarno + 8), r = los(ziarno + 1); return a.map((p, i) => ({ p: { ...p, skupione: r() }, h: b[i], czas: .08 + .17 * ((i * 7 % n) + r()) / n, idzie: .2 + .6 * ((i * 11 % n) + r()) / n, czyta: Math.exp(normalny(r) * .22), odr: Math.max(.3, .55 + .12 * normalny(r)), lag: r() * .35 })); }
export class Osoba {
  constructor(o, r, umie = false, zle = null) { this.o = o; this.r = r; this.zle = zle; this.G = new Glowa(o.p, r, umie ? ['nurkuj', 'skocz'] : []); this.R = new Reka(o.h, r); if (umie) this.R.p = { ...o.h, drzy: .05 }; if (umie) for (const [k, [a, h]] of [['slab', [1.0, 1.35]], ['ridge', [2.1, 1.1]]]) { this.R.raz(k); Object.assign(this.R.k[k], { a, h, s: .02 }); } this.nowa(null); }
  // ta sama osoba później: pamięta to, co pamiętała, a ręka wie to, co umiała
  kopia(r = this.r) { const q = new Osoba(this.o, r); q.G.k = structuredClone(this.G.k); q.R.p = this.R.p; q.R.k = structuredClone(this.R.k); return q; }
  nowa(e) { this.e = e; this.plan = null; this.od0 = null; this.czym = null; this.widzi = 0; this.txt = null; this.od = 0; this.rat = null; this.czytal = this.obejrz = this.jedzie = this.los = this.slucha = false; this.slyszy = undefined; this.pozno = false; }
  // co klatkę: t sekund gry do przeszkody, w: co pokazuje gra. → czy trzyma „Nurkuj”
  krok(e, t, m, w, zegar, dt, bur) {
    if (e !== this.e) this.nowa(e); if (!e) return false; const { o, r } = this, ruch = RUCH[e.k], k = e.k; if (w.obraz === ruch) this.widzi += dt; if (w.slowaDzis === ruch) this.czytal = true;
    const G = () => normalny(r), v = Math.max(30, m.v);
    // najpierw pamięć i to, co już przeczytane; potem obraz, gdy ktoś obejrzy cały przebieg; na końcu bruzda pod kołami
    if (t < 3.4 && !this.czym) { this.wie = r() < this.G.wie(ruch, zegar); this.slucha = r() < (this.zle === ruch + ' slowa' ? .1 : o.p.czyta); if (this.zle === ruch + ' pamiec') this.wie = false; if (this.wie) { this.czym = 'pamiec'; this.plan = this.R.raz(k); } else if (this.czytal && r() < o.p.czyta) { this.czym = 'slowa'; this.plan = this.R.raz(k); } else if (w.znak === ruch && this.G.k[ruch] && r() < o.p.czyta * o.p.znak) { this.czym = 'znak'; this.plan = this.R.raz(k); } else this.czym = 'nic'; }
    if (this.czym === 'nic' && !this.plan) {
      if (this.widzi >= OGL && !this.obejrz) { this.obejrz = true; if (this.slucha) { this.czym = 'obraz'; const [a, h] = OBRAZ[ruch]; this.plan = [a * (1 + o.czas * G()) + o.h.drzy * G(), Math.max(.1, h * (1 + o.czas * G()) + o.h.drzy * G())]; } }
      if (!this.plan && bur && !this.jedzie) { const [z0, z1] = uklad(k, e.s).zyla; if (m.s > z0 - 12 + o.lag * v) { this.jedzie = true; if (r() < o.idzie) { this.czym = 'bursztyn'; this.plan = [t, (z1 - z0 + 12) / v]; } } }
      if (!this.plan && t < 1.9 && !this.los) { this.los = true; if (r() < o.p.zgaduje) this.plan = this.R.raz(k); } }
    // ratunek: kto zna ruch, rusza od razu; reszta najpierw czyta
    if (w.slowa !== this.txt) { this.txt = w.slowa; this.od = zegar; } if (w.slowa && (this.slyszy ??= r() < (this.zle === ruch + ' slowa' ? .1 : o.p.czyta)) && zegar - this.od > (this.plan ? 0 : czytanie(w.slowa) * o.czyta) + o.odr) this.rat = w.slowa === 'Puść!' ? false : true;
    if (this.rat !== null) return this.rat && t > -.55; if (!this.plan) return false; if (this.zle === ruch + ' pozno' && !this.pozno) { this.pozno = true; this.plan[0] = Math.min(this.plan[0], (ruch === 'nurkuj' ? .28 : 1.35) + .1 * normalny(r)); } if (this.zle === ruch + ' reka' && !this.pozno) { this.pozno = true; this.plan[1] = Math.max(.1, this.plan[1] + .45 * normalny(r)); }
    // raz naciśnięty palec trzyma tyle, ile zaplanował, nawet gdy czerw po drodze zwolni
    if (this.od0 === null) { if (t > this.plan[0]) return false; this.od0 = zegar; } return zegar - this.od0 < this.plan[1];
  }
  // po przeszkodzie: czego ktoś się nauczył. nacisk i trzym – co naprawdę zrobił, rada – gra powiedziała, co zmienić
  po(ok, zegar, { nacisk, trzym, pomoc, rada }) {
    if (!this.e) return; const { o, r } = this, k = this.e.k, ruch = RUCH[k], g = this.G, p = o.p, h = o.h; this.R.raz(k); const q = this.R.k[k], c = g.k[ruch];
    if (ok) { if (c) { const od = 1 - p.skupione * (1 - Math.min(1, 2 * (zegar - c.t) / c.S)); c.S *= 1 + (p.rosnie - 1) * (this.czym === 'pamiec' ? 1 : .4) * od; c.t = zegar; } else if (r() < p.uczy) g.k[ruch] = { S: p.pamiec, t: zegar }; } else if (r() < p.zBledu) { if (c) c.t = zegar; else g.k[ruch] = { S: p.pamiec * .5, t: zegar }; }
    if (ok && !pomoc && nacisk !== null) { q.a = nacisk; q.h = Math.max(.1, trzym); q.s = Math.min(q.s, .35) * h.wprawa; } else if (nacisk !== null && (pomoc || r() < h.rozumie || (rada && r() < h.czyta))) { const [a, d] = OBRAZ[ruch], f = h.poprawka * (pomoc ? .5 : 1); q.a += (a - q.a) * f; q.h = Math.max(.1, q.h + (d - q.h) * f); q.s *= (1 + h.wprawa) / 2; } else if (!ok) { q.a += h.blad0 * normalny(r) * .5; q.h = Math.max(.1, q.h + h.blad0 * normalny(r) * .5); }
  }
  // szansa, że następna taka przeszkoda wyjdzie bez żadnej pomocy
  egzamin(zegar) { const s = Object.entries(K).map(([ruch, k]) => { this.R.raz(k); return this.G.wie(ruch, zegar) * this.R.umie(k, 60); }); return { slab: s[0], ridge: s[1] }; }
}
// dzisiejsza lekcja z main.js: raz, w pierwszym akcie, dopóki nie minie 7 s zwolnienia
class Dzis {
  constructor(m, { umie = false } = {}) { this.m = m; this.les = 0; this.umial = umie; }
  krok(naciska, dt) { const m = this.m, w = { tempo: 1, obraz: null, slowa: null, znak: null, slowaDzis: m.s > 1190 && m.s < 1400 ? 'nurkuj' : m.s > 1600 && m.s < 1805 ? 'skocz' : null }, e = m.L.solids.find((q) => (q.k === 'slab' || q.k === 'ridge') && !q.hit && !q.po && q.s > m.s - 24); this.teraz = null; if (!e) return w; const t = (e.s - m.s) / Math.max(20, m.v); if (!this.e || this.e !== e) { this.e = e; this.b = { nacisk: null, trzym: 0, pomoc: false }; } if (naciska) { this.b.nacisk ??= t; this.b.trzym += dt * (this.tp ?? 1); }
    if (!this.umial && m.act === 0 && !m.air && this.les <= 7) { if (e.k === 'slab') { if (t > .1 && t < 1.25 && !naciska) { w.tempo = .16; w.slowa = 'Przytrzymaj „Nurkuj”'; } } else if (t > .15 && t < 2.1) { if (!naciska && t > .75) { w.tempo = .16; w.slowa = 'Przytrzymaj „Nurkuj”'; } else if (naciska && t <= 1.02) { w.tempo = .13; w.slowa = 'Puść!'; } } if (w.slowa) { this.les += dt; if (w.slowa !== 'Puść!') this.b.pomoc = true; } } this.tp = w.tempo; return w; }
  po(ok, teraz, e) { this.e && (this.e.po = true); return { darmo: false, powtorz: null }; }
}
// o: { kto, umie, wersja: 'dziś' | uzgodnienia, ile, zapis, zegar0, miejsca } → miary jednej osoby
export async function jazda({ kto, umie = false, wersja = {}, ile = 120, zapis = {}, zegar0 = 0, ziarno = 1, miejsca = MIEJSCA, slad = null, osoba = null, zle = null, dt = 1 / 60 }) {
  await okna(); const { T, Course, makeLevel, Sim, Bot } = await gra(), r = los(ziarno * 7919 + 13), L = makeLevel(), dzis = wersja === 'dziś', os = osoba || new Osoba(kto, r, umie, zle);
  if (!dzis) (wersja.miejsca === false ? wprost : poczatek)(L, { miejsca });
  const C = new Course(T.h, L.flats), m = new Sim(C, L), b = new Bot(m, NOWICJUSZ), n = dzis ? new Dzis(m, { umie }) : new Nauczyciel(m, { zapis, uz: wersja, miejsca }); m.v = 30;
  let zegar = 0, slow = 1, dive = false, inp = null, i = 0, bur = false; const w = { zwol: 0, bledy: 0, chwyt: 0, slowa: 0, obraz: 0, proby: [], zgony: 0, glosy: 0, czas: 0, inne: [], S: [] }; let napis = null;
  while (zegar < ile) {
    if (i++ % 3 === 0) inp = b.run(dt * 3); const q = n.krok(dive, dt, zegar0 + zegar), e = m.L.solids.find((x) => RUCH[x.k] && !x.hit && !x.po && x.s > m.s - 24 && x.s < m.s + 420) || null, t = e ? (e.s - m.s) / Math.max(20, m.v) : 99; bur = !dzis && !!e && (e.lekcja || (wersja.miejsca === false && e.s < 1900));
    dive = os.krok(e, t, m, q, zegar0 + zegar, dt, bur); slow = damp(slow, q.tempo, q.tempo < slow ? 16 : 9, dt); if (slow < .97) w.zwol += dt * (1 - slow); if (q.slowa || q.slowaDzis) w.slowa += dt; if (q.obraz) w.obraz += dt; const g = [q.slowa, q.rada, q.obraz, q.napis].filter(Boolean).length; if (q.napis && !napis) w.inne.push({ co: 'napis', t: zegar }); napis = q.napis; if (g > 1) w.glosy += dt;
    const v0 = m.v, g0 = m.grip; m.step(dt * slow, { steer: inp.steer, dive, spur: inp.spur }); zegar += dt; slad?.({ m, q, slow, zegar, e, t, dive });
    for (const x of m.ev) { if (x.t === 'act') w.inne.push({ co: 'karta aktu', t: zegar }); if (x.t === 'warn') w.inne.push({ co: 'piorun', t: zegar + (x.q.s - m.s) / Math.max(20, m.v) }); if (x.t === 'say' && !['dive', 'leap', 'steer'].includes(x.id)) { if (dzis) w.inne.push({ co: 'napis', t: zegar }); else n.zapowiedz(x.id, m.s); } } const cr = m.ev.find((x) => x.t === 'crash' && x.e && RUCH[x.e.k]); m.ev.length = 0; if (i % 6 === 0) w.S.push([m.s, zegar]); const minal = e && !e.hit && m.s > e.s + (e.k === 'slab' ? 21.5 : 4.2);
    if (cr || minal) { const ob = cr ? cr.e : e, ok = !cr, st = dzis ? n.b : n.teraz, z = { nacisk: st?.nacisk ?? null, trzym: st?.trzym || 0, pomoc: !!st?.pomoc }, k = n.po(ok, zegar0 + zegar, ob); if (ob === os.e) os.po(ok, zegar0 + zegar, { ...z, rada: !dzis }); w.proby.push({ ruch: RUCH[ob.k], s: ob.s, t: zegar, ok, czym: os.czym, v: m.v, uczy: !!k?.uczy || (dzis && !umie), ...z }); os.nowa(null); if (!ok) { w.bledy++; if (k?.darmo) { m.grip = g0; m.v = v0; } else w.chwyt += Math.max(0, g0 - m.grip); } ob.po = true; }
    if (m.dead) { w.zgony++; zegar += 3.6; m.reset(m.cp); m.v = 20; }
  }
  // co działo się w oknie ciszy każdej lekcji: 5 s przed przeszkodą i 2 s po niej, na tym samym zegarze
  const T2 = (x) => { let j = 0; while (j < w.S.length - 1 && w.S[j][0] < x) j++; return w.S[j][1]; }; for (const e of L.solids) if (!e.pillar && !RUCH[e.k] && e.k !== 'decor' && Math.abs(e.u) < 45 && e.s < m.s) w.inne.push({ co: e.k === 'fang' ? 'bazalt' : 'kruszenie', t: T2(e.s) });
  for (const p of w.proby) p.obok = p.uczy ? [...new Set(w.inne.filter((x) => x.t > p.t - CISZA.przed && x.t < p.t + CISZA.po).map((x) => x.co))] : [];
  w.s = m.s; w.egz = os.egzamin(zegar0 + zegar); w.os = os; w.n = n; w.pkt = m.score; w.czas = m.time; w.zapis = n.zapis?.() || {}; return w;
}
