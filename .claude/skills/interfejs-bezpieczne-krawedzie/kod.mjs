// Odstęp od krawędzi: większa z dwóch liczb (własny odstęp, wcięcie telefonu), a nie ich suma. Zaokrąglony róg i gesty systemu mają własne liczby.
export const KRAWEDZ = { odstep: 16, gest: 32, dolny: 24 }; // px CSS: zwykły odstęp (chroni róg o promieniu do 55 px), pas gestu „wstecz” przy bokach (ok. 24 px i zapas), pas gestu u dołu
// element w samym rogu mieści się za łukiem o promieniu r, gdy odstęp od obu krawędzi wynosi co najmniej r·(1 − 1/√2)
export const rog = (r) => Math.ceil(r * .29289);
// zmienne --gor, --pra, --dol, --lew: jedyne odległości od krawędzi, których używa interfejs. Pierwszy wiersz działa tam, gdzie nie ma env()
export const css = ((o, d) => `:root{--gor:${o}px;--pra:${o}px;--dol:${d}px;--lew:${o}px}@supports(top:max(1px,env(safe-area-inset-top,0px))){:root{--gor:max(${o}px,env(safe-area-inset-top,0px));--pra:max(${o}px,env(safe-area-inset-right,0px));--dol:max(${d}px,env(safe-area-inset-bottom,0px));--lew:max(${o}px,env(safe-area-inset-left,0px))}}`)(KRAWEDZ.odstep, KRAWEDZ.dolny);
// gałka pojawia się pod palcem, więc przy brzegu brakuje miejsca na pełny skręt: po tej stronie wystarczy krótszy ruch. x – gdzie palec dotknął, w – szerokość ekranu
export const zasieg = (x, w, pelny = 54, brzeg = 6) => ({ lewo: Math.max(18, Math.min(pelny, x - brzeg)), prawo: Math.max(18, Math.min(pelny, w - brzeg - x)) });
// systemowe „wstecz” zabiera dotyk, który ZACZYNA się przy bocznej krawędzi: przycisków i podpowiedzi steru nie stawiaj bliżej niż KRAWEDZ.gest
export const wPasieGestu = (q, w) => q.x < KRAWEDZ.gest - 8 || q.x + q.w > w - KRAWEDZ.gest + 8;
