---
name: stworzenie-paszcza
description: Głowa stwora z kapturem, rogiem i czterema szczękami na zawiasach, z kłami, drobnymi zębami i gardłem. Sięgnij, gdy paszcza wygląda jak rozchylony kwiat lub skórka banana albo gdy głowa nie pasuje do reszty ciała.
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: tresc
  sprawdzony: 2026-12-27
---

# Paszcza na zawiasach

## Problem

Dzisiejsza głowa to pięć równych, gładkich płatów. Skorupa ma ledwie 26% szczegółu tułowia, przez szpary zamkniętej paszczy widać wnętrze, a zębów nie ma, tylko szczecina.

## Przepis

1. Zrób szczęki nierówne: szeroki kaptur u góry (110°), dwie boczne po 70°, dwie dolne po 55°. Góra i dół są wtedy oczywiste, a obrys nie przypomina kwiatu.
2. Kaptur zakończ hakiem, który zachodzi na dolne szczęki, i daj mu jeden duży róg oraz cztery mniejsze na brwiach (`rogi`).
3. Granicę dwóch szczęk opisz jedną zygzakowatą linią (`szew`). Sąsiedzi mają wspólny brzeg, więc zamknięta paszcza nie ma szpar.
4. Szczęka jest gruba: wierzch, spód i boki. Grubość maleje od zawiasu (1,05 m) ku czubkowi.
5. Łuski na szczękach zmniejszaj ku pyskowi, od 1,15 do 0,52 m szerokości, a ostatnie 16% długości zostaw gołe (`luskiSzczeki`). Goły dziób pokazuje, gdzie jest przód.
6. Otwieraj obrotem wokół zawiasu (`zawias`), nigdy przez mieszanie dwóch póz. Każda szczęka rusza trochę inaczej, kaptur ostatni (`kat`).
7. Zęby ustaw w trzech planach: wielkie kły na brzegach, drobne w środku, pierścienie w gardle, coraz mniejsze i ciemniejsze.
8. Łuski, zęby i rogi mnóż przez macierz ich szczęki (`kopiaNa`), żeby nic się nie rozjeżdżało.
9. Między szczękami rozepnij błonę do 40% ich długości (`blona`). Zasłania miejsce, w którym widać byłoby pustkę.

## Kod

const K = [0, 1, 2, 3, 4].map((i) => zawias(i, kat(otwarcie, i))); // pięć macierzy na klatkę, reszta stoi w pamięci

## Próba

Czy głowa wygląda jak część tego samego zwierzęcia i czy otwiera się jak paszcza?

| Miara | płaty jak dziś w grze | mieszanie póz po prostej | przepis | Warunek |
|---|--:|--:|--:|---|
| bogactwo skorupy głowy wobec tułowia (1 – takie samo) (×) | 0,26 | 1,6 | 1,6 | > 0,7 |
| zęby jaśniejsze od wnętrza, najgorsze światło (L·100) | 17,8 | 13,9 | 13,9 | > 12 |
| wnętrze widoczne przez szpary zamkniętej paszczy (%) | 4 | 0,21 | 0,21 | < 0,5 |
| długość szczęki w połowie ruchu (%) | 100 | 88,3 | 100 | > 99 |
| najmniejsza głowa, przy której widać: zamknięta, w połowie, otwarta (px CSS) | 5,6 | 8,9 | 8,5 | < 22 |
| tysięcy trójkątów głowy | 61,9 | 36,9 | 36,9 | < 45 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-paszcza`. U góry głowa z dzisiejszej gry, u dołu przepis, kolejno zamknięta, w połowie i otwarta. Nowa ma goły hak, róg i łuski drobniejące ku pyskowi, a po otwarciu wielkie kły przed ciemnym gardłem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Mieszanie dwóch póz po prostej: w połowie ruchu szczęka jest o 12% krótsza, jakby była z gumy. Pięć równych płatków z zębami za bardzo przypomina znane filmowe potwory. Łuski na głowie tej samej wielkości co na ciele: w próbie całego czerwia głowa z boku wyglądała jak pęk muszli i nie było widać dzioba.

## Odbiór

- [ ] Zamknięta głowa nie pokazuje wnętrza ani zębów.
- [ ] Przy karku łuski mają wielkość tych z ciała, przy pysku są o połowę mniejsze, a dziób jest goły.
- [ ] Szczęka ma stałą długość w całym ruchu.
- [ ] Zęby są jaśniejsze od wnętrza także w cieniu.

## Granice

Dzisiejsze płaty mają 10 m i widać je z większej odległości: stan paszczy czyta się od 5,6 px CSS, tutaj od 8,5 px. Przy głowie większej niż 20 px to bez znaczenia. Połysk i światło wnętrza opisuje `stworzenie-wnetrze-paszczy`.

## Źródło

[Z] szczegół skorupy wobec tułowia 0,26 → 1,6; widoczne wnętrze zamkniętej paszczy 4,0 → 0,21%; długość szczęki w połowie ruchu przy mieszaniu 88%, na zawiasie 100%; zęby jaśniejsze od wnętrza o 14 L; 36,9 tysiąca trójkątów wobec 61,9 dziś.
