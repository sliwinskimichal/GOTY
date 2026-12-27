---
name: stworzenie-zachowanie-zwierzecia
description: "Każdy ruch głowy, łusek i głosu stwora ma powód widoczny w tym samym kadrze: coś stoi z boku, coś go zraniło, burza jest blisko. Sięgnij, gdy zwierzę kołysze się w pętli i nic nie wskazuje, że widzi świat."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: rozgrywka, szlif
  sprawdzony: 2026-12-27
---

# Zachowanie zwierzęcia

## Problem

Głowa czerwia idzie dziś sztywno po torze. Kołysanie w pętli ożywia ją na kilka sekund, potem gracz widzi powtórkę.

## Przepis

1. Daj zwierzęciu ciekawość, która rośnie przez sześć sekund i zeruje się po spojrzeniu. Dzięki temu patrzy rzadko.
2. Gdy jest pełna, wybierz najwyższą nieznaną rzecz 34–150 m przed głową, najwyżej 24° od toru i co najmniej 8 m od jego krawędzi. Każdą ogląda się raz.
3. Głowa śledzi cel przez 0,9–1,8 s na miękkiej sprężynie. Szyja gnie się na pierwszych 14 m, jeździec stoi (`szyja`).
4. Zapamiętaj na minutę rodzaj rzeczy, która zraniła. Przy następnej takiej zwierzę odsuwa się samo, najwyżej o 12% steru.
5. Palec zawsze wygrywa: własna wola gaśnie, gdy ster przekroczy 30%.
6. Burza bliżej niż 150 m: co siedem sekund spojrzenie za siebie. Czysty lot: łuski i pomruk.
7. Każdy ruch ma pole `powod`. Jeśli nie umiesz go wpisać, nie dodawaj ruchu.

## Kod

const z = zwierze.krok(stan, rzeczy, zdarzenia, dt); os = (d) => tor(d) + szyja(d, z.glowa); ster += z.ster;

## Próba

Czy ruch głowy ma powód, który widać w kadrze?

| Miara | głowa sztywno na torze (dziś) | kołysanie w pętli | losowe spojrzenia | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| głowa wskazuje na coś, co tam stoi, ponad przypadek (pkt %) | 0 | 0,13 | −2,4 | 30,3 | > 25 |
| ruch powtarza się w kółko (1 – pętla) | 0 | 0,85 | 0,24 | 0,43 | < 0,5 |
| czas z odwróconą głową (%) | 0 | 59,3 | 33,5 | 20,3 | < 45 |
| własna wola w sterze (%) | 0 | 0 | 0 | 10,7 | < 12,5 |
| czubek głowy odchodzi od toru najwyżej o (m) | 0 | 2,1 | 1,9 | 2,1 | < 2,5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-zachowanie-zwierzecia`.

## Odrzucone

Kołysanie w pętli: głowa wskazuje na coś, co tam stoi, tak często jak przypadkiem, a ruch powtarza się w 85%. Losowe spojrzenia: nie powtarzają się, ale też nic nie znaczą.

## Odbiór

- [ ] Przy zatrzymanym kadrze da się powiedzieć, na co stwór patrzy.
- [ ] Po zderzeniu z wieżą następną wieżę omija szerzej.
- [ ] Gracz nie czuje, że ktoś mu zabiera ster.

## Granice

Głowa na obrazie odchodzi od toru o 2,1 m, więc nie patrz na nic, co stoi bliżej niż 8 m od krawędzi. Spojrzenia za siebie nie sprawdzono na przejeździe, bo nagranie nie zawiera odległości burzy. Dodatek do steru zmienia przejazd botów: przy składaniu gry sprawdź go osobno.

## Źródło

[Z] 50 s prawdziwego przejazdu i prawdziwe obiekty poziomu: głowa trafia w stojącą rzecz 0 → −2 → +30 punktów ponad przypadek; powtarzalność 0,85 → 0,24 → 0,43; głowa odwrócona przez 20% czasu; własna wola najwyżej 11% steru.
