---
name: efekty-rozpad-budowli
description: Kurz, dym i kamyki przy waleniu się posągu albo wieży, sypane tam, gdzie nagrana bryła naprawdę leci i uderza. Sięgnij, gdy zawalenie ginie w chmurze, kurz rośnie w złym miejscu albo po wszystkim zostaje goły gruz.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, szlif
  sprawdzony: 2027-01-02
---

# Kurz walącej się budowli

## Problem

Dziś każdy blok wypuszcza kłąb w chwili ciosu. Chmura stoi tam, gdzie posąg stał, a nie tam, gdzie spadł. Po 3,6 s kurzu już nie ma i leży goły gruz.

## Przepis

1. Weź nagranie ruchu brył z `fizyka-rozpad-z-podporami`. Bez niego nie wiadomo, gdzie i kiedy coś uderzy.
2. `uderzenia(poza, masy, r)` znajduje chwile, w których bryły gwałtownie zwalniają, i skleja je w grupy. Posąg daje ich sześć, najmocniejsza przypada na 2,13 s.
3. W chwili ciosu daj tylko 14 krótkich strug z pęknięć. Posąg ma zostać czysty, żeby było widać, że się chyli.
4. Za najcięższymi 40% brył ciągnij smugę co 0,1 s, dopóki lecą szybciej niż 7 m/s.
5. Przy każdej grupie uderzeń puść kurz po ziemi. Jego promień rośnie z pierwiastkiem sześciennym energii.
6. Po głównym uderzeniu postaw kopiec z 15 kłębów gotowego dymu: duże w środku, małe przy brzegu. Równe kłęby w rzędzie wyglądają sztucznie.
7. Rysuj w tej kolejności: cień dymu, kamyki, kurz, dym.

## Kod

const W = zawalenie(los, poza, masy, r, { H: 37, cios: [x, y, z, 4], oko: [kamX, kamZ] }); // poza(t): 8 liczb na bryłę
// W.pyl → shader z efekty-pyl-uderzenia, W.dym → efekty-dym-z-tekstury-ruchu, W.kamyki → efekty-odlamki, W.glowne = chwila głównego uderzenia

## Próba

Posąg wysoki na 37 metrów wali się 84 metry od kamery. Jak sypnąć kurzem, żeby było widać, co upada, a chmura urosła dopiero tam, gdzie posąg uderzy?

| Miara | zwykła wersja | jedna chmura w chwili ciosu | przepis | Warunek |
|---|--:|--:|--:|---|
| gruz przykryty kurzem po 3,6 s (%) | 4,5 | 42,4 | 87,8 | > 60 |
| widać walący się posąg, zanim uderzy o ziemię (% jego pola, do 2 s) (%) | 82,7 | 73,9 | 88,3 | > 85 |
| nowy kurz rośnie z dala od uderzeń i od lecących brył (m) | 0,51 | 2,2 | 1,5 | < 3 |
| najwięcej warstw na piksel | 34 | 11 | 36 |  |
| średnio warstw na piksel, w najgorszej chwili | 1,1 | 0,37 | 1,1 |  |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-rozpad-budowli`. Górny rząd, dziś: po 0,25 i 1,2 s ziarna i kurz wiszą na posągu, po 3,6 s leży goły gruz. Dolny, przepis: posąg czysty, kurz tylko u podstawy, smuga za głową, a na końcu kopiec dymu nad gruzem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedna duża chmura w chwili ciosu: zasłania sam upadek i opada, zanim posąg dotknie ziemi. Smuga za każdą bryłą: znowu zasłania całość.

## Odbiór

- [ ] Na klatce w połowie upadku widać, co się wali i w którą stronę.
- [ ] Kurz pojawia się w tej samej klatce, w której bryła dotyka ziemi.
- [ ] Trzy sekundy później nad gruzem nadal coś wisi.

## Granice

W najgęstszym miejscu leży 36 warstw na piksel, tyle samo co dziś. Średnio jest ich 1,1. Sprawdzone na jednym posągu o wysokości 37 m i jednej kamerze 84 m od niego. Brakuje chwili zawahania: samych pęknięć tuż przed ruchem. Kosztu na telefonie nikt nie zmierzył.

## Źródło

[Z] dziś → jedna chmura → przepis: gruz pod kurzem po 3,6 s 4,5 → 42,4 → 87,8%; walący się posąg widoczny do 2 s 82,7 → 73,9 → 88,3%; nowy kurz rośnie od uderzeń i lecących brył o 0,5 → 2,2 → 1,5 m; najwięcej warstw 34 → 11 → 36. [Z] Ruch brył: silnik Jolt, nagranie z `fizyka-rozpad-z-podporami`. [K] Kolejność warstw i kurz rodzący się przy lądowaniu: opisy autorów w rozdziale 06.
