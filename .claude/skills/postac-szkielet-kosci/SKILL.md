---
name: postac-szkielet-kosci
description: Piętnaście kości i wagi liczone z położenia, osobno dla każdej części ubrania, z obrotem w środku stawu i wersją dla karty graficznej. Sięgnij, gdy postać z wielu warstw ma się zginać bez szczelin i bez błon między nogami albo gdy trzeba przenieść szkielet do shadera.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Szkielet i wagi

## Problem

Sztywne części rozjeżdżają się w stawach na 15 cm. Popularne „dwie najbliższe kości” jest jeszcze gorsze: rękaw ciągnie za sobą bok, a krawędzie rosną o 50 cm.

## Przepis

1. Każda część dostaje krótką listę kości. Nogawka zna biodra, udo i goleń, więc nigdy nie skleja się z drugą nogą.
2. Waga zależy od odległości wzdłuż kości od stawu, a nie od odległości od kości. Przejście ma szerokość dobraną do stawu.
3. Części, które się dotykają (kaptur, chusta, twarz), mają tę samą funkcję wag według wysokości. Inaczej w szyi robi się szpara.
4. Metal, sprzączki i drewno wiszą na jednej kości z wagą 1.
5. Zginaj z zachowaniem promienia stawu: punkt blisko osi nie może zapaść się do środka.
6. Luźna szata i peleryna nie należą do szkieletu. Prowadzi je klatka ze skilla `szata-warstwy`.
7. Na karcie szkielet to tekstura 3 × 15 liczb zmiennoprzecinkowych: obrót, nowe i stare położenie stawu.

## Kod

const W=wagi(J,M), K=kosci(J,{biodra:{o,R},piers:{R},glowa:{R},reka:{L:[Rlokiec,Rnadg],P},noga:{L:[…],P}});
const Z=zegnij(M,W,K);              // JS; w shaderze: SZKIELET + zegnij(p,k,N,E), tekstura doKarty(K)

## Próba

Czy postać w ubraniu wytrzyma siad, zamach i kucnięcie bez szczelin między częściami i bez rozdartych rękawów?

| Miara | zwykła wersja | dwie najbliższe kości | przepis | Warunek |
|---|--:|--:|--:|---|
| rozdarcie: szczelina między częściami albo przyrost krawędzi, najgorsza z trzech póz (cm) | 15 | 49,8 | 3,4 | < 4 |
| to samo na luźnej szacie i pelerynie (krawędzie) (cm) | 0,0000082 | 57,7 | 13,1 |  |
| różnica między shaderem a procesorem (mm) | 0 | 0 | 0,00014 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-szkielet-kosci`. Jedna kość na część: szczeliny w barkach i kolanach. Dwie najbliższe kości: ubranie rozrywa się w płaty. Przepis w dosiadzie, zamachu i kucnięciu trzyma je w całości.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Części sztywne: szczeliny do 15 cm. Dwie najbliższe kości: rozciągnięte krawędzie do 50 cm, błona między udami. Próg 3 cm z pierwszego podejścia: był zgadnięty; przy kolanie zgiętym o 110° i promieniu 8 cm sam materiał na zewnątrz musi przybyć o 15 cm, czyli ok. 3–3,7 cm na krawędź, stąd próg 4 cm.

## Odbiór

- [ ] Żadna szczelina ani przyrost krawędzi nie przekracza 4 cm w siadzie, zamachu i kucnięciu.
- [ ] Obraz z karty różni się od procesora o mniej niż 0,01 mm.
- [ ] Między udami i pod pachą nie ma błony.
- [ ] Suma wag każdego wierzchołka to 1.

## Granice

Palce się nie zginają. Zgięcie powyżej 140° zaczyna gnieść materiał w pachwinie. Miara 13 cm dla luźnej szaty dotyczy samego szkieletu i znika, gdy przejmie ją klatka tkaniny.

## Źródło

[Z] trzy pozy, miara w centymetrach: 15 → 49,8 → 3,4. [K] pytanie „czy część przechodzi przez staw”, metal na jednej kości, zgięcie próbne 90°, zbyt szeroki zasięg skleja uda: img2threejs, opis podziału postaci.
