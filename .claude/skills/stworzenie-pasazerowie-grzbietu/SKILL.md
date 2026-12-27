---
name: stworzenie-pasazerowie-grzbietu
description: "Kilkanaście przedmiotów o znanym rozmiarze wbitych w pancerz: oszczep z proporcem, klamry do wchodzenia, tobołek, sępy, kamienie. Użyj, gdy wielki stwór, okręt albo budowla wygląda jak model na biurku, a w pobliżu nie ma człowieka."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Pasażerowie grzbietu

## Problem

Na grzbiecie poza jeźdźcem nie ma niczego, co ktoś zna. Oko nie wie, czy łuska ma trzy centymetry, czy trzy metry.

## Przepis

1. Wybierz rzeczy, których rozmiar każdy zna: stopień, drzewce, tobołek, ptak. Do dwudziestu czterech sztuk, jedna siatka, jedno rysowanie.
2. Ułóż je ręcznie (`UKLAD`). Klamry prowadzą od boku do miejsca jeźdźca, więc opowiadają, jak ktoś tu wszedł.
3. Każdą postaw na prawdziwym wierzchu pancerza (`wierzch`), policzonym raz przy ładowaniu. Rzuć ją w szczelinę, nie na środek łuski.
4. Drzewca pochyl do tyłu i częściowo ku pionowi świata: wbijał je człowiek, a nie wyrosły z ciała.
5. Zostaw pusty pas przed jeźdźcem (|a| poniżej 0,35 dla d poniżej 15) i koło 48 px wokół niego.
6. Przy ryku i nurkowaniu ptaki odlatują (`zrywa`). Reszta zostaje.

## Kod

const wys = wierzch(L, Q, rama, promien); const M = UKLAD.map((r) => siedzi(r, rama, promien, wys));

## Próba

Czy na grzbiecie widać rzeczy, po których od razu wiadomo, jak wielki jest stwór?

| Miara | pusty grzbiet (dziś) | te same rzeczy rozrzucone | przepis | Warunek |
|---|--:|--:|--:|---|
| rzeczy o znanym rozmiarze czytelne z kamery gry, gorsze z dwóch świateł | 0 | 9 | 16 | > 8 |
| rzecz zatopiona w pancerzu lub wisząca, średnio (cm) | 0 | 45,9 | 3 | < 5 |
| zmiana w kole 48 px wokół jeźdźca (%) | 0 | 0 | 0,66 | < 3 |
| część ekranu zajęta przez rzeczy (%) | 0 | 0,42 | 0,93 | < 4 |
| trójkąty | 0 | 1860 | 1860 | < 6000 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-pasazerowie-grzbietu`. Trzy razy ten sam grzbiet z kamery gry, na nim stojący jeździec. Dziś: tylko łuski. Rozrzucone: chorągiewka na wprost, tobołek i kamienie zapadnięte w pancerz. Przepis: klamry idą po prawym boku w górę do jeźdźca, dwa sępy siedzą po obu stronach karku, w prawym dolnym rogu ukośny oszczep z jasnym proporcem, po lewej połamane drzewca i zrolowany tobołek.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Te same rzeczy w losowych miejscach: stoją średnio 46 cm za głęboko albo wiszą, a jedna trafiła na wprost, w miejsce, w które patrzy gracz. Czarne żelazo na czarnym rogu: klamer nie było widać, dopóki nie dostały wytartego, jasnego wierzchu.

## Odbiór

- [ ] Osoba, która widzi kadr pierwszy raz, mówi „olbrzymi” bez podpowiedzi.
- [ ] Przed jeźdźcem nic nie zasłania drogi.
- [ ] Żadna rzecz nie wisi i nie tonie, także na zakręcie.

## Granice

Rzeczy muszą jechać z ciałem, więc w shaderze czytają tę samą krzywą co łuski. Czerwieni nie używaj, należy do szala. Drzewca i sznury cieńsze niż 7 cm migoczą na telefonie. Proporzec w próbie stoi w miejscu; w grze porusza go `obiekty-proporce-i-tkaniny`.

## Źródło

[Z] rzeczy czytelnych (od 12 px) 0 → 9 → 16 z 20; odległość od wierzchu pancerza 46 → 3 cm; zajmują 0,9% ekranu; razem 1860 trójkątów.
