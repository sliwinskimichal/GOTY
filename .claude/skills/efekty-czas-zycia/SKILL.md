---
name: efekty-czas-zycia
description: Ile sekund efekt ma, zanim wyjedzie z kadru, i jak podzielić ten czas między błysk, piasek, iskry i kurz. Sięgnij, gdy gra jest szybka, kurz zasłania drogę albo telefon liczy cząstki, których nikt nie widzi.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, stabilnosc
  sprawdzony: 2027-01-02
---

# Efekt żyje tyle, ile go widać

## Problem

Kłęby pyłu żyją dziś 1,6–3,8 s, a kamera mija miejsce uderzenia po mniej więcej pół sekundzie. 87% ich życia mija poza kadrem.

## Przepis

1. Dla każdej drobiny policz `okno`: po ilu sekundach wyjdzie dołem, bokiem albo za kamerę. Przy 60 m/s miejsce na ziemi obok jeźdźca widać 0,3–0,4 s.
2. Życie to część tego okna według roli: główny kształt połowa do trzech czwartych, ziarna i kurz od 0,6 do całości, iskry od 0,3. Błysk zawsze 2–3 klatki.
3. Drobin widocznych krócej niż 0,15 s nie twórz wcale. W nagraniu z gry to co trzeci kłąb. Połowa z nich rodzi się tam, gdzie gruz spada już za kamerą.
4. Nic ważnego nie może zaczynać się po połowie okna. Kto chce dłuższego efektu, niech go niesie z jazdą albo rzuci do przodu, zamiast wydłużać życie.
5. Każda cząstka zaczyna gasnąć w innej chwili. Jednakowe czasy gaszą chmurę naraz.
6. Blisko kamery kłąb ma się rozstępować, zamiast zalewać kadr.
7. W pasie, w którym gracz szuka przeszkody, zmniejsz krycie kurzu o trzy czwarte.
8. To, co ma zostać, zapisz w terenie jako ślad, a nie jako długo żyjący kurz.

## Kod

const T = okno({ p: [dx, dy, dz], w: [vx, vy, vz], opor: 1.5, R: 6 }, { ...KAMERA, v }); // względem postaci, metry i m/s
const zyje = zycie('pyl', T, los()); if (zyje) dodaj(zyje); // 0 = nie twórz; w shaderze krycieZycia, przedKamera i pasDrogi z GLSL

## Próba

Jak długo ma żyć efekt, obok którego kamera przelatuje w pół sekundy?

| Miara | zwykła wersja | wszystko trzy razy krócej | przepis | Warunek |
|---|--:|--:|--:|---|
| życie kłębów pyłu, które mija poza kadrem (%) | 86,6 | 61,7 | 2,1 | < 10 |
| ile sekund życia kłębów trzeba policzyć (dzisiaj = 100) (%) | 100 | 33,3 | 10,4 | < 25 |
| pył zasłania drogę przed jeźdźcem (ponad 30 %), na minutę jazdy (s) | 3,6 | 4,7 | 2,5 | < 3,6 |
| krycie całego kadru w pierwszych 0,3 s po uderzeniu (%) | 7,6 | 10 | 8,7 | > 7,5 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-czas-zycia`. To samo prawdziwe lądowanie z gry. Cztery kadry po lewej, dziś: po 0,3 i 0,5 s kurz przykrywa dolną połowę obrazu. Po prawej, przepis: mocna chmura po 0,1 i 0,3 s, a po 0,5 s droga jest czysta.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wszystko trzy razy krócej: dalej 62% życia mija poza kadrem, a droga jest zasłonięta dłużej niż dziś, bo kłęby szybciej rosną.

## Odbiór

- [ ] Pół sekundy po lądowaniu widać następną przeszkodę.
- [ ] W pierwszych 0,3 s uderzenie jest co najmniej tak mocne jak przedtem.
- [ ] Po zmianie prędkości albo kamery czasy liczą się same.

## Granice

Stałe `KAMERA` to środek z jednego przejazdu w pionie. W poziomie kadr jest szerszy, więc okno jest dłuższe. Rachunek nie widzi terenu ani skał, które zasłaniają kurz. Sceny filmowe i zwolniony czas mają własne okno. Próg „mniej zasłaniania niż dziś” ustaliliśmy po zmierzeniu dzisiejszej gry.

## Źródło

[Z] dziś → wszystko trzy razy krócej → przepis, 220 uderzeń nagranych w prawdziwej grze przez 148 s jazdy: życie kłębów poza kadrem 87 → 62 → 2%; sekundy życia do policzenia 100 → 33 → 10; droga zasłonięta 3,6 → 4,7 → 2,5 s na minutę; krycie kadru w pierwszych 0,3 s 7,6 → 10 → 8,7%. Nagranie robi `.claude/warsztat/sceny/uderzenia.mjs`.
