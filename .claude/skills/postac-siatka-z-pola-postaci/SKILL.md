---
name: postac-siatka-z-pola-postaci
description: "Cała postać w ubraniu wyrzeźbiona kodem: warstwy materiału z fałdami liczone polem odległości, potem lekka siatka i własna mapa szczegółów. Sięgnij, gdy postać z kodu wygląda jak manekin z gładkich brył albo gdy trzeba jeźdźca, przewodnika lub strażnika bez cudzego modelu."
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Postać wyrzeźbiona kodem

## Problem

Postać złożona z kapsuł i wałków ma o 86% mniej kształtu na powierzchni niż szata prawdziwego posągu. Dodanie samych warstw bez fałd zostawia ją o połowę za gładką.

## Przepis

1. Buduj części, a nie jedną bryłę: tułów, szata, szarfa, pas, peleryna, chusta, kaptur, rękawy, owijki, karwasze, dłonie, nogawki, buty, sprzęt. Każda część ma materiał i krótką listę kości.
2. Kształt części to rzeźbiony kadłub: kilka przekrojów od dołu do góry (półszerokość, półgłębokość, przesunięcie) połączonych gładko, potem `powloka` o grubości tkaniny.
3. Fałdy licz funkcją `falda(x)=|cos(x/2)|`: grzbiet okrągły, dolina ostra. Zaczynają się w punkcie napięcia (ramię, pas, węzeł) i rosną w dół.
4. Fałdy kaptura biegną równolegle do brzegu otworu, a z tyłu pionowo. Rozchodzące się promieniście wyglądają jak supeł.
5. Daj każdej strefie jeden dominujący kierunek i zostaw między nimi gładki odpoczynek. Szczegół wszędzie to brak szczegółu.
6. `zloz(J)` robi siatkę gęstszą w łokciach, kolanach i barkach, `doGry(J,{tr:9000,R:768})` odchudza ją i wypala fałdy na mapę.
7. Twarz schowaj: ciemny otwór kaptura, gogle z odblaskiem, chusta. Z tyłu głowę opasuje pasek gogli z klamrą, bo po nim widać, dokąd patrzy.

## Kod

const J=jezdziec({faldy:1}), G=doGry(J,{tr:9000,R:768,map});   // G.M={P,N,T,U,E,K,B}, G.tek – mapa
// materiał 0 szata, 1 len, 2 spód, 3 skóra, 4 ciało, 5 żelazo, 6 szkło, 7 drewno, 8 lina: paleta(int(uv.x), m)

## Próba

Czy postać zrobiona wyłącznie kodem może mieć tyle fałd i warstw, ile rzeźbiona szata prawdziwego posągu, i zmieścić się w wadze jednego zdjęcia?

| Miara | zwykła wersja | warstwy bez fałd | przepis | Warunek |
|---|--:|--:|--:|---|
| różnica bogactwa powierzchni wobec szaty Ateny ze skanu (%) | 86,3 | 50,6 | 21,4 | < 25 |
| trójkąty | 25 790 | 217 900 | 8984 |  |
| waga siatki i mapy (KB) | 0 | 0 | 173 | < 200 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-siatka-z-pola-postaci`. Od lewej: rury i kule, warstwy bez fałd oraz gotowa postać z tyłu i z przodu, z kapturem, goglami, peleryną, posłaniem, bukłakiem i hakiem. Ostatnia wygląda jak wyrzeźbiona.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedna wspólna bryła: ramiona sklejają się z tułowiem, a uda ze sobą. Fałdy z samego szumu: wyglądają jak pognieciony papier. Fałdy kaptura promieniste od czubka głowy.

## Odbiór

- [ ] Bogactwo powierzchni różni się od rzeźbionej szaty o mniej niż 25%.
- [ ] Siatka ma do 9000 trójkątów, a siatka z mapą waży do 200 KB.
- [ ] Z 17 metrów widać głowę, barki, pas i nogi jako osobne plamy.
- [ ] Każda część ma powód: nosi ją, wiąże albo jej używa.

## Granice

Twarzy bez kaptura ten przepis nie daje. Dłonie są zaciśnięte. Liczenie trwa 40 s, więc rób je raz i trzymaj wynik w pliku.

## Źródło

[Z] porównanie z szatą Ateny ze skanu: 86,3 → 50,6 → 21,4% różnicy, 173 KB. [K] strefy szczegółu i odpoczynku, fałdy w trzech przejściach: Gdalevich, 80.lv. [K] ubranie i sprzęt zamiast twarzy, duże plamy koloru: Gereev o postaci Outlaw, 80.lv. [K] rozbiór postaci na części według stawów: img2threejs.
