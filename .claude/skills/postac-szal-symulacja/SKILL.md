---
name: postac-szal-symulacja
description: Długi szal na wietrze liczony na siatce 8 × 26 węzłów w ułamku milisekundy, który faluje jak materiał, a nie jak wstążka lub guma. Sięgnij, gdy potrzebny jest szal, sztandar, płaszcz lub wstęga ciągnąca się za postacią albo gdy tkanina drży i się rozciąga.
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: wycinek, tresc
  sprawdzony: 2026-12-27
---

# Szal na wietrze

## Problem

Łańcuch punktów z dotychczasowej gry porusza się jak sznurek z doklejonym paskiem: ruch różni się od dokładnego wzorca o 43%, a przy szarpnięciu wydłuża się o 26%.

## Przepis

1. Licz materiał jako siatkę, a nie jako dwa sznurki. Osiem węzłów na szerokość daje podłużne fałdy i skręt.
2. Zamiast wielu powtórzeń więzów rób wiele małych kroków czasu (do 1/480 s) po jednym przejściu. To samo liczenie, a dużo mniej gumy.
3. Dodaj „smycz”: węzeł nie może oddalić się od miejsca zaczepienia dalej, niż pozwala długość materiału.
4. Siła wiatru działa na każdy trójkąt i zależy od kąta natarcia. Licz ją wykładniczo, wtedy silny wiatr niczego nie wysadzi.
5. Wiatr to stały kierunek i podmuchy (`podmuch`), a za plecami ciała cisza. Potrzebuje składowej w bok, bo kamera stoi z tyłu i inaczej widać tylko cienki brzeg.
6. Koniec przy szyi zbierz do jednej czwartej szerokości. Stąd biorą się naturalne fałdy.
7. Rysuj gładką powierzchnię przez węzły (`pas`), siatka 14 × 90, z frędzlami na końcu.

## Kod

const s=szal({dl:2.6,szer:.5,n:8,m:26,zebranie:.24}); s.krok(dt,{przypiete:s.wezel(kark,bok,gora),bryly,wiatr:[-5,1.4,-8],a}); const M=pas(s);

## Próba

Czy tani szal liczony w telefonie rusza się tak samo jak drogi, liczony bardzo gęsto, i nie rozciąga się jak guma?

| Miara | zwykła wersja | łańcuch z dotychczasowej gry | przepis | Warunek |
|---|--:|--:|--:|---|
| różnica ruchu od gęsto liczonego wzorca (wyciągnięcie, falowanie, kierunek, częstość) (%) | 52,7 | 42,6 | 7,3 | < 30 |
| największe rozciągnięcie (%) | 0 | 25,9 | 4,8 |  |
| czas liczenia jednej klatki (serwer) (µs) | 0 | 0 | 272 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-szal-symulacja`. Płaska wstęga z sinusoidy, a obok przepis w trzech chwilach: czerwony materiał rozwija się, skręca i kończy frędzlami, a jego cień idzie po piasku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Łańcuch z dwóch rzędów węzłów: nie umie się złożyć ani skręcić. Wzorzec z siatką dwa razy gęstszą: zachowuje się jak inny materiał (wyciąga się na 0,64 długości zamiast 0,94), więc wzorcem jest ta sama siatka liczona osiem razy drobniejszym czasem.

## Odbiór

- [ ] Ruch różni się od wzorca o mniej niż 30%, a materiał wydłuża się o mniej niż 6%.
- [ ] Jedna klatka na serwerze kosztuje poniżej 0,4 ms.
- [ ] Szal nie wchodzi w plecy, głowę ani posłanie.
- [ ] Z kamery gry widać szeroką płaszczyznę, a nie kreskę.

## Granice

Szal nie zderza się sam ze sobą. Gęstsza siatka marszczy się bardziej i lekka wersja tego nie odtworzy. Skala jest dobrana do wiatru 9–14 m/s.

## Źródło

[Z] ruch przez 6 s wobec wzorca: 52,7 → 42,6 → 7,3%, 0,27 ms. [K] materiał liczony na 940 punktach, rysowany na 5200: three-drape, Codrops. [K] tkanina wyłącznie dla oka, poza logiką gry: Bluepoint o ponczo.
