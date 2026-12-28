---
name: interfejs-bez-ramek
description: "Podział informacji między świat, chwilę i ekran oraz gotowy układ jazdy bez pudełek: dwa grube paski, punkty i nic więcej na stałe. Sięgnij, gdy na ekranie gry robi się tłoczno albo wskaźniki leżą w ciemnych kartach."
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-28
---

# Interfejs bez ramek

## Problem

Karty z podpisem i liczbą zabierają 10% obrazu, a z jednego spojrzenia kątem oka dają poprawny stan burzy i chwytu w 63% prób. Dziś jest 5% obrazu i 92%, za to sześć stałych wskaźników, a najsłabszy napis ma 61% wymaganego kontrastu.

## Przepis

1. Dla każdej informacji zawołaj `gdzie({ decyduje, przy, stale })`. Nie zmienia następnego ruchu: pokaż po jeździe.
2. Ma swoją rzecz na ekranie (przeszkoda, nagroda, przycisk): pokaż przy tej rzeczy.
3. Potrzebna w każdej sekundzie i bez swojej rzeczy: stały wskaźnik. Najwyżej cztery.
4. Reszta pojawia się na chwilę i znika.
5. Stałe wskaźniki w jednym rogu, na wspólnej lewej krawędzi, bez podpisów i płytek. Czytelność daje ciemne tło paska i obrys liter.
6. „Przed burzą”: burza i chwyt na stałe, bursztyn przy ostrodze, punkty w rogu. Prędkość i akt znikają z ekranu.

## Kod

hud.innerHTML = html; const p = new Pogon(hud.querySelector('.pg')), c = new Pasek(hud.querySelector('.pn')); // klasy z obu skilli

## Próba

Czy interfejs jazdy może zabrać mniej obrazu i powiedzieć więcej?

| Miara | zwykła wersja | dziś w grze | przepis | Warunek |
|---|--:|--:|--:|---|
| burza i chwyt odczytane naraz jednym spojrzeniem kątem oka (11 = zgadywanie) (%) | 62,7 | 92,1 | 100 | > 85 |
| część kadru zmieniona przez stały interfejs (%) | 10,3 | 5 | 1,6 | < 2 |
| stałe wskaźniki do pilnowania | 6 | 6 | 4 | < 4,5 |
| najsłabszy napis wobec wymaganego kontrastu (%) | 180 | 61,3 | 231 | > 100 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-bez-ramek`. Trzy interfejsy na dwóch kadrach. Karty zasłaniają niebo, dzisiejszy układ zajmuje całą górę, w przepisie zostają dwa paski w lewym rogu i punkty.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ciemne karty: najwięcej obrazu i najgorsze czytanie. Wszystko w świecie gry: Far Cry 2 próbowało i nie dało rady pokazać tak każdej informacji.

## Odbiór

- [ ] Najwyżej cztery rzeczy widoczne cały czas.
- [ ] Z jednego spojrzenia na drogę gracz wie, jak daleko jest burza i ile ma chwytu.
- [ ] Każda ukryta informacja ma swoje miejsce: przy rzeczy, na chwilę albo po jeździe.

## Granice

Nowy gracz musi się raz dowiedzieć, co znaczą paski: to zadanie pierwszych minut. Model oka, nie ludzie.

## Źródło

[Z] dwie informacje naraz 63 → 92 → 100%, zmieniona część kadru 10,3 → 5,0 → 1,6%, stałe wskaźniki 6 → 6 → 4, najsłabszy napis wobec wymaganego 180 → 61 → 231%. [K] „Game UI Discoveries: What Players Want”, „Off With Their HUDs”, Gamedeveloper. [S] badanie York University: zdrowie czyta się lepiej na ekranie, amunicję w świecie.
