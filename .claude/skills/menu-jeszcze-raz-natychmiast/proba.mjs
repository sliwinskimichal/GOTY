// Próba: kilkadziesiąt prawdziwych upadków. Po każdym gracz chce grać dalej i od razu stuka w ekran. Kiedy znów steruje, kiedy jest z powrotem w miejscu upadku i czy druga próba jest uczciwa?
import { powtorka, przywroc } from '../../warsztat/sceny/powtorka.mjs';
import { Chwile, JeszczeRaz, CZAS } from './kod.mjs';
const REAKCJA = .5, STUKA = .2;
// gracz stuka co 0,2 s, a przedtem kończą się wciśnięcia zlecone przed upadkiem (wLocie)
const przepis = (wLocie) => { const j = new JeszczeRaz(), dt = 1 / 60; j.upadek(); let t = 0, nast = REAKCJA; const L = wLocie.slice(); for (; t < 5; ) { t += dt; let s = false; if (L.length && t >= L[0]) { L.shift(); s = true; } if (t >= nast) { nast += STUKA; s = true; } if (j.krok(dt, s).ster) break; } return t; };
export const SPOSOBY = { 'zwykła wersja': { czekanie: () => 2.7 + REAKCJA + .39, wroc: (m) => m.reset(m.cp) }, 'natychmiast od początku aktu': { czekanie: (w) => Math.max(.05, w[0] ?? .25), wroc: (m) => m.reset(m.cp) }, przepis: { czekanie: przepis, wroc: (m, ch) => przywroc(m, ch.wez()) } };
let W = null; const wynik = () => (W ||= powtorka(SPOSOBY, Chwile));
// Jak długo widać przyczynę, zanim ekran się zmieni
const widac = { 'zwykła wersja': () => 2.7, 'natychmiast od początku aktu': (r) => r.ster, przepis: (r) => r.ster - CZAS.ster };
export default {
  pytanie: 'Po upadku gracz chce grać dalej. Ile czasu mu zabieramy i czy wraca tam, gdzie był?',
  miary: [{ n: 'od upadku do steru, gdy gracz od razu stuka', j: 's', cel: '<', prog: 1 }, { n: 'od upadku do powrotu w to samo miejsce trasy', j: 's', cel: '<', prog: 10 }, { n: 'przyczyna widoczna, zanim obraz się zmieni', j: 's', cel: '>', prog: .4 }, { n: 'druga próba bota bez błędów udana', j: '%', cel: '>', prog: 95 }, { n: 'zapis jednej chwili', j: 'ms' }],
  warianty: Object.fromEntries(Object.keys(SPOSOBY).map((k) => [k, async () => { const w = await wynik(), r = w[k]; return [r.ster, r.czas, widac[k](r), r.udane, k === 'przepis' ? w.zapisMs : 0]; }])),
};
