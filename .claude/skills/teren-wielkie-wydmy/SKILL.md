---
name: teren-wielkie-wydmy
description: Jeden rząd wydm po każdej stronie drogi, który co półtora kilometra wznosi się wysoko, a pomiędzy opada do zera, raz z lewej, raz z prawej. Sięgnij, gdy za pierwszym planem nic nie ma, gdy równy wał zasłania wszystko dalej albo gdy masz ochotę dołożyć kolejny rząd wydm.
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad, uroda
  sprawdzony: 2026-12-28
---

# Wielkie wydmy na horyzoncie

## Problem

Równy rząd wydm zasłania wszystko, co stoi za nim. Dołożenie dwóch dalszych rzędów nie zmienia wtedy obrazu ani o jeden punkt: trójkąty i odczyty są policzone, a gracz nic z nich nie ma.

## Przepis

1. Zostaw jeden rząd po każdej stronie drogi, z teren-korytarz-trasy.
2. Niech jego wysokość oddycha: co 1500 m szczyt, a pomiędzy zero. Przerwa jest tak samo ważna jak wydma, bo przez nią widać dal.
3. Lewa strona ma szczyt tam, gdzie prawa przerwę. W kadrze zawsze stoi wtedy coś bliskiego i coś dalekiego.
4. Rytm rozchwiej szumem (1,2 radiana na 1700 m), żeby nie dało się go policzyć w jeździe.
5. W przerwach pokaż coś, co nic nie kosztuje: dalekie góry z nieba (`teren-dalekie-gory`) albo jedną skałę (`teren-plaskowyz-i-ostance`).
6. Pilnuj pułapu: najwyższy punkt nie wyżej niż 12° nad horyzontem, bo wyżej zaczyna się niebo, burza i napisy.
7. Podnieś sześcian, którym program odcina niewidoczny teren. Dzisiejszy kończy się na 78 m, a wydmy sięgają 340 m.

## Kod

const f = new Fale((s) => polowaPasa(s), { gora: 1500, dno: 0 });
const h = grunt(x, s) + f.wysokosc(x - srodekTrasy(s), s);

## Próba

Czy w kadrze stoi naraz coś bliskiego i coś dalekiego?

| Miara | zwykła wersja | jeden rząd równej wysokości | trzy rzędy równej wysokości | przepis i dwa dalsze rzędy | przepis bez zsuwania | przepis | Warunek |
|---|--:|--:|--:|--:|--:|--:|---|
| warstwy głębi widoczne jedna nad drugą, średnio w kadrze | 1,5 | 1,7 | 1,7 | 2,2 | 2,7 | 2,2 | > 2 |
| horyzont wznosi się i opada w kadrze o (°) | 1,8 | 5,8 | 5,8 | 4,9 | 9,1 | 4,9 | > 4 |
| najwyższy punkt horyzontu (°) | 4,8 | 8,2 | 8,2 | 6,9 | 14,3 | 6,9 | < 12 |
| wydmy stromsze, niż piasek może (%) | 0,017 | 0,37 | 0,37 | 1,7 | 30,3 | 1,8 | < 3 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-wielkie-wydmy`. Trzy miejsca trasy w trzech wersjach. Dziś równy horyzont. Równe rzędy: z obu stron wysoka, gładka góra i nic za nią. Przepis: granie na różnych wysokościach, pod nimi ciemne zsypy, a w przerwie prześwituje dalszy ciąg wydm.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Trzy równe rzędy: 1,68 warstwy, dokładnie tyle co jeden równy. Przepis z dwoma dalszymi rzędami: 2,22, czyli tyle samo co bez nich, za trzy razy więcej odczytów. Niższy łańcuch wydm tuż przy drodze: o 29% więcej granic światła i cienia, ale dwa razy więcej odczytów tabeli na piksel; opcja na mocne telefony. Wcześniejsza wersja z trzema coraz wyższymi rzędami (2,7 warstwy) wygrywała tylko dlatego, że stoki były niemożliwie strome.

## Odbiór

- [ ] W typowym kadrze da się naliczyć co najmniej dwie warstwy o różnym odcieniu.
- [ ] Na każdym kilometrze trasy przynajmniej z jednej strony widać dal, a nie samą ścianę.
- [ ] Nad celem zostaje wolne niebo.
- [ ] Wysoka grań nie znika przy brzegu kadru.

## Granice

Sprawdzone w pionowym kadrze, który widzi 19° w bok, a drugi rząd także w poziomym. Dotyczy prostej drogi widzianej z kilkunastu metrów; z lotu ptaka dalsze rzędy będą potrzebne. Mgła musi być jaśniejsza od cieni, inaczej warstwy się zleją.

## Źródło

[Z] warstwy widoczne jedna nad drugą, średnio w dziesięciu miejscach (dziś → jeden równy rząd → trzy równe → przepis z dwoma dalszymi → bez zsuwania → przepis) 1,5 → 1,7 → 1,7 → 2,2 → 2,7 → 2,2; horyzont wznosi się i opada w kadrze o 1,8 → 5,8 → 5,8 → 4,9 → 9,1 → 4,9°; wydmy stromsze niż 34,5° 0 → 0,4 → 0,4 → 1,7 → 30 → 1,8%. [K] Czytelne strefy zamiast długich pustych widoków: Simon Tremblay Gauthier, 80.lv 2016.
