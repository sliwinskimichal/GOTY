---
name: efekty-iskry-i-okruchy
description: "Iskry i drobne okruchy: bardzo szybkie na starcie, po chwili zwolnione przez powietrze, rysowane kreskami, które nie migają. Sięgnij, gdy iskry stają w powietrzu, wylatują z kadru albo migoczą z daleka."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc
  sprawdzony: 2027-01-02
---

# Iskry i okruchy

## Problem

Małe rzeczy hamuje opór rosnący z kwadratem prędkości. Dzisiejszy wzór ma opór stały i słaby, więc iskra leci ponad cztery razy za daleko. Z 45 metrów jest cieńsza niż piksel i miga.

## Przepis

1. Rozpęd: droga = ln(1 + c·v·t) / c, wzdłuż kierunku startu.
2. Spadanie osobno, też z oporem: ln(cosh(t·√(g·c))) / c. Suma obu to cały tor, bez symulacji.
3. Opór c na metr: 0,8–2 przy zwykłym uderzeniu, 0,1–0,4 przy wybuchu, 0,3–0,6 przy szlifowaniu.
4. Prędkości rozrzuć co najmniej trzykrotnie. Przy równych iskry układają się w kwiat.
5. Rysuj kreskę od poprzedniego miejsca do obecnego. Iskra wolna sama staje się kropką.
6. Nie węziej niż 1,5 piksela CSS. Gdy kreska jest sztucznie pogrubiona, świeci tyle razy słabiej.
7. Barwa stygnie: biała, żółta, pomarańczowa, ciemnoczerwona. Życie 0,3–1,1 s.
8. Okruchy kamienia i bursztynu lecą tym samym torem, ale oświetla je scena, a nie żar.

## Kod

const i = iskry(los, { ile: 130, p, os: [-.45, .62, -.64], stozek: 1, v: [8, 34], c: .42 }); // oś: odbicie kierunku uderzenia
rysuj(VS, FS, [1, 1], i, { uMig: 1 / 60, uMin: 1.5 * pikseliNaCss, uMoc: 7 }); // dodawane światłem

## Próba

Stal albo kamień krzesze iskry. Jaki wzór prowadzi je jak w powietrzu i jak je narysować, żeby nie migały z 45 metrów?

| Miara | zwykła wersja | opór liniowy 5/s | opór kwadratowy, spadek bez oporu | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| błąd toru przez 1,2 s (% zasięgu iskry) | 171 | 33,8 | 74,6 | 8,8 | < 10 |
| zasięg poziomy po 1,2 s (% prawdziwego) | 446 | 85,8 | 94,3 | 94,3 |  |
| skok jasności między klatkami (%) | 16,3 | 16,3 | 1,7 | 1,7 | < 4 |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-iskry-i-okruchy`. Cztery chwile na tle ciemnego muru. Po 0,05 s biały, zbity pęk kresek. Po 0,14 s krótkie kreski rozchodzą się na boki i w górę. Po 0,32 s są już prawie kropkami. Po 0,7 s zostało kilkadziesiąt drobnych, rozrzuconych punktów, część niżej niż start.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Opór liniowy 5/s: iskry zatrzymują się w powietrzu, błąd toru 34%. Dobry rozpęd, ale zwykłe spadanie bez oporu: na początku bez zarzutu, po sekundzie iskry spadają za szybko i błąd rośnie do 75%.

## Odbiór

- [ ] Z odległości gry iskra nie gaśnie i nie zapala się między klatkami.
- [ ] Żadna iskra nie wisi w powietrzu.
- [ ] Na jasnym piasku iskier prawie nie widać, więc stoją na tle ciemnego muru albo w burzy.

## Granice

Zwykłe iskry (c około 1) z 45 metrów zajmują krąg o średnicy mniej więcej 40 pikseli. W tej grze mają sens tylko blisko kamery albo przy wybuchu. Iskry nie odbijają się od ziemi. Rozdzielenie toru na rozpęd i spadanie jest przybliżeniem.

## Źródło

[Z] zwykła wersja → opór liniowy → spadek bez oporu → przepis, 60 iskier, prawda liczona krokiem 1/2000 s: błąd toru przez 1,2 s 171 → 34 → 75 → 9% zasięgu; zasięg poziomy 446 → 86 → 94 → 94% prawdziwego; skok jasności między klatkami przy najcieńszej kresce bez dolnej granicy 16,3%, z granicą 1,5 px 1,7%. [K] Opór kwadratowy i jego wartości: rng-vfx, MRRengi, MIT. Spadanie z oporem dodane tutaj.
