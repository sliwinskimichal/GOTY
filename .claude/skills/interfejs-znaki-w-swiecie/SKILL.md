---
name: interfejs-znaki-w-swiecie
description: Znak „nurkuj”, „skocz”, „w lewo” i „w prawo” wykuty na samej przeszkodzie, czytelny z jadącej kamery w ostatniej chwili na reakcję. Sięgnij, gdy świat ma podpowiadać ruch bez napisu na ekranie.
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: rozgrywka, uroda
  sprawdzony: 2026-12-28
---

# Znaki w świecie

## Problem

Znak namalowany na piasku przed przeszkodą gracz ogląda prawie z boku, więc przy 60 m/s w ostatniej chwili na reakcję odczytuje 83% z nich, a 2,5 s wcześniej tylko 40%. Za wydmą nie widać go wcale.

## Przepis

1. Najpierw `gdzie({ co, przod })`: jeżeli rzecz ma ścianę zwróconą do gracza, wysoką na co najmniej 4 m, znak idzie na nią.
2. Znak zajmuje 88% wysokości ściany. Wielkość sprawdź liczbą `wielkosc(zasieg(manewr))`, czyli 12 px z odległości, z której gracz musi już wiedzieć, co zrobić.
3. Jasny kształt leży w ciemnej płycie bazaltu. Sama jasna farba na jasnym kamieniu ginie w słońcu.
4. Kształt jest ten sam co na przycisku: podwójny grot w dół to „Nurkuj”.
5. Na długiej płycie powtarzaj znak co około 34 m, żeby zawsze jakiś był na wprost.
6. Na piasku maluj tylko „w lewo” i „w prawo”, 2,5 raza dłuższe niż szersze. W dół i w górę na ziemi nic nie znaczą.
7. Obrys i starcie daje `znakM()` w shaderze: brzeg łapie światło, a farba jest miejscami wytarta.

## Kod

vec2 q = vec2(mod(pw.x + 17., 34.) - 17., srodek - pw.y) * 24. / bok; znakM(q, 0., 1., pw, vec3(1,0,0), m.alb, m.N, m.ao);

## Próba

Czy znak namalowany w świecie da się przeczytać, zanim będzie za późno na manewr?

| Miara | zwykła wersja (kwadrat na piasku) | wydłużony 2,5 raza (norma USA) | wydłużony 5 razy | tablica przy trasie | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| znaki odczytane w ostatniej chwili, w której jeszcze można zareagować (25 = zgadywanie) (%) | 83,1 | 84,5 | 87,9 | 100 | 98,3 | > 90 |
| znaki odczytane 2,5 s przed najpóźniejszym manewrem (%) | 40,3 | 63,1 | 67,5 | 96,3 | 83,9 | > 75 |
| odległość znaku od rzeczy, o której mówi (m) | 79,5 | 79,5 | 79,5 | 79,5 | 5 | < 10 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-znaki-w-swiecie`. Ta sama płyta z kamery gry w trzech wersjach. Kwadrat na piasku to cienka kreska, farba bez podkładu blednie na kamieniu, a znak w ciemnym bazalcie widać od razu na trzech filarach.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Kwadrat na piasku 83%, wydłużony 2,5 raza 85%, wydłużony 5 razy 88%. Tablica przy trasie ma 100% i 96% wcześniej, ale stoi 80 m przed przeszkodą i mówi o niej z daleka: zostaw ją dla rzeczy bez ściany.

## Odbiór

- [ ] Zrzut z chwili 1,05 s przed najpóźniejszym manewrem, w pełnej wielkości telefonu: znak nazywa ktoś, kto nie zna gry.
- [ ] Na przeszkodzie, przycisku i w ostrzeżeniu jest ten sam kształt.
- [ ] Znak stoi najdalej 10 m od rzeczy, o której mówi.

## Granice

Odczyt liczy model oka i uproszczona kamera pionowa, a nie ludzie. Znak na skale obok drogi i obraz w burzy nie były mierzone. Najsłabsze są niskie progi: 2,5 s wcześniej od 23 do 91% odczytów.

## Źródło

[Z] 20 płyt i progów trasy, 60 m/s: w ostatniej chwili 83 → 85 → 88 → 100 (tablica) → 98%, 2,5 s przed manewrem 40 → 63 → 68 → 96 → 84%, odległość od rzeczy 80 m i 5 m. [S] Znaki na jezdni wydłuża się 2,5 raza w USA, gdzie indziej nawet 10 razy.
