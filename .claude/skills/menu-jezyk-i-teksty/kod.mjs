// Wszystkie napisy gry w jednym miejscu, z odmianą przez liczby i gotowe na drugi język. Odmianę liczy przeglądarka (Intl.PluralRules), więc nie trzeba pisać reguł.
// Wzór: 'Do {medal} brakuje {n} {n|punktu|punktów|punktów}'. Formy po | idą w kolejności KOLEJNOSC danego języka. Dodatkowa, ostatnia forma służy ułamkom: 1,5 punktu
export const KOLEJNOSC = { pl: ['one', 'few', 'many'], en: ['one', 'other'] };
export function teksty(slowniki, jezyk) {
  const J = slowniki[jezyk] ? jezyk : Object.keys(slowniki)[0], S = slowniki[J], Z = slowniki[Object.keys(slowniki)[0]], R = new Intl.PluralRules(J), L = new Intl.NumberFormat(J, { useGrouping: 'always' }), K = KOLEJNOSC[J];
  // twarda spacja po liczbie i po krótkich słowach, żeby wiersz nie kończył się na „w” ani na samej liczbie
  const lam = (t) => t.replace(/(\d) (?=\p{L})/gu, '$1\u00a0').replace(/(^|[\s(„])([aiouwzAIOUWZ]) /g, '$1$2\u00a0');
  const t = (k, d = {}) => lam((S[k] ?? Z[k] ?? k).replace(/\{(\w+)((?:\|[^}|]*)*)\}/g, (_, n, f) => { const v = d[n]; if (!f) return typeof v === 'number' ? L.format(v) : v ?? ''; const F = f.slice(1).split('|'), i = K.indexOf(R.select(v)); return F[i < 0 ? F.length - 1 : i]; }));
  return Object.assign(t, { jezyk: J });
}
// język z ustawień telefonu, jeśli gra go ma
export const wybierz = (slowniki, okno = window) => (okno.navigator.languages ?? [okno.navigator.language]).map((j) => j.slice(0, 2)).find((j) => slowniki[j]) ?? Object.keys(slowniki)[0];
// kontrola przy składaniu gry: brakujące klucze, inne dane w środku, zła liczba form, za długi napis. max = { klucz: znaków }
export function sprawdz(slowniki, max = {}) { const zle = [], [P, ...I] = Object.keys(slowniki), dane = (t) => [...new Set([...t.matchAll(/\{(\w+)/g)].map((m) => m[1]))].sort().join(); for (const J of [P, ...I]) for (const k of new Set([...Object.keys(slowniki[P]), ...Object.keys(slowniki[J])])) { const a = slowniki[P][k], b = slowniki[J][k]; if (b === undefined) zle.push(`${J}: brak „${k}”`); else if (a === undefined) zle.push(`${J}: zbędny „${k}”`); else { if (dane(a) !== dane(b)) zle.push(`${J}: „${k}” ma inne dane`); for (const [, f] of b.matchAll(/\{\w+((?:\|[^}|]*)+)\}/g)) if (![0, 1].includes(f.split('|').length - 1 - KOLEJNOSC[J].length)) zle.push(`${J}: „${k}” ma złą liczbę form`); if (max[k] && b.replace(/\{\w+\|([^}|]*)[^}]*\}/g, '$1').length > max[k]) zle.push(`${J}: „${k}” dłuższy niż ${max[k]} znaków`); } } return zle; }
// sztuczny język do prób układu: o 40% dłuższy, z ogonkami i nawiasami, które pokazują ucięcie
export const wydluz = (t) => { const s = t.replace(/[aeoucszn]/g, (c) => 'áéóúćśźń'['aeoucszn'.indexOf(c)]), n = Math.ceil(t.length * .4), dod = 'ȧ ȯdżȳ wędŗuĵą '.repeat(1 + (n >> 3)).slice(0, Math.max(0, n - 2)); return `[${s}${dod.trimEnd()}]`; };
