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

W cieniu świeci tylko niebo, a w dolinie widać go mniej. Bez tej poprawki doliny są średnio o 19% za jasne. Dzisiejsza gra zgaduje z wypukłości powtarzalnego kafla: maluje paski na każdej małej wydmie, a wielkiej doliny nie zauważa.

## Przepis

1. Weź same wielkie formy, z oczkiem 32 m. To światło zmienia się powoli, więc gęstsza mapa niczego nie poprawia.
2. Policz kąt horyzontu w ośmiu kierunkach, tym samym przejazdem co dalekie cienie (`teren-cien-terenu`).
3. W każdym kierunku zsumuj światło nieba od horyzontu do zenitu z uwzględnieniem pochylenia gruntu. Wzór jest w `ileNieba`, z jednym arkusem tangensa na kierunek.
4. Podziel przez to, ile dostałby taki sam stok bez sąsiadów. Dzięki temu równy grunt i gładki stok mają 1, a nie szary odcień.
5. Mnóż tylko światło nieba, nigdy słońce.
6. Zapisz jeden bajt na punkt: 100 KB na całą trasę. Gdy brakuje miejsc na tekstury, włóż to do wolnego kanału mapy dalekich cieni.

## Kod

const n = niebo(W32, nx, ns, 32, 32);                 // raz przy starcie; W32: wysokości wielkich form co 32 m
tekstura(gl.R8, nx, ns, n);
// shader: kolor = piasek * (slonce * cien * max(0., dot(N, L)) + swiatloNieba(N) * texture(tNiebo, uv).r);

## Próba

Czy niecki i doliny między wydmami dostają tyle światła nieba, ile powinny?

| Miara | zwykła wersja | dzisiejsza: wypukłość kafla | wysokość minus rozmyta wysokość | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| błąd światła nieba w dolinach (% pełnego nieba) | 18,7 | 12,2 | 16,1 | 4,4 | < 5 |
| błąd światła nieba na całym terenie (%) | 6,8 | 5,4 | 6,4 | 1,5 | < 3 |
| jaka część terenu w ogóle traci ponad dziesiątą część nieba (%) | 19,7 | 19,7 | 19,7 | 19,7 |  |
| pamięć (KB) | 0 | 1024 | 822 | 101 | < 200 |
| liczenie przy starcie (ms) | null | null | null | 116 | < 200 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-zaglebienia`. Sam udział nieba, bez koloru: biel to pełne niebo, czerń 70% i mniej. Prawdziwe niebo: jasna droga, ciemne zbocza i doliny, na nich drobne paski małych wydm. Zwykła wersja: wszystko białe. Dzisiejsza: szara droga i paski bez dolin. Wysokość minus rozmyta: czarne smugi pod graniami, zbocza za jasne. Przepis: ciemne doliny i zbocza jak w prawdziwym, tylko bez drobnych pasków.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wysokość minus rozmyta wysokość: tania i częsta sztuczka, ale w dolinach prawie tak zła jak brak poprawki (16 wobec 19%). Osobny wzór na ciemniejszą stopę zsypu średniej wydmy: doliny 4,1 zamiast 4,4%, za to reszta terenu trochę gorsza, więc nie wart dodatkowego liczenia. Oczko 16 m i dwanaście kierunków: bez różnicy.

## Odbiór

- [ ] Droga na otwartym terenie ma tę samą jasność przed zmianą i po niej, z dokładnością do kilku procent.
- [ ] Podnóże wielkiej wydmy w cieniu jest ciemniejsze niż jej grań.
- [ ] W pełnym słońcu różnicy prawie nie widać. Jeśli widać, mnożysz także słońce.

## Granice

Na wydmach to łagodny efekt: ponad dziesiątą część nieba traci około 20% widocznego terenu. Nie liczy ciepłego światła odbitego od oświetlonego piasku, które część tej ciemności cofa. Budowle i skały potrzebują osobnego zaciemnienia styku z gruntem.

## Źródło

[Z] błąd światła nieba w dolinach, czyli tam, gdzie widać go mniej niż 90% (bez poprawki → dzisiejsza wypukłość → wysokość minus rozmyta → przepis), 18,7 → 12,2 → 16,1 → 4,4%; na całym terenie 6,8 → 5,4 → 6,4 → 1,5%; wzorzec: szesnaście kierunków i wzrok na 6 km. [K] Cień terenu liczony w południe jako tanie zaciemnienie dolin: wolffe/three.js-skills, MIT.
