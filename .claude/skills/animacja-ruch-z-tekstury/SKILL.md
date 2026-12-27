---
name: animacja-ruch-z-tekstury
description: Nagrana symulacja tkaniny zapisana jako kilkanaście kształtów i ich głośność w czasie, 12 KB zamiast 263, odczytywana w shaderze. Sięgnij, gdy ruchu nie da się policzyć na żywo, a pełne nagranie nie mieści się w pliku gry.
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-27
---

# Ruch z tekstury

## Problem

Cztery sekundy proporca z 208 punktów to 263 KB w liczbach i 67 KB w ośmiu bitach. Gra ma być jednym plikiem, a takich nagrań potrzeba kilku.

## Przepis

1. Nagraj symulację po rozbiegu 4 s i zszyj ją w pętlę: `animacja-petla-bez-szwu`.
2. `zapisz(dane, n, klatki, { blad, rzad })` szuka najmniejszej liczby kształtów, które razem dają nagranie z błędem poniżej `blad`. Średni kształt zapisuje osobno.
3. Dopuszczalny błąd bierz z odległości: 30 mm to jeden piksel z 20 metrów. Dla 1,5 cm plik rośnie do 23 KB, dla 6 cm maleje do 6 KB.
4. Każdy kształt dostaje krok nie drobniejszy, niż widać, a w pliku stoją różnice między rzędami siatki. Wtedy dobrze się pakuje.
5. Wierzchołek składa się w shaderze: `zNagrania(numer, faza)`. Przy wielu kopiach policz `wagi(faza)` raz na klatkę i użyj `zKopii`, wtedy czyta 28 razy zamiast 136.
6. Każdej kopii daj inną fazę, a normalne licz z sąsiednich punktów, nie z drugiego nagrania.

## Kod

const plik = zapisz(petla, 208 * 3, 120, { rzad: 8 }); const n = new Nagranie(plik); const { tKsz, tGlo } = n.tekstury();

## Próba

Jak zapisać nagrany ruch tkaniny, żeby zmieścił się w pliku i dał się odczytać na karcie?

| Miara | pełny kształt na każdą klatkę | osiem bitów we wspólnym pudełku | przepis: kilkanaście kształtów i ich głośność | Warunek |
|---|--:|--:|--:|---|
| waga w pliku po kompresji (KB) | 263 | 66,7 | 12,4 | < 20 |
| błąd położenia (95. percentyl; 30 mm to piksel z 20 m) (mm) | 0 | 6,1 | 27 | < 30 |
| błąd kierunku powierzchni, czyli światła na fałdach (°) | 0,0000015 | 1,5 | 7,3 | < 8 |
| drżenie: obcy ruch wobec własnego (%) | 0 | 6,4 | 21,5 | < 30 |
| karta i kod różnią się najwyżej o (mm) | null | null | 0,0007 | < 1 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-ruch-z-tekstury`.

## Odrzucone

Osobny kształt na każdą klatkę, jak w kursach z Blenderem: 21 razy cięższy. Osiem bitów we wspólnym pudełku: dokładniejszy, niż widać, i pięć razy cięższy. Piętnaście klatek na sekundę zamiast trzydziestu: przy szybkim trzepotaniu błąd rośnie do 9 cm.

## Odbiór

- [ ] Z odległości, z której tkanina jest oglądana, błąd mieści się w pikselu.
- [ ] Światło na fałdach nie migocze.
- [ ] Pętla przechodzi próbę szwu.

## Granice

Dobre dla tkanin i drgań, słabe dla obrotów: przewracającą się wieżę zapisuj jako obroty brył (`fizyka-rozpad-z-podporami`). Nagranie nie reaguje na gracza. Sprawdzono jeden proporzec i jeden wiatr.

## Źródło

[Z] 263 → 66,7 → 12,4 KB po kompresji, błąd 0 → 6 → 27 mm, kierunek powierzchni 0 → 1,5 → 7,3°, 27 kształtów, karta i kod zgodne do 0,001 mm. [S] ta sama metoda rozkładu na kształty w ubraniach zawodników Madden NFL 21 (EA SEED) i w odtwarzaniu tekstur z GPU Gems 3, rozdział 15. [K] nagranie jako kształt na klatkę: Codrops, 2025.
