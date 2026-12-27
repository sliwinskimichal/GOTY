---
name: menu-powrot-z-odliczaniem
description: Wznowienie po pauzie, w którym gra stoi do chwili, gdy palec wróci na ster, pamięta przyciski trzymane przed pauzą i rozpędza się przez pół sekundy. Sięgnij, gdy gracz po zamknięciu menu się rozbija albo nudzi go odliczanie 3, 2, 1.
disable-model-invocation: true
metadata:
  dziedzina: menu
  pokoje: tresc, szlif
  sprawdzony: 2026-12-27
---

# Powrót z pauzy

## Problem

Dziś gra rusza w tej samej klatce, w której znika menu. W 160 pauzach na trasie prowadziło to do 8,8% dodatkowych zderzeń. Odliczanie trwa trzy sekundy i też gubi 6,3%, jeśli gra zapomina, co gracz trzymał.

## Przepis

1. W chwili pauzy zapisz ster i wciśnięte przyciski: `bramka.pauza(stan)`.
2. Po „Jedź dalej” schowaj menu od razu, żeby było widać scenę. Gra jeszcze stoi.
3. Czekaj na palec na sterze albo klawisz, najwyżej 3 sekundy. Pokaż pierścień (`zostalo`) i podświetl przycisk, który gracz trzymał (`pokaz`).
4. Potem rozpędź czas gry od 20% do 100% w 0,55 s.
5. Trzymaj za gracza dawny ster i przyciski, aż sam czegoś dotknie, ale nie dłużej niż 0,8 s czasu gry.
6. Wciśnięcia zrobione w menu nie liczą się, dopóki ich nie puści. „Jedź dalej” to na klawiaturze ta sama spacja co nurkowanie.

## Kod

const p = new Powrot(trzymane), k = p.krok(dt, palecNaSterze); symuluj(dt * k.tempo, bramka.przepusc(dt * k.tempo, wejscie, palecNaSterze));

## Próba

Jak wznowić grę, żeby pauza nie kończyła się zderzeniem, ale też nie kazała czekać?

| Miara | zwykła wersja | odliczanie 3, 2, 1 | odliczanie, które przyjmuje trzymane przyciski | od razu, ale gra trzyma ster za gracza | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| uderzenia w 4 s po pauzie ponad to, co i tak by się zdarzyło (pkt proc.) | 8,8 | 6,3 | 0 | 10,6 | 0 | < 4 |
| od zamknięcia menu do pełnego tempa (s) | 0,017 | 3 | 3 | 0,017 | 1,6 | < 2 |
| wciśnięcia z menu, które przechodzą do gry | 1 | 1 | 1 | 1 | 0 |  |
| to samo u początkującego gracza (opóźnienie 0,22 s) (pkt proc.) | 5,6 | 5,6 | 0 | 6,9 | 0,63 |  |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba menu-powrot-z-odliczaniem`.

## Odrzucone

Odliczanie, które przyjmuje trzymane przyciski: zero zderzeń, ale zawsze trzy sekundy czekania zamiast 1,6. Trzymanie steru za gracza bez zatrzymania gry: 10,6%, czyli gorzej niż dziś, bo stary ster nie pasuje już do trasy.

## Odbiór

- [ ] Pauza tuż przed niską płytą, podczas nurkowania, nie kończy się uderzeniem.
- [ ] Od zamknięcia menu do pełnego tempa mija mniej niż 2 s, gdy palec wraca od razu.
- [ ] Spacja użyta w menu nie uruchamia nurkowania.

## Granice

To, że palec wraca po 0,7–1,3 s, jest założeniem, a graczem był bot. W grze, w której postać może bezpiecznie stać, wystarczy krok 6.

## Źródło

[Z] zderzenia ponad zwykły przejazd 8,8 → 6,3 → 0 pkt proc., czas do pełnego tempa 0,02 → 3 → 1,6 s; u bota z opóźnieniem 0,22 s zderzenia 5,6 → 5,6 → 0,6. [S] wciśnięcia z menu pauzy przechodzące do gry: uhiyama-lab.com, „Pause Menu Implementation”.
