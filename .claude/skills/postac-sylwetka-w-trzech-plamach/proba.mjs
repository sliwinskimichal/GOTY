// Próba: sześć póz jeźdźca, trzy światła, pięć teł. Jak mały może być, żeby gracz kątem oka odróżnił pozę w 80%?
import { POZY6, postac, klasyOka, tlaOka, PXO, MATJ, zGry } from '../../warsztat/sceny/jezdziec.mjs';
import { prog, trafne } from '../../warsztat/sceny/oko.mjs';
import { PALETA3, PLAMY, palette, jasnosc } from './kod.mjs';
const br = [.155, .095, .058], JED = palette(Array(9).fill(br)), KAZDA = palette([[.155, .095, .058], [.21, .15, .09], [.11, .085, .06], [.17, .075, .035], [.12, .06, .03], [.16, .13, .11], [.06, .03, .01], [.16, .09, .05], [.24, .17, .10]]);
const zmierz = async (lab, p) => { const T = await tlaOka(lab), K = await klasyOka(lab, Object.values(POZY6).map((s) => postac(s)), { mat: MATJ(p) }); return [prog(K, T, PXO, { n: 30, kroki: 4 }), trafne(K, T, PXO, 70, { n: 30 }).p]; };
export default {
  pytanie: 'Jak mała może być postać, żeby jednym rzutem oka odróżnić jej sześć póz na każdym tle?',
  miary: [{ n: 'najmniejsza czytelna wysokość postaci', j: 'px CSS', cel: '<', prog: 50 }, { n: 'trafne rozpoznania przy 70 px', j: '%' }, { n: 'różnica jasności góry i dołu', j: '' }],
  warianty: { 'zwykła wersja': async (lab) => [...(await zmierz(lab, JED)), 0], 'każda część w innym średnim odcieniu': async (lab) => [...(await zmierz(lab, KAZDA)), jasnosc([.21, .15, .09]) - jasnosc(br)], przepis: async (lab) => [...(await zmierz(lab, PALETA3)), jasnosc(PLAMY.gora) - jasnosc(PLAMY.dol)] },
  async obraz(lab) { const o = [], M = postac(POZY6.jazda), N = postac(POZY6['skręt w prawo']); for (const [p, n] of [[JED, 'jedna barwa'], [KAZDA, 'średnie odcienie'], [PALETA3, 'przepis: trzy plamy']]) for (const Q of [M, N]) o.push({ plik: (await zGry(lab, Q, { udzial: .2, okno: 2.4, mat: MATJ(p), licz: false })).plik, podpis: n }); for (const [p, n] of [[JED, 'jedna barwa, 60 px'], [KAZDA, 'średnie, 60 px'], [PALETA3, 'przepis, 60 px']]) for (const Q of [M, N]) o.push({ plik: (await zGry(lab, Q, { udzial: .066, okno: 2.4, ss: 1, mat: MATJ(p), licz: false })).plik, podpis: n }); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 215, kol: 6 }); },
};
