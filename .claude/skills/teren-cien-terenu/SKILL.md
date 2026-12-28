---
name: teren-cien-terenu
description: "Długie cienie wielkich wydm policzone raz, przy starcie: mapa pamięta, jak wysoko musi stać słońce, żeby dosięgło danego miejsca. Sięgnij, gdy przy niskim słońcu droga jest jednakowo jasna, gdy cień kończy się po dwustu metrach albo gdy mapa cieni zjada klatkę."
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uroda
  sprawdzony: 2026-12-28
---

# Dalekie cienie wydm

## Problem

Wydma wysoka na 300 m rzuca przy słońcu 15° cień długi na ponad kilometr. Dzisiejsza gra szuka przeszkód tylko do 270 m i tylko na powtarzalnym kaflu, więc cienia wielkiej wydmy nie zobaczy wcale. Zwykła mapa cieni wymagałaby rysowania całego terenu drugi raz.

## Przepis

1. Zapisz w mapie nie cień, tylko tangens kąta, pod jakim widać stąd najwyższą przeszkodę w stronę słońca.
2. W shaderze porównaj go z tangensem wysokości słońca. Słońce może się obniżać przez cały akt, a mapa zostaje ta sama.
3. Licz ją jednym przejazdem od strony słońca. Z tego, co już minięte, pamiętaj tylko otoczkę wypukłą; koszt nie zależy wtedy od długości cienia.
4. Do mapy włóż same wielkie formy. Średnie wydmy mają ciemne zsypy z samego kąta światła, a ich krótkich cieni prawie nie widać.
5. Oczko 8 m w poprzek trasy i 16 m wzdłuż. Przy naprawdę ostrej grani rzadsze ścina szczyt; przy wydmach o naturalnym stoku 16 na 16 m myli się tak samo i waży połowę.
6. Jeden kierunek słońca to jeden kanał. Dwa kierunki, dla początku i końca trasy, mieszczą się w RG8.
7. Wysokość słońca dobierz do drogi: przy wydmach z `teren-wielkie-wydmy` cienie i światło leżą na niej na przemian między 13 a 10°. Wyżej droga jest cała jasna, niżej prawie cała ciemna.

## Kod

const H = [62, 8].map((a) => horyzont(W, nx, ns, 8, 16, a * Math.PI / 180)); // W: wysokości wielkich form, raz przy starcie
tekstura(gl.RG8, nx, ns, doTekstury(H[0], H[1]));                             // LINEAR, CLAMP_TO_EDGE
// shader: float cien = cienWydm(tHor, vS, uPole, uDrugieSlonce, uTanSlonca, .02);

## Próba

Czy wielka wydma rzuca cień przez drogę tam, gdzie powinna, i ile to kosztuje w każdej klatce?

| Miara | zwykła wersja | dzisiejsza: kąt z kafla | osiem kroków do słońca | szesnaście dłuższych kroków | mapa: cień albo brak | mapa kąta, oczko 16 m | przepis | Warunek |
|---|--:|--:|--:|--:|--:|--:|--:|---|
| cień nie na swoim miejscu (% jego powierzchni) | 100 | 102 | 98,9 | 25,7 | 9,6 | 9,2 | 9,9 | < 10 |
| to samo, gdy słońce zeszło o 3°, bez liczenia od nowa (%) | 100 | 101 | 78,7 | 40,4 | 52,2 | 9,3 | 8,1 | < 10 |
| dodatkowe odczyty terenu na piksel | 0 | 0 | 8 | 16 | 1 | 1 | 1 | < 5 |
| pamięć (KB) | 0 | 512 | 0 | 0 | 821 | 822 | 1643 | < 2000 |
| jeden kierunek słońca przy starcie (ms) | null | null | null | null | null | null | 49,5 | < 100 |
| GLSL wobec JS | null | null | null | null | null | null | 0,000033 | < 0,005 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-cien-terenu`. Dwa miejsca, słońce na 18 i 15°. Prawdziwy cień: ciemna, zwarta plama na zboczu po prawej i ciemne niecki po lewej. Zwykła wersja i osiem kroków: w tych samych miejscach jaśniejszy, poprzerywany rysunek. Przepis: plamy jak w prawdziwym cieniu. Różnica jest subtelna, bo zbocza odwrócone od słońca są ciemne i bez rzuconego cienia.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Marsz ośmiu kroków w stronę słońca do 270 m: brakuje prawie całego cienia (99%). Szesnaście kroków do 2 km: 26% cienia nie tam, po obniżeniu słońca 40%, a każdy piksel płaci szesnastoma odczytami. Zapisanie samego cienia zamiast kąta: dobre dla jednej wysokości słońca, po obniżeniu o 3° myli się w 52%. Cień średnich wydm ze wzoru: na obrazie bez różnicy.

## Odbiór

- [ ] Przy słońcu 10–13° na drodze leżą cienie wydm, a brzeg cienia jest gładki.
- [ ] Obniżenie słońca wydłuża cień bez przeliczania mapy i bez przeskoku.
- [ ] Cień z mapy nie nakłada się na cień z bliskiej mapy cieni: to samo miejsce ciemnieje raz.
- [ ] Liczenie przy starcie nie wstrzymuje paska ładowania na dłużej niż jedną klatkę w porcji.

## Granice

Dotyczy tylko nieruchomego terenu; budowle, czerw i jeździec dalej potrzebują zwykłej mapy cieni. Kierunek słońca musi być znany z góry, a przejście między dwoma kierunkami to mieszanka, nie prawdziwy obrót. Poza polem mapy (3,1 km w bok) cienia nie ma. Czas zmierzony na procesorze serwera, telefon będzie wolniejszy.

## Źródło

[Z] część powierzchni cienia nie na swoim miejscu (bez cieni → dzisiejszy kąt z kafla → 8 kroków → 16 kroków → sam cień w mapie → kąt co 16 m → przepis) 100 → 102 → 99 → 26 → 10 → 9 → 10%; po obniżeniu słońca o 3° 100 → 101 → 79 → 40 → 52 → 9 → 8%; jeden kierunek 50 ms, 1,6 MB na dwa kierunki. Część drogi w cieniu przy słońcu z boku: 21° 0%, 18° 1%, 15° 6%, 13° 17%, 10° 54%, 7,5° 76%, 5° 87%. [K] Osiem kroków w stronę słońca w wierzchołkach terenu: wolffe/three.js-skills, MIT.
