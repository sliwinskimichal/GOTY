---
name: teren-normalne-z-wysokosci
description: "Światło wydm liczone w każdym pikselu ze wzoru zamiast z mapy: grań i zsyp są ostre z bliska i z daleka, a rysunek nie migocze. Sięgnij, gdy wydmy wyglądają jak z plasteliny, gdy granica światła jest rozmyta albo gdy mapy terenu zajmują za dużo pamięci."
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad, uroda
  sprawdzony: 2026-12-28
---

# Światło wydm ze wzoru

## Problem

Dzisiejsza mapa nachyleń ma jeden punkt na 2 metry i leży metr obok terenu, bo zapisana jest w węzłach siatki, a czytana w środkach oczek. Zsyp małej wydmy ma w poziomie 1–3 m, więc rozmywa się w smugę.

## Przepis

1. Do tekstury włóż tylko to, co gładkie: przesunięcie fali i wysokość wydmy. Kafel 512 na 512 obejmuje 2 km i zajmuje 2 MB.
2. Ostrą grań i zsyp licz w pikselu, tym samym wzorem na przekrój wydmy, z którego powstaje wysokość.
3. Nachylenie weź jako różnicę wysokości przekroju na dwóch końcach piksela. Bliska wydma jest ostra, a daleka sama się wygładza.
4. Nachylenia form dodawaj do siebie, a normalną zrób raz, na końcu. Mieszanie gotowych normalnych spłaszcza wszystko.
5. Tam, gdzie mniejsze wydmy gasną, dodaj człon wysokość razy nachylenie maski. Bez niego na granicy zostaje jasna smuga.
6. Fale kafla muszą mieć całkowitą liczbę powtórzeń na boku, a szum na ostatniej dziesiątej części boku przechodzi w szum z drugiego brzegu. Wtedy nie widać szwu.
7. Musisz zostać przy mapie nachyleń? Użyj `nachylenia`: liczy średnią dla oczka i kładzie ją na jego środku.

## Kod

vec3 m, g = grzbietyN(tGrz, p.x - srodek, p.y, od, krok, m);             // wielkie grzbiety i maska dla mniejszych
vec4 fz; vec2 gf; vec3 k = wydmyZFazy(tFaza, p, dFdx(p), dFdy(p), fz, gf); // średnie i małe wydmy; fz: miejsce na wydmie, dla osypów i dymienia grani
vec3 n = normalnaTerenu(k.yz, k.x, m, vec2(g.y, g.z - g.y * skretTrasy)); // skretTrasy: o ile środek ucieka w bok na metr

## Próba

Skąd brać światło na wydmach: z wierzchołków, z mapy wysokości, z mapy nachyleń czy ze wzoru?

| Miara | zwykła wersja | różnice z jednej mapy wysokości | normalne wymieszane | dzisiejsza mapa nachyleń | poprawiona mapa nachyleń | przepis | Warunek |
|---|--:|--:|--:|--:|--:|--:|---|
| błąd światła na wydmach (% pełnego słońca) | 6,6 | 4,4 | 9,6 | 5,7 | 2,8 | 1,9 | < 3 |
| piksele z grubym błędem (%) | 14,4 | 8 | 12,7 | 12,2 | 4,9 | 2,5 | < 5 |
| migotanie przy ruchu o pół metra (%) | 0,7 | 0,68 | 0,62 | 0,85 | 0,71 | 0,6 | < 3 |
| pamięć (MB) | 0 | 12 | 2 | 5,3 | 5,3 | 2 |  |
| GLSL wobec JS, nachylenie | null | null | null | null | null | 0,000053 | < 0,001 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-normalne-z-wysokosci`. Ta sama wydma po lewej sześć razy. Prawdziwy teren: ostre, kręte zsypy i czysta grań. Światło z wierzchołków i z mapy wysokości: gładki, plastelinowy bok. Normalne wymieszane: rysunek jest, ale blady. Dzisiejsza mapa nachyleń: zsypy rozmyte w smugi. Przepis: rysunek jak w prawdziwym terenie.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedna mapa wysokości całej okolicy z oczkiem 4 m: 12 MB, a grań i tak rozmyta (błąd 4,4%). Mieszanie normalnych: 9,6%, gorzej niż światło z wierzchołków. Dokładniej policzona mapa nachyleń: 2,8%, dobra, gdy nie znasz wzoru na teren, ale waży dwa i pół raza więcej niż kafel fal.

## Odbiór

- [ ] Granica światła i cienia na grani ma w zbliżeniu szerokość jednego, dwóch pikseli.
- [ ] Przy powolnej jeździe daleki stok nie migocze.
- [ ] Na brzegu kafla, co 2048 m, nie widać linii.
- [ ] Wysokość z tego samego wzoru zgadza się z kolizją i z miejscem stawiania przedmiotów.

## Granice

Wzór działa dla form, które da się opisać falą; skał ani budowli tak nie policzysz. Każdy piksel czyta kafel cztery razy, a tabelę grzbietów dwa razy na każdy grzbiet, więc koszt na telefonie trzeba jeszcze zmierzyć. Rzucone cienie to osobny przepis (`teren-cien-terenu`).

## Źródło

[Z] błąd światła na wydmach wobec czterech promieni na piksel (z wierzchołków → z mapy wysokości → normalne wymieszane → dzisiejsza mapa nachyleń → poprawiona mapa → przepis) 6,6 → 4,4 → 9,6 → 5,7 → 2,8 → 1,9%; piksele z grubym błędem 14 → 8 → 13 → 12 → 5 → 2,5%; pamięć 0 → 12 → 2 → 5,3 → 5,3 → 2 MB. Przesunięcie o metr sprawdzone w kodzie gry. [K] Różnica całki wzoru na dwóch końcach piksela, podzielona przez jego szerokość, zamiast wartości w środku: Inigo Quilez, „Filterable procedurals” i „Bandlimited synthesis”.
