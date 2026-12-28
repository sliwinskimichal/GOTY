---
name: menu-jezyk-i-teksty
description: Wszystkie napisy gry w jednej tabeli, z polską odmianą przy liczbach i gotowe na drugi język. Sięgnij, gdy w grze pojawia się liczba obok słowa („3 punkty”, „5 upadków”) albo gdy ktoś chce dodać angielski.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-28
---

# Język i teksty

## Problem

Zdania z liczbą sklejane w kodzie są po polsku błędne w 22% przypadków: „22 punktów”, „1 upadków”. Liczba pojedyncza i mnoga jak w angielskim daje tyle samo błędów. Dziś napisy leżą w 104 miejscach.

## Przepis

1. Jeden plik na język: `{ punkty: '{n} {n|punkt|punkty|punktów}' }`. Trzy formy: 1, 2–4, 5 i więcej. Czwarta tylko przy ułamkach.
2. Odmieniaj też czasownik: „Został 1 dzwon”, „Zostały 3 dzwony”, „Zostało 5 dzwonów”. Uwaga na „brakuje”: zawsze „brakuje 1 punktu, 3 punktów”.
3. Formę wybiera `Intl.PluralRules`, a odstęp w tysiącach `Intl.NumberFormat`. Własnych reguł nie pisz.
4. Kod trzyma liczbę przy słowie twardą spacją i nie zostawia „w” ani „z” na końcu wiersza.
5. Przy składaniu gry wołaj `sprawdz(slowniki, max)`: brak klucza, inne dane w środku, zła liczba form, za długi napis.
6. Układ sprawdzaj na `wydluz(napis)`, czyli języku o 40% dłuższym. Przyciski muszą umieć zawinąć napis.

## Kod

const t = teksty({ pl, en }, wybierz({ pl, en })); t('brakuje', { n: 6754, co: 'srebra' });

## Próba

Czy napisy z liczbami są zawsze po polsku i czy układ przeżyje drugi język?

| Miara | zwykła wersja | liczba pojedyncza i mnoga | przepis | Warunek |
|---|--:|--:|--:|---|
| błędna odmiana przy liczbach 1–1000 (%) | 21,7 | 21,6 | 0 | < 0,1 |
| napisy, które psują układ po wydłużeniu o 40% (360 × 640) (%) | 0 | 0 | 0 | < 1 |
| miejsc w kodzie, które trzeba znaleźć, żeby przetłumaczyć grę | 104 | 1 | 1 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba menu-jezyk-i-teksty`.

## Odrzucone

Dwie formy jak w angielskim: 22% błędów. Pisanie obok zdań bez odmiany („Punkty: 22”) działa, ale brzmi jak formularz.

## Odbiór

- [ ] 1, 2, 5, 12, 22, 25, 112 i 122 dają poprawne zdania.
- [ ] `sprawdz` zwraca pustą listę.
- [ ] Na telefonie 360 × 640 żaden napis dłuższy o 40% nie jest ucięty.

## Granice

Odmiana sprawdzona dla polskiego i angielskiego. Tłumaczenia nikt jeszcze nie zrobił i nie ocenił. Nowe ekrany wytrzymały dłuższe napisy także bez poprawek stylu.

## Źródło

[Z] błędna odmiana w pięciu zdaniach dla liczb 1–1000: 21,7 → 21,6 → 0%; miejsca z napisami 104 → 1. Wzorzec odmiany zapisany w próbie osobno, według reguły szkolnej.
