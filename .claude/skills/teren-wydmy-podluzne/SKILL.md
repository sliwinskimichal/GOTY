---
name: teren-wydmy-podluzne
description: Długie grzbiety wydm po bokach drogi zapisane jako cztery liczby co 8 m trasy, z zsypem po wklęsłej stronie zakola i stokiem nigdzie nie stromszym, niż piasek może. Sięgnij, gdy trasa biegnie przez pustkę, gdy cel ginie na równym horyzoncie albo gdy wydmy wyglądają jak nienaturalne ściany.
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad
  sprawdzony: 2026-12-28
---

# Wydmy podłużne

## Problem

Dziś po bokach trasy jest płasko, więc w większości miejsc horyzont nad celem nie różni się od reszty. A gdy już postawi się grzbiety, łatwo zrobić z piasku ścianę: przekrój ma poprawne 33°, lecz grań jednocześnie wznosi się i skręca, więc prawdziwy stok ma 60 albo 80°.

## Przepis

1. Każdy grzbiet to cztery liczby co 8 m trasy: gdzie leży grań, jak jest wysoka, jak stromy ma lewy i prawy bok.
2. Odległość licz od osi trasy, a nie od zera mapy. Grzbiety skręcają wtedy razem z drogą.
3. Zostaw wolny pas jazdy i narastaj dopiero za nim. Tor i fizyka się nie zmieniają.
4. Po trzy grzbiety z każdej strony: około 60 m wysokości przy 220 m od drogi, 115 m przy 630 m i 165 m przy 1300 m.
5. Grań się wije, a stromy bok leży zawsze po wklęsłej stronie zakola. Grzbietom po stronie słońca daj stromy bok od drogi: jedna ściana korytarza jest ciemna, druga jasna.
6. Na koniec wywołaj `osun`. Metoda ogranicza, jak szybko grań się wznosi i jak szybko zmienia się kąt boku, a potem dobiera przekrój tak, żeby cały stok, a nie sam przekrój, miał zaplanowany kąt.
7. Tabelę wyślij do karty jako teksturę 2112 × 6. Czytaj ją gładką krzywą przez trzy wiersze, a nie linią prostą między dwoma, bo inaczej co 8 m na stoku widać pasek.

## Kod

const g = new Grzbiety(LISTA, { slonce: 1 });          // 1: słońce z prawej; osun wywołuje się samo
const h = ziemia + wejscie * g.wysokosc(x - srodekTrasy(s), s); // wejscie: 0 na pasie jazdy, 1 za nim
// GLSL: vec2 q = grzbiety(tGrz, u, s, -1024., 8.); q.x wysokość, q.y nachylenie w poprzek

## Próba

Czy wydmy po bokach prowadzą wzrok do celu i mają widoczną bryłę?

| Miara | zwykła wersja | proste wały | wydmy w poprzek | przepis bez zsuwania | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| cel stoi we wcięciu horyzontu głębokim na (°) | 0,87 | 3,2 | 2,6 | 2,7 | 2,7 | > 2,5 |
| miejsca trasy, w których boki stoją wyżej niż cel o ponad 1° (%) | 41,7 | 91,7 | 91,7 | 83,3 | 83,3 | > 80 |
| granica światła i cienia na wydmach (px) | 497 | 677 | 930 | 880 | 743 | > 450 |
| ziemia w cieniu (%) | 16,5 | 42,4 | 34,2 | 34,3 | 34,6 | > 25 |
| rozpiętość jasności ziemi (0–255) | 24,4 | 64,1 | 62 | 53,4 | 54,7 | > 50 |
| wydmy stromsze, niż piasek może (%) | 0,012 | 3 | 8,9 | 26,8 | 2,4 | < 3 |
| czas jednego punktu (ns) | 113 | 256 | 656 | 248 | 227 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-wydmy-podluzne`. U góry akt II, na dole akt III, po lewej dziś, po prawej przepis, z tych samych kamer gry. Dziś horyzont jest niemal poziomą kreską. W przepisie z lewej wyrasta jasna ściana, na dole z ciemną niecką, z prawej stoi ciemna, a między nimi zostaje wolny przesmyk w stronę celu. Pas, po którym się jedzie, jest identyczny.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ten sam przepis bez zsuwania: 27% powierzchni wydm stoi stromiej niż 34,5°, a wszystkie inne miary ma równie dobre, więc bez osobnego pomiaru nic tego nie wykrywa. Proste wały: wcięcie nad celem nawet głębsze, ale wyglądają jak nasyp kolejowy. Zwykłe wydmy w poprzek: prowadzą wzrok równie dobrze, lecz kosztują około dwa razy więcej i nie da się ustawić ręcznie pojedynczej grani.

## Odbiór

- [ ] W co najmniej ośmiu z dziesięciu miejsc trasy boki stoją wyżej niż cel.
- [ ] Mniej niż 3% powierzchni wydm jest stromsze niż 34,5°, liczone z wysokości, a nie z przekroju.
- [ ] Na stoku nie widać poprzecznych pasków co 8 m.
- [ ] Wysokość na pasie jazdy jest co do milimetra taka jak przed zmianą, a boty przejeżdżają tak samo.

## Granice

Pomiar obalił moje założenie: do celu prowadzi wolny pas między wydmami, a nie ich kierunek, bo wydmy poprzeczne dają prawie to samo wcięcie. W dwóch z dwunastu miejsc wcięcia nadal nie ma. Grzbiety stoją w miejscu wież i ruin, więc przed budowaniem trzeba sprawdzić, co zasłonią. Tabela ma 200 KB przy sześciu grzbietach.

## Źródło

[Z] wcięcie horyzontu nad celem (dziś → proste wały → w poprzek → bez zsuwania → przepis) 0,9 → 3,2 → 2,7 → 2,7 → 2,7°; ziemia w cieniu 16 → 42 → 34 → 34 → 35%; granica światła i cienia 497 → 677 → 930 → 880 → 742 px; wydmy stromsze niż 34,5° 0 → 3,0 → 8,9 → 26,8 → 2,4%. Skok światła na wierszu tabeli: linia prosta 14%, krzywa 0,1% (w 5% najgorszych miejsc). [S] Wydmy podłużne biegną wzdłuż wypadkowego wiatru i mają dwa stoki zsypowe, do 300 m wysokości.
