---
name: postac-cialo-reaguje
description: Uderzenia spod nóg gasną w kolanach, potem dogina się tułów, a głowa zostaje spokojna. Sięgnij, gdy postać podskakuje razem z podłożem jak figurka przyklejona do deski albo gdy lądowanie i skok nie mają ciężaru.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: rozgrywka, szlif
  sprawdzony: 2026-12-27
---

# Ciało, które amortyzuje

## Problem

Postać przypięta do grzbietu przenosi na głowę całe uderzenie. Jedna wspólna sprężyna na całe ciało przepuszcza 79% i wygląda jak zabawka na sprężynie.

## Przepis

1. Nogi to nie sprężyna, tylko siłownik z ograniczoną siłą: najwyżej 14 m/s² w górę. Mocne uderzenie po prostu głębiej je ugina, do 32 cm.
2. Tułów jest drugą, wolniejszą sprężyną. Dogina się ok. 0,2 s po biodrach i dopiero to widać jako ciężar.
3. Głowa odchyla się przeciwnie do tułowia, o trzy czwarte jego kąta i z opóźnieniem 0,11 s. Dzięki temu wzrok prawie stoi w miejscu.
4. Przyspieszenie w bok zamienia się w przechył, a w przód w pochylenie: osobne sprężyny ok. 1,3 Hz, które nie gasną naraz.
5. Wzory sprężyn licz dokładnie (`sprezyna`), nie krokiem Eulera: wynik nie zależy wtedy od liczby klatek.
6. Tuż przed znanym uderzeniem podnieś `gotowosc` do 1: postać siada o 5 cm niżej i widać, że się go spodziewa.

## Kod

const c=new Cialo(), s=c.krok([ax,ay,az],dt,{gotowosc:0}); const K=ozyw(J,dosiad(J,stan),s);

## Próba

Czy uderzenie pod nogami jeźdźca gaśnie w kolanach i tułowiu, zanim dojdzie do głowy?

| Miara | zwykła wersja | jedna sprężyna na całe ciało | przepis | Warunek |
|---|--:|--:|--:|---|
| jaka część uderzenia dociera do głowy (%) | 100 | 78,7 | 42,2 | < 45 |
| tułów dogina się po biodrach (ms) | 0 | 0 | 233 |  |
| najgłębsze ugięcie (cm) | 0 | 7,3 | 32 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-cialo-reaguje`. Pięć klatek uderzenia według przepisu: jazda, lekki przysiad tuż przed, kolana po 0,12 s, najniższy punkt po 0,24 s i powrót po 0,6 s. Dłonie cały czas trzymają uchwyty.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedna sprężyna z tłumieniem: siła tłumika przepuszcza 80% uderzenia prosto do głowy. Pomiar co 1/60 s: gubi szczyt uderzenia i fałszuje wynik, dlatego próba liczy co 1/240 s.

## Odbiór

- [ ] Do głowy dociera mniej niż 45% uderzenia.
- [ ] Największe zgięcie tułowia przypada od 0,1 do 0,3 s po biodrach.
- [ ] Ten sam ruch przy 30, 60 i 120 klatkach.

## Granice

Nie pokazuje upadku. Przy uderzeniu powyżej 6 g postać powinna uklęknąć albo stracić równowagę, a to osobna animacja.

## Źródło

[Z] próba z serią uderzeń: 100 → 78,7 → 42,2% i 233 ms opóźnienia tułowia. [K] ruch wtórny jako osobne warstwy, które nigdy nie stają naraz: Kleanthous, GDC 2021. [K] przygotowanie do ruchu daje ciężar i uwagę: Jungbluth, Game Developer.
