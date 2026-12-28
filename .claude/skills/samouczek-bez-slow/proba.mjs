// Kto wykona nurkowanie i skok za pierwszym razem po samej lekcji, bez zwalniania czasu: słowa, strzałki, obraz nieruchomy, obraz w tempie gry. O udanym ruchu decydują okna z prawdziwej fizyki. Człowiek jest modelem: 40 zestawów założeń o tym, jak dokładnie odtwarza rytm i proporcję. Ilu ludzi zrozumie sam obrazek, tego ta próba nie mówi.
import fs from 'node:fs';
import path from 'node:path';
import { okna, uda, los, normalny, rece, Reka } from '../../warsztat/sceny/uczen.mjs';
import { wytnij, tla, zamknij } from '../../warsztat/sceny/katem.mjs';
import { katemS } from '../../warsztat/sceny/oko-szybkie.mjs';
import { TRASA } from '../../warsztat/sceny/hud.mjs';
import { ekran } from '../../warsztat/sceny/ekran.mjs';
import { czytanie } from '../interfejs-teksty-krotkie/kod.mjs';
import { LEKCJE, lekcja, W, H } from './kod.mjs';
export const N = Object.keys(LEKCJE), DZIS = { ster: 'Przesuwaj palcem, żeby kierować', taranuj: 'Taranuj piaskowiec. Przyspieszysz, ale stracisz chwyt.', omin: 'Czarny bazalt odbiera chwyt. Omijaj go.', krag: 'Jesteś w burzy. Jedź za bursztynem, omijaj niebieskie kręgi.', nurkuj: 'Przytrzymaj „Nurkuj”, żeby przejść pod płytą', skocz: 'Zanurkuj przed progiem i puść. Czerw wyskoczy.', ostroga: 'Przytrzymaj „Ostroga”. Spala bursztyn.' };
const STRZ = { ster: 'M7 12H17M9 7l-5 5 5 5M15 7l5 5-5 5', taranuj: 'M12 21V4M6 10l6-6 6 6', omin: 'M6 21V13C6 6 18 9 18 3M14 6l4-4 4 4', krag: 'M18 21V13C18 6 6 9 6 3M2 6l4-4 4 4', nurkuj: 'M12 3V20M6 14l6 6 6-6', skocz: 'M5 5V15l7 5 7-5V5M15 9l4-5 4 5', ostroga: 'M5 5l7 7-7 7M13 5l7 7-7 7' };
const ramka = (s) => `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;display:flex;align-items:center;justify-content:center;text-align:center">${s}</div>`;
// wersja → (lekcja, faza) → html w polu W × H
export const WAR = {
  'zwykła wersja (same słowa, dziś)': (n) => ramka(`<span style="font:600 17px/1.25 'DejaVu Sans',sans-serif;color:#f8ecd6;text-shadow:0 1px 3px #1c0c03">${DZIS[n]}</span>`),
  'same strzałki': (n) => ramka(`<svg width="64" height="64" viewBox="0 0 26 24"><path d="${STRZ[n]}" fill="none" stroke="#f8ecd6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`),
  'obraz nieruchomy': (n) => lekcja(n, { faza: .6 }),
  przepis: (n, f) => lekcja(n, { faza: f }),
};
const Z = { slab: [1.35, 1.75], ridge: [2.2, 1.2] }; // [s przed przeszkodą, s trzymania] pokazane na obrazku
// założenia: czas – błąd odtworzenia usłyszanego lub zobaczonego odstępu, skala – błąd przeliczenia nieruchomego rysunku na sekundy
export const LUDZIE = (n = 40, ziarno = 3) => { const r = los(ziarno), a = rece(n, ziarno + 8); return a.map((p, i) => ({ ...p, czas: .08 + .17 * ((i * 7 % n) + r()) / n, skala: .2 + .3 * ((i * 11 % n) + r()) / n })); };
export async function wykona(wersja, zna, { n = 40, razy = 60, ziarno = 3 } = {}) {
  await okna(); const r = los(ziarno + 50), wy = []; for (const p of LUDZIE(n, ziarno)) { let ok = 0; for (const k of ['slab', 'ridge']) for (let i = 0; i < razy; i++) { let t, h; const [a, b] = Z[k], G = () => normalny(r), d = p.drzy;
    if (wersja.startsWith('zwykła') && !zna) { t = 3.5 * r(); h = .1 + 2 * r(); } else if (wersja.startsWith('zwykła') || wersja === 'same strzałki') [t, h] = new Reka(p, r).raz(k); else if (wersja === 'obraz nieruchomy') { const q = Math.exp(p.skala * G()); t = a * q * (1 + p.czas * G()) + d * G(); h = b * q * (1 + p.czas * G()) + d * G(); } else { t = a * (1 + p.czas * G()) + d * G(); h = b * (1 + p.czas * G()) + d * G(); }
    if (uda(k, Math.max(0, t), Math.max(.1, h))) ok++; } wy.push(ok / razy / 2 * 100); } return { s: wy.reduce((a, b) => a + b, 0) / wy.length, wy }; }
