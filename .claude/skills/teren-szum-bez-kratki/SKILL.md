---
name: teren-szum-bez-kratki
description: Szum do wydm i skał, po którym nie widać kwadratowej siatki, identyczny w JS i w shaderze. Sięgnij, gdy teren z szumu układa się w rzędy równoległe do osi, gdy fizyka i obraz muszą znać tę samą wysokość albo gdy potrzebujesz dokładnego nachylenia bez dodatkowych próbek.
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: wycinek, stabilnosc
  sprawdzony: 2026-12-28
---

# Szum bez kratki

## Problem

Szum na kwadratowej kratce, jak w dzisiejszej grze, kładzie grzbiety i doliny wzdłuż osi świata. Przy niskim słońcu widać poziome i pionowe pasy, a pustynia zdradza, że zrobił ją komputer.

## Przepis

1. Weź szum simpleksowy: punkt leży w trójkącie, nie w kwadracie, więc liczą się trzy narożniki zamiast czterech.
2. Kierunki w narożnikach wybieraj z 24 równych, a nie z 4 albo 8.
3. Narożnik zamieniaj na kierunek mieszaniem liczb całkowitych. `fract(sin(x)*43758.)` daje inne wyniki na różnych telefonach i powtarza się daleko od początku trasy.
4. Ten sam wzór trzymaj w JS i w GLSL. Fizyka i obraz dostają wtedy tę samą wysokość bez przesyłania tekstury.
5. Każdą następną oktawę obróć o 36,87° i zagęść 2,03 raza. Obrót liczb 0,8 i 0,6 nie wymaga sinusa.
6. Do światła używaj `szumD` / `szumB`: wartość i dokładne nachylenie z jednego wywołania.

## Kod

const h = 12 * oktawy(x / 180, s / 180, 4);         // −12…12 m
const [n, dx, ds] = szumD(x / 180, s / 180);        // nachylenie bez różnic skończonych; podziel przez 180
// GLSL: vec3 q = szumB(p); q.x to wartość, q.yz nachylenie; oktawyB(p, 4) to suma oktaw

## Próba

Czy na wydmach z szumu widać kratkę, na której szum jest zbudowany?

| Miara | zwykła wersja | kratka, oktawy obracane | simpleks bez obracania | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| ślad kratki w jednej warstwie szumu (0 = brak) | 0,38 | 0,38 | 0,023 | 0,023 | < 0,05 |
| ślad kratki w sumie trzech oktaw | 0,076 | 0,018 | 0,0074 | 0,0081 | < 0,03 |
| czas jednej próbki szumu w JS (ns) | 46,3 | 33,7 | 55,1 | 55 |  |
| największa różnica między JS a kartą graficzną | null | null | 0,000013 | 0,000013 | < 0,001 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-szum-bez-kratki`. To samo pole przy tej samej wielkości plam, oświetlone z boku. Po lewej szum na kwadratowej kratce: w dolnej połowie widać poziome i pionowe pasy. Po prawej szum simpleksowy: plamy biegną ukośnie w różne strony i nie tworzą rzędów.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Szum kratkowy z obracanymi oktawami: suma trzech oktaw wychodzi dobrze (0,018), ale pierwsza, największa warstwa dalej ma wyraźny ślad kratki (0,38), a to ona rysuje wydmy. Simpleks bez obracania oktaw: różnica w pomiarze jest zbyt mała, by coś dowodzić (0,007 wobec 0,008); obrót zostaje, bo nic nie kosztuje i chroni przed nakładaniem się osi.

## Odbiór

- [ ] Teren z góry i przy niskim słońcu nie ma rzędów wzdłuż osi x i s.
- [ ] Wysokość z JS i z shadera w tym samym punkcie różni się mniej niż o milimetr na metr wysokości.
- [ ] Miejsce 14 km od startu wygląda tak samo gładko jak początek trasy.
- [ ] W kodzie terenu nie ma `fract(sin(`.

## Granice

Jedna próbka kosztuje w JS tyle co kratkowa (55 wobec 46 ns), ale to nadal za drogo na dziesiątki próbek w punkcie; duże formy zapisz raz do tabeli. Różnicę JS i GPU sprawdzono na programowym renderowaniu, nie na telefonie. Szum daje plamy, a nie wydmy: przekrój i kierunek wiatru są w osobnych przepisach.

## Źródło

[Z] ślad kratki, czyli udział kierunków wyróżnionych w widmie nachyleń: jedna warstwa 0,38 → 0,02, trzy oktawy 0,08 → 0,01; największa różnica JS i GPU 0,00001 przy zakresie −1…1. [K] Projekt OpenSimplex2 w bibliotece FastNoiseLite (MIT) opisuje ten sam problem kierunkowości; tutejszy kod napisano od nowa.
