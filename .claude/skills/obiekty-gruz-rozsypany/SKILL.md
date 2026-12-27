---
name: obiekty-gruz-rozsypany
description: "Kanciaste okruchy skał i ich rozkład: kilka wielkich brył, drobnica skupiona przy nich, nic nie wisi w powietrzu. Sięgnij, gdy wokół ruiny, posągu albo skały leżą kamienie podobnej wielkości, rozsiane jak konfetti."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Gruz z przyczyną

## Problem

Losowe położenia i podobne rozmiary dają równy szum. Oko nie ma na czym się zatrzymać, a kamienie wchodzą w siebie albo lewitują.

## Przepis

1. Okruch to bryła wypukła wycięta płaszczyznami: sześć ścian lekko krzywych i 10–15 cięć przez krawędzie. 24–70 trójkątów, płaskie cieniowanie.
2. Wystarczy sześć kształtów. Różnicę robi obrót, skala i przesunięcie tekstury.
3. Rozmiary: prawo potęgowe z wykładnikiem ok. 1,45, od 0,14 do 2,6 m.
4. Najpierw stawiaj największe. 80% drobnych kładź przy jednej z czternastu dużych brył.
5. Zanim postawisz, sprawdź odstęp od sąsiadów. Gdy się nie mieści, losuj dalej.
6. Najniższy z pięciu punktów gruntu wyznacza wysokość. Zakop 22–50% bryły i pochyl ją ze stokiem.

## Kod

`kod.mjs`: `okruch(ziarno,{h,g,ciec,skos})`, `rozsyp({n,r,smin,smax,alfa,y,zrodlo})`, `los(ziarno)`.

## Próba

Czy kilka dużych brył rządzi, drobnica trzyma się przy nich i nic nie wisi ani nie wchodzi w siebie?

| Miara | losowo i podobne | przepis | Warunek |
|---|--:|--:|---|
| udział największej dziesiątej części w zakrytym polu (%) | 17,5 | 76,3 | > 55 |
| bryły wiszące albo wbite w siebie (%) | 100 | 0 | < 1 |
| odległość drobnych od brzegu dużych względem losowej (×) | 0,94 | 0,66 | < 0,7 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-gruz-rozsypany`. Po lewej jednakowe klocki po horyzont. Po prawej kilka wielkich brył z gromadą drobnych przy nich i puste, spokojne miejsca.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Podobne rozmiary: największa dziesiąta część zakrywała tylko 17% pola. Bez sprawdzania gruntu wszystkie okruchy wisiały.

## Odbiór

- [ ] Największa dziesiąta część brył zakrywa ponad 55% zajętego pola.
- [ ] Zero wiszących i wbitych w siebie.
- [ ] Między skupiskami zostają puste miejsca.

## Granice

Do kopii używaj jednego rysowania na kształt. Powyżej 300 sztuk drobnicę przenieś do materiału gruntu.

## Źródło

Pomiar własny: udział największych 17,5% → 76,3%, wiszące 100% → 0 [Z]. „Duże obszary spokoju, 5–6 kształtów”: Vejzović, 80.lv [K].
