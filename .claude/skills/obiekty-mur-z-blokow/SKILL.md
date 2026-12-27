---
name: obiekty-mur-z-blokow
description: "Mur ułożony z osobnych bloków: nierówne rzędy, fugi mijające się między rzędami, wyszczerbiona korona i brakujące bloki u podnóża. Sięgnij, gdy ściana wygląda jak karton z naklejoną teksturą cegieł."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Mur z bloków

## Problem

Tekstura muru zdradza się na krawędzi: korona jest prosta jak od linijki, a pod nią nie leży ani jeden kamień.

## Przepis

1. Rzędy mają różną wysokość, 0,55–1,0 m, u góry niższe. Bloki mają 1,0–2,3 m długości.
2. Fuga nigdy nie trafia na fugę rzędu niżej. Odstęp to co najmniej 0,3 m.
3. Koronę wyznacz szumem o długości kilku metrów i usuwaj całe bloki, a nie ich kawałki.
4. Blok zostaje tylko wtedy, gdy ponad 60% jego spodu ma podparcie. Bez tej reguły coś zawsze wisi w powietrzu.
5. Każdy blok przesuń o 1–4 cm i obróć o ułamek stopnia. Fugi mają 2–3 cm.
6. Połowę brakujących bloków połóż obok: trzy czwarte po jednej stronie, przechylone, na wpół zasypane.

## Kod

`kod.mjs`: `mur({dl,wys,gr,ziarno,kurs,blok,korona,lezy})` → `{z, fugi, brak, leza}`; `z.gotowe({gy:0})` daje siatkę.

## Próba

Czy mur wygląda na ułożony z ciężkich bloków, a nie na kratkę?

| Miara | równa kratka | przepis | Warunek |
|---|--:|--:|---|
| fugi trafiające na fugę niżej (%) | 100 | 0 | < 4 |
| uskoki korony | 19 | 50 | > 5 |
| brakujące bloki, które leżą obok (%) | 0 | 51,1 |  |
| trójkątów | 840 | 3300 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-mur-z-blokow`. Po lewej płaska płyta z wzorkiem. Po prawej mur, w którym każdy blok ma ciężar, a te z korony leżą w piasku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Równa kratka: każda fuga trafia na fugę niżej, więc mur wygląda jak kafelki.

## Odbiór

- [ ] Mniej niż 4% fug trafia na fugę niżej.
- [ ] Korona ma co najmniej 5 uskoków wielkości bloku.
- [ ] Żaden blok nie wisi, a pod wyszczerbieniem leżą kamienie.

## Granice

Od ok. 150 m bloki to 2–3 piksele: przełącz na płaską ścianę z tym samym obrysem korony.

## Źródło

Pomiar własny: fugi na fugach 100% → 0, połowa brakujących bloków leży obok [Z]. Małe historie w ruinach i czytelna przyczyna zniszczeń: A. Brizitskiy, 80.lv [K].
