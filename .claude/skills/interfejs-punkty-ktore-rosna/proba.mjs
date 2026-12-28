// Prawdziwe punkty z dwóch przejazdów (mistrz 31 zdarzeń na minutę, nowicjusz 19) i model oka: czy widać, że punkty właśnie wpadły.
import { BARWY } from '../interfejs-jedno-znaczenie-koloru/kod.mjs';
import { dziennik } from '../../warsztat/dziennik.mjs';
import { wytnij, tla, katem, zamknij } from '../../warsztat/sceny/katem.mjs';
import { TRASA } from '../../warsztat/sceny/hud.mjs';
import { napis } from '../interfejs-czytelnosc-na-jasnym/kod.mjs';
import { Licznik, Dopisek, DOPISEK, liczba } from './kod.mjs';
const los = (z) => () => (z = (z * 16807) % 2147483647) / 2147483647, CIEN = 'text-shadow:0 0 2px rgba(28,12,3,.75),0 1px 14px rgba(28,12,3,.62)';
const skok = () => ({ p: 0, dodaj(i) { this.p += i; }, krok() { return this.p; } }), stale = () => ({ p: 0, c: 0, dodaj(i) { this.c += i; }, krok(dt) { this.p = Math.min(this.c, this.p + 400 * dt); return Math.round(this.p); } });
const licz = (n) => `<div style="position:absolute;right:10px;top:16px;font:400 32px/1 'Arsenal SC';color:#f8ecd6;${CIEN}">${liczba(n)}</div>`, dopisek = (i) => `<div style="position:absolute;right:10px;top:54px;font:700 16px/1.2 'National Park';color:#f8ecd6;${CIEN}">Kolumna +${i}</div>`;
const obok = (i) => `<div style="position:absolute;left:0;right:0;top:20px;text-align:center;font-weight:700;line-height:1;${napis(DOPISEK.px, { barwa: BARWY.wez })}">+${i}</div>`;
// [licznik, rysunek (liczba, nagroda), odległość od środka wzroku, kawałek kadru]
export const WAR = { 'zwykła wersja': [skok, (n) => licz(n), 9.5, [0, 20, 400, 160]], 'stałe tempo 400 na sekundę': [stale, (n) => licz(n), 9.5, [0, 20, 400, 160]], 'dziś w grze (skok i dopisek pod licznikiem)': [skok, (n, i) => licz(n) + (i ? dopisek(i) : ''), 9.5, [0, 20, 400, 160]], przepis: [() => new Licznik(), (n, i) => (i ? obok(i) : ''), 3, [60, 260, 330, 260]] };
async function zmierz([nowy, rys, E, kad]) { let zle = 0, n = 0, naj = 0; for (const bot of [{}, { lag: .3, pump: false }]) { const D = await dziennik({ bot, wznow: true }), L = nowy(); let c = 0, j = 0, od = -1, os = 1; const Z = D.ev.filter((e) => e.t === 'score'); for (let k = 0; k < D.n; k++) { while (j < Z.length && Z[j].k === k) { L.dodaj(Z[j].p); c += Z[j].p; os = Z[j].p; j++; } const w = L.krok(D.dt); n++; if (Math.abs(w - c) > os * .1) { zle++; if (od < 0) od = k; naj = Math.max(naj, (k - od + 1) * D.dt); } else od = -1; } }
  // co widać 80 ms po zdarzeniu. Licznik w rogu leży 9,5° od miejsca, na które patrzy gracz, a dopisek z przepisu 3° (78 px nad rozbitą rzeczą)
  const R = los(3), T = await tla(TRASA, kad), K = [[], []]; for (let i = 0; i < 8; i++) { const a = Math.round(2000 + R() * 30000), p = Math.round(90 + R() * 220), L = nowy(); L.dodaj(a); for (let q = 0; q < 6000; q++) L.krok(1 / 60); K[0].push(await wytnij(rys(a, 0), 170, 80)); L.dodaj(p); let w; for (let q = 0; q < 5; q++) w = L.krok(1 / 60); K[1].push(await wytnij(rys(w, p), 170, 80)); } const r = katem(K, T, E, { n: 80 }); return [r.p, zle / n * 100, naj, (await pierwsza(nowy)) * 1000]; }
// ile mija do pierwszej zmiany o co najmniej jedną piątą nagrody
async function pierwsza(nowy) { let s = 0; for (const p of [90, 215, 1100]) { const L = nowy(); L.dodaj(5000); for (let q = 0; q < 6000; q++) L.krok(1 / 60); L.dodaj(p); for (let q = 1; q < 600; q++) if (L.krok(1 / 60) - 5000 >= p * .2) { s += q / 60; break; } } return s / 3; }
export default {
  pytanie: 'Czy gracz widzi, że właśnie dostał punkty, i czy liczba na ekranie szybko mówi prawdę?',
  miary: [{ n: 'zauważone punkty 80 ms po zdarzeniu, kątem oka (50 = zgadywanie)', j: '%', cel: '>', prog: 90 }, { n: 'część jazdy, w której licznik pokazuje nieprawdę', j: '%', cel: '<', prog: 15 }, { n: 'najdłużej bez prawdy', j: 's', cel: '<', prog: 1.5 }, { n: 'pierwsza widoczna zmiana liczby', j: 'ms', cel: '<', prog: 40 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, v]) => [k, async () => { const r = await zmierz(v); await zamknij(); return r; }])),
};
