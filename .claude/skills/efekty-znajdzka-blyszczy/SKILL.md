---
name: efekty-znajdzka-blyszczy
description: "Kryształ bursztynu widoczny z 340 metrów w słońcu, pod słońce i w burzy: prawdziwa grubość bursztynu, ciemna podkładka i błysk biegnący po rzędzie. Sięgnij, gdy gracz mija znajdźki, bo ich nie widzi."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: rozgrywka, tresc
  sprawdzony: 2027-01-02
---

# Znajdźka, która błyszczy

## Problem

Dzisiejszy bursztyn jest bladożółty i świeci przez dodawanie światła. Na jasnym piasku rozpoznasz go dopiero ze 108 metrów, czyli niecałe dwie sekundy przed zebraniem.

## Przepis

1. Barwa z grubości: promień wchodzi w kryształ z 11 ścian, a im dłuższa droga w środku, tym ciemniejszy pomarańcz. Blade krawędzie zlewały się z piaskiem.
2. Pod spód daj miękką plamę w ciemnym bursztynie, z kryciem 0,8. Na piasku przyciemnia, w burzy rozjaśnia. Bliżej niż 35 m prawie znika.
3. Na ekranie kryształ nie jest mniejszy niż 14 pikseli aż do 380 m. Prawdziwą wielkość ma bliżej niż 112 m od kamery.
4. Błysk przebiega po rzędzie sztuka po sztuce co 1,6 s, w stronę jazdy. Pokazuje, że to rząd i dokąd prowadzi.
5. Gwiazdka błysku ma być cienka. Gruba, biała zasłaniała bursztyn.
6. W środku jedno stare pęknięcie, które przesuwa się inaczej niż ściany. To ono mówi „kamień”, a nie „lampka”.

## Kod

rysuj(VS, FS, [1, 1], rzad(los, { p: [x, 1.8, z], k: [0, 0, 1], n: 6, co: 12 })); // n sztuk co 12 m wzdłuż k
const jasno = blysk(t, nr); // 0…1, ten sam błysk dla dźwięku i mapy drogi

## Próba

Jak sprawić, żeby znajdźkę było widać z daleka w słońcu, pod słońce i w burzy?

| Miara | zwykła wersja | słup światła | zwykły kryształ, nie mniejszy niż 14 px | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| z tylu metrów widać, że to bursztyn (80 % spojrzeń) (m) | 108 | 130 | 124 | 340 | > 180 |
| rozpoznany w spojrzeniach, średnio z 60–340 m (%) | 72,8 | 79,9 | 88 | 98,5 | > 80 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-znajdzka-blyszczy`. Siedem bursztynów w rzędzie w dzień, pod słońce i wieczorem. Najdalsze są wciąż wyraźnymi, ciemnopomarańczowymi punktami, najbliższe mają ściany i pęknięcie w środku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Słup światła nad znajdźką: tylko 22 m więcej i zasłania drogę. Samo powiększenie do 14 pikseli: 124 m, bo blada barwa dalej ginie. Jasna poświata: z bliska brudna, na piasku niewidoczna.

## Odbiór

- [ ] Na zrzucie z telefonu w południe wskażesz najdalszą sztukę.
- [ ] Nic innego w kadrze nie ma tej barwy.
- [ ] Błysk biegnie w stronę jazdy.

## Granice

Widoczność policzył model oka patrzącego 4° obok, a nie ludzie. Kryształ nie rzuca cienia ani światła na piasek. Cztery promienie na piksel: przy kilkunastu sztukach naraz zmierz koszt. Barwa jest zajęta: patrz `interfejs-jedno-znaczenie-koloru`.

## Źródło

[Z] dziś → słup światła → większy kryształ → przepis, prawdziwe kadry z gry z sześciu odległości: rozpoznany jako bursztyn ze 108 → 130 → 124 → 340 m; średnio z 60–340 m 73 → 80 → 88 → 98% spojrzeń. [K] Grubość daje barwę, światło przechodzi na wylot, pęknięcia w środku: rng-vfx (MRRengi, MIT); znajdźka ma odstawać od otoczenia: Josh Bycer, gamedeveloper.com.
