---
name: dzwiek-kamienny-flet
description: Gwiżdżący kamień i flet, w których najpierw słychać powietrze, a potem ton. Sięgnij, gdy wiatr gra w skałach, potrzebny jest samotny instrument dęty albo sygnał z daleka.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Kamień, w który dmucha wiatr

## Problem

Sinus z szumem brzmi jak czajnik: ton i powietrze zaczynają się w tej samej chwili.

## Przepis

1. Szum różowy przez trzy wąskie rezonanse na f, 2,01 f i 3,03 f (dobroć 55, 40, 22). Rezonans potrzebuje czasu na rozbujanie, więc oddech wyprzedza ton.
2. Cichy czysty ton (0,3) podtrzymuje wysokość.
3. Początek o 3,5% za nisko, dojście w 60 ms.
4. Wibrato 5,1 Hz dopiero po 0,35 s.
5. Obwiednia do kwadratu: miękkie wejście i zejście.

## Kod

`kamien(Hz, sekundy, {at, rel, sl})` z [kod.mjs](kod.mjs).

## Próba

Czy najpierw słychać powietrze, a dopiero potem ton, jak przy dmuchaniu w kamień?

| Miara | sinus i szum razem | przepis | Warunek |
|---|--:|--:|---|
| oddech na początku do oddechu w środku (razy) | 0,94 | 3,7 | > 2 |
| błąd stroju (centy) | 0,033 | 3,2 | < 12 |
| strata na telefonie (dB) | 1,8 | 1,5 | < 4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-kamienny-flet`.

## Odrzucone

Szum i ton mieszane od pierwszej próbki: oddech na początku nie wyróżnia się wcale (0,94 raza).

## Odbiór

- [ ] w pierwszych 70 ms udział szumu co najmniej dwa razy większy niż w środku nuty
- [ ] błąd stroju poniżej 12 centów

## Granice

Nuty krótsze niż 0,25 s nie zdążą zabrzmieć. Szybkie przebiegi oddaj strunie.

## Źródło

Gwiżdżące kamienie nastrojone do tonacji muzyki: Journey, S. Johnson **[K]**. Liczby własne **[Z]**.
