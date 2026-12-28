---
name: menu-kroj-i-hierarchia
description: "Trzy wielkości pisma na wszystkie ekrany gry: 72 na jedną najważniejszą rzecz, 20 na działanie, 16 na resztę. Sięgnij, gdy ekrany wyglądają jak z różnych gier albo gdy po zmrużeniu oczu nie widać, co jest najważniejsze."
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-28
---

# Krój i hierarchia

## Problem

Trzy dzisiejsze ekrany mają siedem wielkości pisma, a mimo to w 29% porównań rzecz mniej ważna ciągnie wzrok mocniej niż ważniejsza. Wynik przejazdu wygląda jak jeden z wierszy tabeli.

## Przepis

1. Wypisz, co na ekranie jest ważne: rzecz główna, działania, dodatki.
2. Wielkie (72 px) dostaje tylko jedna rzecz na ekranie, najlepiej liczba albo tytuł. Na pauzie nie musi go dostać nic.
3. Zwykłe (20 px): to, co gracz ma zrobić albo zrozumieć. Drobne (16 px): cała reszta, nigdy mniej.
4. Różnicę między działaniem a dodatkiem rób tłem przycisku i grubością, a nie czwartą wielkością.
5. Krój ozdobny tylko w wielkim. Dwie grubości, dwa kroje.
6. Gotowy styl przepisz funkcją `ujednolic(css)`, a wynik sprawdź w stronie funkcją `spis()`.

## Kod

style.textContent = css + ujednolic(stylEkranow); if (Object.keys(spis().wielkosci).length > 3) throw new Error('za dużo wielkości');

## Próba

Czy wzrok idzie najpierw do tego, co na ekranie najważniejsze, i ile wielkości pisma do tego potrzeba?

| Miara | zwykła wersja | wszystko jedną wielkością | przepis | Warunek |
|---|--:|--:|--:|---|
| pary, w których mniej ważna rzecz ciągnie wzrok mocniej (%) | 29 | 22,6 | 6,5 | < 10 |
| różne wielkości pisma na trzech ekranach | 7 | 1 | 3 | < 3,5 |
| najmniejsze pismo (px CSS) | 14 | 17 | 16 | > 15 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba menu-kroj-i-hierarchia`. Trzy ekrany wyniku na tym samym finale. Dziś wynik ginie między wierszami tabeli w brązowym panelu. Przy jednej wielkości liczba jest mniejsza niż przycisk. W przepisie wielkie „29 246” i żółty przycisk widać od razu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedna wielkość wszędzie: porządek trzyma tylko przycisk, a wynik znika (23% złych par).

## Odbiór

- [ ] Na zmniejszonym, rozmytym zrzucie widać najpierw rzecz główną.
- [ ] `spis()` pokazuje najwyżej trzy wielkości i nic poniżej 16 px.

## Granice

Mierzone na pauzie, wyniku i ustawieniach, modelem rozmytego widzenia, a nie na ludziach. Które rzeczy są ważne, ustalono ręcznie. Napisy w czasie jazdy mają własne przepisy.

## Źródło

[Z] złe pary 29 → 23 → 6%, wielkości 7 → 1 → 3, najmniejsze pismo 14 → 17 → 16 px. [S] zalecenia czytelności: Xbox Accessibility Guideline 101.
