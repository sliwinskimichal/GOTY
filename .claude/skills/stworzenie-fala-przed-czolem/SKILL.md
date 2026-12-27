---
name: stworzenie-fala-przed-czolem
description: "Ciało orze piasek: przed głową stromy wał, a po bokach dwa ramiona, które kładą się w wały bruzdy. Sięgnij, gdy wielki stwór lub pojazd sunie po miękkim gruncie jak po szkle, a kamera zza pleców nie pokazuje wysiłku."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Fala przed czołem

## Problem

Rów zaczyna się dziś dopiero za głową, więc nie widać, co go wyrzeźbiło. Okrągły garb przed czołem nie pomaga, bo z kamery gry zasłania go głowa.

## Przepis

1. Licz falę w układzie głowy: `p` to metry w bok i w przód od jej czubka. Fala płynie razem z głową, nie stoi w piasku.
2. Siłę bierz z prędkości i z zanurzenia (`faSila`). W powietrzu i przy pełnym nurkowaniu wynosi zero.
3. Czoło ma z przodu stok piasku, a za grzbietem łagodnie opada pod głowę.
4. Najważniejsze są ramiona. Odchodzą na boki i do tyłu, bo tylko one wystają zza głowy w kamerze gry.
5. Zakończ ramiona tam, gdzie zaczynają się wały bruzdy, i łącz oba kształty przez maksimum, nie przez dodawanie.
6. Z grzebienia (`faGrzebien`) syp ziarno i pył. Zmarszczki wiatrowe pod falą zgaś.

## Kod

float f = falaCzola(p, v, wysokoscOsi, 4.6); h = max(row, 0.) + min(row, 0.) * smoothstep(1., -5., p.y) + f * (1. + .16 * szum(p * .55));

## Próba

Czy widać, że głowa orze piasek, a nie sunie po nim?

| Miara | sam rów za ciałem (dziś) | okrągły garb przed głową | przepis | Warunek |
|---|--:|--:|--:|---|
| kadr gry zmieniony przez falę (%) | 0 | 0,74 | 2,4 | > 2 |
| najstromszy stok fali (°) | 0 | 19,4 | 38,2 | < 42 |
| piasek wypchnięty obok głowy (m²) | 2,3 | 15,6 | 19,9 | > 8 |
| ciało w kadrze (%) | 32,1 | 32,1 | 32,2 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-fala-przed-czolem`. Trzy wersje z boku i z kamery gry. Dziś: głowa dotyka płaskiego piasku. Okrągły garb: łagodny pagórek przed głową, z kamery gry prawie niewidoczny. Przepis: z boku stroma, pofałdowana fala przed głową, a z kamery gry dwa wały piasku po obu stronach głowy, każdy z własnym cieniem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Okrągły garb: przesuwa tyle samo piasku, a zmienia tylko 0,74% kadru gry. Ramiona łączone z czołem samym maksimum: na styku zostawał ostry szew.

## Odbiór

- [ ] Z kamery gry widać piasek po obu stronach głowy.
- [ ] W locie fala znika, po lądowaniu wraca.
- [ ] Między falą a wałami bruzdy nie ma schodka.

## Granice

Stok 38° jest bardziej stromy niż spoczynkowy, bo wał ciągle ktoś pcha. Po zatrzymaniu fala ma się osunąć. Kształt liczono dla prędkości 46 m/s i osi blisko powierzchni. Siatka terenu przy głowie musi mieć oczka co najwyżej metrowe.

## Źródło

[Z] kadr gry zmieniony przez falę 0 → 0,74 → 2,4%; stok 0 → 19 → 38°; piasek obok głowy 2,3 → 15,6 → 19,9 m² w przekroju. [K] pomysł ramion z przekrojem łamiącej się fali: shader kilwateru w `noniv/snowflow_demo` (MIT), tu napisany od nowa jako wzór na wysokość.
