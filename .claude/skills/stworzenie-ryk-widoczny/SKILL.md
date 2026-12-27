---
name: stworzenie-ryk-widoczny
description: "Ryk stwora widać zza jego głowy i bez dźwięku: wdech, potem łuski na karku, fala w powietrzu i pierścień piasku. Sięgnij, gdy ryk, krzyk lub wybuch głosu słychać, ale na obrazie otwiera się tylko paszcza."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: szlif
  sprawdzony: 2026-12-27
---

# Widoczny ryk

## Problem

Kamera jedzie za głową, więc otwartej paszczy prawie nie widać. Dzisiejszy ryk zmienia 5% kadru i zaczyna się bez ostrzeżenia.

## Przepis

1. Zacznij od wdechu: 0,36 s przed dźwiękiem głowa cofa się o metr i opada, paszcza się zamyka, łuski przylegają (`ryk(t).wdech`).
2. W chwili dźwięku paszcza otwiera się w 85 ms, a głowa rzuca się naprzód. Połowa otwarcia wypada 42 ms po starcie dźwięku, czyli dla oka jednocześnie.
3. Do listy fal na łuskach dodaj zdarzenie `ryk`: jeży się kark i pierwsze 34 m ciała.
4. Na gotowym obrazie załam powietrze trzema pierścieniami, jeden co 0,1 s (`rykPowietrze`, `rykBlask`). Wystarczy jeden przebieg na końcu.
5. Po ziemi puść niski wał pyłu (`rykPiasek`). Ma ostre czoło i rozmyty tył.
6. Kamerę zakołysz na końcu i lekko. Bez niej ryk też ma być widoczny.

## Kod

const r = ryk(teraz - t0); paszcza = r.paszcza; zdarzenia.push(r.luski); os = (d) => tor(d) + szyja(d, r.glowa);

## Próba

Czy ryk widać zza głowy i bez dźwięku?

| Miara | sama paszcza (dziś) | paszcza i fala w powietrzu | przepis | Warunek |
|---|--:|--:|--:|---|
| kadr zmienia się widocznie w pół sekundy ryku (%) | 5 | 7,9 | 22,8 | > 12 |
| zapowiedź widoczna przed dźwiękiem (% kadru) | 0 | 0 | 13,2 | > 1 |
| paszcza otwarta w połowie po starcie dźwięku (ms) | 78 | 78 | 42 | < 45,1 |
| obraz załamany w miejscu jeźdźca (px CSS) | 0 | 6,6 | 6,6 | < 9 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-ryk-widoczny`. Pięć ujęć z kamery gry. Dziś: głowa z uniesionym rogiem, poza tym nic. Wdech: głowa cofnięta i schowana za karkiem. Ryk po 100 ms: wokół głowy jasny pierścień w powietrzu, przy prawym boku rusza pył. Po 340 ms: łuski stoją, pierścień rośnie na niebie, pył minął cień wydmy. Po 640 ms: pył odchodzi ku horyzontowi, pancerz opada.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sama fala w powietrzu bez wdechu, piasku i łusek: 8% kadru, wygląda jak usterka obrazu, bo nic na ziemi jej nie potwierdza.

## Odbiór

- [ ] Z wyłączonym dźwiękiem widać, kiedy zaczyna się ryk.
- [ ] Wdech widać, zanim cokolwiek słychać.
- [ ] Jeździec pozostaje czytelny przez cały ryk.

## Granice

Prawdziwy dźwięk minąłby kadr w jednej klatce, dlatego fala biegnie 66 m/s. To umowność, nie fizyka. W miejscu jeźdźca obraz załamuje się o 6,6 px przez ułamek sekundy, więc nie łącz ryku z chwilą, w której trzeba celować. Kolejne ryki co najmniej 6 s od siebie.

## Źródło

[Z] kadr zmienia się w 5 → 7,9 → 23%; zapowiedź przed dźwiękiem 0 → 0 → 13% kadru; połowa otwarcia paszczy po 78 → 78 → 42 ms; załamanie w miejscu jeźdźca 6,6 px.
