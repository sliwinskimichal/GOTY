---
name: efekty-odlamki
description: "Odłamki, które mają ciężar: lecą, odbijają się, toczą, stają i zagrzebują się w piasku, a wszystko liczy jeden wzór w shaderze. Sięgnij, gdy kawałki muru po upadku suną jak po lodzie, kręcą się, leżąc, albo znikają w locie."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc
  sprawdzony: 2027-01-02
---

# Odłamki z ciężarem

## Problem

Dzisiejszy wzór zatrzymuje kamień na wysokości ziemi, ale nie zatrzymuje go w poziomie. Kamień sunie dalej, ponad dwa razy dłużej niż prawdziwy, i cały czas się obraca.

## Przepis

1. Lot to zwykła parabola. Chwilę upadku policz wprost z równania, bez kroków.
2. Przy uderzeniu w piasek w pionie zostaje 14% prędkości, a w poziomie ubywa jej tym więcej, im bardziej stromo kamień spada.
3. Najwyżej trzy odbicia. Potem toczenie z hamowaniem, które ma stałą część. To dzięki niej kamień naprawdę staje.
4. Obrót w locie jest dowolny. Od pierwszego uderzenia kamień toczy się zgodnie z drogą: kąt to droga dzielona przez promień.
5. Gdy stanie, w pół sekundy zapada się w piasek o 30% promienia.
6. Wielkości z rozkładu potęgowego: kilka dużych, bardzo dużo małych. Duże startują wolniej i wolniej się kręcą.
7. Kierunki w czterech kępach, a co dziewiąty kamień leci półtora raza szybciej.
8. Narysuj cień na piasku, odsunięty zgodnie ze słońcem. To on mówi, jak wysoko jest kamień.

## Kod

const o = odlamki(los, { ile: 70, od: .14, do: 1.3, v: 10, kier, rozrzut }); // raz na rozbicie, 16 liczb na kamień
for (const w of warstwy(o, [.30, .19, .12])) rysuj(w); // cienie, potem kamienie; T: sekundy od rozbicia
miejsce(p0, v0, r, obrot, t); // ten sam tor w JS: dźwięk upadku, ślad, kurz

## Próba

Z rozbitego muru leci 60 odłamków. Jak policzyć upadek jednym wzorem, żeby wyglądał jak upadek kamienia, a nie jak ślizg po lodzie?

| Miara | zwykła wersja | staje tam, gdzie spadł | jedno odbicie, prędkość × 0,5 | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| droga po pierwszym uderzeniu w ziemię: różnica od prawdziwego klocka (%) | 127 | 99,8 | 85,1 | 9,9 | < 20 |
| rusza się albo kręci, gdy prawdziwy klocek już leży (% w 5. sekundzie) | 100 | 0 | 100 | 2 | < 5 |
| średni błąd położenia przez 6 s (% zasięgu) | 20,1 | 13 | 15,4 | 11,8 | < 13 |
| największa różnica między wzorem w JS a shaderem (mm) | null | null | null | 0,0094 | < 20 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-odlamki`. Kadr „dziś” po 2 s: wszystkie kamienie są już płasko przy ziemi i dalej suną. Przepis po 0,6 s: dwie kępy kamieni w powietrzu, cienie daleko na piasku. Po 2 s część leży, część dopiero spada. Po 5 s wszystkie leżą, lekko zagrzebane.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Kamień, który staje tam, gdzie spadł: średni błąd położenia niewiele większy niż w przepisie, ale ani się nie odbije, ani nie potoczy. Jedno odbicie i połowa prędkości: po pięciu sekundach wszystko jeszcze jedzie.

## Odbiór

- [ ] Pięć sekund po rozbiciu żaden kamień się nie rusza ani nie kręci.
- [ ] Żaden kamień nie sunie bez obrotu.
- [ ] W locie widać cień każdego dużego kamienia na piasku.

## Granice

Prawdą jest tu sztywny klocek na płaskiej ziemi. Jak mocno piasek hamuje toczenie, przyjęto, a nie zmierzono. Kamienie nie zderzają się ze sobą ani ze ścianami: zawalenie z podporami to `fizyka-rozpad-z-podporami`. Ziemia musi być pozioma; na zboczu trzeba podać jej wysokość pod kamieniem.

## Źródło

[Z] zwykła wersja → staje → jedno odbicie → przepis, średnio z 60 kamieni: droga po upadku różni się od prawdziwego klocka o 127 → 100 → 85 → 10%; rusza się w 5. sekundzie, choć prawdziwy leży, 100 → 0 → 100 → 2%; średni błąd położenia 20 → 13 → 15 → 12% zasięgu; wzór w JS i w shaderze zgodne do 0,01 mm. Stałe dobrane na innym zestawie kamieni niż ten w próbie. [K] Kępy, rozkład wielkości i wolniejszy obrót dużych: rng-vfx, MRRengi, MIT.
