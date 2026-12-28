---
name: interfejs-dystans-zagrozenia
description: Odległość pogoni pokazana jako ciemny pas, który dochodzi do znaku gracza, w skali, gdzie ostatnie metry zajmują najwięcej miejsca. Sięgnij, gdy coś goni gracza i ma to czuć bez czytania liczb.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: rozgrywka, tresc
  sprawdzony: 2026-12-28
---

# Dystans zagrożenia

## Problem

Liczba metrów kątem oka jest zgadywanką: dobry zakres w 65–74% spojrzeń. Kurz narastający od krawędzi wygląda dobrze, ale nie mówi, jak daleko jest burza: 44%.

## Przepis

1. Pas 150 × 18 px: jasne tło, po prawej znak gracza, od lewej sunie ciemna masa.
2. Skala logarytmiczna: `miejsce(m)`. Od 1000 do 200 m masa przechodzi połowę pasa, a ostatnie 200 m to druga połowa.
3. Poniżej 220 m masa bierze barwę ostrzeżenia, a pas dostaje ciemną ramkę 6 px. Wraca dopiero od 260 m.
4. Kurz, przygaszenie i dźwięk włączaj z `nastroj(m)`: mówią „jest źle”, a pas mówi, jak bardzo.
5. Liczby metrów w czasie jazdy nie pokazuj. Zostaw ją na ekran wyniku.

## Kod

el.innerHTML = html; const p = new Pogon(el.firstChild); const blisko = p.krok(m.gap);

## Próba

Czy gracz wie, jak blisko jest burza, chociaż nie odrywa wzroku od trasy?

| Miara | zwykła wersja | dziś w grze (liczba i barwa) | kurz od krawędzi | pas o skali w metrach | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| dobrze odczytany zakres odległości (jeden z czterech) (%) | 74,2 | 64,6 | 43,8 | 96,3 | 98,8 | > 95 |
| średnia pomyłka (zakresu) | 0,38 | 0,49 | 0,65 | 0,037 | 0,013 | < 0,1 |
| najmniejsze zauważone zbliżenie ze 150 m (%) | null | null | null | 6 | 6 | < 28 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-dystans-zagrozenia`. Pięć sposobów przy 600 i 150 m. W przepisie masa przy 150 m jest czerwona, w ciemnej ramce, i sięga za połowę pasa; przy 600 m zostaje małym ciemnym końcem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Kurz od krawędzi jako jedyny znak: 44%, bo myli się z ciemnym kadrem. Pas w zwykłych metrach: 96%, za to pomyłka trzy razy większa, bo ostatnie 200 m to tylko jedna piąta pasa.

## Odbiór

- [ ] Gracz bez patrzenia odróżnia „daleko”, „blisko” i „zaraz mnie ma”.
- [ ] Zbliżenie o jedną dziesiątą widać na pasie.
- [ ] Barwa nie miga na granicy 220 m.

## Granice

Model oka, nie ludzie. Pas i pasek chwytu stoją blisko siebie, więc muszą różnić się kierunkiem i znakiem na końcu; razem sprawdza je próba całego ekranu.

## Źródło

[Z] dobrze odczytany zakres 74 (liczba) → 65 (dziś, liczba i barwa) → 44 (kurz) → 96 (metry) → 99%, średnia pomyłka .04 → .01 zakresu (metry i przepis). [S] stłoczenie cyfr na obwodzie: Pelli i Tillman 2008.
