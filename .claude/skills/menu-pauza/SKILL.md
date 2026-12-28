---
name: menu-pauza
description: Pauza, która zostawia zatrzymaną scenę na widoku, a „Jedź dalej” kładzie na samym dole pod kciukiem, daleko od „Zakończ”. Sięgnij, gdy menu pauzy zasłania grę albo da się w nim przypadkiem skasować przejazd.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc
  sprawdzony: 2026-12-28
---

# Pauza

## Problem

Dzisiejszy panel zostawia bez zmian 3% obrazu. „Jedź dalej” leży 82 mm od nasady kciuka, a najbliżej kciuka jest „Zakończ przejazd”. W pośpiechu co czterdzieste dotknięcie sąsiada kończy grę.

## Przepis

1. Nie zasłaniaj sceny. Przyciemnij tylko dół, przejściem bez krawędzi.
2. Na samym dole daj „Jedź dalej” na całą szerokość, 72 px wysokości.
3. Nad nim jeden rząd rzadszych rzeczy: „Zakończ”, „Od początku aktu”, „Ustawienia”. „Zakończ” ma zwykły napis bez tła.
4. Dotknięcie zatrzymanej sceny też wznawia grę, tak samo Esc i P. Esc ma `preventDefault()`, bo inaczej trafi jeszcze do systemowego „wstecz” i wyrzuci na tytuł.
5. Zatrzymuj grę sam, gdy karta znika, okno traci uwagę albo strona jest chowana: `samaStaje(zatrzymaj)`.
6. Sterowanie pokaż w pauzie jako podpis w scenie albo w ustawieniach, a nie jako piąty przycisk.

## Kod

const { html, css } = pauza({ akt: 'III', postep: '51% drogi' }); const zdejmij = podlacz(el, { dalej, akt, opcje, koniec });

## Próba

Jak ułożyć pauzę, żeby dało się wrócić do jazdy jednym ruchem kciuka i nie zgubić tego, co działo się na ekranie?

| Miara | zwykła wersja | lista na środku, czarne tło | przepis | Warunek |
|---|--:|--:|--:|---|
| od nasady kciuka do „Jedź dalej” na najgorszym ekranie (mm) | 82,2 | 80,5 | 10,3 | < 25 |
| zatrzymana scena widoczna bez zmian (% ekranu) | 3,3 | 0,04 | 58,6 | > 40 |
| palec w pośpiechu kończy przejazd zamiast trafić w sąsiada (%) | 2,3 | 3,9 | 0,00015 | < 1 |
| przycisków na ekranie | 5 | 5 | 4 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba menu-pauza`. Trzy pauzy na tym samym kadrze: dzisiejszy brązowy panel zasłania jeźdźca, lista na czarnym tle zasłania wszystko, a w przepisie widać cały grzbiet czerwia i jeźdźca, a trzy małe przyciski i jeden duży leżą na dole.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Lista na środku na czarnym tle: 0% sceny i 81 mm do przycisku, a „Zakończ” obrywa niemal co dwudziesty piąty raz.

## Odbiór

- [ ] Na telefonie trzymanym jedną ręką „Jedź dalej” sięga się bez przekładania dłoni.
- [ ] Widać postać i to, co jest przed nią.
- [ ] Dziesięć szybkich dotknięć „Od początku aktu” ani razu nie kończy przejazdu.

## Granice

Odległość liczona jest od nasady kciuka przy bocznej krawędzi, dla gorszej ręki, na trzech rozmiarach ekranu. Rozrzut palca w pośpiechu (2,8 mm) to założenie oparte na badaniach celności.

## Źródło

[Z] odległość 82 → 81 → 10 mm, widoczna scena 3 → 0 → 59%, przypadkowe zakończenie 2,3 → 3,9 → 0%. [S] sposób trzymania telefonu: S. Hoober, UXmatters, 2013; celność palca: Parhi i in., 2006.
