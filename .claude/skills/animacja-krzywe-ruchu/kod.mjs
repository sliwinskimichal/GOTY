// Krzywa ruchu wynika z przyczyny ruchu, a nie z gustu. Każda zamienia czas 0…1 na drogę 0…1.
const { exp, min, max } = Math, C = (t) => min(1, max(0, t));
export const KRZYWE = {
  spada: (t) => C(t) * C(t),                                  // ciężar: rusza wolno, uderza z pełną prędkością. Kamień, kurtyna, młot
  hamuje: (t) => C(t) * (2 - C(t)),                           // rzucone w górę albo sunące po piasku: rusza od razu, staje łagodnie
  siega: (t) => { t = C(t); return t * t * t * (10 - 15 * t + 6 * t * t); }, // ciało i kamera: najmniej szarpnięcia, wolno na obu końcach
  odpowiada: (t) => 1 - (1 - C(t)) ** 4,                      // ekran odpowiada na palec: połowa drogi w 16% czasu
  znika: (t) => C(t) ** 3,                                    // coś odjeżdża z ekranu: ociąga się i ucieka
  osiada: (t) => (1 - exp(-4 * C(t))) / (1 - exp(-4)),        // pył, dym, falowanie, które gaśnie: coraz wolniej, bez wyraźnego końca
  jednostajnie: (t) => C(t),                                  // tylko to, co naprawdę jedzie równo: chmury, taśma, pasek z czasem
};
// Te same krzywe w CSS (dopasowane próbą w przeglądarce)
export const CSS = { spada: 'cubic-bezier(.333,0,.667,.333)', hamuje: 'cubic-bezier(.333,.667,.667,1)', siega: 'cubic-bezier(.5,0,.508,1.01)', odpowiada: 'cubic-bezier(.219,.835,.396,1.037)', znika: 'cubic-bezier(.333,0,.667,0)', osiada: 'cubic-bezier(.149,.55,.272,.96)', jednostajnie: 'linear' };
// Pytanie → krzywa. Kolejność ma znaczenie: pierwszy pasujący warunek wygrywa
export const dobierz = ({ palec, znika, spada, uderza, wPiasku, wPowietrzu, cialo, kamera, staleTempo } = {}) => (palec ? 'odpowiada' : znika ? 'znika' : spada || uderza ? 'spada' : wPiasku ? 'hamuje' : wPowietrzu ? 'osiada' : cialo || kamera ? 'siega' : staleTempo ? 'jednostajnie' : 'siega');
