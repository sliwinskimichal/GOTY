---
name: obiekty-mapa-cienia-i-normalnych
description: Przepisuje fałdy, rysy i zacienienie z ciężkiego modelu do jednej mapy, a lekka siatka wygląda jak ciężka. Sięgnij, gdy skan lub rzeźba po odchudzeniu robi się gładka jak mydło albo gdy wersje bliska i daleka różnie łapią światło.
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Mapa cienia i normalnych

## Problem

Odchudzona siatka gubi fałdy, a normalna zależna od siatki zmienia światło przy każdej wymianie modelu.

## Przepis

1. Odchudź sklejoną siatkę do docelowej liczby trójkątów.
2. Podziel ją na płaty patrzące w jedną stronę (do 62° od osi). Rzut płata nie może nachodzić sam na siebie.
3. Obróć każdy płat do najmniejszego prostokąta i upakuj jak wycinanki. Dobry wynik to 60–70% zapełnienia i poniżej 150 płatów.
4. Twarzy daj więcej pikseli (waga 1,3–1,6), spodowi cokołu mniej (0,4).
5. Z każdego piksela puść promień wzdłuż normalnej do ciężkiego modelu. Trafiony punkt oddaje normalną, zacienienie i wypukłość.
6. Zapisz normalną w stałym układzie płata. Obrót płata to cztery bajty w wierzchołku, a normalne siatki przestają być potrzebne.
7. Rozlej kolor 10 pikseli poza płaty, bo mipmapy wciągną tło.
8. Mapa 1024 jako WebP z jakością 82 waży 100–170 KB.

## Kod

`kod.mjs`: `rozloz(M,{R,waga})` → `{P,T,U,E,platow}`, `wypal(M,zrodlo)`, źródła `zeSkanu(S)` i `zPola(f)`, GLSL `PLAT`: `zPlata(mapa,uv,e,obrót)`.

## Próba

Czy pięć tysięcy trójkątów z własną mapą wygląda jak dwadzieścia jeden tysięcy ze skanu?

| Miara | sama lekka siatka | lekka ze starą mapą | przepis | Warunek |
|---|--:|--:|--:|---|
| różnica obrazu od skanu w trzech światłach (%) | 7,5 | 4,7 | 2,2 | < 4 |
| wierzchołków w pamięci karty | 2498 | 7200 | 3474 | < 4000 |
| płatów na mapie | 0 | 1554 | 84 | < 200 |
| siatka i mapa po spakowaniu (KB) | 18,4 | 250 | 165 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-mapa-cienia-i-normalnych`. Druga postać to ta sama siatka bez mapy. Trzecia ma cztery razy mniej trójkątów niż skan i nie widać różnicy.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Stara mapa skanu na lekkiej siatce: różnica 4,7% i dwa razy więcej wierzchołków, bo mapa miała 1554 płaty. Normalna w ośmiościanie całego obiektu: skacze na tylnej stronie.

## Odbiór

- [ ] W trzech światłach obraz różni się od ciężkiego o mniej niż 4%.
- [ ] Przy podmianie wersji zmienia się tylko obrys.
- [ ] Nie widać granic płatów pod ostrym światłem.

## Granice

Promień szuka do 12 cm przy statui 9 m. Mocniej odchudzona siatka potrzebuje większego zasięgu. Mapa nie poprawia obrysu.

## Źródło

Pomiar własny: 7,5 → 4,7 → 2,2%, wierzchołki 7200 → 3474 [Z]. Rzeźba: Three D Scans (Oliver Laric), wersja Keijiro Takahashiego [K]. Zasada „AO i mapa robią rzeźbę”: 80.lv, kamienne filary [K].