const E = 6; export async function rozroznia(f) { const T = await tla(TRASA, [70, 330, W, H]), K = []; for (const n of N) K.push(await Promise.all([wytnij(f(n, .6), W, H)])); const r = katemS(K, T, E, { n: 200, ujec: 5 }); return r; }
export const PATRZY = { 'zwykła wersja (same słowa, dziś)': N.reduce((s, n) => s + czytanie(DZIS[n]) / N.length, 0), 'same strzałki': .3, 'obraz nieruchomy': .6, przepis: 2.7 + .25 };
export default {
  pytanie: 'Czy ktoś, kto nie zna języka gry, wykona nurkowanie i skok za pierwszym razem po samej lekcji?',
  miary: [{ n: 'udane pierwsze podejście, osoba nie zna języka (płyta i grzbiet, bez zwalniania czasu)', j: '%', cel: '>', prog: 75 }, { n: 'to samo, osoba zna język', j: '%', cel: '>', prog: 75 }, { n: 'lekcje odróżnione jednym spojrzeniem 6° od środka wzroku (14 = zgadywanie)', j: '%', cel: '>', prog: 90 }, { n: 'jak długo trzeba patrzeć na lekcję', j: 's' }],
  warianty: Object.fromEntries(Object.keys(WAR).map((k, i) => [k, async () => { const a = await wykona(k, false), b = await wykona(k, true), o = i ? (await rozroznia(WAR[k])).p : null; await zamknij(); return [a.s, b.s, o, PATRZY[k]]; }])),
  // ten sam kadr jazdy: dzisiejsze zdanie i trzy chwile lekcji bez słów
  async obraz(lab) { const L = [], w = [['dziś', WAR['zwykła wersja (same słowa, dziś)']('skocz')], ['przepis: skok, trzymaj', lekcja('skocz', { faza: .26 })], ['przepis: skok, puszczone', lekcja('skocz', { faza: .68 })], ['przepis: pod płytą', lekcja('nurkuj', { faza: .62 })], ['przepis: omijanie palcem', lekcja('omin', { faza: .45 })], ['przepis: ostroga', lekcja('ostroga', { faza: .5 })]]; for (const [n, h] of w) { const p = await ekran({ obraz: 'trasa-3', dpr: 2, html: `<div style="position:absolute;left:74px;top:334px;width:${W}px;height:${H}px">${h}</div>` }), q = path.join(lab.tmp, `bs-${L.length}.png`); fs.writeFileSync(q, await p.screenshot({ clip: { x: 36, y: 300, width: 340, height: 160 } })); await p.context().close(); L.push({ plik: q, podpis: n }); } return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L, { szer: 380, kol: 2, limit: 88000 }); },
};
