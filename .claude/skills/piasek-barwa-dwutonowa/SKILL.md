---
name: piasek-barwa-dwutonowa
description: "Piasek w dwóch odcieniach: bursztyn w słońcu i fiołkowy brąz w cieniu, ze złotym pasem na granicy. Sięgnij, gdy pustynia wygląda żółto i płasko albo cień to tylko ściemniony piasek."
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: wycinek, uroda
  sprawdzony: 2026-12-27
---

# Barwa w dwóch tonach

## Problem

Jedna barwa razy jasność daje cień w tym samym odcieniu. Oko czyta to jako brudny piasek, a nie jako światło i cień.

## Przepis

1. Trzy źródła o różnych barwach: słońce (3.35, 2.45, 1.42), niebo (.35, .38, .58), odbicie od piasku (.62, .30, .12).
2. W cieniu słońce znika, więc wygrywa chłodne niebo. Dołóż lekki fiolet: mnożnik (.96, .94, 1.06).
3. Na granicy, przy padaniu 2–52%, dodaj złoty pas: +16% czerwieni, −14% błękitu.
4. Udział nieba w cieniu nie jest stały: `.5 + .5·N.y + .42·dot(N.xz, stronaSłońca)`. Bez tego cień jest martwą plamą i zmarszczki w nim giną.

## Kod

`barwaPiasku(padanie, niebo, odbicie, jasność)` z [kod.mjs](kod.mjs).

## Próba

Czy słońce i cień na piasku to dwie różne barwy, a nie jedna przyciemniona?

| Miara | ta sama barwa, tylko ciemniej | przepis | Warunek |
|---|--:|--:|---|
| różnica odcienia między światłem a cieniem (°) | 0,0000039 | 20,1 | > 18 |
| jasność światła względem cienia (×) | 7,7 | 6,4 | > 3 |
| nasycenie cienia (%) | 9,8 | 10,5 | > 3 |
| miejsca, gdzie jaśniejsze światło daje ciemniejszy piasek | 0 | 0 | < 1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-barwa-dwutonowa`. Po prawej granica światła prowadzi wzrok, a cień jest chłodny, choć wciąż ciepły względem nieba. Po lewej ta sama wydma wygląda jak z tektury.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Niebieski cień (.36, .43, .80): wyglądał jak śliwka. Fiolet mocniejszy niż 6%: to samo.

## Odbiór

- [ ] odcień światła i cienia różni się o co najmniej 18°
- [ ] cień jest co najmniej trzy razy ciemniejszy od słońca
- [ ] w cieniu widać rzeźbę

## Granice

Liczby dobrane do niskiego słońca (8–20°) i filmowego przenoszenia tonów. W południe i w nocy barwy źródeł są inne.

## Źródło

Jedna trzecia jasności w cieniu i bursztynowe, nie czerwone słońce: directed-desert (MIT) **[K]**. Barwa zmieniana odcieniem, nie jasnością: rozdział 04. Liczby własne **[Z]**.
