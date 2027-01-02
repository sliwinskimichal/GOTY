---
name: efekty-pyl-przy-stopach
description: Niski obłok jasnego pyłu tuż za nogami postaci, liczony jednym wzorem, który odcina ciemne nogi od ciemnego podłoża. Sięgnij, gdy dół postaci zlewa się z tłem, a obwódka wygląda sztucznie.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, uroda
  sprawdzony: 2027-01-02
---

# Pył, który odcina nogi

## Problem

Ciemne szaty jeźdźca na ciemnym grzbiecie czerwia giną: 75% ich obrysu nie różni się od tła. Jasna obwódka była odrzucona, bo robiła z tkaniny glinę.

## Przepis

1. Ustaw spłaszczoną elipsoidę pyłu po drugiej stronie nóg niż kamera: środek metr za postacią (patrząc od kamery), 4 m szerokości, pół metra wysokości.
2. Ile pyłu jest na drodze promienia, podaje wzór (`obloki`). Gęstość maleje do brzegu, więc obłok nie ma krawędzi i nie trzeba cząstek.
3. Licz go tylko do powierzchni, którą widać. Nogi stoją przed pyłem, więc zostają ciemne, a tło za nimi jaśnieje.
4. Dodaj wolny szum, który jedzie do tyłu z prędkością jazdy.
5. Pod słońce obłok ma być jaśniejszy.
6. Przy postoju zmniejsz ilość do zera. Pył bez ruchu nie ma sensu.

## Kod

rysuj(VS, FS, [1, 1], new Float32Array([x, y - .05, z + 1, 4, 2, .5, 2.2, 0]), { uPr: [0, 0, -6], uBa: [.60, .43, .26] }); // środek, ilość, promienie; mieszanie z kryciem, po postaci

## Próba

Jak odciąć ciemne nogi postaci od ciemnego podłoża bez sztucznej obwódki?

| Miara | zwykła wersja | jasna plama na ziemi | mgła od wysokości | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| obrys ciemnych nóg i szat, którego nie widać na tle (%) | 74,8 | 37,1 | 0 | 8,3 | < 20 |
| o ile zmienia się barwa samej postaci (ΔE×100) | 0 | 0,092 | 6,8 | 0,97 | < 5 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-pyl-przy-stopach`. Pierwsze dwa kadry, bez pyłu: granatowa szata zlewa się z pancerzem. Dwa kadry z mgłą od wysokości: nogi nikną w pyle. Dwa z przepisem: szata odcina się na jasnym, niskim obłoku. Ostatni: ta sama warstwa na piasku, prawie niewidoczna.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Mgła zależna od wysokości: obrys znajduje w całości, ale zalewa nogi i cały grzbiet czerwia. Jasna plama na ziemi: pomaga o połowę, bo pod słońce sama ciemnieje. Obłok wokół stóp zamiast za nimi: zasłaniał nogi i prawie nic nie dawał.

## Odbiór

- [ ] Na zrzucie wielkości znaczka widać, gdzie kończą się nogi.
- [ ] Barwa szat prawie się nie zmienia.
- [ ] W miejscu obłoku nie widać krawędzi ani kuli.

## Granice

Działa na ciemnym podłożu. Na jasnym piasku nie daje nic, a nogi i tak tam widać. Sprawdzone z kamery za plecami, przy sześciu połączeniach pozy i słońca. Przy kamerze z przodu trzeba przenieść obłok na drugą stronę.

## Źródło

[Z] bez pyłu → jasna plama na ziemi → mgła od wysokości → przepis: niewidoczny obrys ciemnych nóg 75 → 37 → 0 → 8%; zmiana barwy samej postaci 0 → 0,1 → 6,8 → 1,0. [Z] Warstwa zgadza się z całką liczoną krok po kroku, największa różnica krycia 0,004. Wzór na całkę gęstości w elipsoidzie własny.
