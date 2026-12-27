---
name: dzwiek-klekot-plytek
description: Terkot łusek, płytek i kości złożony z nieregularnych gron suchych stuknięć. Sięgnij, gdy stworzenie jest opancerzone, coś grzechocze albo potrzebne są luźne kamyki.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Klekot płytek

## Problem

Równe stuknięcia zdradzają pętlę po sekundzie.

## Przepis

1. Chwile gron z rozkładu wykładniczego. Średnia liczba na sekundę idzie za ruchem ciała (10 w spoczynku, 60 przy zwrocie).
2. W gronie dwa do pięciu stuknięć w odstępie do 4 ms.
3. Stuknięcie: gasnący sinus 520–3400 Hz, wybrzmienie 3–16 ms.
4. Siła grona losowana z potęgą 2,2: dużo cichych, mało głośnych.

## Kod

`klekot(sekundy, na_sekundę(t), ziarno, jasność)` z [kod.mjs](kod.mjs).

## Próba

Czy łuski terkoczą nierówno jak żywe, czy jak zapętlona próbka?

| Miara | równe stuknięcia | przepis | Warunek |
|---|--:|--:|---|
| powtarzalność rytmu (1 = pętla) | 0,97 | 0,27 | < 0,3 |
| suchość stuknięć (spiczastość) | 6,5 | 18,7 | > 10 |
| strata na telefonie (dB) | −2,6 | −1,6 | < 4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-klekot-plytek`.

## Odrzucone

Stałe 40 stuknięć na sekundę: powtarzalność rytmu 0,97 przy 0,27 w przepisie.

## Odbiór

- [ ] powtarzalność obwiedni poniżej 0,3
- [ ] gęstość rośnie razem z ruchem na ekranie

## Granice

Powyżej ok. 120 gron na sekundę zlewa się w szum. Dla fali łusek przebiegającej przez ciało podawaj gęstość z animacji, a nie z prędkości.

## Źródło

Szal w Journey ma osobne pętle środka i końca sterowane prędkością i wiatrem (S. Johnson) **[K]**. Liczby własne **[Z]**.
