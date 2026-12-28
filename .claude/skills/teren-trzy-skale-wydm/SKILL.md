---
name: teren-trzy-skale-wydm
description: Średnie i małe wydmy na łagodnych stokach wielkich, tak że na każdej odległości jest co oglądać. Sięgnij, gdy wielkie wydmy wyglądają jak gładkie bryły z plasteliny, gdy daleki plan jest pusty albo gdy szum na zboczach robi z piasku skałę.
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad, uroda
  sprawdzony: 2026-12-28
---

# Trzy skale wydm

## Problem

Sam wielki grzbiet jest z 250–600 m gładszy niż dzisiejsza pustynia: 1,5% kontrastu rysunku wobec 2,2%. Nie widać też jego wielkości, bo nie ma na nim niczego mniejszego.

## Przepis

1. Trzy wielkości: grzbiet około 700 m, średnia wydma 118 m, mała 19 m. Każda około sześć razy mniejsza od poprzedniej.
2. Wszystkie mniejsze wydmy ustawia jeden wiatr. Zsypy patrzą w tę samą stronę i oko od razu czyta piasek, a nie skałę.
3. Na zsyp wielkiej wydmy nic nie wchodzi. Tam piasek się osypuje, więc jest gładko.
4. Zostaw gładką też samą grań wielkiej wydmy. Bez tego na horyzoncie rosną zęby.
5. Małe wydmy połóż tylko na stokach średnich od strony wiatru.
6. Wysokość średnich od 4 do 13 m, małych od 0,6 do 1,9 m. Na pasie jazdy ani jednych, ani drugich.
7. Policz raz i zapisz do siatki. W trakcie jazdy to za drogo.

## Kod

const wielka = (x, s) => korytarz.wysokosc(x - srodekTrasy(s), s);
const h = grunt(x, s) + wielka(x, s) + drobne(x, s, wielka, wolno(x, s)); // wolno: 0 na pasie jazdy, 1 od 60 m za nim

## Próba

Czy na każdej odległości, od drogi po horyzont, jest coś do oglądania?

| Miara | zwykła wersja | same wielkie | wielkie i szum | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| kontrast rysunku w najsłabszym paśmie odległości (%) | 1,8 | 1,5 | 3,4 | 3,2 | > 3 |
| zsypy zwrócone w tę samą stronę (0–1) | null | null | 0,0038 | 0,72 | > 0,7 |
| 250–600 m (%) | 2,2 | 1,5 | 6 | 5,6 |  |
| 600–1200 m (%) | 2,4 | 3,2 | 6,7 | 4,8 |  |
| 1200–2400 m (%) | 3,9 | 3,5 | 4,4 | 3,5 |  |
| dalej (%) | 1,8 | 3,1 | 3,4 | 3,2 |  |
| granica światła i cienia za pasem jazdy (px) | 238 | 585 | 1880 | 1355 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-trzy-skale-wydm`. Dwa miejsca trasy w trzech wersjach. Dziś prawie gładko. Same wielkie wydmy: ładna bryła, ale jak ulepiona z plasteliny. Przepis: na łagodnym zboczu widać rzędy małych zsypów, wszystkie ciemne z tej samej strony, a grań i stromy bok pozostają czyste.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wielkie wydmy z szumem: kontrast nawet odrobinę wyższy (3,4 wobec 3,2%), ale zbocza robią się grudowate jak skała, bo nierówności nie mają wspólnego kierunku. Mniejsze wydmy także na grani: kolumny piasku sterczące na tle nieba.

## Odbiór

- [ ] Zakryj wielką wydmę na zrzucie: na samym zboczu nadal widać, z której strony wieje.
- [ ] Linia nieba wielkiej wydmy jest gładka.
- [ ] Na pasie jazdy nic się nie zmieniło.
- [ ] Z 300 m i z 2 km widać inne wielkości wydm.

## Granice

Kontrast liczony jest poza pasem jazdy; sam pas ma własny rysunek z działu piasku. Próg 3% to około dwa razy tyle, ile oko potrzebuje, żeby cokolwiek dostrzec, a nie miara urody. Małe wydmy wymagają siatki co najwyżej 4 m, inaczej trzeba je dać w mapie nachyleń.

## Źródło

[Z] kontrast w najsłabszym paśmie odległości (dziś → same wielkie → z szumem → przepis) 1,8 → 1,5 → 3,4 → 3,2%; zgodność kierunku zsypów, szum → przepis, 0,00 → 0,72; granica światła i cienia 238 → 585 → 1880 → 1355 px. [K] Drobny rysunek dobierany osobno do strony nawietrznej i zawietrznej: webgl-dunes, Oleksandr i Dmytro Popov, MIT.
