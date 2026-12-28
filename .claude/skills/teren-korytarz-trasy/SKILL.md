---
name: teren-korytarz-trasy
description: "Wydmy przy drodze stawiane za stopę, a nie za grań: pas jazdy zostaje nietknięty, a nikt nie widzi, że teren się przed nim rozstępuje. Sięgnij, gdy trasa wygląda jak rynna albo kanał, gdy ściany biegną równolegle do drogi albo gdy chcesz przebudować otoczenie bez zmiany fizyki."
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad
  sprawdzony: 2026-12-28
---

# Korytarz, którego nie widać

## Problem

Dziś teren po obu stronach drogi podnosi się zawsze na tych samych 150 metrach. Prawie całe nachylenie układa się w poprzek jazdy, więc trasa wygląda jak rynna wykopana w płaskim piasku.

## Przepis

1. Najpierw wybierz, gdzie kończy się stopa wydmy: od 6 do 186 m za pasem jazdy, w długich zatokach, inaczej po każdej stronie.
2. Linia stopy nie skręca ostrzej niż pod kątem 45°. Ostrzejsza zatoka robi w stoku skośną ścianę.
3. Potem wybierz wysokość i kąt stoku. Położenie grani wychodzi z nich samo: stopa + 1,2 · wysokość / tangens stoku.
4. Nie ściszaj terenu żadną rampą przy drodze. Na pasie nowa wysokość wynosi zero, bo wydma tam nie sięga.
5. Ku drodze zwracaj stok od 27 do 31°, a wysokość daj dużą, 380–400 m. Przy łagodniejszym lub niższym grań ucieka z pionowego kadru.
6. Zsuń stoki (`osun` z `teren-wydmy-podluzne`), trzymając stopę w miejscu.
7. Usuń stare podniesienie terenu za pasem, inaczej rynna zostaje pod nowymi wydmami.

## Kod

const k = new Korytarz((s) => polowaPasa(s), { slonce: 1 });
const h = grunt(x, s) + k.wysokosc(x - srodekTrasy(s), s); // ta sama tabela i ten sam GLSL co w `teren-wydmy-podluzne`

## Próba

Czy widać, że teren rozstępuje się przed drogą, i czy pas jazdy zostaje nietknięty?

| Miara | zwykła wersja | wydmy ściszane przy drodze | wydmy ucięte prosto | przepis bez zsuwania | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| ślad rynny w nachyleniach przy drodze (0 = jak w wolnym terenie) | 0,79 | 0,88 | 0,87 | 0,36 | −0,14 | < 0,35 |
| zmiana wysokości na pasie jazdy (cm) | 0 | 0 | 0 | 0 | 0 | < 0,1 |
| rozrzut odległości, w której zaczyna się wydma (m) | 20 | 12 | 4 | 84 | 120 | > 90 |
| wydmy stromsze, niż piasek może (%) | 0,017 | 4,2 | 7,3 | 30,3 | 0,37 | < 3 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-korytarz-trasy`. Trzy miejsca trasy w trzech wersjach. Dziś: równe, niskie zbocze po lewej. W środku wydmy ściszane przy drodze: efektowna jasna ściana i ciemna po drugiej stronie, ale ich stopa biegnie równo z pasem. Przepis: szerokie, łagodne zbocza schodzą na piasek tak, że nie widać, gdzie się zaczynają. Kadr jest spokojniejszy niż w środkowej wersji.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ściszanie wydm rampą przy drodze: rynna wyraźniejsza niż dziś (0,88) i 4% powierzchni zbyt stromej, choć na obrazku robi największe wrażenie. Wydmy ucięte prostym stokiem od brzegu pasa: nasyp jak przy kanale (0,87). Przepis bez zsuwania stoków: 30% powierzchni zbyt stromej.

## Odbiór

- [ ] Wysokość na całej szerokości pasa jest identyczna jak przed zmianą, a boty mają te same wyniki.
- [ ] Na kadrze nie da się pokazać palcem linii, za którą zaczynają się wydmy.
- [ ] Odległość stopy od pasa zmienia się o co najmniej 90 m.
- [ ] Mniej niż 3% powierzchni wydm jest stromsze niż 34,5°.

## Granice

Prosta droga i naturalny stok mają twardy pułap: wydma nie stanie wyżej niż 8–9° nad horyzontem przy brzegu pionowego kadru. Większy dramat trzeba zbudować skałą, łukiem, posągiem albo jedną wydmą po wewnętrznej stronie zakrętu. Przy rozgałęzionej drodze stopę licz od najbliższej odnogi.

## Źródło

[Z] ślad rynny, czyli przewaga nachyleń w poprzek drogi w pasie 160 m (dziś → rampa → prosty stok → bez zsuwania → przepis), 0,79 → 0,88 → 0,87 → 0,36 → −0,14; rozrzut odległości, w której zaczyna się wydma, 20 → 12 → 4 → 84 → 120 m; wydmy stromsze niż 34,5° 0 → 4,2 → 7,3 → 30 → 0,4%; zmiana na pasie jazdy 0 cm. [S] Między długimi wydmami zostają w naturze płaskie korytarze, po których prowadzą szlaki.
