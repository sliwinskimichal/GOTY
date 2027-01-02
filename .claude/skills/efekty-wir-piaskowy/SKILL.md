---
name: efekty-wir-piaskowy
description: Wysoki słup piasku, w którym pył porusza się jak powietrze w prawdziwym wirze, na jednej karcie. Sięgnij, gdy trąba wygląda jak obracająca się puszka albo lejek z gładkim brzegiem.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc
  sprawdzony: 2027-01-02
---

# Wir piaskowy

## Problem

Stożek z przesuwaną teksturą kręci się cały naraz. W prawdziwym wirze dół jest szybszy od góry, a pył jedzie po śrubie.

## Przepis

1. Jedna karta zwrócona do kamery, pionowa. W każdym pikselu promień przechodzi przez poziomy przekrój słupa w 10 krokach.
2. Wzór pobieraj z miejsca i chwili, w której pył oderwał się od ziemi (`wirDroga`). Smugi układają się wtedy po śrubie same i nigdy się nie skręcają bez końca.
3. Niech prędkość słabo zależy od odległości od osi. Pełna zależność rwie wzór na ziarno.
4. Brzeg rób z gęstości, nie z siatki. Ma być postrzępiony.
5. Zgęszczenia łapią słońce, szczeliny zostaw ciemne. Bez tego obrotu nie widać.
6. Dołóż trzy rzeczy na ziemi: piasek wciągany po spirali, długi cień i kłęby u stóp.
7. Zawsze postaw obok coś o znanej wielkości. Bez tego 70 metrów wygląda jak 7.

## Kod

const W = warstwy([{ p: [x, y, z], los: .3, od: t0, koniec: 0, sila: 1 }], t, { R: 3.2, H: 70, V: 15, w: 6 }, szum(los)); // V: obrót m/s, w: wznoszenie m/s

## Próba

Jak pokazać słup piasku, który naprawdę się kręci i wciąga, a nie obraca się jak puszka?

| Miara | zwykła wersja | trzy rury, miękkie brzegi | przepis | Warunek |
|---|--:|--:|--:|---|
| pył porusza się inaczej niż powietrze w wirze (na wysokości 8, 25 i 45 m) (%) | 59,9 | 35,7 | 16,3 | < 25 |
| postrzępiony brzeg: średnie odchylenie od gładkiej linii (część promienia) (%) | 0,92 | 3,7 | 9 | > 4 |
| odczytów tekstury na piksel | 2 | 12 | 20 |  |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-wir-piaskowy`. Ten sam słup 70 m pod słońce i ze słońcem zza kamery, obok kamienna wieża. Dalej z 45 m, gdzie widać smugi po śrubie, i wieczorem z 260 m z długim cieniem na piasku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Trzy rury z teksturą jedna w drugiej: najczęściej opisywany sposób, ale z boku wyglądały jak szkło, a pył był o 36% obok powietrza.

## Odbiór

- [ ] Dół kręci się wyraźnie szybciej niż góra.
- [ ] Brzeg jest postrzępiony na każdej wysokości.
- [ ] Po minucie wzór wygląda tak samo jak na początku.
- [ ] Obok stoi coś, co mówi o wielkości.

## Granice

20 odczytów tekstury na piksel: z bliska licz go w małym buforze. Spirala na ziemi jest ledwo widoczna, a kłęby u stóp przypominają popcorn. Nie wlatuj kamerą w środek. Liczby prawdziwych wirów znamy tylko z opisów w wyszukiwarce.

## Źródło

[Z] stożek → trzy rury → przepis: pył porusza się inaczej niż powietrze o 60 → 36 → 16%; odchylenie brzegu od gładkiej linii 0,9 → 3,7 → 9% promienia; odczytów tekstury 2 → 12 → 20. [K] Skręcone siatki, dwa szumy o różnym tempie, góra i dół wygaszone: Maxime Catel, 80.lv. [S] Prędkość w rdzeniu rośnie z promieniem, na zewnątrz maleje jak jeden przez pierwiastek: pomiary wirów pyłowych (Tratt i inni, 2003).
