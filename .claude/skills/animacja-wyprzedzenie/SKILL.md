---
name: animacja-wyprzedzenie
description: "Zamach przed dużym ruchem bez opóźniania gracza: polecenie rusza od razu, zapowiedź idzie wierzchem, a przed lądowaniem i zderzeniem ciało szykuje się samo, bo gra umie je przewidzieć. Użyj, gdy postać reaguje dopiero po fakcie albo gdy ruch nie ma siły."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Zapowiedź ruchu

## Problem

Zamach daje ruchowi siłę, ale gracz odczuwa go jako opóźnienie: ćwierć sekundy przed każdą akcją. Bez zamachu jeździec przyjmuje uderzenie, jakby go nie widział.

## Przepis

1. Podziel ruchy na trzy rodzaje: polecenie gracza, zdarzenie znane z góry, ruch świata.
2. Polecenie: ruch główny rusza w tej samej klatce. Na pozę dodaj `wierzch(t)`: przysiad 12 cm ze szczytem po 80 ms.
3. Lądowanie: `doZiemi` liczy za ile sekund ciało dotknie ziemi, bo tor lotu i teren są znane. Zderzenie: `doRzeczy`.
4. Zamień ten czas na `gotowosc` (początek pół sekundy wcześniej) i prowadź nią przysiad przez `animacja-sprezyna-tlumiona` z czasem 0,2 s.
5. Kamera patrzy jeźdźcowi w plecy, więc zapowiadaj przysiadem i ramionami. Pochylenia w przód z tyłu nie widać.
6. Ruch świata zapowiadaj tym dłużej, im większa rzecz: `zamach(30)` to 1,1 s.

## Kod

const t = Math.min(wLocie ? doZiemi(p, v, ziemia, { g }) : Infinity, doRzeczy(p, v, ruiny)); poza.kuc += krok(s, gotowosc(t, .5), N, dt) * .17 + .12 * wierzch(teraz - wcisniecie);

## Próba

Jak dać ciału zamach przed dużym ruchem, skoro gracz nie może na niego czekać?

| Miara | bez zapowiedzi | zamach przed każdym ruchem | przepis: wierzchem i z przewidywania | Warunek |
|---|--:|--:|--:|---|
| lądowania i zderzenia, na które ciało było gotowe co najmniej 0,2 s wcześniej (%) | 3,8 | 3,8 | 92,3 | > 85 |
| przygotowanie widać przed zdarzeniem (mediana) (ms) | 0 | 0 | 533 |  |
| od naciśnięcia do ruchu czerwia (ms) | 16,7 | 292 | 16,7 | < 20 |
| zamach widoczny po naciśnięciu (px CSS) | 0 | 10,3 | 7,2 | > 3 |
| przygotowanie bez zdarzenia (na minutę) | 0 | 0 | 1,2 | < 4 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-wyprzedzenie`.

## Odrzucone

Klasyczny zamach przed każdym ruchem: czerw rusza 290 ms po naciśnięciu, a na lądowania i zderzenia i tak nie pomaga, bo one nie są akcją postaci.

## Odbiór

- [ ] Od naciśnięcia do ruchu czerwia mija jedna klatka.
- [ ] Na nagraniu zatrzymanym 0,2 s przed lądowaniem jeździec jest już niżej.
- [ ] Przy długiej jeździe bez zdarzeń jeździec nie przysiada bez powodu.

## Granice

Progi widoczności (3 px CSS) policzono dla kamery w pionie. W rzędzie kolumn jeździec zostaje nisko przez kilka sekund, co wygląda naturalnie. Przewidywanie zna tylko prostą i lot: gwałtowny skręt tuż przed kolumną daje pusty przysiad raz na minutę.

## Źródło

[Z] prawdziwy przejazd, 26 zdarzeń w 50 s: gotowość 0,2 s wcześniej 4 → 4 → 92%, mediana 0,53 s; opóźnienie polecenia 17 → 292 → 17 ms. [K] zapowiedź w trakcie ruchu zamiast przed nim: C. Totten o „Little Nemo”, D. Bleja o „Spryke”.
