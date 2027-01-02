---
name: efekty-czastki-oswietlone
description: "Kłąb pyłu z prawdziwą jasną i ciemną stroną dla dowolnego słońca: światło z sześciu stron policzone raz, przy starcie gry. Sięgnij, gdy kurz wygląda jak płaska plama, świeci z niewłaściwej strony albo pod słońce traci bryłę."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: uroda
  sprawdzony: 2027-01-02
---

# Kłęby w prawdziwym świetle

## Problem

Kłąb to płaska karta. Dzisiejszy sposób zgaduje światło z dwóch odczytów wzoru i odtwarza 46% jego zmienności. Przy najgorszym położeniu słońca już tylko 22%.

## Przepis

1. Opisz kłąb jako bryłę: gęstość w każdym punkcie kuli, podgryzaną szumem (`BRYLA`).
2. Przy starcie gry policz na karcie graficznej cztery takie kłęby, po 128 × 128 pikseli, marszem przez bryłę. Plik gry nie rośnie ani o bajt.
3. Zapisz w dwóch teksturach, ile światła dochodzi z prawej, z lewej, z góry, z dołu, z przodu i z tyłu, a do tego grubość pyłu i głębokość.
4. W grze rozłóż kierunek słońca na trzy osie karty. Waga każdej osi to kwadrat składowej. Z każdej osi bierz tę stronę, z której świeci słońce.
5. Gdy karta jest obrócona, obróć tak samo kierunek słońca, zanim go rozłożysz.
6. Zapisuj grubość, a nie krycie. Krycie w środku kłębu i tak wynosi 1 i nie mówi, co zniknie pierwsze.
7. Kłąb się rozwiewa: odejmuj grubość (`nad` od 0 do 1). Brzegi znikają, środek trzyma się najdłużej, a światło dalej pasuje do bryły.

## Kod

// start gry: dwa razy WYPIEK do tekstury 256×256 RGBA8, uKt = 0 i 1 → tPr, tDr
vec3 L = vec3(obrot(a) * vec2(dot(slonce, prawo), dot(slonce, gora)), -dot(slonce, przod)); // słońce w układzie karty
vec4 k = klab(u, numer, L, wiek); vec3 c = pyl * (barwaSlonca * k.x + niebo * .55); o = vec4(c, 1.) * k.y;

## Próba

Kłąb pyłu to płaska karta. Jak dać mu jasną i ciemną stronę zgodną z bryłą, dla dowolnego położenia słońca?

| Miara | zwykła wersja | bez światła (jedna barwa) | światło jak na kuli | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| odtworzona zmienność światła na kłębie (R², %) | 46,5 | 0 | 38,3 | 86 | > 80 |
| to samo przy najgorszym z 10 kierunków słońca (%) | 21,5 | 0 | −2 | 77,3 | > 60 |
| błąd krycia, gdy kłąb się rozwiewa (%) | 20,7 | null | null | 10,7 | < 12 |
| odczytów tekstury na piksel | 4 | 0 | 0 | 2 |  |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-czastki-oswietlone`. Trzy rzędy par. Prawdziwa bryła ma jasny grzbiet od słońca, a pod słońce ciemny środek i jasną obwódkę; przepis wygląda prawie tak samo. Dzisiejszy sposób ma pod słońce płaską, jasną plamę, a światło jak na kuli ciemną. Na dole: dziś cały kłąb blednie, w przepisie maleje od brzegów.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Światło jak na gładkiej kuli: 38%, bez żadnych szczegółów. Trzy inne sposoby mieszania sześciu świateł dały wynik różny o mniej niż 1%, więc został najprostszy.

## Odbiór

- [ ] Jasna strona każdego kłębu jest po stronie słońca, także po obrocie karty.
- [ ] Pod słońce kłąb ma ciemny środek i jasny brzeg.
- [ ] Zanikający kłąb traci brzegi, a nie barwę.

## Granice

Prawda to marsz przez bryłę z uproszczonym rozpraszaniem, nie zdjęcie pyłu. Cztery kłęby się powtarzają, więc obracaj je i zmieniaj im wielkość. Kłąb nie rzuca cienia na sąsiedni kłąb ani na ziemię. Czasu wypieku na telefonie nikt nie zmierzył.

## Źródło

[Z] zwykła wersja → jedna barwa → jak na kuli → przepis, 4 kłęby i 10 kierunków słońca: odtworzona zmienność światła (R²) 46 → 0 → 38 → 86%; w najgorszym kierunku 22 → 0 → −2 → 77%; błąd krycia, gdy kłąb się rozwiewa, 21% przy blednięciu i 11% przy ubywaniu grubości; odczytów tekstury 4 → 0 → 0 → 2. [S] Światło z sześciu stron zapisane w teksturach: opis VFX Graph, Unity. [K] Dym liczony w świetle z pięciu kierunków: Star Citizen, 80.lv. [K] Zanikanie dopasowane do tej samej bryły co światło: RiME, Simon Schreibt.
