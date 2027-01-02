---
name: efekty-fazy-uderzenia
description: "Rozkład jednego uderzenia w czasie i jego wielkości policzone z siły: co wchodzi w pierwszej klatce, co chwilę później, co zostaje. Sięgnij, gdy cios jest miękki, mocny wygląda jak słaby albo wszystkie warstwy wybuchają naraz."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, szlif
  sprawdzony: 2027-01-02
---

# Uderzenie rozłożone w czasie

## Problem

Dziś wszystko rodzi się w jednej chwili, a pył natychmiast przykrywa resztę. Po 0,2 s główny kształt robi tylko 17% obrazu. Siła zmienia liczbę ziaren, a prawie nie zmienia wielkości.

## Przepis

1. Policz `fazy(sila, L)` i `wymiary(sila, L)`. L to promień tego, co uderza, a siła idzie od 0 do 1.
2. Czas rośnie jak L do potęgi 0,25. Kolos nie może uderzać w tempie kamyka.
3. Zanim coś uderzy (ostatnie 0,3 s), zgaś drobne efekty wokół tego miejsca. Duży cios potrzebuje czystego kadru.
4. Styk: 26 cienkich, ostrych strug, prawie pełnej długości już w pierwszej klatce. Trwa 3–6 klatek.
5. Ściana piasku rusza klatkę później, kurz dwie klatki później. Dzięki temu kurz nie zasłania styku.
6. Drugi, słabszy akcent dawaj tylko przy sile ponad 0,7.
7. Z siłą rośnie wielkość każdej warstwy, a nie jej jasność. Słaby cios jest mniejszy, ale tak samo wyraźny.
8. Wstrząs kamery ma szczyt w pierwszej klatce i gaśnie w 0,2–0,6 s. Kurz zostaje 2,7–5,9 s. Oba czasy też podaje `fazy`.

## Kod

const f = fazy(sila, L), w = wymiary(sila, L); // f.pyl.od, f.styk.do… sekundy od styku; w.R, w.wys, w.kurz metry
rysuj(STYK_VS, STYK_FS, [1, 1], kolce(los, { kier }), { uSt: [x, y, z, w.R], uCz: [f.styk.do, f.styk.sila] }); // reszta warstw: bryzg, pył, odłamki z ich przepisów

## Próba

Uderzenie ma cztery warstwy. Kiedy która ma wejść i co ma rosnąć z siłą, żeby cios było czuć od razu, a mocny różnił się od słabego?

| Miara | zwykła wersja | wszystko naraz | warstwy jedna po drugiej | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| ile obrazu 0,2 s po styku robi główny kształt (%) | 16,5 | 71,8 | 50 | 79,7 | > 75 |
| od styku do pełnego kontrastu (ms) | 70,8 | 62,5 | 283 | 79,2 | < 100 |
| najmniejszy krok wielkości między czterema siłami (%) | 19 | 17,9 | 16,4 | 18,1 | > 15 |
| wad w przeglądzie siedmiu cech (średnio) | 2,8 | 0,25 | 1 | 0,25 | < 0,5 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-fazy-uderzenia`. Górny rząd, dziś: po 0,25 s mgła bez kształtu, po 2,5 s nic. Środkowy, mocne uderzenie: kolce w pierwszej klatce, korona piasku po 0,25 s, rwąca się ściana po 0,67 s, kurz na ziemi po 2,5 s. Dolny, słabe: to samo, wyraźnie mniejsze.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wszystko w tej samej chwili: prawie tak samo dobre, ale kurz zasłania trochę więcej. Warstwy po kolei, każda po poprzedniej: pełny kontrast dopiero po 283 ms, więc cios się rozmywa. Szerokie płatki w chwili styku: wyglądały jak biały kwiat. Styk słabnący razem z siłą: słabe uderzenia zaczynały narastać.

## Odbiór

- [ ] Na pierwszej klatce po styku widać, gdzie uderzyło.
- [ ] Na stopklatce 0,2 s po styku widać jeden kształt.
- [ ] Dwa uderzenia o sile 0,5 i 1 odróżnisz bez liczb.
- [ ] `przeglad` z `efekty-siedem-cech` nie zgłasza wad.

## Granice

Próba to jedna kamera 45 metrów od uderzenia i jeden promień, 4,6 m. Dzisiejsze uderzenie dochodzi do pełnego kontrastu równie szybko, więc przepis go w tym nie poprawia. Dźwięku, zatrzymania klatki i wstrząsu nikt tu nie ocenił razem z obrazem. Czasy są z liczb i z opisów autorów, a nie z testów na ludziach.

## Źródło

[Z] zwykła wersja → wszystko naraz → jedna po drugiej → przepis: główny kształt po 0,2 s 17 → 72 → 50 → 80% obrazu; pełny kontrast po 71 → 63 → 283 → 79 ms; najmniejszy krok wielkości między czterema siłami 19 → 18 → 16 → 18%; wad w przeglądzie 2,8 → 0,3 → 1 → 0,3. [K] Kolejność warstw i cisza przed uderzeniem: rng-vfx (MRRengi, MIT) i opisy autorów na 80.lv, rozdział 06.
