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

Sam wielki grzbiet jest z 250–600 m gładszy niż dzisiejsza pustynia: 1,3% kontrastu rysunku wobec 2,2%. Nie widać też jego wielkości, bo nie ma na nim niczego mniejszego.

## Przepis

1. Trzy wielkości: wielki grzbiet szeroki na ponad kilometr, średnia wydma 118 m, mała 19 m.
2. Wszystkie mniejsze wydmy ustawia jeden wiatr. Zsypy patrzą w tę samą stronę i oko od razu czyta piasek, a nie skałę.
3. Ich granie niech wiją się mało, o niecałą ćwierć szerokości wydmy. Przy mocniejszych zakolach zsypy zaczynają patrzeć na boki.
4. Na zsyp wielkiej wydmy nic nie wchodzi. Tam piasek się osypuje, więc jest gładko.
5. Zostaw gładką też samą grań wielkiej wydmy. Bez tego na horyzoncie rosną zęby.
6. Małe wydmy połóż tylko na stokach średnich od strony wiatru.
7. Wysokość średnich od 4 do 13 m, małych od 0,6 do 1,9 m. Na pasie jazdy ani jednych, ani drugich.

## Kod

const wielka = (x, s) => fale.wysokosc(x - srodekTrasy(s), s);
const h = grunt(x, s) + wielka(x, s) + drobne(x, s, wielka, wolno(x, s)); // wolno: 0 na pasie jazdy, 1 od 60 m za nim

## Próba

Czy na każdej odległości, od drogi po horyzont, jest coś do oglądania?

| Miara | zwykła wersja | same wielkie | wielkie i szum | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| kontrast rysunku w najsłabszym paśmie odległości (%) | 1,8 | 1,3 | 3,3 | 3,2 | > 3 |
| zsypy zwrócone w tę samą stronę (0–1) | null | null | 0,0038 | 0,71 | > 0,7 |
| 250–600 m (%) | 2,2 | 1,3 | 11 | 11,1 |  |
| 600–1200 m (%) | 2,4 | 3,3 | 9,1 | 6,8 |  |
| 1200–2400 m (%) | 3,9 | 5,3 | 8,3 | 8 |  |
| dalej (%) | 1,8 | 2,2 | 3,3 | 3,2 |  |
| granica światła i cienia za pasem jazdy (px) | 238 | 1043 | 3979 | 3553 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-trzy-skale-wydm`. Dwa miejsca trasy w trzech wersjach. Dziś prawie gładko. Same wielkie wydmy: ładna bryła, ale jak ulepiona z plasteliny. Przepis: na zboczach widać rzędy małych zsypów, wszystkie ciemne z tej samej strony, a grań pozostaje czysta.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wielkie wydmy z szumem: kontrast nawet odrobinę wyższy (3,3 wobec 3,2%), ale zbocza robią się grudowate jak skała, bo nierówności nie mają wspólnego kierunku (0,00). Mniejsze wydmy także na grani: kolumny piasku sterczące na tle nieba. Granie wijące się o trzecią część szerokości: zgodność zsypów spada do 0,68.

## Odbiór

- [ ] Zakryj wielką wydmę na zrzucie: na samym zboczu nadal widać, z której strony wieje.
- [ ] Linia nieba wielkiej wydmy jest gładka.
- [ ] Na pasie jazdy nic się nie zmieniło.
- [ ] Z 300 m i z 2 km widać inne wielkości wydm.

## Granice

To wzorzec do liczenia na zapas; w grze to samo robi kafel z `teren-normalne-z-wysokosci`, a tam mniejsze wydmy nie wchodzą na stoki stromsze niż 24°, bo na obrazie z gry robiły paski. Kontrast liczony jest poza pasem jazdy. Próg 3% to około dwa razy tyle, ile oko potrzebuje, żeby cokolwiek dostrzec, a nie miara urody.

## Źródło

[Z] kontrast w najsłabszym paśmie odległości (dziś → same wielkie → z szumem → przepis) 1,8 → 1,3 → 3,3 → 3,2%; zgodność kierunku zsypów, szum → przepis, 0,00 → 0,71; granica światła i cienia 238 → 1043 → 3979 → 3553 px. [K] Drobny rysunek dobierany osobno do strony nawietrznej i zawietrznej: webgl-dunes, Oleksandr i Dmytro Popov, MIT.
