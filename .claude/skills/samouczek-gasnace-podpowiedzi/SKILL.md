---
name: samouczek-gasnace-podpowiedzi
description: Zasada, kiedy podpowiedź słowna znika, a co zostaje na ekranie na stałe. Sięgnij, gdy te same komunikaty wracają w każdym przejeździe albo gdy nowe osoby po pierwszej lekcji zostają bez żadnej pomocy.
disable-model-invocation: true
metadata:
  dziedzina: samouczek
  pokoje: szlif
  sprawdzony: 2026-12-28
---

# Gasnące podpowiedzi

## Problem

Dziś gra pokazuje słowa przy pierwszej przeszkodzie i więcej nie pomaga: 16 błędów na 100 okazji. Słowa zawsze dają 9 błędów, ale w 81 okazjach na 100 czyta je ktoś, kto już wie.

## Przepis

1. Rozdziel dwa rodzaje pomocy. Słowa odrywają wzrok od drogi na sekundę, znak na samej przeszkodzie nie odrywa go wcale.
2. Słowa pokazuj do drugiego udanego razu.
3. Po każdym błędzie wróć do słów, aż ruch znowu wyjdzie. Dalej znowu sam znak.
4. Znak zostaje na zawsze. To on przypomina ruch komuś, kto na chwilę zapomniał.
5. Licz osobno dla każdego ruchu i zapisuj w zapisie gry, nie w pamięci jednego przejazdu.
6. Licznik karm prawdziwym wynikiem przeszkody. Samo wyświetlenie słów niczego nie dowodzi.

## Kod

const W = new Wiedza(zapis.wiedza); // przy przeszkodzie:
if (W.poziom('skocz') === 2) pokazSlowa(); znak('skocz'); // po przeszkodzie:
W.zapisz('skocz', udane, czas); zapis.wiedza = W.k;

## Próba

Co ma zniknąć, gdy ktoś już umie, a co powinno zostać?

| Miara | zwykła wersja (słowa zawsze) | bez podpowiedzi | dziś w grze (słowa raz) | słowa do trzeciego udanego razu, potem nic | słowa, potem znak, potem nic | przepis | Warunek |
|---|--:|--:|--:|--:|--:|--:|---|
| sekundy stracone ponad idealnego pomocnika, na 100 okazji (błędy i zbędne czytanie) (s) | 89,1 | 131 | 69,7 | 32,5 | 47,7 | 26,1 | < 37 |
| błędy na 100 okazji | 9 | 23,6 | 16,3 | 9,9 | 13,8 | 9,9 |  |
| w tym zbędne słowa na 100 okazji | 81 | 0 | 3,6 | 21,7 | 4,5 | 16,3 |  |
| komunikaty ze słowami na przejazd | 39 | 0 | 4 | 14 | 5,1 | 11,6 | < 12 |
| zestawy założeń, w których przepis jest tańszy (% z 40) | 100 | 100 | 100 | 97,5 | 90 | null |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba samouczek-gasnace-podpowiedzi`.

## Odrzucone

Słowa do pierwszego udanego razu: jeden raz bywa szczęściem, 11 błędów zamiast 10. Słowa do trzeciego razu, potem nic: tyle samo błędów, a o jedną trzecią więcej czytania. Znak, który też gaśnie: 14 błędów na 100 okazji. Szacowanie wiedzy wzorem z prawdopodobieństwem: z 260 losowych ustawień najlepsze zachowywały się dokładnie jak prosta zasada „słowa, dopóki nie wyjdzie”.

## Odbiór

- [ ] W drugim przejeździe osoba, która umie, widzi najwyżej kilka komunikatów ze słowami.
- [ ] Po zderzeniu następna taka przeszkoda znowu ma słowa.
- [ ] Znak na przeszkodzie widać także u kogoś, kto gra dziesiąty raz.

## Granice

Pamięć i uważność to model: 40 zestawów założeń, w każdym 100 osób, 39 prawdziwych okazji z trasy. Przewaga nad „do trzeciego razu” jest mała, 26 wobec 32 straconych sekund, ale powtarza się w 39 z 40 zestawów. Zakłada, że znak na przeszkodzie działa (`interfejs-ostrzezenie-o-przeszkodzie`).

## Źródło

[Z] stracone sekundy na 100 okazji ponad idealnego pomocnika 89 (słowa zawsze) → 131 (bez pomocy) → 70 (dziś) → 32 (do trzeciego razu) → 48 (gaśnie też znak) → 26; błędy 9,0 → 23,6 → 16,3 → 9,9 → 13,8 → 9,9; komunikaty na przejazd 39 → 0 → 4 → 14 → 5 → 12. Koszt błędu 8,9 s z zasad gry, czytania 1,1 s z `interfejs-teksty-krotkie`. [S] Pomoc podnosi wyniki nowicjuszy, a obniża wprawnych (expertise reversal), przegląd Tetzlaffa i innych, 5 924 osoby.
