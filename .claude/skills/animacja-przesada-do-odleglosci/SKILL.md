---
name: animacja-przesada-do-odleglosci
description: "Im mniejsza postać na ekranie, tym mocniej odchodzi od pozy spoczynkowej: z bliska ruch jest prawdziwy, z daleka przerysowany, a gracz widzi to samo. Sięgnij, gdy z daleka nie wiadomo, co postać robi, albo gdy tłum wygląda jak kołki."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Przesada do odległości

## Problem

Poza ułożona w zbliżeniu czyta się przy 107 px w 100%, ale przy 38 px już w 78%, a przy 27 px w 62%. Do tego dalsza postać jest bledsza od mgły.

## Przepis

1. Policz wysokość postaci w px CSS i weź `przesada(px)`: 1 od 107 px w górę, 1,5 przy 54 px, najwyżej 1,9.
2. Pomnóż odejście od spoczynku, a nie samą pozę: `wyostrz(poza, spoczynek, k, zakres)`. Zakres pilnuje, żeby staw nie poszedł za daleko.
3. Drobny ruch (oddech, kołysanie, drżenie) prowadź przez `widoczna(m, naMetr)`: co najmniej 2 px na ekranie, najwyżej cztery razy więcej niż naprawdę.
4. Przesadę licz z odległości, a nie z ustawień jakości, i zmieniaj płynnie. Najazd kamery nie może przeskoczyć między pozami.
5. Poniżej 27 px przestań poprawiać pozę. Tam działa już tylko plama i ruch: patrz `stworzenie-sylwetka-z-daleka`.

## Kod

const k = przesada(1.8 * naMetr); const p = wyostrz(POZY[nazwa], POZY.jazda, k, ZAKRES); piers.y = widoczna(.014, naMetr) * oddech;

## Próba

Czy poza dobrana w zbliżeniu jest czytelna, gdy postać ma na ekranie centymetr?

| Miara | ta sama poza z każdej odległości | zawsze mocno przerysowana | przepis: przesada rośnie z odległością | Warunek |
|---|--:|--:|--:|---|
| stan odczytany z sylwetki, gorszy z 38 i 27 px (%) | 62 | 79,3 | 79,3 | > 75 |
| przerysowanie w normalnym rozmiarze gry (107 px) (%) | 0 | 90 | 0 | < 5 |
| odczytany przy 107 px (%) | 100 | 100 | 100 |  |
| przy 54 px (%) | 98 | 99,3 | 99,3 |  |
| przy 38 px (%) | 78 | 95,3 | 95,3 |  |
| przy 27 px (%) | 62 | 79,3 | 79,3 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-przesada-do-odleglosci`.

## Odrzucone

Zawsze mocno przerysowana poza: z daleka tak samo dobra, ale w zwykłym rozmiarze gry postać jest karykaturą (90% za dużo).

## Odbiór

- [ ] Zmniejsz zrzut do 38 px i nazwij stan bez zastanowienia.
- [ ] W zbliżeniu ruch wygląda naturalnie, mnożnik wynosi 1.
- [ ] Przy najeździe kamery nie widać chwili, w której zmienia się poza.

## Granice

Czytelność liczy model oka na sylwetkach z kapsuł z kontrastem jeźdźca w trzech plamach. Ciemna postać na ciemnym tle przegrywa wcześniej i sama przesada jej nie uratuje. Szczegół twarzy i dłoni nie bierze udziału.

## Źródło

[Z] stan odczytany w gorszym z rozmiarów 38 i 27 px: 62 → 79 → 79%, przerysowanie przy 107 px 0 → 90 → 0%. Mnożnik z potęgą 0,62 dobrany w tej próbie.
