---
name: teren-wydma-sierpowa
description: "Barchan, czyli wydma w kształcie półksiężyca, z dwóch brył: spłaszczonej kopuły i stożka, który wycina wklęsły zsyp 33°. Sięgnij, gdy pustynia ma być rozpoznawalna z daleka, gdy trzeba pokazać kierunek wiatru albo postawić pojedyncze wydmy na twardym gruncie."
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad
  sprawdzony: 2026-12-28
---

# Wydma sierpowa

## Problem

Garb z szumu albo z krzywej dzwonowej wygląda tak samo z każdej strony. Nie widać po nim wiatru, a cień robi się rozmyty, bo nie ma ostrej grani.

## Przepis

1. Bryła pierwsza: kopuła o półosiach 6,8 wysokości wydmy z wiatrem i 5,9 w poprzek, u podstawy przechodząca gładko w piasek.
2. Bryła druga: odwrócony stożek za granią. Jego ścianka ma spadek 0,649, czyli 33°.
3. Wydma to mniejsza z dwóch wysokości. Rogi z wiatrem powstają same, tam gdzie stożek już nie sięga.
4. Wszystko licz w wysokościach wydmy. Szerokość wychodzi wtedy około 11 wysokości, jak w terenie.
5. Stado układaj na kratce: jedno pole, najwyżej jedna wydma, przesunięta losowo. Małych ma być więcej niż dużych.
6. Wiatr jest jeden dla całego stada. Ustaw go tak, by zsyp był po stronie cienia i bokiem do kamery.

## Kod

const h = stado(x, s, { wiatr: [-.8, -.6], oczko: 230, H: [5, 15], gesto: .62 });
const jedna = barchan(metryZWiatrem, metryWPoprzek, 11); // to samo w GLSL: barchan(vec2, float)

## Próba

Czy wydma ma kształt półksiężyca z prawdziwym zsypem i czy widać po niej, skąd wieje wiatr?

| Miara | zwykła wersja | kopuła minus kopuła | przepis | Warunek |
|---|--:|--:|--:|---|
| stok za granią pod kątem zsypu 30–35° (%) | 0 | 0,45 | 90,3 | > 85 |
| odchyłka szerokości od prawdziwych barchanów (10,3 · wysokość + 4 m) (%) | 6,6 | 28 | 7,1 | < 15 |
| kierunek wiatru odczytany jednym spojrzeniem (25 = zgadywanie) (%) | 25,6 | 90,8 | 87,5 | > 80 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-wydma-sierpowa`. Po lewej garb z krzywej dzwonowej, bez krawędzi i bez kierunku. W środku przepis: ten sam rozmiar, ale z ciemnym łukiem zsypu i jasnym rogiem wybiegającym w lewo. Po prawej stado z wysokości 34 m: wszystkie ciemne łuki zwrócone w tę samą stronę.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Kopuła minus druga kopuła: półksiężyc widać, lecz zsyp ma przypadkowe kąty, a wydma jest o 28% za wąska. Krzywa dzwonowa: kierunek wiatru odgaduje się na chybił trafił, 26% trafień przy czterech możliwościach.

## Odbiór

- [ ] Co najmniej 85% stoku za granią ma od 30 do 35°.
- [ ] Szerokość mieści się w 15% od 10,3 wysokości + 4 m.
- [ ] Na jednym kadrze widać, z której strony wieje, bez podpisu.
- [ ] Brzeg wydmy schodzi do ziemi bez progu.

## Granice

Czytelność kierunku policzył model oka na kadrze z 220 m i przy słońcu 36°, nie ludzie. Wydmy w stadzie nie łączą się rogami, bo wygrywa wyższa. Kształt jest symetryczny; prawdziwe barchany mają często jeden róg dłuższy. Publicznej symulacji wydm nie uruchomiono, więc porównanie dotyczy danych z terenu, a nie symulacji.

## Źródło

[Z] stok za granią pod kątem 30–35° 0 → 0,5 → 90%; odchyłka szerokości 7 → 28 → 7%; kierunek odczytany jednym spojrzeniem 26 → 91 → 88% (kopuła minus kopuła czyta się podobnie, przepis wygrywa kątem i proporcjami). [S] Wzór szerokości 10,3 · H + 4 m: Finkel 1959, cytowany w pracach o barchanach.
