---
name: animacja-luki-ruchu
description: Ręka, głowa i kamera między dwiema pozami idą po łuku wokół swojego zawieszenia, zamiast po prostej, która skraca rękę i przeprowadza kamerę przez bohatera. Sięgnij, gdy mieszasz dwie pozy, przestawiasz kamerę między kadrami albo gdy coś leci do licznika.
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Łuki ruchu

## Problem

W połowie drogi po prostej ręka skraca się średnio o 53%, w najgorszym z sześciu ruchów o 79%, a kamera z ekranu tytułowego przejeżdża 3,3 m od jeźdźca zamiast 8.

## Przepis

1. Znajdź, na czym rzecz jest zawieszona: bark, szyja, pionowa oś bohatera. Interpoluj kąt, odległość i wysokość osobno, nigdy samych punktów.
2. Ręka i głowa: `wokolStawu(a, b, staw, t, {przez, wychyl})`. `przez` mówi, którędy ma pójść dłoń, np. `[1,0,0]` na zewnątrz ciała, `wychyl` o ile promienia.
3. Kamera: `wokolOsi(a, b, bohater, t, {strona, rmin, unies})`. Podaj stronę od słońca i najmniejszą odległość, a droga nigdy nie przetnie jeźdźca.
4. Rzecz lecąca do licznika: `rzut(a, b, t, strzalka)`. Strzałka około jednej czwartej drogi.
5. Tempo na łuku daje krzywa `siega`. Łuk mówi którędy, krzywa kiedy.
6. Po uderzeniu złam łuk na jedną lub dwie klatki. Same gładkie łuki wyglądają jak pływanie.

## Kod

const p = wokolOsi(kadrA, kadrB, jezdziec, KRZYWE.siega(t / 1.8), { strona: 1, rmin: 7, unies: 1.2 });

## Próba

Co psuje się w połowie drogi, gdy między dwiema pozami idziemy po prostej?

| Miara | po prostej | po prostej, z poprawioną długością | przepis: kąt, promień i wysokość osobno | Warunek |
|---|--:|--:|--:|---|
| ręka, głowa i kamera skracają się w połowie drogi (średnio z 6 ruchów) (%) | 52,8 | 3e−14 | 2,6e−14 | < 3 |
| najgorszy z sześciu (%) | 79,4 | 4,4e−14 | 3,3e−14 | < 5 |
| szarpnięcie obrotu w środku drogi (1 = równo) (×) | 3,1 | 3,1 | 0,95 | < 1,5 |
| kamera najbliżej bohatera (m) | 3,3 | 8,3 | 8,3 | > 6 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-luki-ruchu`.

## Odrzucone

Prosta z poprawioną długością: ręka już się nie skraca, ale obrót w środku drogi przyspiesza trzykrotnie, co przy kamerze widać jako szarpnięcie.

## Odbiór

- [ ] Ślad dłoni na zatrzymanych klatkach układa się w łuk.
- [ ] W połowie przejazdu kamery bohater nie jest większy niż na obu końcach.
- [ ] Przejście z tyłu na przód wybiera tę samą stronę za każdym razem.

## Granice

Łuk omija staw i oś, ale nie sprawdza innych przeszkód: teren, wieża i drugi bohater wymagają osobnego testu. Gdy punkty leżą dokładnie po przeciwnych stronach, bez `przez` wybierana jest droga górą.

## Źródło

[Z] skrócenie w sześciu ruchach (cztery ręki, głowa, kamera) 52,8 → 0 → 0%, przyspieszenie obrotu 3,1 → 3,1 → 0,95 raza, kamera najbliżej 3,3 → 8,3 → 8,3 m. [K] przerwany łuk przyciąga oko, a same czyste łuki dają wrażenie unoszenia się: J. Cooper, „Game Anim”, rozdział 3.
