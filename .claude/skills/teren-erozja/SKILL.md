---
name: teren-erozja
description: "Masyw skalny wyrzeźbiony prawem rzek: im więcej wody zbierze dolina, tym głębiej się wcina, więc granie i żleby rozgałęziają się jak w prawdziwych górach. Sięgnij, gdy góra z szumu wygląda jak kopiec albo las kolców, gdy potrzebujesz skał przy Wrotach, płaskowyżu albo poszarpanego brzegu kanionu."
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: tresc
  sprawdzony: 2026-12-28
---

# Masyw wyrzeźbiony przez wodę

## Problem

Szum daje guzy i zamknięte dołki, z których woda nie miałaby którędy odpłynąć. Oko to wyczuwa, choć nie umie nazwać. W takim masywie deszcz z 71% powierzchni stanąłby w kałużach, a żleby nie biegną w dół stoku.

## Przepis

1. Zacznij od gładkiego wzniesienia z łagodnym szumem. Piasek wokół oznacz jako dno, które się nie rusza.
2. Rozsuń węzły siatki losowo o 0,8 oczka. Bez tego 43% dolin biegnie wzdłuż kratki, po rozsunięciu 21%, a z nierówną skałą 18%.
3. Zasyp zamknięte dołki do poziomu odpływu. Od tej chwili każde oczko oddaje wodę najniższemu sąsiadowi.
4. Sumuj wodę od źródeł w dół, a wcięcie licz od ujść w górę. Dzięki temu krok może być długi i 45 kroków wystarcza.
5. Wcięcie to twardość razy woda do potęgi 0,45, podzielone przez odległość. Stok stromszy niż 42° osuwaj.
6. Chcesz góry: unoś grunt o 2,5 m na krok. Chcesz płaskowyż z pociętym brzegiem: bez unoszenia, stok 60°, dwanaście kroków.
7. Twardość zmieniaj plamami od 0,4 do 2,6 raza. Twarde pasma na stałej wysokości dają półki.
8. Licz przy starcie po jednym kroku na klatkę: `kroki` to generator. Zlewnia `A` przyda się też do koloru, bo doliny są ciemniejsze od grani.

## Kod

const dno = Uint8Array.from(h, (v) => v <= 0 ? 1 : 0);                    // h: 256 × 256 wysokości, oczko 8 m
rzezba(h, 256, 8, dno, { twardosc: (y, i) => plamy[i] });                 // góry
rzezba(h, 256, 8, dno, { unos: 0, kat: 60, ile: 12 });                    // albo płaskowyż
for (const r of kroki(h, 256, 8, dno)) await nastepnaKlatka();            // albo po kawałku, bez zacięcia

## Próba

Czy masyw skalny wygląda, jakby naprawdę spływała po nim woda?

| Miara | zwykła wersja | szum z ostrymi graniami | krople wody na tym samym wzniesieniu | paski w dół stoku, bez liczenia wody | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| część masywu, z której woda nie ma odpływu (%) | 71,3 | 94,2 | 68,2 | 99,9 | 0 | < 1 |
| żleby biegną w dół stoku (przypadek: 33%) (%) | 25,1 | 22,8 | 51,9 | 38,9 | 59,6 | > 50 |
| doliny wzdłuż kratki (przypadek: 25%) (%) | 17,3 | null | 22,3 | 27,1 | 17,6 | < 35 |
| liczenie masywu 2 × 2 km (ms) | 24,4 | 22,2 | 456 | 298 | 589 | < 900 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-erozja`. Pięć masywów o tym samym zarysie, słońce z lewej na 24°. Zwykła wersja: obłe guzy. Szum z ostrymi graniami: las kolców. Krople: zaokrąglone wieże, a u stóp błotnisty fartuch. Paski: bryła pocięta rowkami, które się nie łączą. Przepis: jeden szczyt, od niego schodzą granie, a między nimi rozgałęzione żleby.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Szum, także z ostrymi graniami: 71 i 94% masywu bez odpływu. 90 000 kropel wody na tej samej bryle: żleby niezłe (52% w dół stoku), ale dołki zostają, a wokół osiada błoto. Paski układane w dół stoku, w naszej uproszczonej wersji: każdy punkt liczy się osobno, więc pasują do shadera, ale nie łączą się w sieć. Losowy wybór sąsiada zamiast rozsuniętych węzłów: dalej 43% dolin po kratce.

## Odbiór

- [ ] Z góry widać doliny, które łączą się ku brzegowi, a nie osobne rowki.
- [ ] Żadna dolina nie kończy się w zamkniętym dołku.
- [ ] Doliny nie trzymają się osi siatki ani jej przekątnych.
- [ ] Pasek ładowania nie staje na czas liczenia.

## Granice

Każde miejsce ma jedną wysokość, więc nie będzie przewieszek, łuków ani jaskiń. Wiatru nie zna. Z 300 m jedno oczko 8 m ma już 17 px, więc bliżej potrzebny jest materiał skały albo gęstsza siatka. Do gry idzie nieruchoma, odchudzona siatka, nie sama rzeźba. Czas zmierzony na procesorze serwera, telefon będzie wolniejszy.

## Źródło

[Z] masyw bez odpływu (szum → ostre granie → krople → paski → przepis) 71 → 94 → 68 → 100 → 0%; żleby w dół stoku 25 → 23 → 52 → 39 → 60% przy 33% z przypadku; 24 → 22 → 456 → 298 → 589 ms; średnia z trzech masywów. [K] sieć rzek od brzegu w głąb i woda sumowana po kolei: kamilahmadhashmi/orogeny, MIT; krople: RaghavAgarwal08/heightmap-terrain-lab i ctkrug/erosion, MIT; paski w dół stoku: opis filtra Rune Skovbo Johansena w korbindeman/bevy_erosion_filter, kod własny. [S] rozwiązanie od ujść w górę: Braun i Willett 2013, Cordonnier 2016; zasypywanie dołków: Barnes 2014.
