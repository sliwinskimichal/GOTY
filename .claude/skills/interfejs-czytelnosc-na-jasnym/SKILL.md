---
name: interfejs-czytelnosc-na-jasnym
description: "Napis bez ramki, czytelny na piasku, na niebie i w burzy: ciemny obrys schowany pod literą i krótka poświata. Sięgnij, gdy tekst leży na żywym obrazie, którego jasność się zmienia, a ciemna płytka psułaby kadr."
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: uroda, stabilnosc
  sprawdzony: 2026-12-28
---

# Czytelność na jasnym

## Problem

Miękki cień rozlewa się i na jasnym piasku nie daje tła. Dziś 26% napisów na trasie ma za mały kontrast, najgorszy tylko połowę wymaganego.

## Przepis

1. Styl bierz z `napis(px)`: litera w barwie kości, pod nią obrys `paint-order: stroke fill`, na końcu poświata 5 px.
2. Obrys musi wystawać poza literę o ponad 2 px. Cieńszego oko nie liczy jako tła. `obrys(px)` daje 4,6 px dla pisma 16 i 5,1 px dla 46.
3. Barwa obrysu to ciemny brąz z cieni kadru, nie czerń. Czerń odcina napis od obrazu.
4. Siła .8. Sprawdź najgorszy kadr, nie średni: jasny piasek o niskim słońcu i czyste niebo.
5. Dla przeglądarek bez `paint-order` jest `zapas(px)`: osiem cieni wokół litery.

## Kod

el.style.cssText += napis(20); // napis(46, { barwa: '#ffb84d' }) dla liczby

## Próba

Czy każdy napis w czasie jazdy da się przeczytać na jasnym piasku, na niebie i w burzy, bez stawiania ramek?

| Miara | zwykła wersja | dziś w grze | ciemna płytka 55% | sam mocny cień | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| napisy poniżej progu kontrastu (4,5, a od 24 px 3), 5 napisów × 10 kadrów (%) | 32 | 26 | 0 | 6 | 0 | < 5 |
| najgorszy napis: kontrast wobec wymaganego (% progu) | 46,8 | 51,2 | 134 | 80,5 | 113 | > 95 |
| kontrast typowego napisu (:1) | 4,9 | 4,9 | 9,5 | 6,5 | 8,8 |  |
| część kadru zmieniona przez napisy razem z tłem (%) | 1,8 | 3,5 | 5,5 | 5,4 | 2,5 | < 3 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-czytelnosc-na-jasnym`. Te same napisy na dwóch kadrach z trasy w pięciu wersjach. W przepisie „Chwyt” i komunikat u dołu trzymają się na piasku bez płytki pod spodem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ciemna płytka 55%: czytelna wszędzie, ale zmienia dwa razy więcej obrazu (5,5 wobec 2,5% kadru). Sam mocny cień: wciąż 6% napisów poniżej progu. Obrys wystający 1,65 px: za cienki.

## Odbiór

- [ ] Najsłabszy napis na dziesięciu kadrach z trasy ma wymagany kontrast: 4,5, a od 24 px 3.
- [ ] Obrys nie zalewa środka liter „e” i „a” przy 16 px.
- [ ] Bez płytek i ramek w czasie jazdy.

## Granice

Kontrast mierzony w pierścieniu 2 px wokół litery, na dziesięciu kadrach dzisiejszej gry. Po zmianie nieba i światła policz od nowa: `napisy()` w `sceny/hud.mjs`.

## Źródło

[Z] napisy poniżej progu 32 → 26 (dziś) → 0 (płytka) → 6 (cień) → 0%, najgorszy wobec wymaganego 47 → 51 → 134 → 80 → 113%, zmieniona część kadru 1,8 → 3,5 → 5,5 → 5,4 → 2,5%.
