---
name: stworzenie-kolce-i-grzebien
description: Dwa rzędy kolców wzdłuż grzbietu w rytmie segmentów, pochylone ku ogonowi, z obrysem czytelnym pod słońce. Użyj, gdy grzbiet stwora jest gładki, kolce wyglądają na rozsypane albo zasłaniają gracza.
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Kolce i linia grzbietu

## Problem

78 losowych kolców w dzisiejszej grze nie ma rytmu: na obrysie z 70 m widać go tylko 1,6 raza mocniej niż przypadek. Giną między łuskami i nie mówią, w którą stronę stwór płynie.

## Przepis

1. Ustaw dwa rzędy po ±0,50 rad od szczytu grzbietu. Środek zostaje wolny dla jeźdźca i dla wzroku.
2. Na każdy segment daj dwie pary: dużą tuż przed końcem kołnierza (0,86 długości segmentu) i małą, o połowę krótszą, na 0,38.
3. Długość licz od skóry, nie od łusek: czubki łusek chowają pierwszy metr. Duży kolec ma 5,4 m.
4. Obniż kolce o 45% od karku do 13 m za jeźdźcem, a za nim daj najwyższe. Przy ogonie niech znikają (`obwiednia`).
5. Nasada stoi prawie prosto (0,34 rad), a czubek wygina się ku ogonowi. Kształt mówi wtedy, gdzie jest głowa.
6. Siatka to 77 trójkątów: 7 boków, 6 pięter gęstszych przy nasadzie, spłaszczony przekrój i rozszerzona stopa.
7. Maluj od ciemnej nasady do bursztynowego czubka. Pierścienie przyrostu tylko w dolnej połowie, czubek wypolerowany.

## Kod

const M = kolec(), K = kolce({ dl: 132 }).map((k) => kolecNaCiele(k, rama, promien)); // jedno rysowanie

## Próba

Czy linia kolców ma rytm i nie zasłania tego, na co patrzy gracz?

| Miara | losowe jak dziś | jeden grzebień na środku | przepis | Warunek |
|---|--:|--:|--:|---|
| rytm segmentów na obrysie, ile razy silniejszy od innych okresów (×) | 1,6 | 13,5 | 13,2 | > 4 |
| wysokość tego rytmu z 70 m (px) | 0,17 | 2,7 | 2,1 | > 2 |
| zasłonięty jeździec (%) | 0 | 0,94 | 0 | < 2 |
| zasłonięta droga 40–250 m przed głową (%) | 0,39 | 1,4 | 2,1 | < 3 |
| tysięcy trójkątów na całym ciele | 6 | 2,6 | 5,2 | < 10 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-kolce-i-grzebien`. U góry kamera gry: losowe kolce sterczą w bok bez ładu, a dwa rzędy tworzą bramę wokół drogi. U dołu obrys z 70 m pod słońce: losowe giną, dwa rzędy dają równą piłę pochyloną ku ogonowi.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jeden grzebień na środku: rytm tak samo wyraźny (13,5 raza), ale stoi na osi wzroku i w miejscu, po którym chodzi jeździec.

## Odbiór

- [ ] Z boku pod słońce widać powtarzalny rytm, a nie przypadkowe igły.
- [ ] Jeździec nie jest zasłonięty w żadnym ujęciu z kamery gry.
- [ ] Kolce zasłaniają najwyżej 3% drogi 40–250 m przed głową.
- [ ] Po samym obrysie da się powiedzieć, gdzie jest głowa.

## Granice

Sprawdzone na ciele o promieniu 4,6 m. Przy ostrym nurkowaniu kamera schodzi niżej i kolce mogą wejść w kadr. Ruch kolców przy wysiłku należy do `stworzenie-falowanie-lusek`.

## Źródło

[Z] rytm na obrysie wobec innych okresów 1,6 → 13,5 → 13,2 raza; wysokość rytmu 0,17 → 2,73 → 2,12 px; zasłonięty jeździec 0 → 0,9 → 0%; zasłonięta droga 0,4 → 1,4 → 2,1%; 5,2 tysiąca trójkątów na całe ciało.
