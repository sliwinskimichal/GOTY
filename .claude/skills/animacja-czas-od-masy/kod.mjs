// Ile powinien trwać ruch rzeczy o danej wielkości. Czas rośnie z pierwiastkiem wielkości: coś 4× większe rusza się 2× dłużej, a nie 4×.
const { sqrt, PI, log, max } = Math; export const G = 9.81;
// m – wymiar w metrach: droga spadania, wysokość skoku, długość zawieszenia, wysokość słupa, długość ciała
export const CZAS = {
  spada: (m) => sqrt(2 * m / G),                                        // puszczone z wysokości m
  skacze: (m) => 2 * sqrt(2 * m / G),                                   // w górę o m i z powrotem
  kolysze: (m) => 2 * PI * sqrt(m / G),                                 // pełny okres czegoś, co wisi na długości m: dzwon, lina, latarnia
  przewraca: (m, kat = 4) => .8165 * sqrt(m / G) * log(190 / kat),      // słup wysokości m pada w całości, zaczynając od przechyłu kat stopni
  chodzi: (m) => 1.1 * sqrt(m / 1.8),                                   // cykl kroku, skrętu, oddechu w wysiłku; m to wielkość ciała
};
// odwrotnie: jak duże wydaje się coś, co rusza się w takim czasie
export const WIELKOSC = { spada: (t) => G * t * t / 2, skacze: (t) => G * t * t / 8, kolysze: (t) => G * (t / 2 / PI) ** 2, przewraca: (t, kat = 4) => G * (t / .8165 / log(190 / kat)) ** 2, chodzi: (t) => 1.8 * (t / 1.1) ** 2 };
// Ile razy mniejsza wygląda rzecz przy innym przyspieszeniu: 22 m/s² robi z wieży 30 m wieżę 13 m. Dla toru po łuku: a = v²/promień
export const pomniejszenie = (a) => a / G;
// Coś musi spaść szybciej, bo zasłania albo zagraża: nie podkręcaj grawitacji, tylko pchnij w dół na starcie, a dalej niech spada naturalnie
export const pchnij = (m, czas) => { const v = max(0, m / czas - G * czas / 2); return { v, t: v > 0 ? czas : CZAS.spada(m) }; };
