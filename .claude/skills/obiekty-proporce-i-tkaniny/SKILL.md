---
name: obiekty-proporce-i-tkaniny
description: "Flagi, proporce i zasłony falujące w shaderze wierzchołków bez rozciągania: nić ma stałą długość, mocowanie się nie rusza, a wielka tkanina faluje wolniej od małej. Sięgnij, gdy na budowli, maszcie albo jeźdźcu ma wisieć materiał lub gdy scena stoi i potrzebuje wiatru."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Proporce i tkaniny

## Problem

Najczęstszy sposób, czyli sinus dodany do płaskiej siatki, rozciąga materiał o 42% i wygląda jak guma. Do tego proporzec na ścianie wchodzi w mur i znika w połowie.

## Przepis

1. Nie przesuwaj wierzchołków. Zginaj nić: `tkanina(u, dl, a, b, q, …)` idzie wzdłuż materiału 24 krokami i w każdym skręca o kąt fali. Długość zostaje, więc rozciągnięcie nie przekracza 1,6%.
2. Fala rośnie od mocowania ku wolnemu końcowi i biegnie z wiatrem. Do głównej fali dodane są dwie drobniejsze o niewspółmiernych tempach, żeby rytm się nie powtarzał.
3. Długość fali zależy od długości tkaniny, a tempo od wiatru. Proporzec 8 m kołysze się wolno, chorągiewka 1 m trzepocze. To kolejny znak skali.
4. Flaga na maszcie: kierunek ułożenia daje `opad(wiatr, sila)`. Słaby wiatr ją opuszcza, mocny prostuje. Proporzec na ścianie: kierunek w dół i `sc=1`, wtedy materiał odchyla się od muru i nigdy w niego nie wchodzi.
5. Fałdy wzdłuż materiału są tylko w normalnej. Dają bogactwo światła bez dodatkowych wierzchołków.
6. Strzępy i wycięty ogon są w siatce: `plat({ogon, strzepy})`. Nie trzeba odrzucać pikseli, a cień też jest postrzępiony.
7. Materiał `plotno`: wyblakłe grzbiety, kurz od dołu, pas i znak kultury. Światło prześwieca: dodaj 38% koloru od strony słońca za tkaniną.

## Kod

vec3 N, p=tkanina(aU,uDl,uA,uB,uQ,uT,uW,uV,iLos.x,uSciana,N); // aU=(metry od mocowania, metry wzdłuż mocowania)

## Próba

Czy proporzec może łopotać na wietrze i nie rozciągać się jak guma?

| Miara | sinus na płaskiej siatce | sinus z naprężeniem | przepis | Warunek |
|---|--:|--:|--:|---|
| największe rozciągnięcie nici (%) | 42,3 | 53,8 | 1,6 | < 2 |
| ruch przypiętego brzegu (cm) | 39 | 0 | 0 | < 0,1 |
| zamach wolnego końca (cm) | 77,9 | 89,9 | 149 | > 60 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-proporce-i-tkaniny`. Brama z dwoma proporcami i dwiema flagami. Po lewej połowa materiału tonie w murze, po prawej pasy wiszą w całości, z postrzępionym, zapiaszczonym dołem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sinus z naprężeniem (zero przy szpilkach): mocowanie stoi, ale rozciągnięcie rośnie do 54%. Symulacja tkaniny na procesorze: dobra dla szala jeźdźca, zbędna dla kilkunastu proporców w tle.

## Odbiór

- [ ] Najdłuższa i najkrótsza krawędź siatki w ruchu różnią się od spoczynku o mniej niż 2%.
- [ ] Mocowanie nie drga ani o milimetr.
- [ ] Dwa proporce obok siebie nie falują zgodnie.
- [ ] Materiał nie wchodzi w ścianę przy najsilniejszym wietrze.

## Granice

24 kroki na wierzchołek, więc trzymaj się 300–500 wierzchołków na sztukę i kilkunastu sztuk. Tempo fali (połowa prędkości wiatru) dobrane na oko. Tkanina leżąca na przedmiocie wymaga symulacji.

## Źródło

[Z] próba liczona tym samym shaderem. [K] naprężenie równe zeru przy szpilkach i pięciooktawowy szum: portfolio Juana Mory, Codrops 2026. [K] flagi jako sposób na życie w martwej scenie: Stübinger, Nepali Snow, 80.lv.
