---
name: stworzenie-sylwetka-z-daleka
description: "Stwór rozpoznawalny jako cień na horyzoncie: łuk z prześwitem, uniesiona głowa, przesadzony grzebień i pył tylko na zewnątrz łuku. Sięgnij, gdy wielka postać z daleka zlewa się z wydmą lub skałą albo gdy horyzont jest martwy."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Sylwetka z daleka

## Problem

Ciało, które leży na piasku, ma obrys wydmy. Model oka myli je z terenem, dopóki nie zajmuje 76 pikseli.

## Przepis

1. Ustaw ciało w `postawa`: co najmniej jeden łuk, pod którym widać niebo. Na pustyni nic innego tak nie wygląda.
2. Unieś głowę o trzy promienie ciała i obróć ją profilem do kamery. Dziób, róg i kły czytają się tylko z boku.
3. Przedłuż kolce razem z odległością (`przesada`), do 2,3 raza. Kolec w prawdziwej skali ma stąd pół piksela.
4. Pył daj tam, gdzie ciało przebija piasek (`przebicia`, `pylDaleki`), i tylko na zewnątrz łuku. W prześwicie zabiera cały efekt.
5. Zwęź ogon do szpica i schowaj go w piasku. Ucięta rura wygląda jak rurociąg.
6. Policz mgłę: `mglaDla(1500)` to 0,0008 na metr. Mgła 0,0042 z przepisu na skalę gasi sylwetkę już z 290 m, więc dalekim stworom ogranicz ją do 70% krycia.

## Kod

const o = postawa({ R: 9.6, dl: 240, t: (teraz / 14) % 1 }), pyl = pylDaleki(przebicia(o, { dl: 240 }), { R: 9.6 });

## Próba

Czy z daleka, jednym rzutem oka, widać stwora, a nie wydmę?

| Miara | ciało leży na piasku (dziś) | sam łuk z prześwitem | przepis | Warunek |
|---|--:|--:|--:|---|
| najmniejsza długość sylwetki, przy której oko odróżnia ją od wydmy, skał i ruin (px) | 76,1 | 40,2 | 30,9 | < 40 |
| stwór 132 m rozpoznawany z (m) | 1160 | 2194 | 2853 | > 1500 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-sylwetka-z-daleka`. Szare sylwetki na jasnym niebie. Dziś: długi niski garb z kilkoma ząbkami. Sam łuk: brama z ciała i płaska głowa. Przepis: wysoka szyja z rozwartą paszczą, za nią łuk z długimi kolcami, a chwilę później szyja jak wieża. Dla porównania poszarpana grań i ruina z łukami.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Pył wlokący się za ruchem: zasłaniał prześwit i cofał cały zysk z uniesionej głowy. Pomiar, w którym liczyły się też pomyłki wydmy ze skałą: pokazywał, że przepis nic nie daje.

## Odbiór

- [ ] Zrzut zmniejszony do 40 px szerokości stwora nadal wygląda jak stwór.
- [ ] Pod łukiem widać niebo, a nie pył.
- [ ] W żadnej fazie ruchu ciało nie kładzie się płasko dłużej niż dwie sekundy.

## Granice

Próbę robi model oka, nie człowiek, na trzech fazach ruchu i trzech tłach. Poza jest teatralna: na trasie, tuż obok gracza, używaj zwykłego ruchu z `stworzenie-ruch-falowy`. Zasięgi liczą się dla stwora 132 m, dziki 240 m widać 1,8 raza dalej.

## Źródło

[Z] najmniejsza długość rozpoznawanej sylwetki 76 → 40 → 31 px, czyli 1160 → 2190 → 2850 m dla stwora 132 m przy przejrzystym powietrzu.
