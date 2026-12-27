---
name: dzwiek-synchron-z-obrazem
description: Dźwięk zdarzenia zaplanowany tak, żeby dotarł do ucha razem z obrazem. Sięgnij, gdy uderzenia wydają się spóźnione, zwłaszcza na Androidzie i na słuchawkach bezprzewodowych.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: szlif
  sprawdzony: 2026-12-27
---

# Huk i obraz w tej samej chwili

## Problem

Dźwięk włączony w klatce zdarzenia spóźnia się o całe opóźnienie głośnika. Średnio 74 ms, w najgorszych telefonach 170.

## Przepis

1. Zdarzenia, które widać z wyprzedzeniem, licz wcześniej: ile sekund gry zostało do uderzenia.
2. Gdy zostanie mniej niż opóźnienie głośnika plus dwie klatki, zaplanuj dźwięk.
3. Czas startu = teraz + zostało + 33 ms (droga obrazu) − opóźnienie głośnika.
4. Opóźnienie czytaj z `outputLatency`, a gdy go nie ma, z `baseLatency`. Ogranicz do 0,3 s.
5. Zdarzeń nagłych nie da się przyspieszyć: niech pierwsze 30 ms dźwięku będzie najostrzejsze.

## Kod

`kiedy(ctx, zostalo)` i `wyprzedzenie(ctx)` z [kod.mjs](kod.mjs).

## Próba

O ile milisekund rozjeżdża się huk i widok uderzenia na telefonach o różnym opóźnieniu głośnika?

| Miara | dźwięk w chwili zdarzenia | przepis: planowanie z wyprzedzeniem | Warunek |
|---|--:|--:|---|
| średni rozjazd (ms) | 73,5 | 8,5 | < 15 |
| najgorsze 5% (ms) | 167 | 16 | < 30 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-synchron-z-obrazem`.

## Odrzucone

`start()` w chwili zdarzenia.

## Odbiór

- [ ] średni rozjazd poniżej 15 ms
- [ ] gdy przewidywane zdarzenie nie nastąpi, dźwięk zostaje odwołany

## Granice

Próba jest modelem z opóźnieniami 20–200 ms, a nie pomiarem telefonu. Część przeglądarek podaje opóźnienie z błędem.

## Źródło

Ucho reaguje po ok. 50 ms, oko po 250 i więcej: Belica (GDC 2015) **[K]**. Model własny **[Z]**.
