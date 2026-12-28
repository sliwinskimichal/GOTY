---
name: teren-wydma-profil
description: "Przekrój wydmy: łagodny stok od wiatru około 9°, ostra grań i prosty zsyp 33° przy każdej wysokości i każdym wygięciu grani. Sięgnij, gdy wydmy wyglądają jak fale na wodzie, gdy pustynia jest płaska i bez cieni albo gdy zsyp zmienia kąt razem z wysokością."
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: wycinek, uklad
  sprawdzony: 2026-12-28
---

# Przekrój wydmy

## Problem

W dzisiejszej grze żaden stok nie ma kąta zsypu, połowa stoków od wiatru jest łagodniejsza niż 3,4°, a przy słońcu 36° nad horyzontem w kadrze nie ma cienia. Suma sinusów też nie pomaga, bo obie strony ma takie same.

## Przepis

1. Stok za wiatrem licz w metrach, a nie w ułamku fali: spadek 0,649 na metr daje 33° niezależnie od wysokości.
2. Długość zsypu to `H / 0,649`. Reszta odległości między graniami należy do stoku od wiatru.
3. Gdy grań się wije, fale miejscami się zagęszczają. Odległość do następnej grani licz z nachylenia fazy: `lam / |∇faza|`. Bez tego zsyp trzyma kąt tylko na 28% powierzchni.
4. Wysokość ogranicz do 40% tego, co mieści miejscowa odległość, inaczej zsyp zjada całą falę.
5. Wysokość zmieniaj z wydmy na wydmę i powoli wzdłuż grani, od 6 do 20 m.
6. Stopę zsypu zaokrąglij na 8% wysokości. Grań zostaw ostrą, a gdy teren trafia na siatkę, zaokrąglij ją promieniem 1,5 oczka (`r`).

## Kod

const h = pole(x, s, { wiatr: [-.88, -.47], lam: 150, H: [6, 20], wij: .42 }); // wiatr: kierunek, w którym wieje
const y = profil(faza, wysokosc, odlegloscMiedzyGraniami, 1.5 * oczkoSiatki);

## Próba

Czy przekrój wydmy trzyma prawdziwy kąt zsypu i daje jasną i ciemną stronę, także gdy grań się wije?

| Miara | zwykła wersja | dzisiejsza pustynia | zsyp ze średniej odległości | przepis | wzór z działu piasku (tylko shader) | Warunek |
|---|--:|--:|--:|--:|--:|---|
| zsyp pod kątem 30–35°, udział stoków zawietrznych (%) | 0,65 | 0 | 28 | 87,2 | 58,7 | > 80 |
| mediana stoku od wiatru (w naturze ok. 10°) (°) | 13,9 | 3,4 | 8,7 | 8,7 | 11,3 | < 14 |
| ziemia w cieniu w kadrze, wysokie słońce 36° (%) | 0,025 | 0 | 29,2 | 29 | null | > 10 |
| rozpiętość jasności ziemi w kadrze (0–255) | 34,3 | 6,4 | 97,2 | 63,5 | null |  |
| czas jednego punktu (ns) | 183 | 50,5 | 182 | 274 | null |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-wydma-profil`. Trzy pustynie z tej samej wysokości nad granią. Suma sinusów: obłe wzgórza z okrągłymi plamami cienia. Dzisiejsza pustynia: prawie płaska jasna płyta. Przepis: jasny stok i ciemny zsyp rozdzielone jedną ostrą, wijącą się linią, a dalej rzędy następnych grani.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Zsyp jako stała część fali, jak dziś: im niższa wydma, tym łagodniejszy zsyp. Zsyp liczony ze średniej odległości między graniami: na zakrętach robi się z niego ściana 45°. Wzór z działu piasku (`piasek-ostra-gran`): dobry w shaderze z bliska, ale tylko 59% zsypu ma właściwy kąt i nie da się go policzyć w fizyce.

## Odbiór

- [ ] Ponad 80% stoków zawietrznych ma od 30 do 35°.
- [ ] Zmniejszenie wysokości o połowę skraca zsyp, a nie zmienia jego kąta.
- [ ] Na kadrze z gry widać jedną ostrą linię między jasną a ciemną stroną.
- [ ] Fizyka i obraz używają tej samej funkcji `pole`.

## Granice

Jeden punkt kosztuje 0,27 mikrosekundy, więc dużą siatkę policz raz i zapisz. Na siatce co 4 m ostra grań daje ząbki w cieniu. Zmierzone w obliczonym widoku z kamery gry, a nie w samej grze. Prawdziwy zsyp ma też osuwiska i zmarszczki; te są w dziale piasku.

## Źródło

[Z] zsyp pod kątem 30–35° (sinusy → dziś → średnia odległość → przepis) 0,6 → 0 → 28 → 87%; ziemia w cieniu przy słońcu 36° 0 → 0 → 29 → 29%; mediana stoku od wiatru 13,9 → 3,4 → 8,7 → 8,7°. [S] W naturze zsyp ma około 34°, stok od wiatru 10–15°.
