---
name: efekty-wodospad-piasku
description: "Piasek sypiący się z gzymsu, okna albo dłoni posągu, który naprawdę spada: przyspiesza, rzednie, rwie się na nitki i kurzy na dole. Sięgnij, gdy lecący piasek wygląda jak przesuwana tapeta albo jak rozsypane kropki."
disable-model-invocation: true
metadata:
  dziedzina: efekty
  pokoje: tresc, uroda
  sprawdzony: 2027-01-02
---

# Piasek lejący się z krawędzi

## Problem

Zwykły sposób to wstęga z teksturą, która przesuwa się ze stałą prędkością. Na górze jedzie za szybko, na dole za wolno, a na dole piasku jest tyle samo co na górze, choć powinno go być dużo mniej.

## Przepis

1. Dla każdego punktu strugi policz, ile czasu ziarno spadało: t = (√(v0² + 2gy) − v0) / g.
2. Wzór przypnij do chwili, w której ziarno opuściło krawędź: teraz minus t. Wtedy sam przyspiesza i sam się rozciąga.
3. Krycie zmniejszaj tak, jak rośnie prędkość. Ta sama ilość piasku leci coraz szybciej, więc w każdym metrze jest go mniej.
4. Próg wzoru podnoś z czasem spadania. Na dole zostają grudy i nitki z prześwitami.
5. Strugi rozrzuć nierówno: kilka grubych, więcej cienkich, każda z własnym początkiem i końcem.
6. Siatkę strugi zagęść u góry (y = s²), bo tam wzór zmienia się najszybciej.
7. Na dole kurz: pięć małych kłębów na strugę, które krążą, dopóki sypie. Zaczynają się dopiero wtedy, gdy piasek doleci.
8. Koniec: każda struga przestaje sypać od góry, a ostatnie ziarna jeszcze lecą. Nie wygaszaj całej wstęgi naraz.

## Kod

const s = strugi(los, { a: [x0, y, z0], b: [x1, y, z1], wys: 16, ile: 8, od: 0, koniec: 6 }); // krawędź od a do b
rysuj(VS, FS, SIATKA, s, { uCzas: [0, 6] }); rysuj(KURZ_VS, KURZ_FS, [1, 1], kurz(los, s), { uCzas: [0, 6] });

## Próba

Piasek sypie się z gzymsu albo z dłoni posągu, 16 metrów w dół. Jak zrobić, żeby leciał, a nie przesuwał się jak tapeta?

| Miara | zwykła wersja | szybciej na dole, ten sam wzór | osobne ziarna (900) | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| prędkość wzoru różni się od prawdziwego spadania (% średnio na 4 wysokościach) | 28,1 | 131 | 0 | 3,8 | < 10 |
| ilość piasku na dole względem góry: odchyłka od prawdy (%) | 258 | 273 | 148 | 2,3 | < 35 |
| strugę widać z 32 m (% wysokości spadku) | 100 | 100 | 100 | 100 | > 90 |
| wierzchołków na osiem strug i kurz | 1176 | 1176 | 3600 | 1336 |  |

Sprawdzone 2027-01-02, powtórka: `node .claude/warsztat/skille.mjs proba efekty-wodospad-piasku`. Po lewej zwykła wersja: pasy jednakowo gęste od góry do dołu. W środku 900 ziaren: rozsypane kropki, strugi nie widać. Po prawej przepis: struga gęsta u góry, niżej nitki z prześwitami, na dole obłok kurzu.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Ten sam wzór przesuwany szybciej na dole: z każdą sekundą rozciąga się bardziej, po chwili prędkość myli się o 131%. 900 osobnych ziaren: lecą dobrze, bo tak są policzone, ale z 32 metrów nie składają się w strugę i kosztują trzy razy więcej wierzchołków.

## Odbiór

- [ ] Na nagraniu wzór u dołu leci wyraźnie szybciej niż u góry.
- [ ] Na dole widać tło między nitkami.
- [ ] Kurz pojawia się dopiero, gdy piasek doleci do ziemi.

## Granice

Próba to wysokość 16 m, kamera z przodu i brak silnego wiatru. Ze ściany z boku wstęga obraca się do kamery tylko w poziomie, więc z lotu ptaka będzie widać, że jest płaska. Oporu powietrza wzór nie liczy; przy spadku ponad 30 m drobny piasek spadałby wolniej.

## Źródło

[Z] zwykła wersja → szybciej na dole → 900 ziaren → przepis: prędkość wzoru różni się od swobodnego spadania 28 → 131 → 0 (tak policzone) → 4%; ilość piasku na dole względem góry myli się o 258 → 273 → 148 → 2%; strugę widać na całej wysokości w każdej wersji; wierzchołków 1176 → 1176 → 3600 → 1336.
