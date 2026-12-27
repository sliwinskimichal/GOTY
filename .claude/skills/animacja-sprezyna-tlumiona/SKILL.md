---
name: animacja-sprezyna-tlumiona
description: "Jedna dokładnie policzona sprężyna na kamerę, przechył, głowę i pasek na ekranie: dwie liczby (czas i odbicie), ten sam ruch przy 30 i 120 klatkach, bez wybuchów po przycięciu. Sięgnij, gdy coś ma płynnie dążyć do celu albo gdy ruch na drugim telefonie jest inny."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: rozgrywka, tresc
  sprawdzony: 2026-12-27
---

# Sprężyna tłumiona

## Problem

Zapis `x += (cel - x) * 0.1` zależy od liczby klatek. Kamera za czerwiem ma na ekranie 30 Hz o 14 metrów większy odstęp niż na 120 Hz, a sprężyna liczona krokami po długiej klatce wybucha.

## Przepis

1. Ustal dwie liczby zamiast sztywności i tłumienia: po ilu sekundach ma być 90% drogi i o ile ma przestrzelić. `nastaw(.35)` bez odbicia, `nastaw(.35, .1)` z odbiciem 10%.
2. Trzymaj stan `{x, v}` i co klatkę wołaj `krok(s, cel, n, dt)`. Wzór jest dokładny, więc nie dziel klatki na małe kroki.
3. Cel, który sam jedzie (głowa czerwia, kamera, palec), podaj z `{jedzie: true}`. Sprężyna liczy wtedy jego drogę w trakcie klatki i nie zostaje w tyle po przycięciu.
4. Nie chcesz opóźnienia za jadącym celem? Dodaj `nadaza: 1`. Domyślne 0 zostawia stały odstęp, który wygląda jak ciężar.
5. Zmianę zdania w połowie ruchu po prostu wpisz jako nowy cel. Prędkość zostaje, więc nic nie szarpie.
6. Dla kątów użyj `krokKata` (idzie krótszą stroną), dla punktów `krokW`. `dociag` zostaw rzeczom, którym nie przeszkadza ostry start, np. przygasaniu.

## Kod

const N = nastaw(.35); krok(kam.s, czolo.s, N, dt, { jedzie: true }); krokKata(kam.obrot, kurs, nastaw(.5), dt, { jedzie: true });

## Próba

Która funkcja daje ten sam ruch na każdym telefonie i nie szarpie na początku ani przy zmianie celu?

| Miara | ułamek na klatkę | dociąg jak dziś w grze | sprężyna krok po kroku | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| różnica odstępu od głowy czerwia między ekranami 30–120 Hz (m) | 14,3 | 0,8 | 1,7 | 0,0042 | < 0,05 |
| skok obrazu na klatce 100 ms (m) | 5 | 1,2 | 6,9 | 0,19 | < 0,5 |
| prędkość już w pierwszej klatce wobec największej (%) | 100 | 100 | 24,7 | 11,8 | < 30 |
| szarpnięcie przy zmianie celu w połowie ruchu (% prędkości) | 103 | 103 | 27,4 | 13,9 | < 40 |
| największa wartość przy klatkach po 0,5 s (cel to 1) | 0,99 | 1 | 147 | 1 | < 1,1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-sprezyna-tlumiona`.

## Odrzucone

Sprężyna liczona krok po kroku: przy klatkach po pół sekundy doszła do 147 zamiast 1. Dociąg `damp`, którego gra używa dziś: rusza od razu z pełną prędkością, a na klatce 100 ms obraz skacze o ponad metr.

## Odbiór

- [ ] Ten sam ruch przy 30, 60 i 120 Hz kończy się w tym samym miejscu (zapisz pozycję po 5 s).
- [ ] Po ręcznym wstrzymaniu gry na pół sekundy nic nie wylatuje z kadru.
- [ ] W kodzie nie ma już mnożenia przez stały ułamek na klatkę.

## Granice

Liczby dotyczą odstępu od głowy na prawdziwym przejeździe bota, nie odczucia człowieka. Odbicie powyżej 0,3 wygląda jak galareta. Czas poniżej 0,08 s to już prawie skok: wtedy ustaw wartość wprost.

## Źródło

[Z] różnica odstępu między ekranami 30–120 Hz: 14,3 → 0,8 → 1,7 → 0,004 m; skok na klatce 100 ms 5 → 1,2 → 6,9 → 0,2 m. [K] postać bez dzielenia klatki: Daniel Holden, `spring.h` w orangeduck/Motion-Matching (MIT).
