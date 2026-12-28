---
name: samouczek-pomiar-nauki
description: "Z zapisu ośmiu przejazdów wskazuje, której lekcji ludzie nie rozumieją i co w niej poprawić: słowa, pamięć, widoczność czy sam ruch. Sięgnij, gdy testujesz grę na kilku osobach i wiesz tylko, gdzie giną, a nie dlaczego."
disable-model-invocation: true
metadata:
  dziedzina: samouczek
  pokoje: szlif, stabilnosc
  sprawdzony: 2026-12-28
---

# Pomiar nauki

## Problem

Mapa miejsc, w których ludzie giną, zawsze oskarża najtrudniejszą przeszkodę, także wtedy, gdy nic nie jest zepsute. Lekcję wskazuje w 74% przypadków, przyczyny nigdy.

## Przepis

1. Przy każdej przeszkodzie zapisz pięć rzeczy: ruch, sekundę, naciśnięcie, trzymanie, wynik. Osobno zaznacz próby z pomocą gry.
2. Zapis zostaje na telefonie. Na ekranie wyniku daj przycisk „Kopiuj zapis testu”: jedna linijka, około 90 znaków, bez imion i bez wysyłania.
3. Czytaj cztery podpisy. Nic nie robi mimo pomocy: złe słowa. Nic nie robi, choć już umiał: zapomina. Naciska za późno: widzi za późno. Naciska w porę, a trzyma źle: ruch za trudny dla ręki.
4. Porównuj z normą dla tego samego ruchu, nie z innym ruchem. Próg jest trudniejszy od płyty także w zdrowej grze.
5. Pierwszą rundę testów zrób po to, żeby poznać normę. Zastąp nią liczby w `NORMA`.
6. Popraw jedną rzecz, najsilniejszą na liście, i zbierz następne osiem osób.

## Kod

Z.proba('skocz', czas, { ok, nacisk: 1.9, trzymanie: .5, pomoc: false }); kopiuj(Z.tekst()); // „1n29+!s38+!n74+s85t…”
for (const w of raport(linijki.map(odczytaj))) console.log(w.ruch, CO_ZROBIC[w.powod], w.ile);

## Próba

Czy z ośmiu przejazdów widać, której lekcji ludzie nie rozumieją i co w niej poprawić?

| Miara | zwykła wersja (mapa miejsc, w których ludzie giną) | odsetek porażek na ruch | przepis | Warunek |
|---|--:|--:|--:|---|
| trafnie wskazana lekcja i przyczyna (8 osób) (%) | 0 | 0 | 88,8 | > 75 |
| trafnie wskazana sama lekcja (%) | 74 | 85,5 | 90 |  |
| fałszywy alarm, gdy nic nie jest zepsute (%) | 100 | 98,3 | 10 | < 15 |
| długość zapisu jednej osoby (znaków) | null | null | 89 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba samouczek-pomiar-nauki`.

## Odrzucone

Odsetek porażek na ruch: trafia w lekcję częściej niż mapa, 85%, ale alarmuje w 98% zdrowych gier i nie mówi dlaczego. Jeden wspólny próg dla obu ruchów: fałszywy alarm za każdym razem.

## Odbiór

- [ ] Zapis z ośmiu telefonów da się wkleić w jednej wiadomości.
- [ ] W zapisie nie ma imienia, nazwy telefonu ani daty.
- [ ] Zdrowa wersja gry daje pustą listę w dziewięciu przypadkach na dziesięć.

## Granice

Zepsute lekcje i osoby są symulowane, a normy pochodzą z tego modelu. Najsłabiej wychodzi „ruch za trudny dla ręki”: rozpoznany tylko w 38% prób, bo zlewa się ze zwykłą trudnością skoku. Pięć osób wystarcza słabiej: fałszywy alarm w 20% zamiast 10.

## Źródło

[Z] trafna lekcja i przyczyna 0 (mapa miejsc) → 0 (odsetek porażek) → 89%; sama lekcja 74 → 85 → 90%; fałszywy alarm 100 → 98 → 10%; po 12 osobach 91% i 3%; zapis jednej osoby 89 znaków; siedem rodzajów usterek, po 60 grup. [K] Projekt to hipoteza, a test to doświadczenie: patrz, co ludzie robią, nie co mówią, Mike Ambinder, Valve, GDC 2009. [K] Osobne zdarzenie dla każdego kroku samouczka, Elran Ettinger 2025.
