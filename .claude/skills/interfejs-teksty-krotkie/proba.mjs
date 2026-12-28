// Dziesięć prawdziwych komunikatów gry w miejscach, w których się pojawiają, i prędkość z dwóch przejazdów: czy gracz zdąży przeczytać, zanim trzeba działać.
import { dziennik } from '../../warsztat/dziennik.mjs';
import { czytanie, kiedy, slowa, uwagi, ODRUCH } from './kod.mjs';
// [miejsce komunikatu, ile metrów dalej jest rzecz (0 – bez terminu), ile sekund wcześniej trzeba zacząć, dziś, zwykły samouczek, krótko]
export const KOM = [
  [70, 590, .3, 'Przesuwaj palcem, żeby kierować', 'Aby kierować czerwiem, przesuwaj palec w lewo lub w prawo po ekranie.', 'Kieruj palcem'],
  [500, 160, .35, 'Taranuj piaskowiec. Przyspieszysz, ale stracisz chwyt.', 'Możesz taranować ruiny z piaskowca. Każde uderzenie zwiększa prędkość, ale zmniejsza chwyt jeźdźca.', 'Taranuj piaskowiec'],
  [1190, 210, .6, 'Przytrzymaj „Nurkuj”, żeby przejść pod płytą', 'Przytrzymaj przycisk „Nurkuj”, żeby czerw zanurkował i przepłynął pod kamienną płytą.', 'Przytrzymaj „Nurkuj”'],
  [1600, 205, 2.05, 'Zanurkuj przed progiem i puść. Czerw wyskoczy.', 'Zanurkuj przed progiem i puść przycisk w odpowiedniej chwili, a czerw wyskoczy nad przeszkodę.', 'Nurkuj i puść'],
  [1960, 0, 0, 'Przytrzymaj „Ostroga”. Spala bursztyn.', 'Przytrzymaj przycisk „Ostroga”, aby przyspieszyć. Zużywa to zebrany bursztyn.', 'Przytrzymaj „Ostroga”'],
  [3330, 110, .35, 'Czarny bazalt odbiera chwyt. Omijaj go.', 'Uważaj na czarny bazalt. Nie da się go zniszczyć, a zderzenie odbiera dużo chwytu.', 'Omijaj czarny bazalt'],
  [5075, 175, .35, 'Kolos na wprost. Masz chwyt? Taranuj.', 'Przed tobą kolos. Jeśli masz dość chwytu, możesz go staranować i zdobyć dużo punktów.', 'Taranuj kolosa'],
  [7560, 220, .6, 'Coś płynie pod piaskiem. Trzymaj się środka.', 'Pod piaskiem płynie coś wielkiego. Trzymaj się środka doliny, żeby na to nie wpaść.', 'Trzymaj się środka'],
  [8840, 120, .6, 'Jesteś w burzy. Jedź za bursztynem, omijaj niebieskie kręgi.', 'Jesteś w środku burzy. Jedź za śladem bursztynu i omijaj niebieskie kręgi, bo uderzają w nie pioruny.', 'Omijaj niebieskie kręgi'],
  [11830, 0, 0, 'Widać Wrota. Nie zwalniaj.', 'Na horyzoncie widać już Wrota. Nie zwalniaj, bo burza jest tuż za tobą.', 'Nie zwalniaj'],
];
export const WAR = { 'zwykła wersja': [4, false], 'dziś w grze': [3, false], 'krótko, w dzisiejszych miejscach': [5, false], przepis: [5, true] };
async function zmierz([k, czas]) { let ok = 0, n = 0, oczy = 0, sl = 0, uw = 0; for (const bot of [{}, { lag: .3, pump: false }]) { const D = await dziennik({ bot, wznow: true }); for (const q of KOM) { const [s, dalej, manewr] = q, t = q[k], v = D.v[Math.max(0, D.s.findIndex((x) => x >= s))], c = czytanie(t); oczy += c; sl += slowa(t); uw += uwagi(t).length ? 1 : 0; n++; if (!dalej) { ok++; continue; } const d = czas ? Math.max(dalej, kiedy(t, manewr, v)) : dalej; if (d / v - manewr - ODRUCH >= c) ok++; } } return [ok / n * 100, oczy / n, sl / n, uw / n * 100]; }
export default {
  pytanie: 'Czy gracz zdąży przeczytać komunikat, zanim trzeba zrobić to, o czym mówi?',
  miary: [{ n: 'komunikaty przeczytane na czas', j: '%', cel: '>', prog: 98 }, { n: 'wzrok poza drogą na jeden komunikat', j: 's', cel: '<', prog: 1.3 }, { n: 'słowa w komunikacie', cel: '<', prog: 3.1 }, { n: 'komunikaty z uwagami', j: '%', cel: '<', prog: 1 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, v]) => [k, () => zmierz(v)])),
};
