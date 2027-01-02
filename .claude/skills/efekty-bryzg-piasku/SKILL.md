---
name: efekty-bryzg-piasku
description: "Bryzg ciężkiego piasku po uderzeniu: cienka, ukośna ściana, która rośnie, rwie się od góry i opada, a na niej te same ziarna. Sięgnij, gdy uderzenie w piasek wygląda jak mgła albo jak rozsypane confetti."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc
  sprawdzony: 2027-01-02
---

# Bryzg piasku

## Problem

Dzisiejsze uderzenie rzuca ziarna w przypadkowe strony i przykrywa je pyłem. Dwie sekundy później wisi jeszcze ponad połowa tej chmury, więc oko widzi dym, a nie ciężki piasek.

## Przepis

1. Każde ziarno startuje z innego miejsca dziury. Bliżej środka leci wcześniej i szybciej, przy brzegu później i wolniej. Dlatego wszystkie razem tworzą ścianę, a nie chmurę.
2. Kąt startu: 50° w środku, potem około 42°, przy brzegu 58°.
3. Dziura rośnie przez 0,8·√(R/g) sekundy. Tyle trwa dosypywanie ściany od dołu.
4. Ścianę rysuj siatką 24 × 14, w dwóch sztukach. Pierwsza to zawsze połowa dalsza od kamery, druga bliższa, więc nic nie trzeba sortować.
5. Ten sam piasek rozkłada się na coraz większej powierzchni (`gestosc`), więc ściana sama rzednie.
6. Palce: wzór przypięty do kierunku lotu i próg, który rośnie ku szczytowi i z czasem. Ściana rwie się od góry, a nie blednie cała naraz.
7. Prędkość startu zmieniaj z kierunkiem o ±26% (`nierowno`), trzema falami o różnej długości. Korona ma wtedy wyższe i niższe miejsca.
8. Dodaj 500 ziaren, które lecą po tym samym wzorze. To one dają ostrość.
9. Gdy uderza coś, co jedzie, podaj jego prędkość w `niesie`. Ściana będzie wyższa od przodu.
10. Kurz to osobna warstwa: `efekty-pyl-uderzenia`.

## Kod

const b = { ...DOMYSLNE, R: 9, vmax: naWysokosc(17), niesie: [vx, vz] }, u = wektory(b, [x, y, z], ziarno); // T: sekundy od uderzenia
rysuj(VS, FS, SIATKA, INST, u); // ściana, krycie z mnożeniem przez alfę
rysuj(ZIARNA_VS, ZIARNA_FS, [1, 1], ziarna(520, los, b), { ...u, uMig: 1 / 60 }); // ziarna, nieprzezroczyste

## Próba

Głowa czerwia spada na piasek 45 m od kamery. Jak sypnąć, żeby było widać ciężką, zwartą ścianę piasku, a nie rozsypane confetti?

| Miara | zwykła wersja | zwykła bez pyłu | losowe w stożku 35–60° | same ziarna według prawa krateru | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| wisi jeszcze 2,2 s po uderzeniu (% największej bryły) | 55,6 | 0 | 12,8 | 0,34 | 8,5 | < 10 |
| bryła widoczna mimo rozmycia wzroku (% kadru) | 26,2 | 2,4 | 1,5 | 1,4 | 13,8 | > 8 |
| sąsiednie ziarna lecą razem (%) | 85,9 | 85,9 | 77,2 | 93,1 | 93,1 | > 90 |
| odchyłka kąta ściany od pomiarów kraterów, 50° (°) | 36,5 | 36,5 | 5 | 13,8 | 13,8 | < 15 |
| średnio warstw na piksel | 2,6 | 0,036 | 0,02 | 0,02 | 0,32 |  |
| najwięcej warstw na piksel | 19 | 3 | 4 | 3 | 5 | < 12 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-bryzg-piasku`. Pierwszy kadr, dziś: jasna mgła szeroka na cały obraz i kilka grudek. Trzy następne, przepis: po 0,25 s niski pierścień piasku, po 0,5 s korona o nierównym brzegu i ciemnym wnętrzu, po 0,9 s wysoka ściana rwąca się u góry na smugi.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ziarna losowane w stożku 35–60°: kąt dobry, ale sąsiednie lecą w różne strony (77% zgodności) i z 45 metrów nie widać żadnej bryły. Same ziarna według przepisu, bez ściany: tor dobry, a bryła zajmuje 1,4% kadru zamiast 13,8%. Równa korona, bez zmian prędkości z kierunkiem: wyglądała jak wiadro.

## Odbiór

- [ ] Na stopklatce 0,5 s po uderzeniu widać jeden kształt, a nie chmurę kropek.
- [ ] Dwie sekundy po uderzeniu ze ściany zostają najwyżej pojedyncze smugi, a przy ziemi kurz.
- [ ] Góra ściany jest poszarpana, a dół gęsty.
- [ ] Ruch kamery dookoła nie zamienia kolejności przedniej i tylnej połowy.

## Granice

Kąty i kolejność startu znam ze streszczeń prac o kraterach, nie z pełnych tekstów. Ziemia pod bryzgiem jest płaska. Próba obejmuje jedną odległość, 45 metrów. Kamera musi stać na zewnątrz pierścienia. Kosztu na telefonie nikt nie zmierzył; ściana to 750 wierzchołków i średnio 0,3 warstwy na piksel.

## Źródło

[Z] zwykła wersja → zwykła bez pyłu → losowe w stożku → same ziarna → przepis: po 2,2 s wisi 56 → 0 → 13 → 0 → 9% największej bryły; bryła widoczna mimo rozmycia wzroku 26 → 2,4 → 1,5 → 1,4 → 14% kadru; zgodność ruchu sąsiadów 86 → 86 → 77 → 93 → 93%; odchyłka od kąta 50°: 37 → 37 → 5 → 14 → 14°; średnio warstw na piksel 2,6 → 0,04 → 0,02 → 0,02 → 0,32. [S] Kąty i prędkości wyrzutu z kraterów w piasku: streszczenia prac NASA i z arXiv.
