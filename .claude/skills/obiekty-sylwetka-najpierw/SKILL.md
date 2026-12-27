---
name: obiekty-sylwetka-najpierw
description: "Test czarnej plamy: liczy obrys modelu z dwunastu stron, wybiera najlepszy obrót i wskazuje obiekty, które się mylą. Sięgnij, gdy zaczynasz nowy obiekt, zanim powstanie choć jeden detal, albo gdy z daleka wszystko wygląda tak samo."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: wycinek, uklad
  sprawdzony: 2026-12-27
---

# Najpierw sylwetka

## Problem

Detal widać z 30 metrów, a obiekt mija się przez 300. Przez większość czasu gracz widzi tylko plamę.

## Przepis

1. Zbuduj obiekt z dużych brył i policz `obroty(lista)` dla całego zestawu, nie dla jednego modelu.
2. Sprawdź `pary`: dwa najbardziej podobne obrysy mają się różnić o ponad 25% powierzchni.
3. Sprawdź `ksztalt`: pudło ma 1,0. Dobry punkt orientacyjny ma ponad 1,3.
4. Gdy najlepszy obrót daje poniżej 1,2, obrót nie pomoże. Dodaj dziurę, wieżę, wysięg albo złamany narożnik.
5. Ustaw obiekt w grze tak, żeby z drogi było widać obrót wybrany testem.
6. Dopiero teraz rób średnie formy i detal. Każdy detal, który nie zmienia plamy, może poczekać.

## Kod

`kod.mjs`: `maska(M,az)`, `roznica(A,B)`, `ksztalt(A)`, `obroty(Ms)`, `pary(maski)`. Liczy na procesorze, bez karty graficznej.

## Próba

Czy każdy obiekt da się poznać po samej czarnej plamie i nie pomylić z sąsiadem?

| Miara | same bryły (pudła) | gotowe modele bokiem | przepis | Warunek |
|---|--:|--:|--:|---|
| różnica najbardziej podobnej pary obrysów (%) | 2,2 | 33,4 | 43,3 | > 25 |
| bogactwo obrysu (pudło = 1) (×) | 1 | 1,2 | 1,4 | > 1,3 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-sylwetka-najpierw`. W dolnym rzędzie każdą plamę da się nazwać bez podpisu: brama, wieża, kopuła, minaret, złamana kolumna, mur, łuk.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Liczenie samych załamań krawędzi: gubi dziury, a to one robią bramę i łuk. Sama różnica między plamami: wybrała dla kolumny kąt, z którego jej nie widać.

## Odbiór

- [ ] Najbardziej podobna para różni się o ponad 25%.
- [ ] Średnie bogactwo obrysu przekracza 1,3.
- [ ] Ktoś, kto nie zna gry, nazywa obiekt po samej plamie.

## Granice

Test nie wie, co jest ładne. Wieża (1,18) i kopuła (1,08) mają prosty obrys, a i tak działają, bo są jedyne w swoim rodzaju.

## Źródło

Pomiar własny na ośmiu obiektach: różnica 2,2% → 43,3%, bogactwo 1,0 → 1,4 [Z]. „Najpierw sylwetka, dobra z każdej strony”: P. Zwikker, 80.lv [K]. Ocena dodatków jako czarnej plamy: img2threejs [K].
