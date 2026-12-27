---
name: dzwiek-grzmot-z-odleglosci
description: "Grzmot liczony z kształtu kanału pioruna: bliski trzaska, daleki dudni i się spóźnia. Sięgnij, gdy w grze jest burza, wybuch na horyzoncie albo salwa z daleka."
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Grzmot z odległości

## Problem

Ten sam huk puszczony ciszej nie brzmi jak daleki piorun.

## Przepis

1. Zbuduj łamany kanał o wysokości 4200 m z odcinków po 11 m.
2. Każdy odcinek wysyła krótką falę N. Dolatuje po czasie r / 343 z siłą 1 / r.
3. Fala wydłuża się z odległością: 2,2 ms + 5,8 ms · √(km).
4. Zsumuj, przytnij górę według najbliższej odległości.
5. Długość, dudnienie i kolejne uderzenia wychodzą same z geometrii.
6. Zacznij po r / 343 s od błysku.

## Kod

`grzmot(metry, ziarno)` zwraca `{dzwiek, spoznienie}`; z [kod.mjs](kod.mjs).

## Próba

Czy bliski piorun trzaska, a daleki długo dudni i spóźnia się po błysku?

| Miara | ten sam szum, tylko ciszej | przepis | Warunek |
|---|--:|--:|---|
| jasność: 150 m do 4 km (razy) | 1 | 3,4 | > 3 |
| długość dalekiego grzmotu (s) | 1,4 | 5,4 | > 2,5 |
| błąd spóźnienia (s) | 11,7 | 0,0079 | < 0,5 |
| o ile bliski głośniejszy (dB) | 36,2 | 13,6 | > 8 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-grzmot-z-odleglosci`.

## Odrzucone

Fala N o stałej długości 3,5 ms z bliska: trzask był za ciemny (2,9 raza jaśniejszy od dalekiego, po poprawce 3,4).

## Odbiór

- [ ] z 150 m co najmniej 3 razy jaśniej niż z 4 km
- [ ] daleki trwa ponad 2,5 s

## Granice

Prawdziwe opóźnienie przy 4 km to 12 s. W szybkiej grze skróć odległość pozorną do 300–900 m. Bez odbić od gór: dołóż pogłos.

## Źródło

Model grzmotu jako sumy fal N z odcinków kanału (Ribner i Roy, 1982) **[S]**. Pomiar własny **[Z]**.
