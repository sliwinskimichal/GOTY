---
name: teren-wielkie-wydmy
description: Trzy rzędy wydm po każdej stronie drogi, z których każdy następny wystaje nad poprzedni i ma szczyt tam, gdzie bliższy opada. Sięgnij, gdy za pierwszym planem nic nie ma, gdy dalsze wydmy są zbudowane, a ich nie widać, albo gdy pustynia ma wydawać się ogromna.
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad, uroda
  sprawdzony: 2026-12-28
---

# Wielkie wydmy na horyzoncie

## Problem

Dołożenie dwóch dalszych rzędów o tej samej wysokości nie zmienia obrazu ani o jeden punkt: wszystkie chowają się za pierwszym. Trójkąty są liczone, a gracz nic z nich nie ma.

## Przepis

1. Dla każdego rzędu policz kąt, pod jakim widać go z drogi: wysokość / odległość w bok.
2. Następny rząd musi mieć kąt większy niż wszystkie bliższe. Dołóż około 2°, czyli 0,035 radiana.
3. Bliższemu rzędowi pozwól opadać do połowy, a dalszemu ustaw szczyt dokładnie w tym miejscu. Fale rzędów idą w przeciwnej fazie.
4. Rzędy ustaw daleko od siebie: około 350, 1300 i 2600 m od drogi. Mgła daje wtedy każdemu inny odcień.
5. Ostatni rząd wychodzi wysoki na setki metrów, najwyżej na kilometr. To już góry z piasku i tak ma być.
6. Pilnuj pułapu: najwyższy punkt nie wyżej niż 12° nad horyzontem, bo wyżej zaczyna się niebo, burza i napisy.
7. Podnieś sześcian, którym program odcina niewidoczny teren. Dzisiejszy kończy się na 78 m.

## Kod

const f = new Fale((s) => polowaPasa(s), { rzedy: [1250, 2500], oslona: .035 });
const h = grunt(x, s) + f.wysokosc(x - srodekTrasy(s), s);

## Próba

Czy na horyzoncie widać kilka warstw wydm jedna za drugą?

| Miara | zwykła wersja | jeden rząd | trzy rzędy tej samej wysokości | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| warstwy głębi widoczne jedna nad drugą, średnio w kadrze | 1,5 | 2,2 | 2,2 | 2,7 | > 2 |
| horyzont wznosi się i opada w kadrze o (°) | 1,8 | 5,5 | 5,5 | 6,9 | > 4 |
| najwyższy punkt horyzontu (°) | 4,8 | 7,7 | 7,7 | 12 | < 12 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-wielkie-wydmy`. Trzy miejsca trasy w trzech wersjach. Dziś równy horyzont. Równe rzędy: jeden szereg wydm i pustka za nim. Przepis: za ciemnym bliskim grzbietem jaśniejszy drugi, a za nim blady, wysoki trzeci, najlepiej widoczny na 2400 m. Na 8300 m bliska wydma jest niższa, bo ustąpiła miejsca dalszym.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Trzy równe rzędy: 2,16 warstwy, dokładnie tyle samo co jeden. Podnoszenie samego pierwszego rzędu: zasłania niebo i nadal daje jedną warstwę.

## Odbiór

- [ ] W typowym kadrze da się naliczyć co najmniej dwie, a zwykle trzy warstwy o różnym odcieniu.
- [ ] Wyłączenie najdalszego rzędu zmienia obraz. Jeśli nie zmienia, rząd jest za niski.
- [ ] Nad celem zostaje wolne niebo.
- [ ] Wysoka grań nie znika przy brzegu kadru.

## Granice

Sprawdzone w pionowym kadrze, który widzi tylko 19° w bok; w poziomie warstw będzie więcej. Dalekie rzędy sięgają 7 km i dalej, więc potrzebują końca siatki, którego nie widać. Mgła musi być jaśniejsza od cieni, inaczej warstwy się zleją.

## Źródło

[Z] warstwy widoczne jedna nad drugą, średnio w dziesięciu miejscach (dziś → jeden rząd → trzy równe → przepis) 1,5 → 2,2 → 2,2 → 2,7; horyzont wznosi się i opada w kadrze o 1,8 → 5,5 → 5,5 → 6,9°. [K] Czytelne strefy zamiast długich pustych widoków: Simon Tremblay Gauthier, 80.lv 2016.
