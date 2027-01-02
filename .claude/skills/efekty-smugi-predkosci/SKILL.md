---
name: efekty-smugi-predkosci
description: "Smugi pędu na brzegach kadru: drobiny pyłu zawieszone w świecie, obok których przelatuje kamera. Sięgnij, gdy zryw nie różni się od zwykłej jazdy albo gdy kreski prędkości kłócą się ze skrętem i zasłaniają drogę."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: uroda, szlif
  sprawdzony: 2027-01-02
---

# Smugi pędu

## Problem

Dzisiejsze smugi wiatru rodzą się także na środku kadru, są jasne na jasnym piasku i przy 45 m/s jest ich nawet więcej niż przy 80. Nie mówią więc nic o prędkości.

## Przepis

1. Rozsyp 600 drobin w pudle 44 × 24 × 64 m, które jedzie z kamerą. Drobina, która z niego wypadnie, wraca z drugiej strony (`fract`), więc procesor nie robi nic.
2. Kreska łączy dwa prawdziwe miejsca na ekranie: gdzie drobina była 1/45 s temu i gdzie jest teraz. Do tego potrzebna jest macierz kamery z tamtej chwili. Skręt i przechył zgadzają się wtedy same.
3. Zostaw wolny środek: elipsę z drogą i jeźdźcem. Smugi pojawiają się dopiero za nią.
4. Połowę drobin zrób ciemną, połowę jasną. Jasne giną na piasku, ciemne na cieniu i w burzy.
5. Liczbę smug weź z `ile(v, zryw)`: zero do 52 m/s, pełnia przy zrywie. Zwykła jazda ma być czysta, żeby zryw było widać.
6. Kreski krótsze niż kilka pikseli wygaszaj. Inaczej migoczą jak śnieg.
7. Przy ustawieniu „mniej ruchu” wyłącz je zupełnie.

## Kod

const d = drobiny(los); // raz przy starcie, 600 × 4 liczby
rysuj(VS, FS, [1, 1], d, { uVP0: kameraSprzed45tejSekundy, uGdzie: [x - wiatrX * t, y, z - wiatrZ * t], uIle: ile(v, zryw), uMin: .75 * dpr, uWolne: [0, -.12, .62, .62] });

## Próba

Czerw robi zryw do 80 m/s. Jak pokazać pęd na brzegach kadru, nie zasłaniając drogi i nie kłamiąc w zakręcie?

| Miara | zwykła wersja | kreski przyklejone do ekranu | pył w świecie, w całym kadrze | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| brzeg kadru, na którym widać pęd (% oczek po 1,5°) | 7,6 | 26,2 | 52,9 | 42,6 | > 35 |
| smugi na środku kadru, gdzie patrzy gracz (% ich widocznej zmiany obrazu) | 11,5 | 0 | 25,5 | 0 | < 5 |
| kierunek smug różni się od prawdziwego ruchu (°, 8 najszybszych chwil przejazdu) | 6,7 | 12,6 | 4 | 3,4 | < 5 |
| smugi przy zwykłej jeździe, 45 m/s (% tych przy 80 m/s) | 137 | 100 | 0 | 0 | < 10 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-smugi-predkosci`. Ta sama chwila zrywu. Po lewej, dziś: smug praktycznie nie widać. W środku, kreski przyklejone do ekranu: wszystkie na niebie, na piasku znikają. Po prawej, przepis: krótkie jasne i ciemne smugi na brzegach, środek wolny.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Kreski promieniste przyklejone do ekranu: w zakręcie pokazują kierunek, w którym nic nie jedzie, a na piasku ich nie widać. Te same drobiny w całym kadrze: widać je najlepiej, ale co czwarta przechodzi przez środek, gdzie gracz szuka przeszkody.

## Odbiór

- [ ] Przy zwykłej jeździe smug nie ma.
- [ ] Podczas zrywu widać je po obu stronach kadru, a droga i jeździec są wolni.
- [ ] W ostrym zakręcie smugi kładą się tak samo jak ziemia obok.

## Granice

Próba to osiem najszybszych chwil jednego przejazdu bota, kadr pionowy i akt III. W poziomie wolne pole trzeba ustawić na nowo. Widoczność liczy model wzroku, a nie ludzie. Smugi tylko pomagają: najsilniej o prędkości mówią bliskie przedmioty i wzór ziemi (`interfejs-predkosc-bez-licznika`).

## Źródło

[Z] zwykła wersja → przyklejone do ekranu → pył w całym kadrze → przepis: brzeg kadru, na którym widać pęd 8 → 26 → 53 → 43%; smugi na środku 11 → 0 → 26 → 0%; kierunek inny niż ruch obrazu 6,7 → 12,6 → 4,0 → 3,4°; smugi przy 45 m/s względem 80 m/s 137 → 100 → 0 → 0%.
