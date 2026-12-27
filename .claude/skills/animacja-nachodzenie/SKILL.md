---
name: animacja-nachodzenie
description: "Części ciała ruszają i stają jedna po drugiej, w kolejności zależnej od tego, co wywołało ruch: wola, siła z nóg albo szarpnięcie podłoża. Sięgnij, gdy postać obraca się jak figurka na patyku albo gdy całe ciało porusza jedna wygładzona liczba."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Nachodzenie ruchu

## Problem

Dziś cały jeździec przechyla się jedną liczbą, więc biodra, tułów i głowa stają w tej samej klatce. Wobec fizyki biernego ciała na szarpiącym grzbiecie to 79% niezgodności.

## Przepis

1. Zapytaj, kto zaczął ruch. Wola (spojrzenie, decyzja): oczy, głowa, pierś, biodra. Cios lub rzut: biodra, pierś, bark, dłoń. Podłoże szarpie: biodra, pierś, głowa.
2. Zrób z tego łańcuch sprężyn: `new Fala(KOLEJ.wola, {czas: .24, odstep: .07})`. Pierwsza część goni cel, każda następna goni poprzednią, więc rusza o `odstep` później.
3. Dla ciała na grzbiecie weź `PODLOZE(napiecie)`. Napięcie bierz z siły na linach: 0 stoi luźno, 1 trzyma liny.
4. Przy napiętych linach ciało rusza się prawie jako jedna bryła. Nie dodawaj wtedy opóźnień na siłę.
5. Zamach i cios powiększaj ku końcowi (`ile: 1.35`): dłoń przebywa więcej drogi niż biodra.
6. Oddaj graczowi sterowanie, zanim stanie ostatnia część. Nachodzenie jest do oglądania, nie do czekania.

## Kod

const wzrok = new Fala(KOLEJ.wola, { czas: .24, odstep: .07 }); const k = wzrok.krok(kat, dt); glowa.y = k.glowa; piers.y = k.piers;

## Próba

Czy wystarczy poruszyć całe ciało jedną wygładzoną liczbą, czy części muszą ruszać po kolei?

| Miara | jedna wygładzona liczba | jedna liczba, sprężyna dobrana do ciała | przepis: po kolei od źródła ruchu | Warunek |
|---|--:|--:|--:|---|
| luźne ciało na szarpiącym grzbiecie: niezgodność z fizyką (%) | 79,3 | 27,8 | 17 | < 20 |
| ciało trzymające liny: niezgodność z fizyką (%) | 60 | 9 | 7,8 | < 15 |
| głowa wyprzedza tułów przy skręcie z woli (ms) | 0 | 0 | 66,7 | > 40 |
| części ciała stają w różnym czasie (ms) | 8,3 | 8,3 | 167 | > 150 |
| największy skręt głowy wobec tułowia (skręt o 45°) (°) | 0,092 | 0,092 | 15,3 | < 30 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-nachodzenie`.

## Odrzucone

Jedna liczba ze sprężyną dobraną do ciała: przy napiętych linach wystarcza (9%), przy luźnym ciele zostaje 28% niezgodności, a głowa i tułów stają razem. Losowe tempo części: głowa nie wyprzedza tułowia, więc skręt nie wygląda na decyzję.

## Odbiór

- [ ] Na zwolnionym filmie widać, która część ruszyła pierwsza i dlaczego ta.
- [ ] Żadne trzy części nie zatrzymują się w tej samej klatce.
- [ ] Sterowanie wraca, zanim skończy się ruch ostatniej części.

## Granice

Wzorcem jest obliczone ciało z trzech odcinków, a nie nagranie człowieka. Sztywność stawów jest założona, więc liczby mówią o zasadzie, a nie o konkretnej osobie. Odstępy 70–80 ms dobrano do ujęcia z tyłu, przy zbliżeniu mogą być krótsze.

## Źródło

[Z] niezgodność z fizyką na drugiej połowie przejazdu 79,3 → 27,8 → 17,0%, przy napiętych linach 60 → 9,0 → 7,8%; głowa wyprzedza tułów o 67 ms, części stają w odstępie 167 ms. [K] najczęstszy błąd to wszystkie części startujące i kończące razem: J. Cooper, „Game Anim”, rozdział 3. [S] kolejność oczy, głowa, tułów, stopy: badania obrotów w miejscu.
