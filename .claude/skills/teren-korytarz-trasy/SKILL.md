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

1. Najpierw wybierz, gdzie kończy się stopa wydmy: od 6 do 106 m za pasem jazdy, w długich zatokach, inaczej po każdej stronie.
2. Potem wybierz wysokość i kąt stoku. Położenie grani wychodzi z nich samo: stopa + 1,2 · wysokość / tangens stoku.
3. Nie ściszaj terenu żadną rampą przy drodze. Na pasie nowa wysokość wynosi zero, bo wydma tam nie sięga.
4. Ku drodze zwracaj stok od 27 do 33°. Przy łagodniejszym grań ucieka tak daleko, że ściana znika z pionowego kadru.
5. Co kilometr, dwa pozwól grzbietowi opaść do połowy. Otwiera się widok w bok i widać następny rząd.
6. Dalszy grzbiet, który zahaczyłby o drogę, odsuń cały o brakującą odległość. Obcinanie punkt po punkcie robi zęby na horyzoncie.
7. Usuń stare podniesienie terenu za pasem, inaczej rynna zostaje pod nowymi wydmami.

## Kod

const k = new Korytarz((s) => polowaPasa(s), { slonce: 1 });
const h = grunt(x, s) + k.wysokosc(x - srodekTrasy(s), s); // ta sama tabela i ten sam GLSL co w `teren-wydmy-podluzne`

## Próba

Czy widać, że teren rozstępuje się przed drogą, i czy pas jazdy zostaje nietknięty?

| Miara | zwykła wersja | wydmy ściszane przy drodze | wydmy ucięte prosto | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| ślad rynny w nachyleniach przy drodze (0 = jak w wolnym terenie) | 0,79 | 0,7 | 0,7 | 0,19 | < 0,35 |
| zmiana wysokości na pasie jazdy (cm) | 0 | 0 | 0 | 0 | < 0,1 |
| rozrzut odległości, w której zaczyna się wydma (m) | 20 | 28 | 32 | 100 | > 90 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-korytarz-trasy`. Trzy miejsca trasy w trzech wersjach. Dziś: równe, niskie zbocze po lewej. W środku wydmy ściszane przy drodze: efektowna ściana, ale jej stopa biegnie równo z pasem. Przepis: zbocza schodzą na piasek w różnych miejscach, z prawej zostaje ciemny stok, a za pierwszym grzbietem widać następny.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ściszanie wydm rampą przy drodze: ślad rynny prawie jak dziś (0,70), ale to z niej pochodzi wysokość ścian, bo robiła większe wrażenie. Wydmy ucięte prostym stokiem od brzegu pasa: nasyp jak przy kanale. Pierwszy szkic przepisu ze stokiem 12° ku drodze: rynny nie było, ale ściany zniknęły z kadru.

## Odbiór

- [ ] Wysokość na całej szerokości pasa jest identyczna jak przed zmianą, a boty mają te same wyniki.
- [ ] Na kadrze nie da się pokazać palcem linii, za którą zaczynają się wydmy.
- [ ] Odległość stopy od pasa zmienia się o co najmniej 90 m.
- [ ] Żaden dalszy grzbiet nie nakłada się na drogę, także przed startem i za metą.

## Granice

Ściana przy drodze jest trochę mniej stroma w kadrze niż w wersji ściszanej. Zakłada jazdę po jednym pasie; przy rozgałęzionej drodze trzeba liczyć stopę od najbliższej odnogi. Nie sprawdza, co nowe grzbiety zasłonią: wieże i ruiny stoją dziś w tym samym miejscu.

## Źródło

[Z] ślad rynny, czyli przewaga nachyleń w poprzek drogi w pasie 160 m (dziś → rampa → prosty stok → przepis), 0,79 → 0,70 → 0,70 → 0,19; rozrzut odległości, w której zaczyna się wydma, 20 → 28 → 32 → 100 m; zmiana na pasie jazdy 0 cm. [S] Między długimi wydmami zostają w naturze płaskie korytarze, po których prowadzą szlaki.
