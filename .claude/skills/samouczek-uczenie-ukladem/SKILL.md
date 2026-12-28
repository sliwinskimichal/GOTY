---
name: samouczek-uczenie-ukladem
description: "Bursztyn ułożony tak, że sam prowadzi przez przeszkodę: zjeżdża z powietrza pod piasek tam, gdzie trzeba nacisnąć, i wychodzi tam, gdzie trzeba puścić. Sięgnij, gdy układasz nagrody przed przeszkodą albo gdy gracze jadą za nagrodą prosto w ścianę."
disable-model-invocation: true
metadata:
  dziedzina: samouczek
  pokoje: uklad, rozgrywka
  sprawdzony: 2026-12-28
---

# Uczenie układem

## Problem

Dzisiejszy bursztyn przed płytą leży metr nad piaskiem i zbiera się go bez nurkowania. Kto za nim jedzie, w 91 na 100 przypadków rozbija się na płycie albo na progu.

## Przepis

1. Najpierw zmierz w fizyce okno udanego ruchu. Nagroda ma leżeć na torze kogoś, kto trafił w jego środek.
2. Zejście: cztery kamienie od 9,5 m do piasku, co 9 m. Z kamery za głową widać je jako słupek wchodzący w ziemię.
3. Odcinek trzymania: kamienie 5,6 m pod piaskiem, nad nimi ciemna bruzda ze światłem na dnie. Początek bruzdy = naciśnij, koniec = puść.
4. Płyta: bruzda od 80 m przed przeszkodą do 30 m za nią. Próg: od 140 do 62 m przed nim, a dalej łuk w powietrzu ze szczytem 15,5 m.
5. Zapłata tylko za ruch: kamieni z bruzdy nie da się wziąć z powierzchni, a łuku bez skoku.
6. Pierwszą bruzdę połóż na pustym piasku (`uklad('otwarte', S)`), gdzie pomyłka kosztuje tylko kilka kamieni.
7. Każdy ręcznie układany odcinek sprawdź przez `podPiaskiem()`: podaje, gdzie nagroda każe nurkować.

## Kod

const { bursztyn, zyla } = uklad('ridge', 1805); // kamienie [{ s, u, y }] i odcinek bruzdy [1665, 1743]
c = zyla(c, vec2(bok, s - zyla0), zyla1 - zyla0, uCzas, jasnosc); // w shaderze piasku, przed mgłą

## Próba

Czy ktoś, kto tylko zbiera bursztyn i nie czyta ani słowa, przejedzie płytę i grzbiet?

| Miara | zwykła wersja (bursztyn na stałej wysokości) | dziś w grze (niżej, ale nad piaskiem) | zjazd pod piasek bez bruzdy | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| osoby jadące za bursztynem, które przejeżdżają płytę i grzbiet za pierwszym razem (%) | 0 | 8,8 | 93,8 | 93,8 | > 85 |
| o ile więcej bursztynu zbiera ten, kto zrobi właściwy ruch (punktów %) | −18,8 | 5,4 | 53,1 | 53,1 | > 40 |
| kierunek „pod piasek” odczytany z kadru gry 1 s przed ruchem (ok. 50 = zgadywanie) (%) | 38,8 | 75 | 75 | 100 | > 90 |
| to samo 2 s przed ruchem (%) | 52,7 | 95,3 | 100 | 100 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba samouczek-uczenie-ukladem`. Cztery wycinki z prawdziwej gry. Po lewej dziś: przed płytą cienki rządek kamieni nisko nad piaskiem. Po prawej przepis: duży kamień w powietrzu, pod nim następne, niżej i dalej, wchodzące w ciemną bruzdę ze światłem, która biegnie pod płytę. Na dole próg z daleka: w przepisie widać dwa kamienie zejścia i brzeg bruzdy tuż nad głową czerwia.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Kamienie zawsze na tej samej wysokości: prowadzą prosto w przeszkodę. Kamienie niżej, ale nad piaskiem: oko widzi różnicę, lecz nic nie zmusza do ruchu. Samo zejście bez bruzdy: fizyka ta sama, ale sekundę przed ruchem kierunek czyta 75% spojrzeń zamiast 100. Świecąca żyła bez ciemnego brzegu: ginie na jasnym piasku.

## Odbiór

- [ ] Bot, który tylko zbiera bursztyn, przejeżdża każdą płytę i każdy próg na trasie.
- [ ] Przejazd bez nurkowania nie zbiera ani jednego kamienia z bruzdy.
- [ ] Na kadrze sekundę przed bruzdą widać, że droga schodzi w dół.
- [ ] Bruzda kończy się tam, gdzie bezpiecznie puścić przy 48 i przy 72 m/s.

## Granice

Zakłada osobę, która chce bursztynu i wie, że przycisk nurkuje. Ilu ludzi zrozumie bruzdę bez słowa, powie dopiero próba z ludźmi. Przed progiem głowa czerwia zasłania większość bruzdy i widać głównie kamienie zejścia. Bruzda jest malowana na płaskim piasku; prawdziwe wgłębienie dodaj przepisami z działu piasku.

## Źródło

[Z] osoby jadące za bursztynem, które przejechały obie przeszkody, 0 (stała wysokość) → 9 (dziś) → 94 → 94%, przy trzech innych losowaniach po 80 osób 98–99 wobec 9–13%; ruch daje o −19 → 5 → 53 → 53 punkty procentowe więcej bursztynu; kierunek odczytany sekundę przed ruchem 39 → 75 → 75 → 100%. [K] Gracza uczy przeszkoda, której nie minie bez nowego ruchu, Caleb Compton 2018. [K] Ruch najpierw w bezpiecznym miejscu, potem tam, gdzie błąd boli, Josh Bycer 2015.
