---
name: piasek-ostra-gran
description: Wydma z ostrą, krętą granią, łagodnym stokiem od wiatru i prostym stokiem zsypu 31–32°. Sięgnij, gdy wydmy wyglądają jak fale na morzu albo pagórki z szumu.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uklad, uroda
  sprawdzony: 2026-12-27
---

# Ostra grań wydmy

## Problem

Suma sinusów i zwykły szum dają obłe garby. Pustynię rozpoznaje się po ostrej linii, która dzieli światło od cienia.

## Przepis

1. W układzie wiatru policz, w której fali jesteś. Grań wygina szum zależny głównie od położenia wzdłuż niej.
2. Stok od wiatru: łagodna krzywa do samego szczytu, zwykle poniżej 10°.
3. Stok zawietrzny: linia prosta pod kątem zsypu (tangens .637), nie krzywa. Dopiero u stóp łagodne przejście w dno.
4. Wysokość zmienia się wzdłuż grani i między wydmami od 24 do 100%, stąd przełęcze.
5. Kamera ma widzieć obie strony grani, a słońce świecić w poprzek niej.

## Kod

`wydma(p, wiatr)` z [kod.mjs](kod.mjs) zwraca wysokość, flagę stoku zawietrznego, odległość od grani i długość stoku. Trzy ostatnie sterują osypywaniem, pióropuszem i zmarszczkami.

## Próba

Czy wydma ma ostrą krawędź, stromy stok za wiatrem i łagodny od wiatru?

| Miara | suma sinusów | przepis | Warunek |
|---|--:|--:|---|
| stok za wiatrem (°) | 17,8 | 30,6 | > 28 |
| stok od wiatru (°) | 20,8 | 7,8 | < 17 |
| szerokość zaokrąglenia grani (m) | 8 | 0,2 | < 0,6 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-ostra-gran`. Po prawej grań rysuje literę S i prowadzi wzrok w głąb. Po lewej falujący dywan bez punktu zaczepienia.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Szczyt zaokrąglony na 2 m, żeby nie było ząbków: znika linia światła. Ząbki usuwa się gęstszą siatką wzdłuż grani, a nie zaokrągleniem.

## Odbiór

- [ ] stok za wiatrem 28–34°, od wiatru poniżej 17°
- [ ] zaokrąglenie grani poniżej 0,6 m

## Granice

Siatka terenu o oczku większym niż 1 m zetnie grań. Dla rzadszej siatki przesuń wierzchołki na linię grani.

## Źródło

Kąt zsypu i skale wydm: rozdział 04, directed-desert (MIT) **[K]**. Kształt i liczby własne **[Z]**.
