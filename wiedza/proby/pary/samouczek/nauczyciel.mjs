// Pierwsze minuty złożone z przepisów. Gra woła krok() raz na klatkę i dostaje jedną rzecz do pokazania oraz tempo czasu. Nauczyciel sam stawia przeszkody i bursztyn, w miejscach przygotowanych z góry.
import { Podpowiedz } from '../../../../.claude/skills/samouczek-podpowiedz-w-chwili/kod.mjs';
import { Pamietnik } from '../../../../.claude/skills/samouczek-przypomnienie/kod.mjs';
import { Lekcja, rada, RADA, CO } from '../../../../.claude/skills/samouczek-bezpieczna-porazka/kod.mjs';
import { kiedyPokazac } from '../../../../.claude/skills/samouczek-bez-slow/kod.mjs';
import { uklad } from '../../../../.claude/skills/samouczek-uczenie-ukladem/kod.mjs';
import { Zapis, samodzielnie } from '../../../../.claude/skills/samouczek-pomiar-nauki/kod.mjs';
import { MIEJSCA, przeszkoda, filary } from './poczatek.mjs';
// Uzgodnienia, bez których części przeszkadzają sobie nawzajem. Próba wyłącza je po jednym.
// miejsca: powtórka staje w następnym przygotowanym miejscu, a nie dokładnie 10 s po błędzie. praktyka: ruch zrobiony z pomocą wraca, dopóki raz nie wyjdzie samodzielnie. glos: naraz mówi tylko jedna rzecz. ratunek: czas zwalnia tylko temu, kto jeszcze się uczy. zapis: przy ratunku zapisuje się to, co ktoś zrobił sam
export const UZGODNIENIA = { miejsca: true, praktyka: true, glos: true, ratunek: true, zapis: true };
import { CISZA } from '../../../../.claude/skills/samouczek-jedna-rzecz-naraz/kod.mjs';
export const WZROK = 420; // z ilu metrów przeszkoda musi już stać
const RZECZ = { nurkuj: 'slab', skocz: 'ridge' }, RUCH = { slab: 'nurkuj', ridge: 'skocz' }, OST = { nurkuj: .35, skocz: 1.65, pusc: .72 };
const wstaw = (l, q) => { let i = l.length; while (i && l[i - 1].s > q.s) i--; l.splice(i, 0, q); };
export class Nauczyciel {
  // zapis: to, co zostało z poprzednich gier { wiedza, lekcja }. miejsca: gdzie wolno stawiać
  constructor(m, { zapis = {}, uz = {}, miejsca = MIEJSCA, bursztyn = true } = {}) {
    this.uz = { ...UZGODNIENIA, ...uz }; this.w = new Pamietnik(zapis.wiedza || {}); this.l = new Lekcja(zapis.lekcja || {}); this.z = new Zapis(); this.m = m; this.miejsca = miejsca.slice(); this.bur = bursztyn; this.teraz = null; this.rady = []; this.moje = []; this.stawiane = 0; this.nr = 0; this.wrog = null; this.kol = []; this.napis = null; this.cisza = 9;
  }
  // zwykłe napisy gry (ostroga, bazalt…): czekają, aż skończy się lekcja i minie cisza
  zapowiedz(tekst, s) { this.kol.push({ tekst, s }); }
  umie(ruch) { return (this.l.k[ruch]?.umie || 0) > 0 || (this.w.k[ruch]?.n || 0) >= 2; }
  postaw(ruch, s) { const L = this.m.L; const e = przeszkoda(RZECZ[ruch], s); e.lekcja = true; wstaw(L.solids, e); if (ruch === 'nurkuj') for (const f of filary(s)) wstaw(L.solids, f); if (this.bur) for (const q of uklad(e.k, s).bursztyn) wstaw(L.amber, { ...q, got: false }); this.moje.push(e); this.stawiane++; return e; }
  // co stanie w i-tym miejscu. Dwa pierwsze są dla wszystkich: płyta i próg. Trzecie dostaje to, co jeszcze nie wyszło samodzielnie; kto umie, ma tam wieże
  wybor(i) { const z = ['nurkuj', 'skocz'].filter((r) => !this.umie(r)); if (this.uz.praktyka === 'blok') return i && z.length ? z[0] : ['nurkuj', 'skocz', null][i]; if (i < 2) return ['nurkuj', 'skocz'][i]; return this.uz.praktyka && z.length ? z[z.length - 1] : null; }
  nastepna() { const m = this.m; return this.wrog && this.wrog.s > m.s - 24 ? this.wrog : (this.wrog = m.L.solids.find((e) => RUCH[e.k] && !e.hit && !e.po && e.s > m.s - 24) || null); }
  // naciska: czy palec trzyma „Nurkuj”; dt: prawdziwe sekundy; teraz: sekundy zegara (Date.now() / 1000)
  krok(naciska, dt, teraz) {
    this.cisza += dt; const m = this.m, { uz } = this, w = { tempo: 1, obraz: null, slowa: null, znak: null };
    if (uz.miejsca && this.miejsca.length && m.s > this.miejsca[0] - WZROK) { const S = this.miejsca[0]; if (!this.teraz || this.teraz.koniec) { this.miejsca.shift(); const r = this.wybor(this.nr++); if (r) { this.postaw(r, S); this.wrog = null; } } }
    const e = this.nastepna(); if (e && this.teraz?.e !== e && e.s - m.s < 340) { const ruch = RUCH[e.k], uczy = this.w.poziom(ruch, teraz) === 2; this.teraz = { e, ruch, uczy, nacisk: null, trzym: 0, bylo: false, pomoc: false, pokaz: 0, koniec: false, p: !uz.ratunek || uczy ? new Podpowiedz(ruch === 'nurkuj' ? [{ slowa: 'Przytrzymaj „Nurkuj”', ostatnia: OST.nurkuj, zrobione: (s) => s.dive || s.byl }] : [{ slowa: 'Przytrzymaj „Nurkuj”', ostatnia: OST.skocz, zrobione: (s) => s.dive || s.byl }, { slowa: 'Puść!', ostatnia: OST.pusc, zrobione: (s) => s.byl && !s.dive }]) : null }; }
    const q = this.teraz; if (q && !q.koniec) {
      const t = (q.e.s - m.s) / Math.max(20, m.v); q.zeg = (q.zeg || 0) + dt; if (q.rat && q.rat.po === null && naciska === (q.rat.co === 'wcisnij')) { q.rat.po = q.zeg - q.rat.od; const x = samodzielnie(q.rat.co, q.rat.po); if (x !== 'ok') { q.sam ??= x; q.pomoc = true; } } if (naciska) { if (!q.bylo) { q.nacisk = t; q.bylo = true; } q.trzym += dt * (q.tempo ?? 1); }
      if (q.uczy) { if (q.e.s - m.s < kiedyPokazac(q.ruch, Math.max(46, m.v)) && t > -.2) { w.obraz = q.ruch; q.pokaz += dt; } } else w.znak = q.ruch;
      const p = q.p?.krok(t, { dive: naciska, byl: q.bylo }, dt); if (p?.tekst) { w.slowa = p.tekst; w.tempo = p.tempo; const co = p.tekst === 'Puść!' ? 'pusc' : 'wcisnij'; if (q.rat?.co !== co) q.rat = { co, od: q.zeg, po: null }; if (uz.glos) { this.rady.length = 0; w.obraz = null; } } q.tempo = w.tempo;
    }
    const zaj = q && !q.koniec && q.uczy, przed = e && this.w.poziom(RUCH[e.k], teraz) === 2 && (e.s - m.s) / Math.max(20, m.v) < CISZA.przed + CISZA.po; if (this.napis && (this.napis.t -= dt) <= 0) this.napis = null; if (!this.napis && this.kol.length && (!uz.glos || (!zaj && !przed && !this.rady.length && this.cisza > CISZA.po + .2))) this.napis = { tekst: this.kol.shift().tekst, t: 2 }; w.napis = this.napis?.tekst || null;
    const r = this.rady[0]; if (r) { r.t -= dt; if (r.t <= 0) this.rady.shift(); else if (!uz.glos || !w.slowa) w.rada = r.tekst; if (uz.glos && w.rada) w.obraz = null; }
    return w;
  }
  // zdarzenia z fizyki: zderzenie albo przejechana przeszkoda. → { darmo } dla gry
  po(ok, teraz, e) {
    const q = this.teraz; if (!q || q.koniec || (e && e !== q.e)) return null; q.koniec = true; q.e.po = true; if (q.uczy) this.cisza = 0; this.wrog = null; const { ruch } = q; if (q.rat && q.rat.po === null) { q.sam ??= samodzielnie(q.rat.co, null); q.pomoc = true; } this.z.proba(ruch, this.m.time, { ok, nacisk: q.nacisk, trzymanie: q.trzym, pomoc: q.pomoc, sam: this.uz.zapis === false ? null : q.sam }); this.w.zapisz(ruch, ok && !(this.uz.praktyka && q.pomoc), teraz);
    const x = this.l.po(ruch, ok, q.pomoc); if (!ok) { const p = rada(ruch, q.nacisk, q.trzym); if (p) this.rady.push({ tekst: RADA[p], t: 1.8, ruch }); if (!this.uz.miejsca && x.powtorz) { this.postaw(ruch, this.m.s + Math.max(46, this.m.v) * CO); } }
    return { ...x, ruch, pomoc: q.pomoc, uczy: q.uczy };
  }
  zapis() { return { wiedza: this.w.k, lekcja: this.l.k }; }
}
