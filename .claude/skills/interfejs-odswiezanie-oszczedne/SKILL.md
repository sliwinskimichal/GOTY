---
name: interfejs-odswiezanie-oszczedne
description: "Interfejs, który dotyka strony tylko wtedy, gdy zmieni się to, co widać: porównanie z ostatnią wartością, zaokrąglenie do jednego piksela i paski ruszane przekształceniem. Sięgnij, gdy budujesz wskaźniki odświeżane w każdej klatce."
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: stabilnosc
  sprawdzony: 2026-12-28
---

# Oszczędne odświeżanie

## Problem

Interfejs składany od nowa w każdej klatce kosztuje 203 µs i za każdym razem każe przeglądarce ułożyć całą stronę. Na telefonie to razy kilka, zabrane z tej samej nitki, na której liczy się gra.

## Przepis

1. Każdy wskaźnik to `Pole` z funkcją zapisu. `ustaw()` woła ją tylko przy zmianie.
2. Podaj `krok`: najmniejszą różnicę, którą widać. Pasek 112 px ma 112 stanów, nie tysiąc.
3. Liczby, które zmieniają się bez przerwy, zapisuj najwyżej cztery razy na sekundę (`co: .25`) i zaokrąglone do 5. Szybciej nikt ich nie przeczyta.
4. Paski ruszaj przez `transform: scaleX`, nigdy przez `width`.
5. Całość w jednej warstwie `.hud` z `contain: strict`: reszta strony nie bierze udziału w układaniu.
6. Uchwyty do elementów pobierz raz, na starcie.

## Kod

const p = new Pole((v) => { pasek.style.transform = `scaleX(${v})`; }, { krok: 1 / 112 }); p.ustaw(m.grip / 100);

## Próba

Ile czasu każdej klatki zjada interfejs, który prawie się nie zmienia?

| Miara | zwykła wersja | zapis co klatkę bez porównania | dziś w grze (co 0,05 s, tylko zmiany) | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| układ, styl i skrypt interfejsu na klatkę (µs) | 203 | 89,9 | 54,4 | 29,4 | < 90 |
| klatki, w których przeglądarka układa stronę od nowa (%) | 100 | 69,7 | 20,2 | 9,8 | < 25 |
| klatki z przeliczeniem stylu (%) | 100 | 69,7 | 21,3 | 13,5 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-odswiezanie-oszczedne`.

## Odrzucone

`innerHTML` co klatkę: 203 µs. Odświeżanie całego interfejsu co .05 s, jak dziś: 54 µs i widoczne schodki na paskach.

## Odbiór

- [ ] Gdy nic się nie zmienia, przeglądarka nie układa strony ani razu.
- [ ] W kodzie wskaźników nie ma `width`, `left` ani `top`.
- [ ] Zmiana wartości, której nie widać, nie dotyka strony.

## Granice

Koszt zmierzony na mocnym procesorze bez ekranu; na telefonie liczy się proporcja, nie liczba mikrosekund.

## Źródło

[Z] 600 klatek z prawdziwego przejazdu, licznik samej przeglądarki: 203 → 90 → 54 (dziś) → 29 µs na klatkę, układanie strony w 100 → 70 → 20 → 10% klatek.
