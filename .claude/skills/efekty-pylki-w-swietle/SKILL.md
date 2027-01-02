---
name: efekty-pylki-w-swietle
description: Drobiny kurzu, które świecą tylko w słońcu i głównie pod słońce, więc same rysują snopy światła między kolumnami. Sięgnij, gdy kurz w powietrzu wygląda jak padający śnieg albo wnętrze ruiny jest puste.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: uroda
  sprawdzony: 2027-01-02
---

# Kurz w snopach światła

## Problem

Jednakowe kropki w całym powietrzu świecą też w cieniu: 78% ich światła jest tam, gdzie słońce nie dochodzi. Oko czyta to jako śnieg.

## Przepis

1. 5000 drobin w pudle 13 × 6,5 × 13 m, które jedzie z kamerą i zawija się na brzegach. Nic się nie rodzi i nie znika.
2. Dla każdej drobiny sprawdź, czy dochodzi do niej słońce. Cztery odczyty obok siebie dają miękki brzeg snopa. Jeden odczyt gasi drobinę w jednej klatce.
3. Pod słońce drobina świeci kilkanaście razy mocniej niż ze słońcem za plecami. To prawdziwa własność pyłu i to ona rysuje snop.
4. Niech błądzą wolno. Szybkie wyglądają jak owady.
5. Bliżej niż 1,1 m od kamery drobin nie rysuj, bo przeskakują po ekranie.
6. Pokazuj je tylko na ciemnym tle: w bramie, świątyni, kanionie. Na otwartym piasku nic nie dają, więc je wyłącz.

## Kod

const VSm = VS('float slonce(vec3 p){ return cien(p); }'); // 1 w słońcu, 0 w cieniu
rysuj(VSm, FS, [1, 1], drobiny(los, 5000), u(oko, przod)); // mieszanie przez dodawanie

## Próba

Jak pokazać kurz w powietrzu, żeby było widać snopy światła, a nie śnieg?

| Miara | zwykła wersja | kropki tylko w słońcu | przepis | Warunek |
|---|--:|--:|--:|---|
| światło drobin, które wisi w cieniu (%) | 78 | 0 | 0 | < 3 |
| pod słońce jaśniejsze niż ze słońcem za plecami (razy) | 1 | 1 | 17,5 | > 8 |
| drobin na sekundę, które wyskakują albo gasną w jednej klatce | 436 | 183 | 0 | < 3 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-pylki-w-swietle`. Ciemna ściana z trzema szczelinami. Po lewej zwykłe kropki wiszą równo wszędzie. Po prawej, w przepisie, jasne drobiny są tylko w pasach słońca za szczelinami, a przy jasnej ścianie prawie ich nie ma.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Kropki tylko w słońcu, ale równie jasne z każdej strony: snop widać, lecz 180 drobin na sekundę wyskakuje albo gaśnie w jednej klatce.

## Odbiór

- [ ] W cieniu nie świeci ani jedna drobina.
- [ ] Po obrocie kamery o pół koła drobiny prawie znikają.
- [ ] Na nagraniu żadna nie pojawia się z niczego.

## Granice

Same drobiny to za mało na wyraźny snop. Smugę światła robi osobny przepis z dziedziny światła. Przy jeździe 60 m/s drobiny zamieniają się w kreski, więc to efekt na postój, sceny i wolne przejazdy. Czterech odczytów mapy cieni na drobinę nikt nie zmierzył na telefonie.

## Źródło

[Z] jednakowe kropki → kropki tylko w słońcu → przepis: światło drobin w cieniu 78 → 0 → 0%; pod słońce jaśniejsze 1 → 1 → 17,5 raza; nagłych pojawień i zniknięć na sekundę 436 → 183 → 0. [K] Nie rodzić cząstek widocznych od razu, błądzenie z gładkiego szumu: rng-vfx (MRRengi, MIT).
