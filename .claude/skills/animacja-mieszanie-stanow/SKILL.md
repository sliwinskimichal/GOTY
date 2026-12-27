---
name: animacja-mieszanie-stanow
description: "Przejście między stanami postaci bez szarpnięcia i bez liczenia dwóch animacji naraz: nowy stan gra od razu, a różnica gaśnie razem ze swoją prędkością. Sięgnij, gdy postać przeskakuje między pozami albo gdy gracz zmienia zdanie w połowie przejścia."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: rozgrywka, tresc
  sprawdzony: 2026-12-27
---

# Mieszanie stanów

## Problem

W 50 sekund przejazdu stan jeźdźca zmienia się 52 razy, nieraz w środku trwającego przejścia. Zwykłe przenikanie dwóch póz gubi wtedy trzecią i dłoń skacze o 30 cm w jednej klatce.

## Przepis

1. Poza to słownik: pozycje i kąty jako tablice, obroty jako kwaterniony `{q: [...]}`.
2. W klatce zmiany stanu zawołaj `przejscie.zmien(CZASY.polecenie)`, a potem zawsze `krok(pozaNowegoStanu, dt)`. Starego stanu już nie licz.
3. Przejście zapamiętuje, co było widać i jak szybko się ruszało, i gasi tę różnicę do zera dokładnie po podanym czasie.
4. Czas bierz od powodu: uderzenie 0,12 s, polecenie gracza 0,26, zmiana jazdy 0,42, powrót do spokoju 0,7.
5. Gdy pozy różnią się bardzo, czas bierz z drogi: `czasDrogi(ile metrów przenosi się głowa albo biodra)`. Przeskok z przysiadu do wyprostu o 0,7 m w 0,16 s wygląda jak błąd, w 0,2 s jak skok.
6. Nowe przejście w trakcie starego to znowu samo `zmien`. Nie ma kolejki ani limitu.
7. Punkty, które trzymają świat (dłoń na linie, stopa na łusce), przytwierdź po przejściu odwrotną kinematyką. Przejście prowadzi tylko ciało.

## Kod

if (stan !== byl) przejscie.zmien(CZASY[powod]); byl = stan; const poza = przejscie.krok(POZY[stan](t), dt); stawiaj(poza);

## Próba

Jak przejść z pozy do pozy, gdy gracz zmienia zdanie w połowie przejścia?

| Miara | przełączenie w jednej klatce | przenikanie dwóch stanów | przepis: gasnąca różnica | Warunek |
|---|--:|--:|--:|---|
| największe przyspieszenie dłoni (m/s²) | 2198 | 1086 | 56,7 | < 60 |
| największy skok dłoni między klatkami (cm) | 53,4 | 29,7 | 5,3 | < 6 |
| dłoń jest w nowej pozie po (ms) | 0 | 233 | 333 | < 350 |
| pozy liczone na klatkę | 1 | 1,2 | 1 | < 1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-mieszanie-stanow`.

## Odrzucone

Przenikanie dwóch stanów: przerwane w połowie skacze, a przyspieszenie dłoni dochodzi do 1086 m/s². Gaśnięcie na sprężynie: rusza z miejsca z przyspieszeniem 119 m/s², dwa razy większym niż gładka krzywa.

## Odbiór

- [ ] Zmień stan pięć razy w ciągu sekundy: żadna część nie przeskakuje.
- [ ] Licznik póz pokazuje jedną na klatkę także w trakcie przejścia.
- [ ] Dłoń po przejściu trafia w linę, a nie obok.

## Granice

Sprawdzone na sześciu pozach jeźdźca, które same poruszają się powoli. Gdy nowy stan rusza z dużą prędkością, podaj `pop`, czyli jego pozę klatkę wcześniej. Różnica obrotu powyżej 180° idzie krótszą stroną.

## Źródło

[Z] największe przyspieszenie dłoni 2198 → 1086 → 57 m/s², skok między klatkami 53 → 30 → 5,3 cm, dłoń na miejscu po 0 → 233 → 333 ms, póz na klatkę 1 → 1,2 → 1. [Z] czas z drogi w próbie całości zamiast stałych 0,16 i 0,20 s: szczyt przyspieszenia głowy 181 → 129 m/s², dłoni 147 → 98, odczyt pozy 90 → 89%. [K] zapis inercyjny w kodzie: Daniel Holden, orangeduck/Motion-Matching (MIT). [S] pomysł i koszt: David Bollo, GDC 2018, „Gears of War 4”.
