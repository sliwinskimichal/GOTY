---
name: dzwiek-przyciszanie
description: Ważny dźwięk odsuwa muzykę i otoczenie, ale nigdy głębiej niż do ustalonego dna. Sięgnij, gdy uderzenie, ryk albo głos ginie w miksie lub gdy muzyka znika przy kilku zdarzeniach naraz.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: uroda, szlif
  sprawdzony: 2026-12-27
---

# Przyciszanie z dnem

## Problem

Kilka niezależnych przyciszeń mnoży się przez siebie. Trzy zdarzenia naraz ściszają muzykę o 32 dB, czyli ją wyłączają.

## Przepis

1. Najpierw zsumuj wszystkie ważne dźwięki, potem policz jedną obwiednię: atak 10 ms, powrót 350 ms.
2. Próg 0,06, stosunek 5:1.
3. Dno −9 dB. Niżej nie schodzi, choćby działo się wszystko.
4. Kolejność ważności: wybuchy, głosy, efekty, kroki, muzyka, tłum, otoczenie. Każda grupa odsuwa tylko te po niej.

## Kod

`obwiednia(L, R)` i `przycisz(L, R, e, {dno, prog, stos})` z [kod.mjs](kod.mjs). Na żywo: jeden `GainNode` na szynę i cel liczony raz na klatkę.

## Próba

Czy ważny dźwięk wychodzi na wierzch, ale muzyka nie znika, gdy dzieją się trzy rzeczy naraz?

| Miara | trzy niezależne ściszenia | przepis | Warunek |
|---|--:|--:|---|
| najgłębsze ściszenie tła (dB) | −32,3 | −9 | > −9,5 |
| przewaga ważnych dźwięków nad tłem (dB) | 37,5 | 14,9 | > 6 |
| ściszenie sekundę po zdarzeniu (dB) | 0 | 0 | > −1,5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-przyciszanie`.

## Odrzucone

Trzy osobne przyciszenia: przewaga ważnych dźwięków 37 dB, ale muzyki nie ma.

## Odbiór

- [ ] tło nigdy nie spada o więcej niż 9,5 dB
- [ ] ważny dźwięk ma co najmniej 6 dB przewagi

## Granice

Przy bardzo gęstej akcji i tak trzeba ograniczyć liczbę grup: `dzwiek-dwa-i-pol-planu`.

## Źródło

Kolejność ważności: The Dark Pictures, Pratt (GDC 2023) **[K]**; mnożące się przyciszenia: R. Bridgett **[K]**. Liczby własne **[Z]**.
