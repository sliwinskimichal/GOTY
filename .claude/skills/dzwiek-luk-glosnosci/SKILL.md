---
name: dzwiek-luk-glosnosci
description: Zaplanowana krzywa głośności całej gry i kolejność wchodzenia warstw. Sięgnij, gdy dźwięk męczy, wszystko jest równie głośne albo układasz miks całego poziomu.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: plan, szlif
  sprawdzony: 2026-12-27
---

# Łuk głośności

## Problem

Nasza gra miała zakres 0,6–1,8 LU. To ściana dźwięku, w której żadne uderzenie nie jest duże.

## Przepis

1. Zapisz krzywą: miejsce w grze → ile decybeli poniżej szczytu. Jeden szczyt na akt, a przed szczytem zawsze dołek.
2. Najcichsze miejsca 16–26 dB poniżej szczytu. Otoczenie nigdy nie milknie do zera.
3. Warstwy wchodzą progami: dron od −22 dB, perkusja od −13, melodia od −10, chór od −5.
4. Cała szyna idzie za krzywą, a nie każdy dźwięk osobno.
5. Największa cisza tuż przed finałem.

## Kod

`poziom(u)` i `warstwa(nazwa, dB)` z [kod.mjs](kod.mjs); u to położenie 0–1 na trasie.

## Próba

Czy gra ma cichą i głośną część, czy ścianę dźwięku od początku do końca?

| Miara | wszystkie warstwy stale | przepis | Warunek |
|---|--:|--:|---|
| zakres głośności (LU) | 0,97 | 15,8 | > 8 |
| rozpiętość chwilowa (dB) | 4,5 | 20,8 | > 14 |
| głośność całości (LUFS) | −12,6 | −15,8 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-luk-glosnosci`.

## Odrzucone

Wszystkie warstwy stale włączone: zakres 1 LU i całość o 3 dB głośniejsza.

## Odbiór

- [ ] zakres głośności całego przejazdu powyżej 8 LU
- [ ] najcichsze miejsce nadal słychać na telefonie

## Granice

Na ulicy ciche miejsca znikną. Zostaw opcję „wyrównany dźwięk”, która ścieśnia krzywą do połowy.

## Źródło

Cisza i długie odcinki bez muzyki: R. Bridgett, G. Whitmore **[K]**. Pomiar gry i próba własna **[Z]**.
