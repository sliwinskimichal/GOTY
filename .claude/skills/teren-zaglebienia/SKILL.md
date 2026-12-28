---
name: teren-zaglebienia
description: Mapa tego, ile nieba widać z każdego miejsca, żeby doliny między wydmami były ciemniejsze niż otwarta droga. Sięgnij, gdy cienie są płaskie i wszędzie tak samo jasne, gdy podnóża wielkich wydm odklejają się od gruntu albo gdy ciemniejsze niecki wyglądają jak brudne plamy.
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uroda
  sprawdzony: 2026-12-28
---

# Doliny ciemniejsze od nieba

## Problem

W cieniu świeci tylko niebo, a w dolinie widać go mniej. Bez tej poprawki doliny są średnio o 12% za jasne. Dzisiejsza gra zgaduje z wypukłości powtarzalnego kafla: maluje paski na każdej małej wydmie, a wielkiej doliny nie zauważa.

## Przepis

1. Weź same wielkie formy, z oczkiem 32 m. To światło zmienia się powoli, więc gęstsza mapa niewiele poprawia, a waży cztery razy więcej.
2. Policz kąt horyzontu w ośmiu kierunkach, tym samym przejazdem co dalekie cienie (`teren-cien-terenu`).
3. W każdym kierunku zsumuj światło nieba od horyzontu do zenitu z uwzględnieniem pochylenia gruntu. Wzór jest w `ileNieba`, z jednym arkusem tangensa na kierunek.
4. Podziel przez to, ile dostałby taki sam stok bez sąsiadów. Dzięki temu równy grunt i gładki stok mają 1, a nie szary odcień.
5. Dolinki średnich wydm, których mapa nie zna, przyciemnij wzorem `dolinki`: na dnie ubywa 8% nieba. Wysokość wydmy i maska są już policzone, więc nie kosztuje to ani jednego odczytu.
6. Mnóż tylko światło nieba, nigdy słońce.
7. Zapisz jeden bajt na punkt: 100 KB na całą trasę. Gdy brakuje miejsc na tekstury, włóż to do wolnego kanału mapy dalekich cieni.

## Kod

const n = niebo(W32, nx, ns, 32, 32);                 // raz przy starcie; W32: wysokości wielkich form co 32 m
tekstura(gl.R8, nx, ns, n);
// shader: kolor = piasek * (slonce * cien * max(0., dot(N, L)) + swiatloNieba(N) * texture(tNiebo, uv).r * dolinki(wysokoscWydmy, ileWpuszczono));

## Próba

Czy niecki i doliny między wydmami dostają tyle światła nieba, ile powinny?

| Miara | zwykła wersja | dzisiejsza: wypukłość kafla | wysokość minus rozmyta wysokość | sama mapa | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| błąd światła nieba w dolinach (% pełnego nieba) | 11,9 | 8,2 | 9,1 | 5,4 | 4 | < 5 |
| błąd światła nieba na całym terenie (%) | 3,2 | 5,2 | 3,8 | 0,76 | 0,8 | < 3 |
| jaka część terenu w ogóle traci ponad dziesiątą część nieba (%) | 3,6 | 3,6 | 3,6 | 3,6 | 3,6 |  |
| pamięć (KB) | 0 | 1024 | 822 | 101 | 101 | < 200 |
| liczenie przy starcie (ms) | null | null | null | null | 110 | < 200 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-zaglebienia`. Sam udział nieba, bez koloru: biel to pełne niebo, czerń 70% i mniej. Prawdziwe niebo: jasna droga, szare zbocza z drobnymi paskami. Zwykła wersja: wszystko białe. Dzisiejsza: szara droga i jaskrawe paski. Wysokość minus rozmyta: czarne smugi pod graniami. Sama mapa: szare zbocza bez pasków. Przepis: szare zbocza i lekkie paski, najbliżej prawdziwego.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wysokość minus rozmyta wysokość: tania i częsta sztuczka, ale w dolinach prawie tak zła jak brak poprawki (9 wobec 12%), a na całym terenie gorsza. Sama mapa bez dolinek: 5,4 zamiast 4,0%. Oczko 16 m bez dolinek: też 4,0%, lecz 402 KB zamiast 101.

## Odbiór

- [ ] Droga na otwartym terenie ma tę samą jasność przed zmianą i po niej, z dokładnością do kilku procent.
- [ ] Podnóże wielkiej wydmy w cieniu jest ciemniejsze niż jej grań.
- [ ] W pełnym słońcu różnicy prawie nie widać. Jeśli widać, mnożysz także słońce.

## Granice

Na wydmach o naturalnym stoku to słaby efekt: ponad dziesiątą część nieba traci tylko 3,6% widocznego terenu. Warto dopiero przy skałach, wąwozach i niecce. Nie liczy ciepłego światła odbitego od oświetlonego piasku, które część tej ciemności cofa. Budowle i skały potrzebują osobnego zaciemnienia styku z gruntem.

## Źródło

[Z] błąd światła nieba w dolinach, czyli tam, gdzie widać go mniej niż 90% (bez poprawki → dzisiejsza wypukłość → wysokość minus rozmyta → sama mapa → przepis), 11,9 → 8,2 → 9,1 → 5,4 → 4,0%; na całym terenie 3,2 → 5,2 → 3,8 → 0,8 → 0,8%; wzorzec: szesnaście kierunków i wzrok na 6 km. [K] Cień terenu liczony w południe jako tanie zaciemnienie dolin: wolffe/three.js-skills, MIT.
