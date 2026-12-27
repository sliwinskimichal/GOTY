---
name: piasek-daleka-powierzchnia
description: Prawidłowa jasność dalekiego piasku, na którym zmarszczek już nie widać, choć nadal rzucają i chwytają światło. Sięgnij, gdy wydmy w oddali skokowo zmieniają jasność albo są jaśniejsze niż te blisko.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda, stabilnosc
  sprawdzony: 2026-12-27
---

# Jasność dalekiego piasku

## Problem

Po wygaszeniu zmarszczek powierzchnia udaje gładką. Przy niskim słońcu myli się średnio o 58%, a pod światło ponad dwukrotnie.

## Przepis

1. Zastąp zniknięte zmarszczki dwiema ściankami: długą od wiatru (64%) i krótką za wiatrem (36%).
2. Policz, ile słońca pada na każdą, i przeskaluj tak, by suma zgadzała się ze światłem padającym na metr płaskiego gruntu. Nadmiar to cień jednej ścianki na drugiej.
3. Zważ wynik tym, ile każdej ścianki widzi kamera.
4. Mieszaj z bliską wersją dokładnie tym samym współczynnikiem, którym zanikają zmarszczki.

## Kod

`nlDaleko(normalna, doKamery, doSłońca, wiatr, wysokość, długośćFali, ile)` z [kod.mjs](kod.mjs). Zastępuje `dot(N, L)`.

## Próba

Czy daleki piasek ma taką jasność, jaką dałyby prawdziwe, niewidoczne już zmarszczki?

| Miara | gładka powierzchnia | przepis | Warunek |
|---|--:|--:|---|
| średni błąd jasności w dziewięciu ustawieniach słońca i kamery (%) | 57,7 | 10,8 | < 14 |
| największy błąd (%) | 240 | 24,1 | < 35 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-daleka-powierzchnia`.

## Odrzucone

Sama większa szorstkość: zmienia połysk, a nie średnią jasność, więc błędu pod światło nie usuwa.

## Odbiór

- [ ] średni błąd jasności poniżej 14% w dziewięciu ustawieniach słońca i kamery
- [ ] przejście bliskie–dalekie niewidoczne w ruchu

## Granice

Dwie ścianki zakładają jeden kierunek wiatru. Dla bruku lub żwiru użyj zwykłej szorstkości.

## Źródło

Model dwuściankowy to pomysł własny sprawdzony na wzorcu liczonym promień po promieniu **[Z]**.
