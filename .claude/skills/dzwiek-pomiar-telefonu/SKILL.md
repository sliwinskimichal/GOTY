---
name: dzwiek-pomiar-telefonu
description: Miernik głośności zgodny z EBU R128 i model głośnika telefonu, który mówi, ile dźwięku zniknie. Sięgnij, gdy oceniasz miks, porównujesz brzmienia albo nie masz możliwości odsłuchu.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: uroda, stabilnosc
  sprawdzony: 2026-12-27
---

# Uszy z liczb

## Problem

Agent nie słyszy. Średnia energia myli się o ponad 2 LU, bo nie wie, jak ucho waży częstotliwości.

## Przepis

1. Filtr krzywej K, bloki 0,4 s z zakładką 75%, dwie bramki (−70 LUFS i −10 LU od średniej).
2. Drugi pomiar po przejściu przez model głośnika: −12 dB na oktawę poniżej 420 Hz, kolejne poniżej 180 Hz, koniec pasma ok. 9,5 kHz.
3. Różnica obu liczb to strata na telefonie. Poniżej 5 dB dobrze, powyżej 8 źle.

## Kod

`lufs(L, R)` i `naTelefonie(L, R)` z [kod.mjs](kod.mjs). Szybki miernik wielu plików z widmem: `python3 -I .claude/warsztat/pomiar.py plik.wav`.

## Próba

Czy własny miernik głośności zgadza się z ffmpeg na wietrze, basie, klekocie i dzwonie?

| Miara | średnia energia (po odjęciu stałej różnicy) | przepis | Warunek |
|---|--:|--:|---|
| największy błąd względem ffmpeg (LU) | 2,2 | 0,088 | < 0,3 |
| czas na minutę nagrania (ms) | 5,7 | 81,5 | < 700 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-pomiar-telefonu`.

## Odrzucone

Średnia energia: błąd 2,2 LU po odjęciu stałej różnicy.

## Odbiór

- [ ] zgodność z `ffmpeg -af ebur128` poniżej 0,3 LU na czterech różnych dźwiękach

## Granice

Model głośnika to założenie, a nie pomiar konkretnego telefonu. Nie wykrywa brzydkiej barwy, fałszu ani zmęczenia. Ostatnie słowo ma odsłuch człowieka.

## Źródło

ITU-R BS.1770, EBU R128 **[S]**. Zgodność z ffmpeg sprawdzona tutaj **[Z]**.
