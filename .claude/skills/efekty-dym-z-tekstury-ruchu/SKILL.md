---
name: efekty-dym-z-tekstury-ruchu
description: "Wielki kłąb kurzu albo dymu, który naprawdę się przewraca i ma bryłę: 16 klatek z prawdziwej symulacji, światło z pięciu stron i mapa drogi między klatkami. Sięgnij, gdy chmura po zawaleniu jest płaską mgłą albo gdy film z dymem skacze."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, uroda
  sprawdzony: 2027-01-02
---

# Dym z prawdziwej symulacji

## Problem

Kłęby z szumu nie ruszają się w środku. Mogą tylko rosnąć i blednąć, więc wielka chmura wygląda jak mgła. Film z dymem rusza się dobrze, ale przy kilkunastu klatkach skacze, a przy stu waży za dużo.

## Przepis

1. Dym policz raz, poza grą: `node piec.mjs 7 dym.webp`. Powietrze na siatce 64³ niesie 400 tysięcy drobin, trwa to około 25 sekund.
2. Gra dostaje jeden szary obraz, 86 KB. Po wczytaniu `rozpakuj` robi z niego dwie tekstury 512 × 512.
3. W każdej klatce są: światło z prawej, lewej, góry, przodu i tyłu, ilość pyłu oraz droga, którą każdy kawałek dymu przebędzie do następnej klatki.
4. Między klatkami przesuń obie wzdłuż drogi i dopiero wtedy je zmieszaj. Kawałki dymu jadą, zamiast się przenikać.
5. Pierwsze klatki leżą gęściej w czasie (`klatka`), bo na początku wszystko dzieje się szybko.
6. Każda klatka pokazuje tylko kwadrat, w którym akurat jest dym. Mały początek jest wtedy tak samo ostry jak duży koniec.
7. Chmurę złóż z 16 kłębów tego samego wypieku. Różni je lustro, przechył, wielkość i opóźnienie. Rysuj od najdalszego.
8. Gaś przez ubywanie pyłu, a nie przez krycie. Cienkie miejsca giną pierwsze.
9. Pod chmurą narysuj miękki cień (`CIEN_VS`), a przy ziemi dodaj kurz z `efekty-pyl-uderzenia`. Bez nich chmura wisi.

## Kod

const w = rozpakuj(piksele, szerokosc), t = tekstury(w), k = kleby(los, { ile: 16, R: 8, p: [x, y, z] }); // piksele RGBA z canvasu
rysuj(CIEN_VS, CIEN_FS, [1, 1], k, t.u); rysuj(VS, FS(w.n), [1, 1], k, t.u, t.tek); // T: sekundy od zawalenia

## Próba

Dym i kurz mają się kłębić jak prawdziwe. W grze nie ma czasu liczyć powietrza, a film z dymem waży za dużo. Ile klatek wystarczy i co zrobić między nimi?

| Miara | zwykła wersja | te same klatki, przenikanie | 31 klatek, przenikanie | 11 klatek z mapą drogi | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| obraz różni się od prawdziwego dymu (% widoczności dymu, średnio w całym życiu) | 29 | 20,2 | 12,8 | 19,9 | 14,3 | < 16 |
| skoki: zmiana między chwilami inna niż prawdziwa (%) | 107 | 28 | 15,6 | 10,4 | 9,9 | < 12 |
| najmniejsza ostrość między klatkami (% prawdziwej) | 90 | 87,9 | 86,6 | 87,7 | 83,7 | > 80 |
| pamięć tekstur (KB) | 2016 | 2016 | 2976 | 1408 | 2048 |  |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-dym-z-tekstury-ruchu`. Pod słońce, dziś: płaska mgła na całą szerokość. Przepis po 0,35, 1,2 i 3 s: chmura z wyraźnymi bryłami, ciemna od naszej strony, coraz większa i coraz bardziej miękka. Ze słońcem zza kamery dziś mgła, a przepis ma jasne kłęby z cieniami w zagłębieniach.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Klatki zmieniane bez mieszania: skaczą. Zwykłe przenikanie tej samej wielkości: skoki trzy razy większe. 31 klatek z przenikaniem: obraz równie wierny, ale pół raza więcej pamięci i nadal 1,6 raza większe skoki. 11 klatek z mapą drogi: za rzadko, kształty zdążą się zmienić.

## Odbiór

- [ ] Na nagraniu w zwolnionym tempie nie widać, kiedy zmienia się klatka.
- [ ] Ta sama chmura pod słońce ma ciemny środek i jasne brzegi, a ze słońcem za plecami jest jasna.
- [ ] Chmura dotyka ziemi i rzuca cień.
- [ ] Dwa sąsiednie kłęby nie wyglądają jak kopie.

## Granice

Jeden wypiek, widok z boku. Z góry i z bliska (poniżej 15 m) widać, że to płaskie karty. Kłąb czyta tekstury osiem razy na piksel, cztery razy więcej niż kłąb z `efekty-czastki-oswietlone`, więc zostaw go dla największych chmur. Kosztu na telefonie nikt nie zmierzył. Symulacja nie zna ziemi, dlatego dół chmury trzeba przykryć kurzem.

## Źródło

[Z] klatki po kolei (21) → przenikanie (21) → przenikanie (31) → 11 z mapą drogi → przepis (16, z pliku po kompresji): obraz różni się od 61 klatek prawdziwej symulacji o 29 → 20 → 13 → 20 → 14%; skoki inne niż prawdziwe 107 → 28 → 16 → 10 → 10%; ostrość między klatkami 90 → 88 → 87 → 88 → 84%; pamięć 2,0 → 2,0 → 2,9 → 1,4 → 2,0 MB. [K] Mieszanie klatek z mapą ruchu w Star Citizen: 80.lv. [S] Światło z sześciu stron: Unity.
