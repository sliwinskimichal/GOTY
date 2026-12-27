---
name: animacja-ruch-wtorny
description: "Sakwa, latarnia, koniec rzemienia i sprzączka reagują na szarpnięcia ciała jak punkt na smyczy: 0,24 µs na klatkę, bez symulowania liny. Sięgnij, gdy postać wygląda na odlaną z jednego kawałka albo gdy luźne rzeczy kołyszą się sinusem."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Ruch wtórny luźnych rzeczy

## Problem

Rzeczy przyklejone do ciała odbierają mu wagę, a kołysanie z sinusa nie wie, że czerw właśnie skoczył. Wychylenia zgadzają się wtedy z prawdziwą liną w 12%.

## Przepis

1. Policz przyspieszenie zaczepu w jego własnym układzie: różnica prędkości pasa lub nadgarstka przez czas klatki, przycięta do 30 m/s².
2. Jedna rzecz to jeden `Wisior(L, {opor})`. Punkt leci swobodnie, a smycz pilnuje tylko, żeby nie odleciał dalej niż na swoją długość.
3. Opór dobierz do rzeczy: 0,5 latarnia, 1,2 sakwa, 2,5 pas materiału. To decyduje, jak długo jeszcze żyje po zatrzymaniu.
4. Rzecz przy ciele dostaje `plat`, czyli normalną pleców lub uda. Bez tego przechodzi przez jeźdźca.
5. Rysuj ją obróconą wzdłuż zwróconego wektora. W nurkowaniu smycz bywa luźna i rzecz unosi się nad pasem, tak ma być.
6. Drobiazg, który tylko drży (sprzączka, czubek kolca), dostaje `Drzenie`: jedna liczba, wychylenie do 1,2 cm.
7. Trzy rzeczy różnej długości wystarczą. Każda musi mieć inny rytm, więc żadne dwie nie mogą mieć tej samej długości.

## Kod

const sakwa = new Wisior(.45, { opor: 1.2, plat: [0, 0, -1] }); const d = sakwa.krok(przyspPasa, dt); rysuj(zaczep, d);

## Próba

Jak ożywić luźne rzeczy na postaci bez symulowania każdej liny?

| Miara | przyklejone na sztywno | kołysanie z sinusa | przepis: punkt na smyczy | Warunek |
|---|--:|--:|--:|---|
| wychylenie obok prawdziwej liny (średnio z 3 rzeczy) (°) | 73,4 | 72,6 | 25 | < 30 |
| zgodność kierunku wychyleń (%) | 0 | 12,4 | 86,8 | > 85 |
| rzecz kołysze się jeszcze po zatrzymaniu ciała (s) | 0 | 6 | 4,1 | > 0,5 |
| koszt jednej rzeczy na klatkę (µs) | 0,021 | 0,07 | 0,24 | < 5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-ruch-wtorny`.

## Odrzucone

Wahadło, czyli sprężyna dążąca do kierunku ciężaru: myli się o 34° zamiast 25°, bo w skoku lina jest luźna, a wahadło udaje, że wciąż wisi.

## Odbiór

- [ ] Po zatrzymaniu ciała rzecz kołysze się jeszcze co najmniej pół sekundy.
- [ ] Na nagraniu ze skokiem rzecz unosi się, gdy czerw opada.
- [ ] Nic nie przechodzi przez plecy ani udo.

## Granice

Szarpana lina jest chaotyczna, więc porównanie co sekundę zaczyna się od tego samego położenia. Błąd 25° dotyczy sekundy po starcie, dłuższej zgodności nie ma i nie trzeba. Szal i płaszcz mają własną symulację (`postac-szal-symulacja`).

## Źródło

[Z] błąd wychylenia wobec liny z 10 ogniw liczonej 6000 razy na sekundę 73,4 → 72,6 → 25,0°, zgodność kierunku 0 → 12 → 87%, średnio z trzech rzeczy na prawdziwym przejeździe. [K] fizyka luźnych rzeczy tanio poprawia każdą animację: J. Cooper, „Game Anim”, rozdział 3.
