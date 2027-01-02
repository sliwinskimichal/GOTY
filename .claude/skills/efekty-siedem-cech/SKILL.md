---
name: efekty-siedem-cech
description: Automat, który ogląda efekt na 33 klatkach i nazywa jego wady słowami, razem z radą. Sięgnij, gdy efekt jest gotowy i trzeba sprawdzić, czego mu brakuje, albo gdy poprawka jednej rzeczy mogła zepsuć inną.
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, szlif
  sprawdzony: 2027-01-02
---

# Przegląd efektu z siedmiu cech

## Problem

Jedna ładna stopklatka nie pokazuje, że efekt narasta za wolno, miga albo znika bez śladu. Kto patrzy na własny efekt dziesiąty raz, przestaje widzieć wady.

## Przepis

1. Narysuj efekt w 30 chwilach z listy `CHWILE` i osobno pusty kadr. Chwile są gęste na początku, a cztery trójki klatek pod rząd łapią miganie.
2. Trzy klatki powtórz ze słońcem z innej strony.
3. Podaj miejsce zdarzenia i jego promień w pikselach. Bez promienia nie wiadomo, co jest za duże.
4. `przeglad` liczy siedem cech: jeden główny kształt, właściwa wielkość, dotyk ziemi i ślad, ostry początek, światło ze sceny, brak symetrii, spokojny koniec.
5. Popraw pierwszą wadę z listy i powtórz. Jedna usterka często pociąga drugą, na przykład nagłe zniknięcie daje też brak śladu.
6. Kiedy lista jest pusta, dopiero wtedy oceniaj urodę. Tego automat nie robi.

## Kod

const w = await przeglad({ klatka: (T) => e.klatka(T, warstwy), pusta: await e.klatka(0, []), srodek: [x, y], promien: r, drugie: { klatka: (T) => e2.klatka(T, warstwy), pusta: pusta2 } });
for (const q of w.wady) console.log(q.co, '→', q.rada); // stół: .claude/warsztat/sceny/efekt.mjs

## Próba

Efekt zepsuto na jeden z dwunastu sposobów. Czy da się automatem nazwać, co jest nie tak, zanim ktoś go obejrzy?

| Miara | zwykła wersja: jedna klatka | sześć flag z paska klatek | przepis | Warunek |
|---|--:|--:|--:|---|
| nazwana właściwa wada (% z 36 zepsutych efektów) | 50 | 30,6 | 94,4 | > 85 |
| fałszywe zarzuty na jeden zdrowy efekt | 0,33 | 1 | 0 | < 0,4 |
| zarzutów na jeden zepsuty efekt | 0,97 | 1,5 | 2,2 |  |
| klatek do narysowania na jeden przegląd | 1 | 30 | 33 |  |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-siedem-cech`.

## Odrzucone

Jedna klatka w chwili szczytu: połowa wad jest niewidoczna, bo dotyczy czasu. Sześć znaków ostrzegawczych z zestawu effekseer-vfx-skill: obejmują 5 z 12 badanych wad, a ich progi pochodzą z ciemnej sceny testowej, więc na jasnym piasku każdy zdrowy efekt dostawał zarzut.

## Odbiór

- [ ] Zdrowy efekt nie dostaje żadnego zarzutu.
- [ ] Efekt zepsuty celowo dostaje właściwą nazwę wady.
- [ ] Lista wad trafia do opisu zadania razem z radą, a nie z samą liczbą.

## Granice

Progi ustawione na uderzeniu w piasek w akcie III i sprawdzone w aktach I oraz V. Ogień, iskry i wstęgi mogą potrzebować innych progów. Dwa z 36 zepsutych efektów dostały złą nazwę, na przykład blady efekt w akcie V wyszedł jako „rozsypany”. Automat nie ocenia, czy efekt jest ładny.

## Źródło

[Z] jedna klatka → sześć obcych znaków → przepis, 36 efektów zepsutych na 12 sposobów: właściwa nazwa wady 50 → 31 → 94%; zarzutów na zdrowy efekt 0,33 → 1 → 0; zarzutów na zepsuty 1 → 1,5 → 2,2; klatek 1 → 30 → 33. Dzisiejsze uderzenie w grze: przy każdej z czterech sił „nic nie zostaje”, przy trzech „za wielkie”. [K] Lista siedmiu cech i pomysł paska klatek: effekseer-vfx-skill (kanaworksai-hue, MIT) i rng-vfx (MRRengi, MIT). Kod i progi własne.
