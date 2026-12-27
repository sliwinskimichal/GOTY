---
name: obiekty-zestaw-klockow
description: Kilkanaście modułów na siatce pół metra (ściana, portal, gzyms, słup, belka, schody, blanki), z których powstaje dowolna budowla. Sięgnij, gdy w grze ma stać więcej niż jedna budowla albo gdy każda nowa ściana wymaga osobnego modelu.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Zestaw klocków

## Problem

Osobny model na każdą budowlę kosztuje osiem razy więcej danych, a miasto i tak wygląda jak zbiór przypadkowych rzeczy.

## Przepis

1. Ustal trzy liczby i nie zmieniaj ich: przęsło 4 m, kondygnacja 6 m, mur 1,5 m. Wszystko inne to ich podział co 0,5 m.
2. Zrób najpierw całą budowlę z szarych pudeł w grze i sprawdź kadr. Dopiero potem rysuj moduły.
3. Każdy moduł składaj z bloków z fazką 3–6 cm. Fazka łapie światło i jest tańsza niż mapa normalnych.
4. Potrzebne minimum: `sciana`, `sciana_waska`, `portal`, `naroze`, `slup`, `belka`, `gzyms`, `stopa`, `blanki`, `schody`.
5. Plan budowli to lista: moduł, miejsce, ćwierćobroty. Rysuj jednym wywołaniem na moduł, z powielaniem.
6. Zniszczenia rób drugim zestawem modułów, a nie uszkadzaniem każdej budowli z osobna.

## Kod

`kod.mjs`: klasa `Zbior` (`blok`, `osiem`, `ostroluk`, `walec`, `dodaj`, `gotowe` z cieniem w fugach), `MODULY`, `zloz(plan)`. Przykłady planów: `plany.mjs`.

## Próba

Czy z kilkunastu modułów da się złożyć różne budowle bez szpar, tanio i w paru wywołaniach?

| Miara | każda budowla osobną siatką | przepis | Warunek |
|---|--:|--:|---|
| geometria na trzy budowle (KB) | 1179 | 144 | < 260 |
| wywołania rysowania | 3 | 10 | < 14 |
| szpary między modułami | 0 | 0 | < 1 |
| trójkątów w scenie | 36 040 | 36 040 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-zestaw-klockow`. Brama, portyk i wieża mają wspólny język, choć żadna nie powtarza drugiej.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Każda budowla osobną siatką: trzy wywołania zamiast dziesięciu, ale 1179 KB zamiast 144 KB.

## Odbiór

- [ ] Sąsiednie moduły stykają się bez szpar na każdej kondygnacji.
- [ ] Nowa budowla powstaje z samego planu, bez nowej geometrii.
- [ ] Moduł widziany dziesięć razy w kadrze nie zdradza powtórki (patrz `powielanie-bez-kopii`).

## Granice

Rzeźby, łuki skalne i wraki robi się osobno. Klocki są dla rąk ludzkich, nie dla natury.

## Źródło

Pomiar własny: 1179 → 144 KB, 0 szpar, 10 wywołań [Z]. Siatka modułów i zniszczone warianty: „Building a desert scene with modular kit”, 80.lv [K]. Sprawdzanie klocków w silniku zaraz po szkicu: A. Sychov, 80.lv [K].
