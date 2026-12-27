---
name: menu-ekran-wyniku
description: Ekran po przejeździe z jedną wielką liczbą, jednym zdaniem o tym, co znaczy, i jednym dużym przyciskiem; tabela czeka pod „Szczegóły”. Sięgnij, gdy podsumowanie wygląda jak formularz albo gracz nie zaczyna następnej próby.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Ekran wyniku

## Problem

Dziś ekran ma 37 słów i liczb, czyli 13 sekund czytania, zanim ktokolwiek ruszy od nowa. Panel zasłania finał, a dwa przyciski obok siebie ważą tyle samo.

## Przepis

1. Pokaż jedną liczbę, 72 px, cyframi stałej szerokości.
2. Pod nią jedno zdanie z `zdanie()`: nowy rekord i o ile, a jeśli go nie ma, to najbliższy cel, czyli medal albo rekord, zależnie co bliżej.
3. Cienki pasek pokazuje drogę do następnego medalu, z jego nazwą na końcu.
4. „Jeszcze raz” leży na samym dole pod kciukiem, na całą szerokość. „Szczegóły” i „Ekran tytułowy” to zwykłe napisy pod nim.
5. Szczegóły rozwijają się w górę, więc przycisk nie ucieka spod palca.
6. Tło to ostatnia scena gry, bez panelu, tylko z przyciemnionym dołem.

## Kod

const w = { punkty: 29246, rekord: 26032, progi: [22000, 36000, 46000], nazwy: ['brązu', 'srebra', 'złota'], medale: ['brąz', 'srebro', 'złoto'] }; el.innerHTML = wynik(w, wiersze).html; podlacz(el, { raz, tytul });

## Próba

Ile gracz musi przeczytać, żeby wiedzieć, jak mu poszło, i ruszyć od nowa?

| Miara | zwykła wersja | tabela na przyciemnionym tle | przepis | Warunek |
|---|--:|--:|--:|---|
| słów i liczb na ekranie | 37 | 33 | 9 | < 15 |
| czas czytania (s) | 12,9 | 11,6 | 3,3 |  |
| treść poza ekranem na najgorszym z trzech ekranów (px) | 7,2 | 10 | 0 | < 1 |
| od nasady kciuka do przycisku „jeszcze raz” (mm) | 45,8 | 70,8 | 13,9 | < 25 |
| najgorszy kontrast (przeliczony na próg 4,5) (:1) | 9,4 | 4,2 | 10,8 | > 4,5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-ekran-wyniku`. Ten sam finał trzy razy: dziś brązowa tabela z medalem i dwoma przyciskami, potem tabela na przyciemnionym tle, na końcu przepis z widocznym jeźdźcem i słońcem, liczbą 29 246, zdaniem o rekordzie i jednym bursztynowym przyciskiem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Tabela wprost na przyciemnionym obrazie: kontrast 4,2, poniżej progu, i 71 mm do przycisku.

## Odbiór

- [ ] Do ruszenia od nowa wystarczy przeczytać najwyżej 15 słów.
- [ ] Na ekranie 360 × 640 i poziomo wszystko mieści się bez przewijania.
- [ ] Zdanie zgadza się dla nowego rekordu, pierwszego przejazdu i wyniku tuż pod medalem.

## Granice

Tempo czytania 343 ms na słowo dotyczy spokojnego czytania po polsku. Próba nie mierzy, czy ludzie rzeczywiście częściej grają od nowa.

## Źródło

[Z] słów 37 → 33 → 9, czytanie 12,9 → 11,6 → 3,3 s, odległość kciuka 46 → 71 → 14 mm, kontrast 9,4 → 4,2 → 10,8. [K] ekran po meczu, który opóźnia następny, gracze opuszczają: „How post-game screens keep us playing”, Game Developer, 2018.
