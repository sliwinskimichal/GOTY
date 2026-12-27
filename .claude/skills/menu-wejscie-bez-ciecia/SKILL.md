---
name: menu-wejscie-bez-ciecia
description: Kamera przechodzi z ekranu tytułowego do jazdy jednym łukiem wokół postaci, a ster działa od chwili, w której prawo na ekranie znaczy prawo w grze. Sięgnij, gdy menu i gra dzieją się w tym samym miejscu, a start trwa za długo albo miga czernią.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Wejście bez cięcia

## Problem

Dziś przez pierwszą sekundę po dotknięciu kamera stoi, ster działa po 2,6 s, a kamera dojeżdża po 3,9 s. Ściemnienie jest krótsze, ale obraz obraca się w nim o 151° w jednej klatce.

## Przepis

1. Kamera rusza w tej samej klatce co dotknięcie. Ryk i drżenie też.
2. Prowadź ją łukiem wokół postaci po krótszej stronie. Kąt patrzenia obracaj razem z łukiem, zamiast ciągnąć punkt patrzenia przez postać.
3. Tempo obrotu ma być stałe w środku i łagodne na brzegach (`rowno`). Zwykła krzywa wolno-szybko-wolno przy tym samym czasie kręci o 31% szybciej.
4. Czas wynika z kąta: najwyżej 105° na sekundę. Dla 151° to 2 s, nigdy krócej, niż trwa wschód czerwia.
5. Ster włącz, gdy do kierunku jazdy brakuje mniej niż 60°. Wcześniej lewo i prawo są zamienione.
6. Cel ruchu to bieżąca kamera jazdy, liczona co klatkę. Dzięki temu na końcu nie ma szarpnięcia.

## Kod

const w = new Wejscie(kadrTytulu, kameraJazdy()); const k = w.krok(dt, kameraJazdy()); ster.aktywny = k.ster;

## Próba

Jak przejść z tytułu do jazdy bez cięcia i oddać ster wcześniej, nie kręcąc kamerą za szybko?

| Miara | zwykła wersja | ściemnienie i cięcie | przepis | Warunek |
|---|--:|--:|--:|---|
| czas od dotknięcia do działającego steru (s) | 2,6 | 0,72 | 1,2 | < 2 |
| największy skok kierunku patrzenia między klatkami (°) | 0,81 | 151 | 0,86 | < 3 |
| najszybszy obrót kamery (°/s) | 97,2 | null | 103 | < 130 |
| czas z postacią poza kadrem (% wejścia) | 0 | 0 | 0 |  |
| kamera dojechała na miejsce (s) | 3,9 | 0,33 | 1,9 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-wejscie-bez-ciecia`.

## Odrzucone

Ściemnienie i cięcie: ster po 0,7 s, ale gracz ląduje w miejscu, którego nie widział. Zostaje tylko dla osób, które wyłączyły ruch.

## Odbiór

- [ ] Od dotknięcia do działającego steru mija najwyżej 1,3 s.
- [ ] Postać ani na chwilę nie wychodzi z kadru.
- [ ] Nagranie wejścia puszczone klatka po klatce nie ma skoku obrazu.

## Granice

Próba jest liczbowa, na płaskim terenie i ekranie pionowym. 105° na sekundę to wybór blisko dzisiejszej gry, nie pomiar choroby ruchowej. Trzeba go sprawdzić razem z kamerą. Przy włączonym ograniczeniu ruchu użyj krótkiego ściemnienia.

## Źródło

[Z] ster 2,6 → 0,7 → 1,2 s, największy skok obrazu 0,8 → 151 → 0,9°, najszybszy obrót 97 → brak → 103° na sekundę. [K] cięcia dezorientują, lepiej łączyć ekrany ruchem: Koncewicz, „Smooth Transitions”, 2010. [K] kamera odrywająca się od menu: Pears, 2016.
