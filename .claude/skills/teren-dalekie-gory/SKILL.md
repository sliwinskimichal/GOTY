---
name: teren-dalekie-gory
description: "Osiem dalekich szczytów rysowanych w shaderze nieba, stojących w prawdziwych miejscach świata: rosną i rozsuwają się przed jadącym, a nad celem zostaje przerwa. Sięgnij, gdy horyzont jest pusty, gdy tło jest przyklejonym obrazkiem albo gdy na góry w siatce brakuje trójkątów."
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad, uroda
  sprawdzony: 2026-12-28
---

# Dalekie góry

## Problem

Góry namalowane na niebie stoją w miejscu przez całą drogę, więc po kilku kilometrach widać, że to tapeta. Prawdziwa siatka gór na 50 km to setki tysięcy trójkątów, które na telefonie zajmują kilkadziesiąt pikseli.

## Przepis

1. Każdy szczyt ma miejsce w świecie, wysokość, szerokość, ziarno i to, ile zostawia z niego mgła. Osiem wystarczy.
2. Raz na klatkę policz dla każdego cztery liczby: kierunek, pół szerokości, wysokość kątową i mgłę. Shader dostaje 8 × vec4.
3. Zarys zapisz w układzie szczytu, od −1 do 1. Poszarpania jadą wtedy razem z górą, a nie po niej.
4. Rysuj od najdalszego. Każda dalsza para jest bledsza: od 70% rysunku na 23 km do 30% na 54 km.
5. Żebra i żleby rozchodzą się od szczytu jak wachlarz. Poziome plamy cienia robią z góry chmurę.
6. Strona od słońca ma być tylko trochę jaśniejsza od cienia, a obie ciemniejsze od mgły.
7. Szczyty ustaw parami, co najmniej 6° od celu, i zostaw nad nim wolne niebo.

## Kod

const r = rzut(kamera.x, kamera.s);                     // Float32Array(32) → uSzczyty
c = gory(c, az, el, 1., barwaMgly, barwaCienia, barwaSlonca); // w shaderze nieba, przed Wrotami i chmurami burzy

## Próba

Czy dalekie góry rosną i rozsuwają się przed jadącym jak prawdziwe, bez ani jednego trójkąta?

| Miara | zwykła wersja | dwie warstwy przewijane | przepis | Warunek |
|---|--:|--:|--:|---|
| błąd linii gór wobec prawdziwej perspektywy, średnio na trasie (px) | 7,2 | 5,6 | 0,37 | < 2 |
| ile razy najwyższy szczyt rośnie od startu do mety | 1 | 1 | 1,3 | > 1,3 |
| przerwa nad celem: o ile boki stoją wyżej, najgorsze miejsce (°) | 3,6 | 3,6 | 3,6 | > 1 |
| liczby wysyłane na klatkę | 0 | 2 | 32 |  |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-dalekie-gory`. Trzy akty, to samo niebo. Po obu stronach pustego środka stoją po trzy, cztery szczyty jeden za drugim, każdy dalszy bledszy, z żebrami biegnącymi od wierzchołka. Na 13 000 m te same góry są wyższe i odsunięte do brzegów kadru.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Długie pasma równoległe do drogi: pod ostrym kątem zarys ściska się w piszczałki organowe. Jeden obraz na niebie: błąd 7 px i brak wzrostu. Dwie warstwy przewijane z różną prędkością: błąd 5,6 px, bo przesuwanie nie powiększa. Cienie z szumu w poziomie: góry wyglądały jak chmury.

## Odbiór

- [ ] Kadr ze startu i kadr sprzed mety różnią się wielkością tych samych szczytów.
- [ ] Nad celem jest przerwa w każdym akcie.
- [ ] Góry nie prześwitują przez Wrota ani przez ścianę burzy.
- [ ] Na nagraniu zarys się nie gotuje.

## Granice

Widok z boku jest płaski: nie da się objechać takiej góry. Na jeden piksel nieba przy horyzoncie przypada do ośmiu szczytów po cztery próbki szumu, ale tylko w pasie do 18° nad ziemią; czas na telefonie niezmierzony. Szczyty bliżej niż 9 km od drogi lepiej zrobić z siatki.

## Źródło

[Z] błąd linii gór wobec prawdziwej perspektywy w pięciu miejscach trasy (obraz → przewijane warstwy → przepis) 7,2 → 5,6 → 0,4 px; najwyższy szczyt rośnie 1,0 → 1,0 → 1,3 raza; przerwa nad celem 3,6° w każdej wersji. [K] Warstwy blednące ku horyzontowi: notatki o górach w rozdziale 04, snowflow, MIT.
