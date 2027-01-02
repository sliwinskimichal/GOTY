---
name: efekty-ogien
description: "Ogień z własnej symulacji zamkniętej w pliku 49 KB: pętla 32 klatek z temperaturą i drogą gazu w każdym pikselu. Sięgnij, gdy płomień wygląda jak falująca chorągiewka, skacze między klatkami albo znika w pełnym słońcu."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc
  sprawdzony: 2027-01-02
---

# Ogień z prawdziwego ruchu gazu

## Problem

Płomień z przesuwanego szumu płynie w górę z pomyłką 36%. W słońcu prawie nie różni się barwą od piasku, bo jest dodawany do tła.

## Przepis

1. Wypiecz ogień raz: `node piec.mjs 7 ogien.webp` liczy gaz na siatce 48 × 80 × 48. Boki i góra są otwarte, podłoga szczelna.
2. Sprawdź symulację prawem fizycznym, zanim użyjesz obrazu. Prędkość na osi ma rosnąć z wysokością jak pierwiastek, a potem stać.
3. W pliku trzymaj ilość żaru, temperaturę i drogę gazu do następnej klatki. Dwie sąsiednie klatki suną ku sobie po tej drodze i spotykają się w połowie.
4. Barwę licz z temperatury dopiero w shaderze. Ogień można wtedy przygasić: cofa się od czubka i od chłodnych miejsc.
5. Mieszaj z kryciem, nie przez dodawanie. Na jasnym piasku dodane światło ginie.
6. Tempo skaluj pierwiastkiem ze średnicy. Ogień o średnicy 4 m oddycha dwa razy wolniej niż ten o średnicy 1 m.
7. Złóż ognisko z trzech kart: duża w środku, dwie mniejsze i szybsze przy brzegu, każda w innej chwili pętli, część z nich odbita.

## Kod

const tek = rozpakuj({ px, w, h }); // bajty ogien.webp → tekstura RGBA8 512 × 512
rysuj(VS, FS, SIATKA, plomienie(los, { p: [x, y, z], D: 1.5, sila: 1, wiatr: [wx, wz] })); // tOg = tek

## Próba

Jak zrobić ogień, który porusza się jak prawdziwy, nie skacze między klatkami i widać go w pełnym słońcu?

| Miara | zwykła wersja | płomień z latarni | te same klatki bez mapy ruchu | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| języki płyną w górę inaczej niż w prawdziwym ogniu (pomyłka prędkości, średnio z pięciu wysokości) (%) | 36 | 52,7 | 100 | 2 | < 15 |
| szarpanie: nierówność zmian między kolejnymi klatkami ekranu (%) | 19,5 | 22 | 155 | 15,9 | < 20 |
| barwa płomienia odróżnia się od piasku i nieba w słońcu (OKLab × 100) | 4,2 | 11,3 | 4,8 | 9,5 | > 8 |
| obraz różni się od prawdziwego ognia (%) | null | null | 22,9 | 8,1 |  |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-ogien`. Ogień szerokości 1,5 m na kamiennym bloku, górny rząd w dzień, dolny wieczorem, trzy chwile co 0,14 s. Języki rwą się i odrywają, w słońcu są wyraźnie pomarańczowe, a nie białe.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Kształt ze wzoru i dwa przesuwane szumy: to chorągiewka. Płomień z `obiekty-latarnie-i-ogien`: dobry do latarni w oddali, ma nawet mocniejszą barwę (11,3), ale języki płyną z pomyłką 53%. Te same klatki bez mapy ruchu: obraz skacze.

## Odbiór

- [ ] W południe płomień odróżnia się od piasku.
- [ ] Na nagraniu zwolnionym czterokrotnie języki płyną, a nie przeskakują.
- [ ] Duży ogień porusza się wolniej niż mały.

## Granice

Jedna pętla 1,75 s, więc z bliska po kilku sekundach widać powtórkę. Karta jest płaska: z góry jej nie pokazuj. Iskry to `efekty-iskry-i-okruchy`, a światło na otoczeniu to `blask` i `migot` z `obiekty-latarnie-i-ogien`. Sześć odczytów tekstury na piksel, koszt na telefonie nieznany.

## Źródło

[Z] szum → płomień z latarni → klatki bez mapy ruchu → przepis: pomyłka prędkości języków 36 → 53 → 100 → 2%; szarpanie 20 → 22 → 155 → 16% (sama symulacja 25%); odległość barwy od piasku i nieba 4,2 → 11,3 → 4,8 → 9,5; różnica od prawdziwego ognia bez mapy ruchu 23%, z nią 8%. [Z] Oddech 1,4 raza na sekundę dla 1 m. [S] Wzrost prędkości jak pierwiastek z wysokości: NBSIR 79-1910, tylko z opisu w wyszukiwarce. [K] Ogień z temperatury i z kryciem: rng-vfx (MRRengi, MIT).
