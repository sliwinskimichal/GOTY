---
name: menu-jeszcze-raz-natychmiast
description: "Powrót po upadku bez panelu: gra co sekundę zapamiętuje bezpieczną chwilę i sama do niej wraca pod krótką zasłoną. Sięgnij, gdy porażka kosztuje gracza przyciski, czekanie albo powtarzanie długiego kawałka trasy."
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: rozgrywka, szlif
  sprawdzony: 2026-12-27
---

# Jeszcze raz, natychmiast

## Problem

Dziś od upadku do steru mija 3,6 s, ale to mniejsza część kary. Gra cofa na początek aktu, więc w miejscu upadku gracz jest z powrotem dopiero po 32 sekundach.

## Przepis

1. Raz na sekundę zapisz stan gry, jeśli chwila jest dobra: jazda po ziemi, bez nurkowania, przeszkoda co najmniej dwie sekundy dalej. Zapis trwa 0,1 ms.
2. Po upadku pokaż przyczynę. Przez pierwsze 0,45 s nie przyjmuj dotknięć, bo to jeszcze ruchy sprzed upadku.
3. Potem każde dotknięcie skraca film, a bez dotknięcia gra wraca sama po 1,55 s.
4. Zasłona trwa 0,16 s. Pod nią przywróć chwilę sprzed co najmniej 2,2 s, daj pełny chwyt i odsuń pościg do 300 m.
5. Ster działa 0,10 s po odsłonięciu. Powód upadku zostaje na ekranie jeszcze przez dwie sekundy jazdy.
6. Muzyka gra dalej, tylko przytłumiona. Cisza i utwór od początku brzmią jak kara.
7. Drugi upadek w tym samym miejscu cofa o półtorej sekundy dalej.

## Kod

chwile.krok(dt, dobra(gra), () => zapis(gra)); if (upadek) raz.upadek(); const r = raz.krok(dt, nowyDotyk); if (r.wroc) przywroc(gra, chwile.wez());

## Próba

Po upadku gracz chce grać dalej. Ile czasu mu zabieramy i czy wraca tam, gdzie był?

| Miara | zwykła wersja | natychmiast od początku aktu | przepis | Warunek |
|---|--:|--:|--:|---|
| od upadku do steru, gdy gracz od razu stuka (s) | 3,6 | 0,25 | 0,8 | < 1 |
| od upadku do powrotu w to samo miejsce trasy (s) | 32,4 | 29,1 | 7 | < 10 |
| przyczyna widoczna, zanim obraz się zmieni (s) | 2,7 | 0,25 | 0,7 | > 0,4 |
| druga próba bota bez błędów udana (%) | 100 | 100 | 100 | > 95 |
| zapis jednej chwili (ms) | 0 | 0 | 0,11 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-jeszcze-raz-natychmiast`.

## Odrzucone

Natychmiastowy powrót na początek aktu: ster po 0,25 s, ale przyczyny nikt nie zobaczy, a w miejsce upadku i tak wraca się 29 sekund.

## Odbiór

- [ ] Gracz stukający bez przerwy steruje przed upływem sekundy i widział, w co uderzył.
- [ ] Od upadku do tego samego miejsca mija mniej niż 10 s.
- [ ] Trzy upadki z rzędu w jednym miejscu nie zamykają gry w pętli.

## Granice

Krótsza kara to decyzja o trudności gry. Gdy strach przed utratą drogi jest częścią zabawy, zostaw punkty zapisu i weź tylko kroki 2–6. Mierzone na 48 upadkach botów, a drugą próbę jechał bot bez błędów. Film z upadku i ruch kamery opisuje animacja-upadek.

## Źródło

[Z] ster po 3,6 → 0,25 → 0,8 s, powrót w to samo miejsce 32 → 29 → 7 s, druga próba udana w 100%. [K] samoczynny restart bez komunikatu wzięty za błąd, a powrót na sam początek za odbieranie zabawy: komentarze o HelloRun, Hacker News. [K] „Alternatives to the Game Over screen”, Game Developer, 2016.
