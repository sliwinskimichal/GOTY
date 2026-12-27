---
name: dzwiek-dwa-i-pol-planu
description: Pilnowanie, żeby naraz było słychać najwyżej dwie i pół grupy dźwięków. Sięgnij, gdy w gorących chwilach robi się hałas i gracz nie wie, czego słuchać.
disable-model-invocation: true
metadata:
  dziedzina: dzwiek
  pokoje: szlif
  sprawdzony: 2026-12-27
---

# Dwa i pół planu

## Problem

Przy sześciu grupach naraz średnio 3,5 z nich walczy o uwagę, a ucho rozdziela najwyżej dwie i trochę trzeciej.

## Przepis

1. Podziel dźwięki na najwyżej sześć–osiem grup i nadaj im wagi.
2. Co klatkę ustaw je według: ważność teraz × waga.
3. Dwie pierwsze grają pełnym głosem, trzecia −9 dB, pozostałe −22 dB.
4. Zmiana płynna, stała czasu 0,25 s.
5. Grupa, która już jest na czele, dostaje zapas 1,35, żeby miejsca nie skakały.

## Kod

`new Plany(wagi).krok(waznosci, dt)` z [kod.mjs](kod.mjs), zwraca decybele dla każdej grupy.

## Próba

Ile grup dźwięków walczy o uwagę w tej samej chwili?

| Miara | wszystko gra | przepis | Warunek |
|---|--:|--:|---|
| grupy słyszane naraz (do 10 dB od najgłośniejszej) | 3,5 | 2,4 | < 2,6 |
| zmiany najgłośniejszej grupy na minutę | 30,5 | 27,5 | < 40 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba dzwiek-dwa-i-pol-planu`.

## Odrzucone

Granie wszystkiego: 3,5 grupy naraz.

## Odbiór

- [ ] średnio nie więcej niż 2,6 grupy w zakresie 10 dB od najgłośniejszej
- [ ] zmiana najgłośniejszej grupy rzadziej niż 40 razy na minutę

## Granice

Otoczenie trzymaj poza tą kolejką, na stałym cichym poziomie, inaczej świat znika w walce.

## Źródło

Reguła dwóch i pół grupy: Z. Belica (GDC 2015) **[K]**, wcześniej W. Murch **[S]**. Liczby własne **[Z]**.
