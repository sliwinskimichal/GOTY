---
name: obiekty-posag-kolos
description: "Zamienia rzeźbę w budowlę wysokości kilkudziesięciu metrów: rzędy ciosów, cokół ze schodami i drzwiami na ludzką miarę, powiększona góra. Sięgnij, gdy wielki posąg w kadrze wygląda jak figurka postawiona blisko kamery."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Kolos, który ma skalę

## Problem

Sama wysokość nie robi kolosa. Gładki posąg nie ma niczego o znanym rozmiarze, więc oko uznaje go za małą figurkę.

## Przepis

1. Weź rzeźbę z wyraźną głową, barkami i fałdami. Skan muzealny bije figurę z brył pod każdym względem.
2. Pokryj ją rzędami ciosów wysokości ok. 2 m, z fugą 5–15 cm i odcieniem losowanym dla każdego ciosu. Fugi biegną poziomo w świecie, nie po modelu.
3. Postaw na cokole z trzech uskoków po kilka metrów. Z przodu daj schody ze stopniem 0,3 m i drzwi 2,6 m: to jedyne rzeczy, których rozmiar gracz zna.
4. Powiększ górę o 14%, najmocniej głowę. Oglądana z dołu wraca do normalnych proporcji.
5. Zacieki prowadź z góry na dół, dół zabarw na kolor piasku, na poziomych fałdach połóż kurz.
6. Zapadnij cokół o 1–2 m, przechyl posąg o niecały stopień, z jednej strony naprowadź wydmę.
7. Obejrzyj czarny obrys przy wysokości 40 pikseli. Głowa, bark i cokół mają być osobno.

## Kod

`kod.mjs`: `korekta(M,{H,k})`, `cokol({a,b,H,drzwi})` → pole, GLSL `CIOSY`: `ciosy`, `kolos`. Skany do prób: `.claude/warsztat/skany.mjs`.

## Próba

Czy posąg wygląda na budowlę wysokości sześćdziesięciu metrów, a nie na figurkę?

| Miara | gładki manekin | skan bez podziałki | przepis | Warunek |
|---|--:|--:|--:|---|
| drobny szczegół, który zdradza skalę (pp) | 7,2 | 16,1 | 15,5 | > 5 |
| załamania obrysu przy 40 pikselach | 6 | 7 | 8 | > 6 |
| najsłabsza z czterech skal szczegółu (pp) | 2 | 5,5 | 5,8 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-posag-kolos`. Po lewej ludzik z balonów. W środku piękna rzeźba bez skali. Po prawej ta sama rzeźba z ciosami i cokołem: od razu widać, że człowiek sięgałby jej do pierwszego uskoku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sam skan bez podziałki: szczegół ma dobry, ale nic nie mówi o rozmiarze. Fugi po współrzędnych modelu: krzywiły się na fałdach.

## Odbiór

- [ ] Drobny szczegół (dwie skale obrazu) niesie ponad 5 punktów kontrastu.
- [ ] Obrys przy 40 pikselach załamuje się co najmniej 7 razy.
- [ ] W kadrze jest coś, czego rozmiar gracz zna: drzwi, schody, ptak, jeździec.

## Granice

Powyżej 700 m fugi zlewają się w szum: wygaś je z odległością. Skale „ile ma metrów” ocenia człowiek, tego próba nie zmierzy.

## Źródło

Pomiar własny: szczegół 7,2 → 15,5 punktu, obrys 6 → 8 załamań [Z]. Kto to zbudował, z czego i jak stare: T. Domjan, Guerrilla, 80.lv [K]. Skany: Three D Scans (Oliver Laric), wersja Keijiro Takahashiego [K].
