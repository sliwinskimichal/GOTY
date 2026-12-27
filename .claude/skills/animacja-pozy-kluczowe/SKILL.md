---
name: animacja-pozy-kluczowe
description: "Kilka wyraźnych póz o różnej wielkości zamiast ciągłego wychylania: gracz czyta stan postaci z jednego spojrzenia, a pozy nie mrugają. Sięgnij, gdy postać „płynie” między stanami, przeskakuje nerwowo, gdy skok i nurkowanie wyglądają podobnie albo gdy z ekranu nie wiadomo, co robi."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Pozy kluczowe

## Problem

Dziś jeździec wychyla się o tyle, o ile skręca czerw, więc przez większość skrętu jest w pół drogi do żadnej pozy. Skok i nurkowanie mają w trzech czwartych wspólną sylwetkę, a 23 razy na minutę mignie coś krótszego niż 0,3 s.

## Przepis

1. Wypisz najwyżej pięć stanów, które gracz musi odróżnić, i daj każdemu jedną pozę pełnej siły. Pół pozy nie istnieje.
2. Różnicuj pozy wielkością i kierunkiem, a nie ułożeniem palców. Skok to rozpostarte ciało z ręką w górze, nurkowanie to zwarta kostka, skręt to przechył. Policz `wspolne()` dla każdej pary: poniżej połowy.
3. Zbuduj reguły dla `Pozy`: nazwa, siła, ważność, zwłoka. Polecenie gracza ma zwłokę 0, spoczynek 0,1 s.
4. Skręt przewiduj o 0,12 s z tempa przechyłu. Poza dochodzi wtedy razem ze skrętem i nie wraca do spoczynku w drodze z lewej na prawą.
5. Trzymaj pozę co najmniej 0,3 s. Przerwać ją może tylko ważniejsza. Lot krótszy niż 0,04 s to nie lot.
6. Między pozami prowadź cele ciała, nie kąty: `cele()` zamienia pozę na punkty, `Przejscie` je miesza, `zCelow()` stawia kości i pilnuje długości rąk i nóg.
7. Sprawdzaj pozy jako czarne plamy w rozmiarze z gry (107 px CSS), nigdy w zbliżeniu.

## Kod

const C = Object.fromEntries(Object.entries(POZY).map(([n, f]) => [n, cele(f(J))])), pozy = new Pozy(JEZDZIEC), T = new Przejscie(); const n = pozy.krok({ nurkuje, wLocie, przechyl, tempo }, dt); if (pozy.zmiana) T.zmien(.16); const K = zCelow(J, T.krok(C[n], dt));

## Próba

Czy ciągłe, płynne wychylanie postaci mówi graczowi, co się dzieje, czy lepsze jest kilka wyraźnych póz?

| Miara | ciągłe wychylanie, jak dziś | poza zmienia się z każdym sygnałem | przepis: pozy różnej wielkości, z wyprzedzeniem i bez mrugania | Warunek |
|---|--:|--:|--:|---|
| gracz jednym spojrzeniem odczytuje stan z sylwetki (%) | 83 | 96 | 91,9 | > 90 |
| dwie najbardziej podobne pozy: wspólna część sylwetek (%) | 74,7 | 74,7 | 41,7 | < 50 |
| pozy krótsze niż 0,3 s (mrugnięcia) (/min) | 22,8 | 24 | 6 | < 10 |
| zmiany pozy (/min) | 62,4 | 62,4 | 58,8 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-pozy-kluczowe`. Czarne sylwetki jeźdźca od tyłu: jazda, skręt, nurkowanie, skok. U góry dotychczasowe: nurkowanie i skok to prawie ten sam kształt. Na dole przepis: nurkowanie to mała kostka, a skok to wysoka postać z rozstawionymi nogami i ręką w górze.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Zmiana pozy przy każdym sygnale: czyta się o 4 punkty lepiej niż przepis, ale mruga cztery razy częściej. Skok jako mocny odchył z podkulonymi nogami: trzy czwarte wspólnej sylwetki z nurkowaniem, a po złożeniu wszystkich warstw ruchu 88,8% odczytu zamiast 90,4 przy tych samych czasach przejść. Nurkowanie z rękami i kolanami na boki: szerokie jak jazda, gorsze od kostki.

## Odbiór

- [ ] Pięć czarnych plam obok siebie: osoba z boku nazywa każdą bez pytania.
- [ ] Skok i nurkowanie różnią się z daleka samą wielkością.
- [ ] Na nagraniu z szybkiego slalomu ciało idzie z lewej na prawą bez postoju w środku.
- [ ] Wciśnięcie nurkowania zmienia pozę w tej samej klatce.

## Granice

Sprawdza model oka na sylwetkach z kapsuł, bez płaszcza, szala i ludzi. Ustawienia dobrane na jednym przejeździe: na dwóch innych zysk jest mniejszy (85,9 → 90,0 i 81,7 → 87,0%). Prawie wszystkie pomyłki przypadają na pierwsze 0,25 s po zmianie stanu, gdy ciało jest jeszcze w drodze. Stany krótsze niż 0,15 s nie liczą się w żadnym wariancie.

## Źródło

[Z] stan odczytany z sylwetki 83,0 → 96,0 → 91,9% spojrzeń, wspólna część dwóch najbardziej podobnych póz 74,7 → 74,7 → 41,7%, pozy krótsze niż 0,3 s 22,8 → 24,0 → 6,0 na minutę. [K] pozy sprawdza się z kamery gry, a całość trzyma się długo w szkicu od pozy do pozy: C. Totten i J. Cooper.
