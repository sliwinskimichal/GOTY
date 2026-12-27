---
name: stworzenie-reakcja-na-uderzenie
description: "Cios w ciało stwora widać z konkretnej strony: łuski stają dęba pierścieniem od miejsca trafienia, a ciało odskakuje w przeciwną stronę. Sięgnij, gdy trafienie, otarcie o skałę lub upadek kończy się tylko drżeniem kamery."
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: szlif
  sprawdzony: 2026-12-27
---

# Reakcja na uderzenie

## Problem

Dziś po uderzeniu drży sama kamera. Nie wiadomo, z której strony padł cios ani czy zwierzę je poczuło.

## Przepis

1. Z kolizji weź dwie liczby: metry od głowy i kąt wokół ciała (0 to grzbiet, dodatni to lewy bok).
2. Dodaj zdarzenie `cios(...)` do tej samej listy, z której biorą się fale łusek. Pierścień ma krótki zasięg, 3 m, więc jeży się tylko trafiona strona.
3. Przesuń oś ciała przez `odskok(d, t, z)`: 0,85 m w miejscu trafienia, od ciosu, jak sprężyna 1,8 Hz gasnąca w pół sekundy. Biegnie w obie strony 120 m/s.
4. Pod jeźdźcem zostaw jedną trzecią tego ruchu. Inaczej wyrzuci go z kadru.
5. Drżenie kamery dołóż na końcu i słabsze niż dotąd. Informację niesie teraz ciało.

## Kod

const z = cios(teraz, 21, .85); os = (d) => dodaj(tor(d), odskok(d, teraz, z)); kat = uniesienie(d, a, teraz, [z]);

## Próba

Czy widać, z której strony padł cios, i czy ciało go odczuło?

| Miara | sama kamera drży (dziś) | wszystkie łuski naraz | przepis | Warunek |
|---|--:|--:|--:|---|
| pancerz wygląda inaczej po ciosie z lewej niż z prawej (%) | 0 | 0 | 59,7 | > 15 |
| ciało odskakuje od ciosu (różnica między stronami) (px CSS) | 0 | 0 | 8,5 | > 4 |
| pancerz zmieniony już po 50 ms (%) | 0 | 71,5 | 36,4 | > 1 |
| zmiana, która zostaje po 1,3 s (%) | 0 | 0,13 | 0,037 | < 5 |
| jeździec odrzucony najwyżej o (m) | 0 | 0 | 0,1 | < 0,35 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-reakcja-na-uderzenie`. Sześć ujęć z kamery jeźdźca, 50, 140 i 300 ms po ciosie. Górny rząd, cios z lewej: łuski na lewym skraju wstają i ciemnieją. Dolny rząd, cios z prawej: w 140. milisekundzie jaśnieją i odstają łuski przy prawym boku.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Wszystkie łuski naraz: pancerz zmienia się w 72%, ale po ciosie z lewej i z prawej wygląda co do piksela tak samo. Pierścień o zasięgu 9 m: przechodził na drugi bok i też gubił stronę.

## Odbiór

- [ ] Bez dźwięku i bez drżenia kamery wiadomo, z której strony padł cios.
- [ ] Ciało odskakuje od skały, nigdy w jej stronę.
- [ ] Po półtorej sekundy nic nie zostaje.

## Granice

Cios od spodu porusza osią, ale łusek na brzuchu nie widać, więc wtedy informację musi nieść piasek. Zderzenie z przeszkodą liczy nadal gra, tu jest tylko obraz.

## Źródło

[Z] pancerz różni się między ciosem z lewej i z prawej w 0 → 0 → 60%; po 50 ms zmienione jest już 36% pancerza; obrys ciała rozsuwa się o 8,5 px; jeździec przesunięty najwyżej o 0,10 m; po 1,3 s zostaje 0,04%.
