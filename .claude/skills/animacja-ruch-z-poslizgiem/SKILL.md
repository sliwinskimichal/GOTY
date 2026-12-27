---
name: animacja-ruch-z-poslizgiem
description: "Chód i bieg bez jeżdżących stóp: faza kroku z przebytej drogi, długość kroku z prędkości i długości nóg, stopa przybita do miejsca. Sięgnij, gdy postać chodzi po ekranie tytułowym, tłum idzie w tle albo stwór ma nogi."
disable-model-invocation: true
metadata:
  dziedzina: animacja
  pokoje: rozgrywka
  sprawdzony: 2026-12-27
---

# Chód bez poślizgu

## Problem

Klip chodu w stałym tempie przesuwa stopę po ziemi o 43 cm na krok. Dopasowanie samego tempa zmniejsza to do 2 cm, ale przy biegu robi 270 kroków na minutę zamiast 169.

## Przepis

1. Długość pary kroków bierz z `paraKrokow(v, h)`, gdzie `h` to wysokość biodra. Wzór działa tak samo dla człowieka, wielbłąda i stwora.
2. Faza rośnie z drogi, nie z czasu: `f += v · dt / paraKrokow`. Gdy postać staje, nogi stają razem z nią.
3. `podpora(v)` mówi, jaką część cyklu stopa stoi: 0,64 w spacerze, 0,37 w biegu. Między 1,9 a 2,3 m/s spacer przechodzi w bieg.
4. Stopa w podporze jest przybita do świata. Biodro przechodzi nad nią, a nogę zgina `postac-nogi-odwrotna-kinematyka`.
5. Miejsce następnego kroku liczy się w przód razem ze skrętem i wysokością terenu.
6. Biodra opadają o 2–4 cm dwa razy na cykl i wahają się na boki raz. Bez tego postać jedzie jak na wózku.

## Kod

const chod = new Chod(.92); const r = chod.krok(x, z, kat, v, dt, teren); biodra.y += r.biodra[0]; r.stopy.forEach((s, i) => noga(i, s.p));

## Próba

Skąd brać tempo chodu, żeby stopy nie jeździły po piasku?

| Miara | klip w stałym tempie | tempo klipu z prędkości | przepis: krok z prędkości, stopa przybita | Warunek |
|---|--:|--:|--:|---|
| stopa jedzie po ziemi na jeden krok (cm) | 42,5 | 2,1 | 0 | < 1 |
| najdłuższy poślizg jednej stopy (cm) | 111 | 11,9 | 0 | < 3 |
| rytm kroków obok ludzkiego (najgorszy z czterech prędkości) (%) | 30 | 60 | 8,8 | < 12 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba animacja-ruch-z-poslizgiem`.

## Odrzucone

Klip z tempem mnożonym przez prędkość: stopy prawie nie jadą, ale rytm odbiega od ludzkiego o 60% i bieg wygląda jak przewijanie.

## Odbiór

- [ ] Zostaw ślad w każdym miejscu, gdzie stopa stoi: ślady są punktami, a nie kreskami.
- [ ] Spacer 1,3 m/s ma około 120 kroków na minutę.
- [ ] Zatrzymanie i zakręt nie przesuwają stojącej stopy.

## Granice

Wzór na długość kroku zawyża rytm bardzo wolnego chodu o 9%. Trasa próby jest płaska i spokojna, ostrych zwrotów w biegu nie sprawdzano. W grze jeździec prawie nie chodzi, więc to przepis głównie dla ekranu tytułowego i tłumu.

## Źródło

[Z] poślizg na krok 42,5 → 2,1 → 0 cm, najdłuższy 111 → 12 → 0 cm, rytm obok ludzkiego 30 → 60 → 9%. [S] długość kroku z prędkości: R. McNeill Alexander 1976; kroki na minutę: badania chodu przy 1,00, 1,32 i 1,87 m/s oraz biegu z czujników. [K] błąd ok. 10% na odcinku drogi jest niewidoczny: B. Anguelov, GDC 2012.
