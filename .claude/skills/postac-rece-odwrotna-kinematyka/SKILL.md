---
name: postac-rece-odwrotna-kinematyka
description: "Ręka, która trzyma ruchomy punkt: miękki wyprost, łokieć odchylony w stałą stronę i brak szarpnięć przy pełnym zasięgu. Sięgnij, gdy dłoń trzyma linę, wodze, ster albo uchwyt, a ciało się kołysze."
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: rozgrywka, tresc
  sprawdzony: 2026-12-27
---

# Ręce, które trzymają

## Problem

Zwykły wzór na dwie kości przy pełnym wyproście wyrzuca łokieć z przyspieszeniem 19 g, a dłoń odrywa się od uchwytu na 23 cm.

## Przepis

1. Dwie kości licz z twierdzenia cosinusów (`dwieKosci`), a stronę zgięcia podaj jako kierunek: łokieć w dół i na zewnątrz.
2. Odległość barku od uchwytu przepuść przez `miekko(d,L)`: przez ostatnie 5 cm ręka prostuje się coraz wolniej i nigdy nie dochodzi do końca.
3. Brakującą drogę oddaj najpierw barkowi (do 7 cm w stronę uchwytu i 4,5 cm w górę), potem tułowiowi. `krok()` zwraca `brak`, czyli o ile ma podążyć tułów.
4. Kierunek łokcia zmieniaj stopniowo, z opóźnieniem ok. 0,1 s. Wtedy przy przejściu uchwytu przed ciałem łokieć nie przeskoczy na drugą stronę.
5. Dłoń ustawiaj na końcu, z chwytu (skill `dlonie-i-chwyt`), a nie z kierunku przedramienia.

## Kod

const r=new Reka(.29,.265,-1); const {bark,lokiec,nadg,brak}=r.krok(barkSwiat,uchwyt,[bok,gora,przod],dt);

## Próba

Czy łokieć porusza się płynnie, kiedy ręka raz po raz dochodzi do pełnego wyprostu, a dłoń nie puszcza uchwytu?

| Miara | zwykła wersja | ucięcie na 98% długości | przepis | Warunek |
|---|--:|--:|--:|---|
| największe przyspieszenie łokcia (g) | 18,8 | 7,7 | 1 | < 6 |
| o ile dłoń oddala się od uchwytu (cm) | 22,8 | 23,9 | 2,4 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-rece-odwrotna-kinematyka`.

## Odrzucone

Ucięcie zasięgu na 98% długości: łokieć nadal szarpie (7,7 g), a dłoń dalej puszcza uchwyt. Kierunek łokcia bez opóźnienia: przeskok przy skręcie tułowia.

## Odbiór

- [ ] Przyspieszenie łokcia poniżej 6 g, gdy uchwyt raz po raz przekracza zasięg ręki.
- [ ] Dłoń nie odchodzi od uchwytu dalej niż na 3 cm.
- [ ] Łokieć nie przechodzi przez tułów.

## Granice

Przepis zakłada, że bark może się przesunąć o ok. 7 cm. Dla robota albo zbroi z twardym barkiem zostaw samo miękkie dojście i pozwól linie się wydłużyć.

## Źródło

[Z] próba z uchwytem przekraczającym zasięg: 18,8 → 7,7 → 1 g i 22,8 → 23,9 → 2,4 cm. [K] najpierw postać nieruchoma dla świata, potem wolno ją popchnąć; więzy mają się psuć łagodnie: Copenhaver, Lone Echo, GDC 2017.
