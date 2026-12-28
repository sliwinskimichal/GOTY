---
name: teren-normalne-z-wysokosci
description: "Światło wydm liczone w każdym pikselu ze wzoru zamiast z mapy: grań i zsyp są ostre z bliska i z daleka, a rysunek nie migocze. Sięgnij, gdy wydmy wyglądają jak z plasteliny, gdy granica światła jest rozmyta, gdy daleki stok wygląda jak pokreślony ołówkiem albo gdy mapy terenu zajmują za dużo pamięci."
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
2. Ostrą grań i zsyp licz w pikselu, tym samym wzorem na przekrój wydmy, z którego powstaje wysokość. Nachylenie to różnica wysokości przekroju na dwóch końcach piksela.
3. Odległość od każdej wielkiej grani policz w wierzchołkach i podaj do piksela (`grzbietyD`). Światło zmienia wtedy stronę dokładnie na krawędzi siatki.
4. Średnie i małe wydmy znikają z odległością, tak samo w wysokości i w świetle (`ileWydm`): średnie między 1,2 a 3 km, małe między 200 a 500 m. Dalej zsyp ma mniej niż 2–3 piksele i zostają po nim cienkie kreski.
5. Na stoki wielkiej wydmy stromsze niż 24° mniejszych nie wpuszczaj. Przy zanikaniu dodaj człon wysokość razy nachylenie maski, inaczej na granicy zostaje jasna smuga.
6. Nachylenia form dodawaj do siebie, a normalną zrób raz, na końcu. Mieszanie gotowych normalnych spłaszcza wszystko.
7. Fale kafla muszą mieć całkowitą liczbę powtórzeń na boku, a szum na ostatniej dziesiątej części boku przechodzi w szum z drugiego brzegu. Musisz zostać przy mapie nachyleń? Użyj `nachylenia`.

## Kod

vec3 m, g = grzbietyD(tGrz, vD0, vD1, p.y, od, krok, m);                 // vD0, vD1: odległości od grani z shadera wierzchołków
vec4 fz; vec2 gf; vec3 k = wydmyZFazy(tFaza, p, dFdx(p), dFdy(p), ileWydm(odleglosc), fz, gf); // średnie i małe wydmy
vec3 n = normalnaTerenu(k.yz, k.x, m, vec2(g.y, g.z - g.y * skretTrasy)); // skretTrasy: o ile środek ucieka w bok na metr

## Próba

Skąd brać światło na wydmach: z wierzchołków, z mapy wysokości, z mapy nachyleń czy ze wzoru?

| Miara | zwykła wersja | różnice z jednej mapy wysokości | normalne wymieszane | dzisiejsza mapa nachyleń | poprawiona mapa nachyleń | przepis | Warunek |
|---|--:|--:|--:|--:|--:|--:|---|
| błąd światła na wydmach (% pełnego słońca) | 6,9 | 4,9 | 7,5 | 6,9 | 2,9 | 2,1 | < 3 |
| piksele z grubym błędem (%) | 14,7 | 8,8 | 8,7 | 14,8 | 3,4 | 2,1 | < 5 |
| migotanie przy ruchu o pół metra (%) | 0,71 | 0,69 | 0,56 | 0,82 | 0,65 | 0,55 | < 3 |
| cienkie kreski na stokach dalej niż 300 m (% pikseli) | 0,19 | 2,6 | 3,8 | 3,9 | 5 | 1 | < 3 |
| pamięć (MB) | 0 | 12 | 2 | 5,3 | 5,3 | 2 |  |
| GLSL wobec JS, nachylenie | null | null | null | null | null | 0,000055 | < 0,001 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-normalne-z-wysokosci`. Ta sama wydma po lewej sześć razy. Prawdziwy teren: ostre, kręte zsypy i czysta grań. Światło z wierzchołków i z mapy wysokości: duże zsypy są, ale stok między nimi jest gładki, plastelinowy. Normalne wymieszane: rysunek jest, ale blady. Dzisiejsza mapa nachyleń: zsypy miękkie. Przepis: rysunek jak w prawdziwym terenie.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Jedna mapa wysokości całej okolicy z oczkiem 4 m: 12 MB, a grań i tak rozmyta (błąd 4,9%). Mieszanie normalnych: 7,5%, gorzej niż światło z wierzchołków. Dokładniej policzona mapa nachyleń: 2,9%, dobra, gdy nie znasz wzoru na teren, ale waży dwa i pół raza więcej i rysuje pięć razy więcej cienkich kresek na dalekich stokach. Bledsze światło na cienkich zsypach bez zmiany wysokości: kreski znikają, a błąd światła rośnie do 7,2%.

## Odbiór

- [ ] Granica światła i cienia na grani ma w zbliżeniu szerokość jednego, dwóch pikseli.
- [ ] Przy powolnej jeździe daleki stok nie migocze i nie ma na nim cienkich, równoległych kresek.
- [ ] Na brzegu kafla, co 2048 m, nie widać linii.
- [ ] Wysokość z tego samego wzoru zgadza się z kolizją i z miejscem stawiania przedmiotów.

## Granice

Wzór działa dla form, które da się opisać falą; skał ani budowli tak nie policzysz. Piksel czyta kafel cztery razy, a tabelę grzbietów trzy razy na każdy grzbiet, czyli razem dziesięć razy przy dwóch grzbietach; koszt na telefonie trzeba jeszcze zmierzyć. Rzucone cienie to osobny przepis (`teren-cien-terenu`).

## Źródło

[Z] błąd światła na wydmach wobec czterech promieni na piksel (z wierzchołków → z mapy wysokości → normalne wymieszane → dzisiejsza mapa nachyleń → poprawiona mapa → przepis) 6,9 → 4,9 → 7,5 → 6,9 → 2,9 → 2,1%; piksele z grubym błędem 15 → 9 → 9 → 15 → 3 → 2%; cienkie kreski dalej niż 300 m 0,2 → 2,6 → 3,8 → 3,9 → 5,0 → 1,0% pikseli; pamięć 0 → 12 → 2 → 5,3 → 5,3 → 2 MB. [K] Różnica całki wzoru na dwóch końcach piksela, podzielona przez jego szerokość, zamiast wartości w środku: Inigo Quilez, „Filterable procedurals” i „Bandlimited synthesis”.
