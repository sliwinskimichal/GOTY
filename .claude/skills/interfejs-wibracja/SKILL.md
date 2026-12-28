---
name: interfejs-wibracja
description: Cztery wzory drgań telefonu z ważnością i limitem na minutę, zamiast brzęczenia przy każdym zdarzeniu. Sięgnij, gdy dodajesz wibracje albo gdy ważne drgnięcia giną pod drobnymi.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: szlif
  sprawdzony: 2026-12-28
---

# Wibracja

## Problem

Nowe wywołanie `navigator.vibrate` przerywa poprzednie. Gdy drży wszystko, 32% ważnych zdarzeń (zderzenie, dzwon, kolos, twarde lądowanie) traci swoje drgnięcie, bo tuż po nich trafia się bursztyn.

## Przepis

1. Cztery słowa w `SLOWA`: trafienie, sukces, cios, koniec. Więcej dłoń nie rozróżni.
2. `daj(słowo, czas)`: słabsze słowo nigdy nie przerywa mocniejszego. Po każdym jest .16 s ciszy.
3. Drobne rzeczy (bursztyn, punkty, wejście pod piasek) nie drgają wcale. Mają dźwięk.
4. Słowa słabsze od ciosu mają wspólny limit 1,6 s drgania na minutę. Po jego wyczerpaniu telefon milczy.
5. Pytaj o opcję gracza przy każdym wywołaniu.
6. Każda informacja z wibracji musi też być w obrazie i w dźwięku: przeglądarka na iPhonie jej nie obsługuje.

## Kod

const w = new Wibracja({ wlaczone: () => ustawienia.stan.wibracje }); w.daj('cios', czas);

## Próba

Czy ważne drgnięcia docierają do dłoni w całości, a telefon nie brzęczy bez przerwy?

| Miara | zwykła wersja | dziś w grze | przepis | Warunek |
|---|--:|--:|--:|---|
| ważne zdarzenia bez wyczuwalnego albo z uciętym drgnięciem (%) | 32,1 | 7,1 | 0 | < 5 |
| drganie telefonu na minutę jazdy (s) | 1,9 | 0,8 | 0,57 | < 1,2 |
| ważne zdarzenia w dwóch przejazdach | 28 | 28 | 28 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-wibracja`.

## Odrzucone

Jedno drgnięcie na każde zdarzenie: 1,9 s brzęczenia na minutę. Dzisiejsza wersja jest blisko: gubi 7%, bo dzwon i trafienie nie mają pierwszeństwa.

## Odbiór

- [ ] Zderzenie czuć zawsze, także gdy w tej samej chwili zbiera się bursztyn.
- [ ] Minuta spokojnej jazdy to najwyżej kilka drgnięć.
- [ ] Gra bez wibracji mówi dokładnie to samo.

## Granice

Policzone na modelu silniczka, który rozkręca się 22 ms. Prawdziwego telefonu nikt tu nie trzymał.

## Źródło

[Z] zdarzenia z dwóch przejazdów: drgnięcia zgubione lub ucięte 32 → 7 (dziś) → 0%, drganie na minutę 1,9 → .8 → .57 s. [S] Android: krótkie kliknięcie 10–20 ms, pojedyncze długie drganie odbierane jest jak brzęczenie.
