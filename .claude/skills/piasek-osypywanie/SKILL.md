---
name: piasek-osypywanie
description: "Jęzory piasku zsuwające się po stromym stoku wydmy: wąskie, z grubszym czołem, 0,4 m na sekundę, zostają jako ślad. Sięgnij, gdy stok zawietrzny jest martwy albo coś ma strącić piasek z krawędzi."
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Osypujący się piasek

## Problem

Szum przesuwany w dół wygląda jak płynąca woda i rusza się także tam, gdzie piasek leży spokojnie.

## Przepis

1. Podziel grań na tory o nierównych odstępach. Równe tory widać z daleka jak zamek błyskawiczny.
2. W każdym torze co 19–28 s rusza jęzor: start do 1,8 m pod granią, długość 3–8 m, prędkość 0,38–0,56 m/s.
3. Kształt: wąski na górze, szeroki i zaokrąglony na dole, brzegi trochę wyższe od środka, grubość do 6 cm.
4. Po zatrzymaniu jęzor zostaje i znika dopiero przed następnym.
5. Świeży piasek jest o 8% ciemniejszy. Przy stopie wydmy wygaś grubość do zera.

## Kod

`osyp(wDół, wzdłużGrani, długośćStoku, czas)` z [kod.mjs](kod.mjs): grubość i świeżość. Dane o stoku daje `piasek-ostra-gran`.

## Próba

Czy piasek zsuwa się wąskimi jęzorami tylko po stronie zawietrznej i w prawdziwym tempie?

| Miara | szum przesuwany w dół | przepis | Warunek |
|---|--:|--:|---|
| długość jęzora względem szerokości (×) | 1 | 3,6 | > 3 |
| ruch po stronie nawietrznej (%) | 23,5 | 0 | < 1 |
| prędkość czoła (m/s) | 1,6 | 0,4 | < 0,7 |
| pokrycie stoku (%) | 36,3 | 14,8 | > 8 |
| równe odstępy między jęzorami (%) | 6 | 32,3 | < 35 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-osypywanie`. Po prawej wygląda jak zdjęcie zsypu wydmy: pęk jęzorów różnej długości pod granią. Po lewej wzór jak na tapecie.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Dwa tory po 1,5 m i pokrycie 3%: miary dobre, na obrazku nic nie widać. Równe odstępy: w próbie „cały piasek” wyszły ząbki.

## Odbiór

- [ ] jęzor co najmniej trzy razy dłuższy niż szerszy
- [ ] zero ruchu po stronie nawietrznej
- [ ] pokrycie stoku 8–25%, odstępy nieregularne

## Granice

Trzy tory to 9 losowań na punkt. Licz tylko tam, gdzie stok przekracza 28°.

## Źródło

Jęzory zsypowe i kąt 32–34°: rozdział 04 **[S]**. Kształt i liczby własne **[Z]**.
