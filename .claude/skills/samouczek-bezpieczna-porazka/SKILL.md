---
name: samouczek-bezpieczna-porazka
description: "Zamienia pierwsze błędy w lekcję: nic nie kosztują, gra mówi dwoma słowami, co zmienić, a ta sama przeszkoda wraca po dziesięciu sekundach. Sięgnij, gdy nowe osoby giną na ruchu, który rozumieją, ale jeszcze nie mają go w ręku, albo gdy po błędzie lekcja znika na minutę."
disable-model-invocation: true
metadata:
  dziedzina: samouczek
  pokoje: uklad, rozgrywka
  sprawdzony: 2026-12-28
---

# Bezpieczna porażka

## Problem

Dziś pierwszy błąd zabiera 30 chwytu i 38% prędkości, a taka sama przeszkoda wraca dopiero po 45 s. Po dwóch minutach obie sztuki, nurkowanie i skok, umie 18% osób.

## Przepis

1. Prowadź osobny licznik dla każdego ruchu: ile razy wyszedł bez pomocy.
2. Do drugiego samodzielnego razu błąd nic nie zabiera. Zostaje huk, piach i wstrząs, bo błąd ma być widać.
3. Do pierwszego samodzielnego razu ta sama przeszkoda wynurza się z piasku 10 s dalej. Najwyżej dwa razy z rzędu i sześć razy łącznie, potem jazda idzie dalej.
4. Odległość licz w sekundach, nie w metrach. Okno ruchu jest takie samo przy 30 i przy 75 m/s, więc spowolniony czerw też da radę.
5. Po błędzie powiedz jedną rzecz: „Naciśnij wcześniej”, „Trzymaj dłużej” albo „Puść wcześniej”. Wybiera ją `rada()` z tego, co ktoś zrobił.
6. Na czas powtórki zatrzymaj burzę. Inaczej lekcja jest karą.
7. Kto umie, nigdy nie zobaczy powtórki.

## Kod

const w = L.po('skocz', udane, pomoc); // → { darmo, powtorz }
if (!udane) { if (!w.darmo) zabierzChwyt(30); powiedz(RADA[rada('skocz', nacisk, trzymanie)]); if (w.powtorz) postawZa('ridge', w.powtorz); }

## Próba

Co zrobić z pierwszym błędem, żeby z niego coś zostało, a jazda się nie rwała?

| Miara | zwykła wersja (błąd cofa na początek aktu) | dziś w grze | cofnięcie przed przeszkodę aż do skutku | przepis bez słowa o przyczynie | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| koszt nauki w całym przejeździe (stracony chwyt, powtórki, przerwy) (s na osobę) | 345 | 60,6 | 73,1 | 49,3 | 46,4 | < 50 |
| osoby, które po dwóch minutach umieją oba ruchy bez pomocy (%) | 49,8 | 18,3 | 49,8 | 30,8 | 32 | > 27 |
| chwyt stracony na błędach w pierwszych dwóch minutach (na osobę) | 0 | 128 | 0 | 20,2 | 21,1 | < 40 |
| przerwania jazdy (cięcia) w pierwszych dwóch minutach (na osobę) | 7,4 | 0 | 7,4 | 0 | 0 | < 0,1 |
| zestawy założeń, w których przepis uczy więcej osób (% z 40) | 0 | 90 | 0 | 42,5 | null |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba samouczek-bezpieczna-porazka`.

## Odrzucone

Cofnięcie przed przeszkodę aż do skutku: uczy więcej osób, 50 zamiast 32%, ale tnie jazdę siedem razy w dwie minuty. Łatwiejsza przeszkoda przy powtórce: niższy próg prawie nie poszerza okna, bo trudny jest rytm, a wyższą płytę przejeżdża się bez żadnego ruchu. Darmowy błąd bez powtórki: kosztuje najmniej, lecz uczy ledwie trochę lepiej niż dziś.

## Odbiór

- [ ] Pierwsze zderzenie z progiem nie zmienia paska chwytu.
- [ ] Ta sama przeszkoda wraca w ciągu 10 s i nie zasłania innej lekcji.
- [ ] Rada po błędzie zgadza się z tym, co ktoś naprawdę zrobił.
- [ ] Wprawna osoba przejeżdża grę bez jednej powtórki.

## Granice

Okna udanego ruchu są z fizyki gry, a ręka jest modelem z 40 zestawami założeń, więc wierz porównaniu, nie samym procentom. Po całym przejeździe różnica maleje: 38 wobec 50%. Zakłada, że przeszkoda może wynurzyć się z piasku w dowolnym miejscu trasy.

## Źródło

[Z] koszt nauki na osobę 345 (cofnięcie na początek aktu) → 61 (dziś) → 73 (cofnięcie przed przeszkodę) → 46 s; umiejące osoby 50 → 18 → 50 → 32%; chwyt stracony w dwie minuty 0 → 128 → 0 → 21; przepis uczy więcej niż dziś w 36 z 40 zestawów; pierwsza rada zbliża do udanego ruchu w 98% błędów, rada odwrócona w 0%. [K] „Nie karz, gdy uczysz”, Celia Hodent, GDC 2016. [K] Próba i błąd działa, gdy błąd niewiele kosztuje, Alex Pine 2019.
