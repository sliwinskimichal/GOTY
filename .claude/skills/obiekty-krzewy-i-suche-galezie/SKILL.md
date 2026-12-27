---
name: obiekty-krzewy-i-suche-galezie
description: Suche krzewy i uschnięte drzewa z regułą Leonarda oraz rysowanie gałązek cieńszych niż piksel bez migotania i grubienia. Sięgnij, gdy w kadrze są gałęzie, liny, włócznie, maszty, trawa albo cokolwiek cienkiego, co z daleka migocze lub znika.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Krzewy i suche gałęzie

## Problem

Gałązka cieńsza niż piksel raz trafia w próbkę, raz nie. Z 38 metrów krzew rozpada się na migoczące kropki (21% kontrastu). Poszerzenie do piksela usuwa kropki, ale robi z krzewu czarną kulę, prawie pięć razy za ciężką.

## Przepis

1. Wyhoduj krzew: `krzew({ziarno, h, pni})` zwraca odcinki z dwoma promieniami. Przekrój rozgałęzienia równa się sumie przekrojów gałązek (reguła Leonarda) i dlatego drzewo wygląda na żywe.
2. Pustynny charakter dają: dużo pni od ziemi, zygzak (`krzywizna:.24`), pochylenie z wiatrem i brak liści. Uschnięte drzewo to `pni:1, h:5.2, r0:.17`.
3. Z bliska (do ok. 15 m) rysuj `rurki(S)`: grube gałęzie mają 7 boków, cienkie 3. Rzucają prawdziwy cień.
4. Dalej rysuj wstążki z funkcji `galaz(…)`: każdy odcinek to czworokąt zwrócony do kamery, w jednym wywołaniu na wszystkie krzewy.
5. Wstążka nigdy nie jest węższa niż piksel. O tyle, o ile ją poszerzono, spada krycie (`kryc`). Suma ciemności zostaje taka sama jak w naturze: różnica 0,05%.
6. Mieszaj zwykłym kryciem po narysowaniu ziemi, bez zapisu głębi. Kolejność nie ma znaczenia, bo gałązki mają jeden kolor.

## Kod

gl_Position=galaz(uM,aA,aB,vec2(gl_VertexID%2==0?-1.:1.,gl_VertexID<2?0.:1.),uR,uFpx,1.,vKryc); // we fragmencie: o.a=vKryc

## Próba

Czy gałązka cieńsza niż piksel może nie migotać i nie grubieć?

| Miara | gałązki w prawdziwej grubości | poszerzone do piksela | przepis | Warunek |
|---|--:|--:|--:|---|
| migotanie przy ruchu kamery (% kontrastu) | 21,3 | 10,8 | 3 | < 8 |
| krzew za gruby lub za rzadki (%) | 0,25 | 371 | 0,048 | < 8 |
| odcinków w krzewie | 759 | 759 | 759 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-krzewy-i-suche-galezie`. Uschnięte drzewo i trzy krzewy obok człowieka, dalej ten sam krzew z 38 m w trzech wersjach: kropki, czarna kula, delikatny krzew.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Prawdziwa grubość z wygładzaniem 4× (migotanie 21%). Poszerzenie bez wygaszania (za ciężki o 371%). Przedłużanie cienkich odcinków o pół piksela na łączeniach: krzew ciemniał o jedną trzecią.

## Odbiór

- [ ] Przy powolnym ruchu kamery żadna gałązka nie zapala się i nie gaśnie.
- [ ] Ciemność krzewu z daleka zgadza się z wersją liczoną 8 razy gęściej do 8%.
- [ ] Krzew stoi za obiektem albo w zagłębieniu, tam gdzie jest wilgoć i osłona.

## Granice

Krzew ma ok. 760 odcinków, czyli 1500 trójkątów jako wstążki. Dalej niż 150 m wystarczy odrzucić co drugą cienką gałązkę i podwoić krycie reszty. Tę samą funkcję stosuj do lin i włóczni.

## Źródło

[Z] próba w przeglądarce ze wzorcem 8 razy gęstszym. [S] poszerzanie i wygaszanie cienkich przewodów: Emil Persson, Graphics Gems for Games, SIGGRAPH 2012 (opis na stronie kursu). [S] samo poszerzanie włosów daje „spaghetti”: Frostbite, SIGGRAPH 2019.
