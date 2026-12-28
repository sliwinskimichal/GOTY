---
name: teren-plaskowyz-i-ostance
description: "Skały stołowe, ostańce i iglice między wydmami: jedna ława skalna w różnym wieku, z osypiskiem u stóp, oraz rachunek, gdzie je postawić. Sięgnij, gdy horyzont to same łagodne linie, gdy skały wyglądają jak walce albo gdy rozstawione na oko giną za wydmami lub stają przed celem."
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad, tresc
  sprawdzony: 2026-12-28
---

# Płaskowyże i ostańce

## Problem

Wydmy mają same łagodne linie, więc oko nie ma czego złapać. Zwykły sposób, czyli losowe bryły za drogą, zawodzi: wielkie wydmy zakrywają je w trzech kadrach na cztery, a te, które widać, stają czasem przed celem.

## Przepis

1. Zbuduj jedną bryłę: od 40% wysokości w górę ściana 82°, niżej osypisko 35°.
2. Rzeźb ją wodą tym samym prawem co masyw (`teren-erozja`), bez unoszenia gruntu.
3. Wiek ustaw tym, ile zostało z wierzchołka: 75% to płaskowyż, 40% ostaniec, 12% iglica. Liczba kroków nic nie mówi, u nas wychodzi od 8 do 85.
4. Odchudź siatkę do 1500 trójkątów. Cztery kształty starczą na całą trasę, jeśli stoją obrócone, a dwa takie same dzielą co najmniej 2 km.
5. Miejsca policz, nie losuj. Wypisz wszystkie możliwe: co 100 m, po obu stronach, w czterech odległościach i trzech wysokościach.
6. Dla stu kadrów z trasy zapisz linię wydm na tle nieba. Odrzuć każde miejsce, które choć raz stanęłoby przed celem.
7. Bierz po kolei to, które wypełnia najwięcej pustych kadrów. Stopa skały zostaje 12 m za drogą, więc jazda się nie zmienia.
8. Warstwy i kolor weź ze wspólnej listy ław (`obiekty-skala-warstwy`), żeby pasowały do bliskich skał.

## Kod

const skaly = [[.4, 80, 1.3], [.75, 95, 1.5], [.12, 80, 1.2], [.55, 70, 1]].map(([zostaje, R, wydl], i) => ostaniec({ zostaje, R, wydl, ziarno: i + 1 }));
const siatki = skaly.map((o) => siatka(o, 1500));                         // raz przy starcie, potem same kopie
const k = kandydaci({ srodek, pas, grunt, skaly, zajete });               // zajete: ruiny i posągi [{x, s, r}]
const { miejsca, puste } = dobierz(kadry, k, cel, { pol });               // przy układaniu trasy; wynik zapisz w poziomie

## Próba

Czy nad wydmami zawsze stoi pion, który od razu czyta się jako skałę?

| Miara | zwykła wersja | stożki z szumu, postawione losowo | walce z szumem, postawione losowo | skały z przepisu, postawione losowo | skały z przepisu co 1100 m, raz z lewej, raz z prawej | przepis | Warunek |
|---|--:|--:|--:|--:|--:|--:|---|
| kadry, w których skała wystaje ponad 2° nad wydmy (%) | 0 | 14 | 22 | 26 | 72 | 98 | > 85 |
| jaka część obrysu skały to pionowa ściana (%) | null | 28,7 | 75,2 | 74,8 | 77,5 | 75,8 | > 50 |
| kadry, w których zasłania kierunek celu (%) | 0 | 6 | 6 | 38 | 6 | 0 | < 5 |
| skał na całą trasę | 0 | 12 | 12 | 12 | 12 | 12 |  |
| trójkąty jednej skały | null | null | null | null | null | 1500 | < 2000 |
| liczenie czterech różnych skał (ms) | null | null | null | null | null | 529 | < 1500 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-plaskowyz-i-ostance`. Dwa miejsca trasy, słońce 24°. Zwykła wersja: same łagodne linie wydm. Co 1100 m: skały małe albo ucięte brzegiem kadru, dopiero na drugim miejscu jedna wyraźna z prawej. Przepis: na pierwszym miejscu wielka skała z płaskim szczytem z prawej i dwie mniejsze w głębi, na drugim jedna wyraźna przed górą.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Losowe miejsca: te same skały widać w 26% kadrów, a w 38% zasłaniają cel. Równy rytm co 1100 m, raz z lewej, raz z prawej: 72%. Miejsca w siodłach grzbietu: też około trzech czwartych, ale cel zasłaniały dwa razy częściej niż losowe. Stożek z szumu: pion to tylko 29% obrysu, więc wygląda jak kolejna wydma. Miękka skała pod ławą: po 30 krokach z wieży zostaje niski kopiec.

## Odbiór

- [ ] Na pionowym telefonie prawie w każdym kadrze jedna skała wystaje ponad wydmy.
- [ ] Skała nigdzie na trasie nie stoi na tle celu.
- [ ] Obok siebie nie stoją dwie takie same.
- [ ] Stopa jest zasypana, a między skałą i piaskiem nie widać szczeliny.

## Granice

Miejsca są policzone dla tej trasy, tych wydm i tej kamery. Po zmianie którejkolwiek z tych rzeczy trzeba wybrać je od nowa. Planowanych ruin i posągów jeszcze nie uwzględniono: podaj je w `zajete`. Oczko 4 m to kształt z daleka, ścianę tuż przy drodze trzeba ubrać pęknięciami. Około 7,9 km dwa kadry na sto zostały puste.

## Źródło

[Z] kadry ze skałą ponad 2° nad wydmami (bez skał → stożki losowo → walce losowo → nasze skały losowo → nasze co 1100 m → przepis) 0 → 14 → 22 → 26 → 72 → 98%; zasłonięty cel 0 → 6 → 6 → 38 → 6 → 0%; pion w obrysie 29 → 75 → 75 → 78 → 76%; po 12 skał; cztery bryły 529 ms, wybór z 12 864 miejsc 110 ms. Miejsca wybrane na 101 kadrach, sprawdzone na 50 innych. [K] trzy profile (iglica, ostaniec, płaskowyż) i osypisko do 35% wysokości: jeiel85/red-mesa-rally, MIT. [S] płaskowyż jest szerszy niż wyższy, ostaniec węższy; ściana cofa się pionowo, bo odpadają płyty wzdłuż pęknięć.
