---
name: stworzenie-skala-przez-porownanie
description: Wielkość widać tylko przy czymś o znanym rozmiarze, a miarka musi stać na każdej głębokości kadru. Sięgnij, gdy olbrzym wygląda na małego, a powiększanie modelu nic nie zmienia.
disable-model-invocation: true
metadata:
  dziedzina: stworzenie
  pokoje: wycinek, uroda
  sprawdzony: 2026-12-27
---

# Skala przez porównanie

## Problem

Stwór 132 m i stwór 33 m widziany z czterokrotnie bliższej kamery dają ten sam obraz. Większy model nie pomaga, pomaga dopiero rzecz obok niego.

## Przepis

1. Wypisz, co w kadrze ma znany rozmiar, i sprawdź `strefy`: blisko (do 15 m), środek (do 60 m) i daleko. Każda strefa potrzebuje miarki.
2. Zacznij od mgły powietrznej. Gęstość ustaw w metrach świata, nie na oko: przy 0,0042 na metr wydma w odległości 165 m traci połowę kontrastu.
3. Dodaj ludzi i ich rzeczy na grzbiecie (`stworzenie-pasazerowie-grzbietu`).
4. Nad głową puść stado (`stado`): prawdziwe 11 m/s i dwa machnięcia na sekundę. Obok nich ciało wygląda na wolne, a więc wielkie.
5. Sprawdź zasięg: człowiek przestaje być miarką po 100 m, klamra po 25 m, siedzący sęp po 47 m.
6. Zrób próbę bliźniaka: pomniejsz świat razem z kamerą, a miarki zostaw. Jeśli obraz się nie zmienia, skali w nim nie ma.

## Kod

const { braki } = strefy([{ co: 'czlowiek', odl: 17 }, { co: 'sęp w locie', odl: 45 }]); // ['blisko', 'daleko']

## Próba

Czy z obrazu da się odróżnić stwora 130 m od cztery razy mniejszego?

| Miara | sam stwór, bez miarek | sam jeździec (dziś) | przepis | Warunek |
|---|--:|--:|--:|---|
| pola kadru, z których da się odczytać wielkość, z 9 | 2 | 6 | 8 | > 6 |
| kadr różny w obu światach (%) | 2,3 | 13,9 | 46,9 | > 12 |
| strefy głębokości z miarką, z 3 | 0 | 1 | 3 | > 2,5 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba stworzenie-skala-przez-porownanie`. Dwa kadry bez miarek: stwór 132 m i stwór 33 m. Nie da się ich odróżnić. Dwa kadry z przepisu: przy 132 m mały jeździec, drobne ptaki i wydma tonąca we mgle, a przy 33 m ten sam jeździec zajmuje pół ekranu, kamienie są wielkości łusek, a wydma jest ostra.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Zmarszczki na piasku jako miarka: z wysokości 10 m mają 5 px i nie zmieniły ani jednego pola kadru. Zostaw je dla urody, nie dla skali.

## Odbiór

- [ ] `strefy` nie zgłasza braków w żadnym z pięciu aktów.
- [ ] Bliźniak pomniejszony czterokrotnie od razu wygląda na mniejszego.
- [ ] Mgła jest taka sama w grze, w tytule i w finale.

## Granice

Próba mówi, że obrazy się różnią, a nie że człowiek poprawnie odgadnie metry. Ruch to osobna miarka, patrz `stworzenie-ciezar`. Ptaki tuż przed kamerą psują efekt, trzymaj je dalej niż 20 m.

## Źródło

[Z] pola kadru zdradzające skalę 2 → 6 → 8 z 9; kadr różny w obu światach 2,3 → 14 → 47%. Osobno: mgła 33%, pasażerowie 22%, jeździec 14%, ptaki 6%, zmarszczki 0.
