---
name: postac-liny-napiecie
description: "Lina stałej długości między dłonią a hakiem: zwisa, gdy luźna, prostuje się i drży, gdy napięta. Sięgnij, gdy lina, wodze, most linowy lub kabel zmienia długość w ruchu albo wygląda jak sztywny pręt."
disable-model-invocation: true
metadata:
  dziedzina: postac
  pokoje: rozgrywka, tresc
  sprawdzony: 2026-12-27
---

# Lina, która ma długość

## Problem

Odcinek prosty między dłonią a hakiem zmienia długość o 37,5%. Parabola z dopisanym zwisem o 10,8%. Oko widzi gumę, a nie linę.

## Przepis

1. Ustal długość liny raz i nigdy jej nie zmieniaj. W scenie z jeźdźcem to 4,62 m.
2. Kształt bierz z krzywej łańcuchowej o tej długości: `lancuch(h,v,L)` rozwiązuje ją kilkoma krokami Newtona.
3. Gdy odległość dochodzi do długości, lina prostuje się i dopiero wtedy przenosi siłę na ręce.
4. Szarpnięcie pobudza drganie: trzy nakładające się fale do 4,5 cm, częstość rośnie z napięciem do 9 Hz, całość gaśnie w ok. 1,5 s. Klasa `Lina` liczy to sama.
5. Wiatr odchyla linę w bok tym mocniej, im jest luźniejsza.
6. Rysuj ją jako rurkę z siedmiu boków i 16 odcinków, a nie pasek zwrócony do kamery: rzuca wtedy cień i nie znika, gdy patrzysz wzdłuż.

## Kod

const L=new Lina(4.62); const punkty=L.krok(start,hak,dt,wiatr);  // 17 punktów, zawsze ta sama długość

## Próba

Czy lina między dłonią a hakiem zachowuje swoją długość, kiedy jeździec się zbliża, oddala i skręca?

| Miara | zwykła wersja | parabola na mały zwis | przepis | Warunek |
|---|--:|--:|--:|---|
| największy błąd długości w 20 ustawieniach (%) | 37,5 | 10,8 | 0,068 | < 1 |
| błąd długości w czasie jazdy z wiatrem i drganiem (%) | 0 | 0 | 0,033 |  |
| drganie po szarpnięciach (s na 10 s) | 0 | 0 | 3,7 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba postac-liny-napiecie`. Ta sama lina przy czterech odległościach haka. Z suwakiem zwisu za każdym razem ma inną długość, w przepisie zawsze tę samą, a wiatr 24 m/s wypycha zwis w bok.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Parabola ze zwisem zależnym od napięcia z obecnej gry: 10,8% błędu długości. Łańcuch z dwudziestu kulek i sprężyn: tysiąc razy droższy i nadal się rozciąga.

## Odbiór

- [ ] Długość zmienia się o mniej niż 1% w dwudziestu ustawieniach haka i w czasie jazdy.
- [ ] Po szarpnięciu drganie widać i znika przed upływem dwóch sekund.
- [ ] Lina rzuca cień i zaczyna się w okuciu uchwytu.

## Granice

Lina nie owija się wokół przeszkód. Do odbijania się od ziemi trzeba węzłów z więzami, opisanych przy szalu.

## Źródło

[Z] dwadzieścia ustawień i jazda z wiatrem: 37,5 → 10,8 → 0,07%. [K] w linach z węzłami: prędkość przed więzami, zderzenia po więzach, prędkość końcowa z różnicy położeń: Aidarbekov, liny inspirowane Returnal, 80.lv.
