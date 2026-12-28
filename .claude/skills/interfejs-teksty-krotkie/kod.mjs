// Komunikat w czasie jazdy: najwyżej trzy słowa, zaczyna się od czynności i pojawia się tyle metrów wcześniej, żeby zdążyć przeczytać i zareagować.
export const LIMIT = { slowa: 3, znaki: 24 }, ODRUCH = .55, ZAPAS = .5; // s
export const slowa = (t) => t.trim().split(/\s+/).filter((s) => /[\p{L}\d]/u.test(s)).length;
// czas czytania po polsku w sekundach: przeniesienie wzroku .25 s i .343 s na słowo
export const czytanie = (t) => .25 + slowa(t) * .343;
// jak długo ma wisieć: dwa spokojne przeczytania, najmniej 1,6 s
export const naEkranie = (t) => Math.max(1.6, 2 * czytanie(t));
// ile metrów przed rzeczą pokazać; manewr – ile sekund przed nią trzeba zacząć działać, v – prędkość w m/s
export const kiedy = (t, manewr, v) => (czytanie(t) + manewr + ODRUCH + ZAPAS) * v;
// karta aktu i komunikat dzielą jeden pas ekranu. Komunikat z terminem, który wypadłby w czasie karty, idzie CAŁY przed nią. od – miejsce z cel − kiedy(…), karty – początki aktów w metrach, trwa – czas karty
export const przedKarta = (od, t, karty, v, trwa = 3.6) => { const c = (naEkranie(t) + .3) * v, a = karty.find((k) => od + c > k && od < k + trwa * v); return a === undefined ? od : a - c; };
// uwagi do tekstu; pusta lista = można pokazać w czasie jazdy
export function uwagi(t) { const U = [], n = slowa(t), a = t.trim().split(/\s+/)[0].replace(/[^\p{L}]/gu, ''); if (n > LIMIT.slowa) U.push(`${n} słów zamiast najwyżej ${LIMIT.slowa}`); if ([...t].length > LIMIT.znaki) U.push('za długi na jeden wiersz'); if (/[.!?].+/.test(t.trim())) U.push('dwa zdania'); if (!/^nie$/i.test(a) && !/(j|dź|ść|ć|ń|p|ź)$/i.test(a)) U.push('nie zaczyna się od czynności'); return U; }
