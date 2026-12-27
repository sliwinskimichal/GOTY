---
name: animacja-bezczynnosc
description: Postać, która stoi, oddycha, przenosi ciężar, rozgląda się i raz na minutę coś poprawia, a całość nigdy się nie powtarza. Sięgnij, gdy bohater na ekranie tytułowym wygląda jak posąg albo gdy po pięciu sekundach widać pętlę.
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Bezczynność

## Problem

Dzisiejszy oddech jeźdźca ma na ekranie tytułowym 0,4 piksela, więc go nie widać. Przez całą drugą minutę postać nie pokazuje ani jednego układu ciała, którego wcześniej nie było.

## Przepis

1. Uruchom cztery niezależne czynności, każdą z losowanym odstępem: oddech co 4,4 s, przeniesienie ciężaru co 6–16 s, spojrzenie co 2–8 s, gest co 38–64 s.
2. Podaj `px`, czyli ile pikseli ma metr postaci. Oddech dostaje co najmniej 4 px, kołysanie 1,9 px. Prawdziwe 5 mm nikt nie zobaczy.
3. Oddech: 40% wdech, 50% wydech, krótka przerwa. Każdy następny ma inną długość i głębokość.
4. Po jeździe ustaw `wysilek: 1`. Oddech przyspiesza do dwóch sekund i uspokaja się w pół minuty.
5. Gesty bierz z tego świata: gogle, piach z rękawa, lina, dłoń nad oczami. Nigdy dwa razy ten sam pod rząd.
6. Gdy gracz czegoś chce, wołaj `zostaw()`. Gest urywa się od razu.

## Kod

const cisza = new Bezczynnosc(7, { px: 115, wysilek: 1 }); const o = cisza.krok(dt); piers.y += o.barki; biodra.x += o.biodra[0]; if (o.gest) graj(o.gest);

## Próba

Co odróżnia żywą postać, która stoi, od posągu i od pętli?

| Miara | pętla czterosekundowa | oddech i szum, jak dziś | przepis: cztery czynności, każda w swoim czasie | Warunek |
|---|--:|--:|--:|---|
| sekundy drugiej minuty, w których widać coś nowego (%) | 0 | 0 | 46,3 | > 25 |
| podobieństwo do siebie sprzed 2–40 s (%) | 100 | 97,4 | 23,9 | < 60 |
| martwy czas: nic się nie rusza (%) | 20 | 28,8 | 13,3 | < 15 |
| najdłuższa cisza (s) | 0,4 | 1,1 | 1,2 | < 1,5 |
| biodra wychylone w bok (95%) (cm) | 1,2 | 1,1 | 4,4 | < 6 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-bezczynnosc`.

## Odrzucone

Pętla czterosekundowa: po pierwszym obrocie nie ma w niej nic nowego. Oddech i drobny szum, jak dziś: podobny do siebie sprzed pół minuty w 97%.

## Odbiór

- [ ] Oglądaj minutę bez dotykania ekranu: żadna sekunda nie wygląda jak powtórka.
- [ ] Oddech widać z odległości wyciągniętej ręki.
- [ ] Dotknięcie ekranu przerywa gest w tej samej klatce.

## Granice

„Nowe” to ponad 2 px różnicy od każdego wcześniejszego układu ciała, a nie ocena człowieka. Odstępy gestów wzięto z badania swobodnego stania, reszta liczb jest dobrana. Gest to tylko nazwa i przebieg w czasie, pozy rąk trzeba do niego ułożyć osobno.

## Źródło

[Z] sekundy drugiej minuty z czymś nowym 0 → 0 → 46%, podobieństwo do siebie 100 → 97 → 24%, średnio z pięciu ziaren. [S] w swobodnym staniu ludzie poprawiają się co 49–59 s, a ciężar przenoszą o ok. 2 cm: Duarte i Zatsiorsky, Motor Control 1999.
