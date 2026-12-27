---
name: obiekty-poziomy-szczegolu
description: "Podmiana posągu lub skały na lżejszy model na oczach gracza bez widocznego skoku: odległość liczona z błędu w pikselach, zapas przeciw drganiom, rozproszenie przez 0,3 s i jeden stały cień. Sięgnij, gdy obiekt ma więcej niż jedną wersję szczegółu albo gdy coś „wskakuje” w oddali."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, stabilnosc
  sprawdzony: 2026-12-27
---

# Poziomy szczegółu bez skoku

## Problem

Zwykła podmiana w stałej odległości zmienia w jednej klatce 44% pikseli posągu. Gracz jadący 45 m/s mija kilkanaście takich obiektów na minutę i każdy taki skok przypomina, że to makieta.

## Przepis

1. Wszystkie wersje mają tę samą mapę i ten sam układ płatów (skill `skan-do-gry`). Światło liczy się wtedy tak samo i zostaje tylko różnica obrysu. To daje największą poprawę: z 44% do 8%.
2. Zmierz błąd lżejszej wersji: `blad(lekka, dokladna)` podaje 95. percentyl odległości między powierzchniami w metrach.
3. Policz odległość wymiany: `odKiedy(blad, {H, pole, px:1})`. Od niej błąd jest mniejszy niż jeden piksel ekranu. Przy 2340 pikselach i kącie 62° posąg wysoki na 9 m zmienia się w 93 m.
4. Trzymaj po jednym obiekcie `Wymiana([progi])` na sztukę. Zapas 8% w obie strony sprawia, że kołysząca się kamera nie przełącza modelu tam i z powrotem.
5. Przez 0,3 s rysuj obie wersje z `ROZPROSZENIE`: każdy piksel należy dokładnie do jednej z nich, więc nic nie prześwituje i nie trzeba mieszania.
6. Cień niech rzuca zawsze ta sama lekka siatka, cofnięta w głąb o swój błąd: `cieniowa(lekka, blad)`. Podmiana rzucającego cień dawała większy skok niż podmiana modelu.

## Kod

const progi=[odKiedy(blad(daleka,dokladna),{H:ekran.h,pole:62})]; const w=new Wymiana(progi);
for(const {i,w:udzial} of w.krok(odleglosc,dt)) rysuj(wersje[i],{nowa:i===w.j,udzial});

## Próba

Czy da się podmienić posąg na trzy razy lżejszy na oczach gracza?

| Miara | podmiana w stałej odległości | wspólna mapa, próg z błędu | przepis | Warunek |
|---|--:|--:|--:|---|
| piksele posągu, które skoczyły w jednej klatce (%) | 43,6 | 8,3 | 0,51 | < 2 |
| trójkątów na klatkę podczas przejazdu | 2110 | 2518 | 2507 | < 5000 |
| wymian przy kołyszącej się kamerze | 12 | 12 | 0 | < 2 |
| odległość wymiany (m) | 40 | 92,6 | 92,6 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-poziomy-szczegolu`. Cztery kadry z 93 m: bliska, zwykła podmiana (widać inny, gładki posąg), połowa wymiany i daleka. Trzy z nich są nie do odróżnienia.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Stała odległość wymiany (raz za wcześnie, raz za późno). Dwie wersje naraz w mapie cieni (plamy na twarzy, 3,4% skaczących pikseli zamiast 0,5%). Przesuwanie wierzchołków do położeń po uproszczeniu: gładsze, ale wymaga drugiego kompletu położeń w pamięci.

## Odbiór

- [ ] Nagranie przejazdu obok obiektu, klatka po klatce: w żadnej nie zmienia się więcej niż 2% jego pikseli.
- [ ] Kamera kołysana wokół progu nie powoduje drugiej wymiany.
- [ ] Podczas wymiany nie widać plam cienia.

## Granice

Rozproszenie rysuje obiekt dwa razy, więc naraz wymieniaj najwyżej kilka sztuk (rozrzuć progi o ±5%). Obiekty mniejsze niż 40 pikseli mogą się wymieniać bez rozproszenia. Na ekranie z wygładzaniem w czasie zmieniaj wzór rozproszenia co klatkę.

## Źródło

[Z] wszystkie liczby z próby na skanie z 21 000 trójkątów. [K] zasada „niższa wersja jest podzbiorem wyższej i przechodzi przez rozproszenie”: Muhammad Bilal, Grassworks, forum three.js, wątek 94175. [K] „przesuń wymianę dalej, dodatkowe trójkąty prawie nic nie kosztują”: Usnul, wątek 87453. Odległość punktu od trójkąta według Ericsona, Real-Time Collision Detection.
