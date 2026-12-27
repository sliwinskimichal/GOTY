---
name: obiekty-szkielet-olbrzyma
description: "Szkielet olbrzyma, przez który przejeżdża się jak przez nawę: żebra jako tunel, kręgi nad głową, czaszka jako brama na końcu. Sięgnij, gdy potrzebny jest odcinek z rytmem i skalą albo gdy żebra wyglądają jak rząd obręczy."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Szkielet olbrzyma

## Problem

Równe obręcze na prostej rurze to rusztowanie, nie ciało. Nic nie mówi, gdzie był przód, a gdzie tył.

## Przepis

1. Narysuj obwiednię tułowia: najszersza w jednej trzeciej długości, ku ogonowi węższa. Od niej zależą żebra, kręgi i wysokość grzbietu.
2. Grzbiet wygnij w lekkie S w poziomie i w łuk w pionie. Prosta linia zabija wrażenie ciała.
3. Żebro wychodzi w bok i lekko w górę, dopiero potem opada do środka. Przekrój spłaszczony, najgrubszy w górnej trzeciej.
4. Żebra pochyl do tyłu i skręć każde o inny ułamek metra.
5. Złam około 30–40%. Kawałek złamanego żebra leży pod spodem.
6. Kręgi mają wcięcie w środku i wyrostek w górę, pochylony do ogona. Kilka brakuje.
7. Zmierz światło tunelu na wysokości jeźdźca: szersze od czerwia o co najmniej 2 m.
8. Na końcu osi ustaw czaszkę z otwartą paszczą. Przejazd ma kończyć się w niej.
9. Wbij żebra w piasek i usyp przy nich wał. Słońce z boku kładzie pasy cienia na drodze.

## Kod

`kod.mjs`: `szkielet({n,szer,wys,dl,ubytki})` → `{M, zeb, os, roz}`, `swiatlo(s)`, `rura(punkty, przekrój)`, `scal`. `czaszka.mjs`: pole czaszki z pięciu płatów.

## Próba

Czy żebra czytają się jako jedno wielkie ciało, przez które da się przejechać?

| Miara | równe obręcze na rurze | przepis | Warunek |
|---|--:|--:|---|
| zróżnicowanie wysokości żeber wzdłuż ciała (%) | 2,8e−14 | 15,2 | > 15 |
| najwęższe światło tunelu do wysokości jeźdźca (m) | 12,9 | 11,9 | > 8 |
| złamane żebra (%) | 0 | 41,7 |  |
| trójkątów | 5220 | 14 910 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-szkielet-olbrzyma`. Ujęcie od środka to gotowy kadr: rytm żeber prowadzi wzrok do zębatej bramy, a człowiek w połowie drogi daje skalę.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Pokazywanie z przodu, od ogona: żebra zlewają się w kłąb, tunelu nie widać.

## Odbiór

- [ ] Wysokość żeber zmienia się wzdłuż ciała o ponad 15%.
- [ ] Najwęższe światło tunelu przekracza szerokość czerwia o 2 m.
- [ ] Z wnętrza widać koniec i wiadomo, którędy wyjechać.

## Granice

Rytm pasów cienia przy 45 m/s daje migotanie ok. 10 razy na sekundę. Odstęp żeber w miejscu szybkiego przejazdu zwiększ do 8 m albo rozprosz cień.

## Źródło

Pomiar własny: zróżnicowanie 0 → 15,2%, światło tunelu 11,9 m, 14,9 tys. trójkątów [Z].
