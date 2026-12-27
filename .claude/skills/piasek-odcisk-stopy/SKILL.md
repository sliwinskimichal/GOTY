---
name: piasek-odcisk-stopy
description: Ślady stóp w suchym piasku z piętą, łukiem i wałem wypchniętego piasku, w rytmie prawdziwego kroku. Sięgnij, gdy postać idzie po piasku, śniegu albo błocie lub gdy ślady mają prowadzić gracza.
disable-model-invocation: true
metadata:
  dziedzina: piasek
  pokoje: uroda
  sprawdzony: 2026-12-27
---

# Odcisk stopy

## Problem

Owalne wgniecenia nie czytają się jako ślady człowieka i nie mówią, w którą stronę szedł.

## Przepis

1. Trzy elipsy sklejone miękko: pięta, śródstopie i węższy łuk przesunięty na zewnątrz. Lewa i prawa to lustro.
2. Najgłębiej pod piętą i pod poduszką stopy.
3. Wał wokół brzegu: 44% głębokości, wyższy z tyłu, bo stopa odpycha piasek za siebie.
4. Krok 74 cm, stopy na przemian 8,5 cm od osi, palce 6° na zewnątrz, z lekką losowością.
5. Głębokość 3–3,5 cm. W pasie śladu wygaś zmarszczki.

## Kod

`stopa(q, bok, głębokość)` i `kroki(q, głębokość)` z [kod.mjs](kod.mjs), gdzie `q.y` to droga w metrach.

## Próba

Czy odcisk wygląda jak stopa w piasku, a nie jak owalna dziura?

| Miara | owalne wgniecenie | przepis | Warunek |
|---|--:|--:|---|
| piasek wypchnięty na brzeg względem wgniecionego (%) | 0 | 64,9 | > 35 |
| różnica między lewą a prawą stopą (%) | 1,4 | 37,7 | > 8 |
| długość względem szerokości (×) | 2,7 | 3 | > 2,2 |
| nachylenie ścian (°) | 63,7 | 41,6 | < 48 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba piasek-odcisk-stopy`. Po prawej widać kształt stopy i wał, który łapie światło, i wiadomo, w którą stronę ktoś szedł. Po lewej to rząd dziur.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wał 62% głębokości: w wale leżało prawie tyle piasku, ile wyszło z dołu, jak po stemplu.

## Odbiór

- [ ] co najmniej 35% piasku na brzegu
- [ ] lewy ślad różni się od prawego
- [ ] ściany poniżej 48°

## Granice

Dalej niż 25 m rysuj tylko przyciemnienie. Kopyta i łapy potrzebują innych elips, zasada zostaje.

## Źródło

Kształt i liczby własne **[Z]**. Ślady jako wskazówka dla gracza: rozdział 09.
