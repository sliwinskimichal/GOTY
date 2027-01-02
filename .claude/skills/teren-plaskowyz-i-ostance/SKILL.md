---
name: teren-plaskowyz-i-ostance
description: "Skały stołowe, ostańce i iglice między wydmami: jedna ława skalna w różnym wieku, z osypiskiem u stóp, oraz rachunek, gdzie je postawić. Sięgnij, gdy horyzont to same łagodne linie, gdy skały wyglądają jak walce albo gdy rozstawione na oko giną za wydmami lub stają przed celem."
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad, tresc
  sprawdzony: 2027-01-02
---

# Płaskowyże i ostańce

## Problem

Wydmy mają same łagodne linie, więc oko nie ma czego złapać. Zwykły sposób, czyli losowe bryły za drogą, zawodzi: w dziewięciu kadrach na dziesięć giną za wydmami, a w co szóstym stoją w świetle celu.

## Przepis

1. Zbuduj jedną bryłę: od 40% wysokości w górę ściana 82°, niżej osypisko 35°.
2. Rzeźb ją wodą tym samym prawem co masyw (`teren-erozja`), bez unoszenia gruntu.
3. Wiek ustaw tym, ile zostało z wierzchołka: 75% to płaskowyż, 40% ostaniec, 12% iglica. Liczba kroków nic nie mówi, u nas wychodzi od 8 do 85.
4. Odchudź siatkę do 1500 trójkątów. Cztery kształty starczą na całą trasę, jeśli stoją obrócone, a dwa takie same dzielą co najmniej 2 km.
5. Miejsca policz, nie losuj. Wypisz wszystkie możliwe: co 100 m, po obu stronach, w czterech odległościach i trzech wysokościach.
6. Dla stu kadrów z trasy zapisz linię wydm na tle nieba i to, jak daleko widać w mgle (`widac`). Odrzuć każde miejsce, które choć raz wejdzie w światło celu. To światło rośnie z drogą, więc szerokość wolnego pasa podaj jako funkcję kadru (`wolne`).
7. Bierz po kolei to, które wypełnia najwięcej pustych kadrów. Stopa skały zostaje 12 m za drogą, więc jazda się nie zmienia.
8. Warstwy i kolor weź ze wspólnej listy ław (`obiekty-skala-warstwy`), żeby pasowały do bliskich skał.

## Kod

const skaly = [[.4, 80, 1.3], [.75, 95, 1.5], [.12, 80, 1.2], [.55, 70, 1]].map(([zostaje, R, wydl], i) => ostaniec({ zostaje, R, wydl, ziarno: i + 1 }));
const siatki = skaly.map((o) => siatka(o, 1500));                         // raz przy starcie, potem same kopie
const k = kandydaci({ srodek, pas, grunt, skaly, zajete });               // zajete: ruiny i posągi [{x, s, r}]
const wolne = (o) => Math.max(2, 57.3 * .23 * wysokosc(o.s / 14000) + 1);   // światło celu w stopniach (samouczek-cel-na-horyzoncie)
const { miejsca, puste } = dobierz(kadry, k, cel, { pol, wolne });         // przy układaniu trasy; wynik zapisz w poziomie

## Próba

Czy nad wydmami zawsze stoi pion, który od razu czyta się jako skałę?

| Miara | zwykła wersja | stożki z szumu, postawione losowo | walce z szumem, postawione losowo | skały z przepisu, postawione losowo | skały z przepisu co 1100 m, raz z lewej, raz z prawej | przepis | Warunek |
|---|--:|--:|--:|--:|--:|--:|---|
| kadry, w których skała wystaje ponad 2° nad wydmy (%) | 0 | 0 | 7,9 | 2,6 | 89,5 | 89,5 | > 85 |
| jaka część obrysu skały to pionowa ściana (%) | null | 22,3 | 84,2 | 64,2 | 79,4 | 76,8 | > 50 |
| kadry, w których wchodzi w światło celu (%) | 0 | 15,8 | 15,8 | 15,8 | 39,5 | 0 | < 5 |
| skał na całą trasę | 0 | 9 | 9 | 9 | 12 | 9 |  |
| trójkąty jednej skały | null | null | null | null | null | 1500 | < 2000 |
| liczenie czterech różnych skał (ms) | null | null | null | null | null | 531 | < 1500 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba teren-plaskowyz-i-ostance`. Dwa miejsca trasy, słońce 24°. Zwykła wersja: same łagodne linie wydm. Co 1100 m: u góry jedna skała ucięta lewym brzegiem i trzy małe przy środku kadru, na dole jedna wyraźna z prawej i trzy drobne. Przepis: u góry wielka skała z płaskim szczytem z prawej i dwie mniejsze z lewej, środek wolny; na dole wielka skała ucięta prawym brzegiem, a jej cień leży w poprzek drogi.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Losowe miejsca: te same skały widać w 3% kadrów. Równy rytm co 1100 m: widać je tak samo często jak w przepisie, ale potrzeba 12 skał zamiast 9 i w 40% kadrów stoją w świetle celu. Stały wolny pas 2° wokół celu: pod koniec trasy za wąski, bo światło celu rośnie. Skały w akcie burzy: pył zjada je, zanim wejdą w kadr. Stożek z szumu: pion to tylko 22% obrysu, więc wygląda jak kolejna wydma. Miękka skała pod ławą: po 30 krokach z wieży zostaje niski kopiec.

## Odbiór

- [ ] Na pionowym telefonie prawie w każdym kadrze jedna skała wystaje ponad wydmy.
- [ ] Skała nigdzie na trasie nie wchodzi w światło celu, także w ostatnim akcie.
- [ ] Obok siebie nie stoją dwie takie same.
- [ ] Stopa jest zasypana, a między skałą i piaskiem nie widać szczeliny.

## Granice

Miejsca są policzone dla tej trasy, tych wydm i tej kamery. Po zmianie którejkolwiek z tych rzeczy trzeba wybrać je od nowa. Planowanych ruin i posągów jeszcze nie uwzględniono: podaj je w `zajete`. Oczko 4 m to kształt z daleka, ścianę tuż przy drodze trzeba ubrać pęknięciami. Kadry w burzy (od 8,7 do 11,7 km) się nie liczą. Puste zostało miejsce przy 8,7 km i odcinek od 12,0 do 12,8 km, gdzie widok i tak wypełniają rogi celu.

## Źródło

[Z] kadry ze skałą ponad 2° nad wydmami (bez skał → stożki losowo → walce losowo → nasze skały losowo → nasze co 1100 m → przepis) 0 → 0 → 8 → 3 → 89,5 → 89,5%; w świetle celu 0 → 16 → 16 → 16 → 40 → 0%; pion w obrysie 22 → 84 → 64 → 79 → 77%; skał 9, a co 1100 m 12; cztery bryły około 0,5 s. Miejsca wybrane na jednych kadrach, sprawdzone na 38 innych. [K] trzy profile (iglica, ostaniec, płaskowyż) i osypisko do 35% wysokości: jeiel85/red-mesa-rally, MIT. [S] płaskowyż jest szerszy niż wyższy, ostaniec węższy; ściana cofa się pionowo, bo odpadają płyty wzdłuż pęknięć.
