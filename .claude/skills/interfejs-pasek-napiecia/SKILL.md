---
name: interfejs-pasek-napiecia
description: "Pasek jednego zasobu (chwyt, życie, tlen) czytany kątem oka: krótki, gruby, gładki, z obwódką i śladem w chwili straty. Sięgnij, gdy gracz ma wiedzieć, ile zostało, nie odrywając wzroku od drogi."
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: rozgrywka, tresc
  sprawdzony: 2026-12-28
---

# Pasek napięcia

## Problem

Gracz patrzy na trasę, a pasek leży 9,5° dalej. Cienka kreska jest tam czytana dobrze w 62% spojrzeń, liczba w 70%. Dzisiejszy pasek w paski daje 93%, ale nie mówi, że właśnie coś ubyło.

## Przepis

1. Rozmiar 112 × 18 px. Kątem oka liczy się grubość, nie długość.
2. Gładkie wypełnienie i ciemne tło pod spodem. Żadnych pasków, podziałek ani klocków.
3. Poniżej 35% wypełnienie bierze barwę ostrzeżenia ze słownika barw, a pasek dostaje ciemną ramkę 6 px, żeby było to widać także w słońcu. Powrót dopiero od 42%, żeby nic nie migotało.
4. Strata: na .35 s gruba obwódka 8 px i powiększenie o 12%, a w pasku ślad tego, co ubyło. Ślad dogania wartość.
5. Wywołuj `pasek.krok(v, dt)` co klatkę. Styl zmienia się tylko przy nowej wartości.

## Kod

el.innerHTML = html; const p = new Pasek(el.firstChild); p.krok(chwyt, dt);

## Próba

Czy gracz, który patrzy na trasę, wie, ile zostało chwytu i że właśnie go stracił?

| Miara | zwykła wersja | liczba 46 px | cztery klocki | dziś w grze (paski 112 × 9) | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| dobrze odczytany poziom (jeden z czterech) kątem oka (%) | 61,7 | 70 | 67,1 | 92,9 | 100 | > 97 |
| średnia pomyłka (punktów) | 16,7 | 11,3 | 8,2 | 1,8 | 0 | < 2 |
| zauważona strata 12 punktów (50 = zgadywanie) (%) | 50 | 50 | 50 | 50 | 98,1 | > 90 |
| zajęte miejsce (px²) | 800 | 3300 | 2380 | 1008 | 2016 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-pasek-napiecia`. Pięć wskaźników na niebie z gry przy 92, 62, 48, 30 i 10%. Na trzecim poziomie przepisu widać czerwoną obwódkę i ślad po stracie, na dwóch ostatnich ciemną ramkę niskiego stanu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Cztery klocki: 67%, bo zlewają się w jedną smugę. Cienki pasek 160 × 5: 62%. Sam ślad bez obwódki: strata zauważona tylko w 61% prób.

## Odbiór

- [ ] Pytany znienacka gracz mówi „dużo, pół, mało, resztka” bez patrzenia na pasek.
- [ ] Zderzenie widać na pasku bez dźwięku i bez drżenia ekranu.
- [ ] Barwa nie miga, gdy wartość stoi przy 35%.

## Granice

Sprawdza model oka (spadek ostrości z odległością i szum), a nie ludzie. Dotyczy jednego paska: dwa podobne obok siebie mylą się nawzajem.

## Źródło

[Z] dobrze odczytany poziom 62 → 70 → 67 → 93 (dziś) → 100%, zauważona strata 50 → 50 → 50 → 50 → 98%. [K] Brandon Tilford, „Perceiving Without Looking”: kątem oka działają duże, proste kształty i zmiany jasności. [S] ostrość na obwodzie: Anstis 1974.
