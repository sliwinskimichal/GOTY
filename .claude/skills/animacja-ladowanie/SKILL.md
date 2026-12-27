---
name: animacja-ladowanie
description: "Jedna oś czasu lądowania z prędkości zderzenia: najpierw ugina się ciało, potem kamera, na końcu wstaje kurz, a po 0,7 s jest spokój. Sięgnij, gdy lądowanie nie ma ciężaru, wszystkie efekty odpalają się w jednej klatce albo kamera trzęsie się zbyt długo."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: szlif
  sprawdzony: 2026-12-27
---

# Lądowanie

## Problem

Dziś siłę lądowania widać dobrze (96% trafnych porównań), ale wstrząs, pierścień i ślad startują w tej samej klatce, jeździec przy czystym wejściu nie drgnie, a kamera uspokaja się prawie sekundę.

## Przepis

1. Zmierz prędkość zderzenia względem stoku i zawołaj `plan(v)`. Siła rośnie z logarytmem: równe stosunki prędkości to równe kroki wrażenia.
2. Trzymaj kolejność: dotknięcie i dźwięk 0 ms, ciało na dole po 80–130 ms, kamera po 150–200, pierścień 170–270, kurz do 800.
3. Zmieniaj wielkość, nie kolejność. Małe lądowanie nie ma wstrząsu ani wibracji wcale.
4. Ciało i kamera wracają z przestrzeleniem 8%, dzięki temu czuć sprężystość nóg.
5. Dwa lądowania blisko siebie łącz przez `razem`, które bierze większą wartość. Suma wpycha kamerę pod piasek.
6. Sterowanie działa przez cały czas. Żaden z tych ruchów nie blokuje palca.
7. Przygotowanie przed dotknięciem bierz z `animacja-wyprzedzenie`.

## Kod

const p = plan(zderzenie); /* co klatkę: */ const q = teraz(p, t - t0); jezdziec.kuc += q.ugiecie; kam.y -= q.kamera; wstrzas(q.wstrzas); pierscien(q.pierscien);

## Próba

Po czym gracz pozna, jak mocno wylądował?

| Miara | stały efekt przy każdym lądowaniu | dzisiejszy wzór w grze | przepis: kolejność stała, wielkość z prędkości | Warunek |
|---|--:|--:|--:|---|
| widz wskazuje mocniejsze z dwóch lądowań (prędkość różna o 25–100%) (%) | 50 | 96,2 | 98,6 | > 90 |
| zjawiska ze szczytem w tej samej chwili | 4 | 3 | 1 | < 2 |
| kamera i ciało wracają do spokoju po najmocniejszym (ms) | 500 | 882 | 692 | < 750 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-ladowanie`.

## Odrzucone

Ten sam efekt przy każdym lądowaniu: gracz nie odróżnia słabego od mocnego. Wzór z gry: siłę pokazuje, ale trzy zjawiska mają szczyt w jednej chwili i zlewają się w jedno mignięcie.

## Odbiór

- [ ] Na filmie klatka po klatce szczyty idą po kolei: ciało, kamera, pierścień, kurz.
- [ ] Najsłabsze lądowanie prawie nic nie robi, a najmocniejsze zmienia cały kadr.
- [ ] Kamera po 0,7 s stoi tak jak przed skokiem.

## Granice

Widz to model: pamięta wielkości z błędem 10–25%, w parach lądowań różnych o 25–100%. Liczby kurzu i pierścienia są w metrach świata dla czerwia o promieniu 4,6 m, dla mniejszej postaci trzeba je przeskalować.

## Źródło

[Z] 42 lądowania z czterech odcinków przejazdu, 9,9–36,4 m/s: trafne porównania 50 → 96,2 → 98,6%, zjawiska ze szczytem naraz 4 → 3 → 1, spokój po 500 → 882 → 692 ms. [K] dokończenie ruchu nie może zabierać sterowania: J. Cooper, C. Totten.
