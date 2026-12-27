// Wielkość postaci liczona od tego, co gracz ma z niej odczytać, w pikselach CSS, a nie w procentach ekranu. Piksel CSS to wszędzie prawie ten sam kąt widzenia.
// najmniejsza czytelna wysokość (px CSS na 1,8 m postaci) zmierzona modelem oka: poza, zapowiedź skrętu tułowiem, sama głowa z tyłu
export const PROGI = { poza: 40, skret: 74, glowa: 150 };
// ile px CSS ma mieć postać, żeby dało się odczytać dany sygnał z zapasem
export const potrzebne = (sygnaly = ['poza', 'skret'], zapas = 1.45) => Math.max(...sygnaly.map((s) => PROGI[s])) * zapas;
// H – wysokość ekranu w px CSS, pole – pionowe pole widzenia (rad), wzrost – metry w scenie
export const odleglosc = (px, H, pole, wzrost = 1.8) => (H / 2 / Math.tan(pole / 2)) * wzrost / px;
export const wysokosc = (d, H, pole, wzrost = 1.8) => (H / 2 / Math.tan(pole / 2)) * wzrost / d;
// Ustawienie kamery dla ekranu W×H: pole widzenia według krótszego boku, odległość z wielkości postaci. skala – o ile postać jest większa od prawdziwej. Kamera nie podjeżdża bliżej niż najblizej metrów: brakującą wielkość oddaje skala, najwyżej do 1,7
export function kamera(W, H, { px = potrzebne(), poleDl = 1.20, poleKr = .98, najblizej = 11, najdalej = 21, skala = 1.35 } = {}) { const por = Math.max(0, Math.min(1, (H / W - .6) / 1.2)), pole = poleKr + (poleDl - poleKr) * por; let s = skala, d = odleglosc(px, H, pole, 1.8 * s); if (d < najblizej) { s = Math.min(1.7, s * najblizej / d); d = najblizej; } if (d > najdalej) d = najdalej; return { d, pole, skala: s, px: wysokosc(d, H, pole, 1.8 * s) }; }
