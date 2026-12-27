// Ubranie jako trzy plamy: jasna góra, ciemny dół, średnie dodatki. Jasne i ciemne obok siebie odcina się od każdego tła, więc postać czyta się w kilkudziesięciu pikselach.
// numery materiałów jak w postac-siatka-z-pola-postaci: 0 szata, 1 len, 2 spód, 3 skóra, 4 ciało, 5 żelazo, 6 szkło, 7 drewno, 8 lina
export const PLAMY = { gora: [.42, .34, .23], dol: [.014, .022, .050], spod: [.020, .018, .020], skora: [.10, .05, .025], zelazo: [.16, .13, .11], drewno: [.16, .09, .05], lina: [.38, .27, .16] };
const v = (c) => `vec3(${c.map((x) => x.toFixed(3)).join(',')})`;
export const palette = (t) => `vec3 paleta(int k, inout Mt m){ if(k==5) m.metal=.7; if(k==6) m.szor=.12; ${t.map((c, i) => `if(k==${i}) return ${v(c)};`).join(' ')} return vec3(.2); }`;
export const PALETA3 = palette([PLAMY.dol, PLAMY.gora, PLAMY.spod, PLAMY.skora, [.12, .06, .03], PLAMY.zelazo, [.06, .03, .01], PLAMY.drewno, PLAMY.lina]);
// jasność odczuwana (0…1) koloru odbijanego; różnica góry i dołu ma być większa od .35
const f = (x) => Math.cbrt(x); export const jasnosc = ([r, g, b]) => .2104542553 * f(.4122214708 * r + .5363325363 * g + .0514459929 * b) + .7936177850 * f(.2119034982 * r + .6806995451 * g + .1073969566 * b) - .0040720468 * f(.0883024619 * r + .2817188376 * g + .6299787005 * b);
