---
name: dzwiek-klikniecia-interfejsu
description: "Cztery ciche gesty menu z drewna i rogu: dotyk, wybór, wstecz, błąd. Sięgnij, gdy robisz menu, ustawienia, przyciski albo potwierdzenia."
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Kliknięcia menu

## Problem

Prostokątny pisk kłuje w ucho i nie mówi, co się stało.

## Przepis

1. Dotyk: jedno stuknięcie D5, 16 ms wybrzmienia.
2. Wybór: dwa stuknięcia w górę (D5, A5) co 62 ms.
3. Wstecz: dwa w dół (D5, A4).
4. Błąd: dwa głuche na G3 co 85 ms.
5. Stuknięcie: ton, jego nierówna wielokrotność 2,76 i trzask 4 ms.
6. Głośność 12 dB poniżej efektów gry.

## Kod

`klik('dotyk' | 'wybor' | 'wstecz' | 'blad', ziarno)` z [kod.mjs](kod.mjs).

## Próba

Czy cztery gesty w menu da się odróżnić uchem i czy żaden nie kłuje?

| Miara | prostokątny pisk | przepis | Warunek |
|---|--:|--:|---|
| podobieństwo najbliższych dwóch gestów | 1 | 0,59 | < 0,75 |
| najdłuższy dźwięk (ms) | 99 | 219 | < 230 |
| syk powyżej 5 kHz (%) | 6,4 | 0,0092 | < 5 |
| strata na telefonie (dB) | −0,51 | −0,7 | < 4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-klikniecia-interfejsu`.

## Odrzucone

Fala prostokątna 880 Hz: wszystkie gesty identyczne, 6% energii w kłującym paśmie.

## Odbiór

- [ ] najbliższe dwa gesty podobne w mniej niż 75%
- [ ] każdy krótszy niż 230 ms

## Granice

Przewijanie listy: tylko „dotyk”, najwyżej osiem razy na sekundę. Najechanie myszą bez dźwięku.

## Źródło

Liczby i próba własne **[Z]**; interfejs w brzmieniu świata zamiast elektroniki: awesome-gamedev-agent-skills (Apache-2.0) **[K]**.
