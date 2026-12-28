// Pół minuty na trzy rzeczy: skutek, który widzi każdy (nawet ktoś, kto nie dotknął ekranu), skutek własnego ruchu i cel. audyt() liczy to z dziennika zdarzeń, PLAN mówi, co i kiedy postawić.
export const DUZE = ['smash', 'leap', 'bell', 'strike', 'wild'];
// ev: [{ t: sekunda, co: nazwa, rodzaj? }] jednego przejazdu, bierny: to samo dla kogoś, kto niczego nie dotyka
export function audyt(ev, bierny, { ile = 30 } = {}) {
  const w = ev.filter((q) => q.t <= ile), klucz = (q) => q.co + (q.rodzaj ? ' ' + q.rodzaj : ''), nowe = []; for (const q of w) if (!nowe.some((n) => n.k === klucz(q))) nowe.push({ k: klucz(q), t: q.t });
  const duzy = (l) => l.find((q) => DUZE.includes(q.co))?.t ?? Infinity, b = new Set(bierny.filter((q) => q.t <= ile).map(klucz)); let luka = 0, ost = 0; for (const n of [...nowe, { t: ile }]) { luka = Math.max(luka, n.t - ost); ost = n.t; }
  // własny – pierwsza rzecz, której bierna osoba nie dostała w tym samym czasie
  const licz = (l, k, t) => l.filter((q) => klucz(q) === k && q.t <= t + .7).length, wlasny = w.find((q) => licz(ev, klucz(q), q.t) > licz(bierny, klucz(q), q.t))?.t ?? Infinity;
  return { skutek: duzy(w), skutekBierny: duzy(bierny), wlasny, luka, nowe: nowe.length, lista: nowe, b };
}
// Kolejność w sekundach jazdy. Bez ruchu – stoi na środku trasy, więc zdarza się samo
export const PLAN = [{ t: 0, co: 'cel na horyzoncie' }, { t: 5, co: 'mała rzecz do skruszenia na środku trasy', bezRuchu: true }, { t: 8, co: 'pierwszy łuk bursztynu, który uczy skręcać' }, { t: 13, co: 'wieża na końcu tego łuku' }, { t: 19, co: 'duży mur na środku', bezRuchu: true }, { t: 24, co: 'zagrożenie za plecami' }, { t: 28, co: 'pierwszy nowy ruch' }];
