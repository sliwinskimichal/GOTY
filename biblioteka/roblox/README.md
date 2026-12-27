# Skille do gier na Robloksa

**W jednym zdaniu:** 40 krótkich instrukcji do gry na Robloksa: od pomysłu, przez kod w Luau i ekonomię, po wydanie i aktualizacje.

**Kiedy używać:** przy grze na Robloksa, w pokojach podanych w spisie, jako dodatkowi kandydaci obok naszych przepisów. Co wziąć, rozstrzyga próba na tym samym zadaniu. Przy „Przed burzą” zbiór na razie leży nieużywany.

**Źródło:** [AshExplained/roblox-skills](https://github.com/AshExplained/roblox-skills), autor AshExplained, licencja MIT ([LICENSE](LICENSE)).

**Wersja:** `a3a7b94` z 1 lipca 2026, skopiowana bez zmian. Opis na GitHubie mówi o 34 skillach, w środku jest 40.

## Miejsce w naszej ścieżce

Gra na Robloksa idzie tą samą drogą co każda inna. Prowadzi ją skill `dyrygent`: te same pokoje, te same drzwi z dowodem, te same regały. Kolejność kroków opisuje [dyrygent, dział „Gra na Robloksa”](../../.claude/skills/dyrygent/SKILL.md).

Żaden zestaw nie jest z góry lepszy. Skille stąd zostały u nas tylko przeczytane. Nasze przepisy przeszły próby, ale poza Roblox Studio, więc ich kod i liczby też trzeba tam sprawdzić. Do pierwszego porównania oba zestawy są propozycją. Wyniki zbiera [porownania.md](../porownania.md).

## Czego to wymaga

Roblox Studio działa na Windows i macOS, a jego serwer dla agentów (MCP) uruchamia się na tym samym komputerze. Z telefonu i z sesji w chmurze można zaplanować grę, napisać kod Luau do wklejenia i ocenić pomysł. Budowania i testowania w Studio stamtąd nie ma. Tak podaje [oficjalna wtyczka Robloksa](https://github.com/Roblox/roblox-studio-agent-plugin) (MIT), od niej zaczyna się podłączenie: w Claude Code `/plugin`, potem „Roblox Studio”.

Porównanie, które wymaga Studio, powstanie więc tylko na takim komputerze. Z telefonu i z chmury da się porównać na przykład pomysł, plan, opis ekranu albo tekst na stronę gry.

## Jak podłączyć

**W repozytorium GOTY** nic się nie instaluje. Ostatnia linia półek w pliku pokoju wymienia pasujące skille. Otwórz `skills/<nazwa>/SKILL.md` i weź z niego sposób na zadanie. Dział „Next” na końcu pomiń, bo następny krok wybiera dyrygent.

**W osobnym projekcie gry** potrzebne są oba zestawy, nasz i ten:

1. Skopiuj do niego trzy foldery: `.claude/`, `wiedza/` i `biblioteka/`. Zbiór zostaje w `biblioteka/`, bo tam prowadzą linki z pokoi.
2. Wykonaj kroki 2–4 z działu „Jak użyć w innym projekcie” w [wiedza/README.md](../../wiedza/README.md). W `gdzie-jestesmy.md` wpisz nową grę i pokój 1.
3. Uruchom `node .claude/warsztat/skille.mjs mapa`, potem `sprawdz`.
4. Nowe wiersze z `biblioteka/porownania.md` dopisuj też do tego samego pliku w repozytorium GOTY. Tam leży główny zapis.

**Polecenia `setup-roblox-skills` nie uruchamiaj w żadnym z tych miejsc.** Zadaje trzy pytania (gdzie lista zadań, jakie etykiety, gdzie opisy ekranów) i po zgodzie zapisuje:

- w `CLAUDE.md` dział „Roblox Skills”: własną mapę dwunastu etapów, spis skilli, nakaz prowadzenia próśb przez ten zbiór i podpowiadania następnego skilla,
- w `docs/agents/` trzy pliki z ustaleniami: `tracker.md`, `triage-labels.md` i `design.md`.

Pierwszy zapis dałby projektowi drugą mapę i drugiego prowadzącego. Drugi bywa potrzebny: szukają go `roblox-to-prd`, `roblox-to-issues`, `roblox-triage` i `roblox-game-ux`. Gdy porównujesz któryś z nich, skopiuj wzory ręcznie z `skills/setup-roblox-skills/` do `docs/agents/`:

- `tracker-local.md` jako `tracker.md`, a gdy zadania mają leżeć na GitHubie, `tracker-github.md`,
- `triage-labels.md` pod tą samą nazwą,
- `design-artifacts.md` jako `design.md`.

## Od czego zacząć

Od [pokoju 1](../../.claude/skills/dyrygent/pokoje/01-pomysl.md), jak przy każdej grze. Zestawy różnią się w dwóch miejscach, które warto znać wcześniej:

- **Kolejność.** Zbiór pisze opis gry i dzieli go na zadania przed budowaniem prototypu. U nas plan powstaje w pokoju 4, po prototypie i wycinku. Kolejność bierzemy z pokoi.
- **Sposób budowania.** Zbiór buduje kawałkami: każdy przechodzi przez wejście gracza, serwer, zapis i ekran i od razu da się go sprawdzić w Studio. Nasze pokoje 5–8 podnoszą całą grę o jeden stopień naraz. Który sposób lepiej działa w Studio, można sprawdzić w pokoju 3 na małym kawałku gry.

## Spis

„Pokoje” to numery z [mapy pokoi](../../.claude/skills/dyrygent/mapa.md). „Nasz regał” to dziedzina, w której szukasz naszego przepisu na to samo zadanie, a „brak” znaczy, że takiej dziedziny nie mamy. Z tych dwóch kolumn automat składa ostatnią linię półek w każdym pokoju, więc po zmianie uruchom `node .claude/warsztat/skille.mjs mapa`. Skilla z numerem w nawiasie pokój nie wymienia.

| Skill | Po co | Pokoje | Nasz regał |
|---|---|---|---|
| **Prowadzenie** | | | |
| `roblox-game-development-lifecycle` | etapy gry i warunki przejścia dalej; kolejność prowadzi u nas dyrygent | 4 | produkcja |
| `roblox-game-ideas` | pomysły na gry, ocena w ośmiu punktach, przepytanie pomysłu po jednym pytaniu | 1 | zasady, fabula |
| `roblox-genre-patterns` | typowe wzorce gatunków: symulator, tycoon, obby, RPG, obrona wieży, horror i inne | 1 | zasady |
| `roblox-to-prd` | z rozmowy robi krótki opis gry gotowy do budowania | 4 | produkcja |
| `roblox-to-issues` | dzieli opis na małe kawałki, z których każdy da się zagrać | 3, 4 | produkcja |
| `roblox-triage` | pilnuje, żeby budować tylko to, co jest dokładnie opisane | 4, 10, 12 | produkcja, testy |
| `setup-roblox-skills` | wpisuje do projektu mapę etapów zbioru; nie uruchamiaj, powód w dziale „Jak podłączyć” | (1) | brak |
| **Kod** | | | |
| `roblox-luau-architecture` | podział na moduły, klient i serwer, gdzie leży który skrypt | 3, 6 | brak |
| `roblox-datastore-persistence` | zapis postępów bez utraty danych | 6, 10 | brak |
| `roblox-debugging-bugfix` | najpierw powtarzalny błąd, potem 3–5 hipotez, na końcu poprawka | 10, 12 | testy |
| `roblox-code-maintenance-refactor` | porządki w kodzie bez zmiany działania | 12 | brak |
| `roblox-studio-workflow` | bezpieczna praca agenta w otwartym Studio | 2, 3, 5, 6, 7, 8 | agent |
| **Rozgrywka** | | | |
| `roblox-combat-systems` | walka, trafienia i obrażenia liczone na serwerze | 6 | przeciwnicy |
| `roblox-quest-progression-systems` | zadania, osiągnięcia, kolekcje, cele dzienne | 6, 7 | zasady |
| `roblox-social-systems` | drużyny, klany, wymiana, prezenty, rankingi | 6 | brak |
| `roblox-world-level-design` | mapy, strefy, punkty orientacyjne, prowadzenie bez napisów | 2, 5 | poziom, samouczek |
| **Ekran i odczucia** | | | |
| `roblox-game-ux` | projekt ekranów i pierwszych minut, zatwierdzany przed budową | 3, 9 | interfejs, menu, samouczek |
| `roblox-ui-implementation` | budowa zatwierdzonych ekranów w Studio | 7 | interfejs, menu |
| `roblox-animation-audio-feedback` | animacja, dźwięk i efekty nagrody bez obciążania telefonu | 8, 9 | czucie, animacja, dzwiek, efekty |
| `roblox-localization-accessibility` | tłumaczenia, wielkość tekstu, kontrast | 3, 7, 10 | interfejs, menu |
| **Pieniądze** | | | |
| `roblox-economy-balancing` | skąd waluta przychodzi i gdzie znika, ceny, inflacja | 6, 9 | zasady |
| `roblox-monetization-optimization` | przepustki, produkty, zestawy, testy cen | 7, 12 | brak |
| `roblox-retention-monetization` | powroty graczy i uczciwe płatności razem | 4, 12 | zasady |
| `roblox-security-economy` | ochrona waluty, przedmiotów i zakupów przed oszustami | 6, 10 | brak |
| **Bezpieczeństwo i zasady** | | | |
| `roblox-creator-store-security-audit` | sprawdzenie cudzego modelu, zanim trafi do gry | 3, 7 | agent |
| `roblox-policy-compliance` | regulamin, losowe nagrody, wiek, prawa autorskie | 1, 11 | brak |
| `roblox-admin-tools-observability` | narzędzia dla administratorów i dziennik zdarzeń | 7, 12 | brak |
| **Wydanie i życie gry** | | | |
| `roblox-publishing-discovery` | ikona, miniatura, nazwa, opis w sklepie | 11 | produkcja, sceny |
| `roblox-growth-marketing` | reklamy, zwiastun, współpraca z twórcami | 11, 12 | sceny, produkcja |
| `roblox-analytics-instrumentation` | co mierzyć i jak planować testy | 9, 12 | testy |
| `roblox-liveops-roadmap` | rytm aktualizacji i wydarzeń | 12 | zasady, produkcja |
| `roblox-release-operations` | lista przed wydaniem, plan cofnięcia, obserwacja po | 11, 12 | produkcja |
| `roblox-community-ops` | zgłoszenia i opinie graczy zamieniane na zadania | 12 | produkcja |
| **Szybkość i testy** | | | |
| `roblox-performance-optimization` | płynność i pamięć na słabszych telefonach | 3, 10 | wydajnosc |
| `roblox-mobile-playtest` | sprawdzenie na symulatorze telefonu i tabletu | 5, 10 | testy, interfejs |
| `roblox-playtest-qa` | przejście pierwszej sesji, błędy, postęp, próby oszustwa | 2, 6, 9, 10 | testy |
| `roblox-asset-pipeline` | wyszukiwanie i tworzenie modeli, limity | 3, 7 | obiekty |
| **Ogólne** | | | |
| `handoff` | notatka dla następnej sesji | 4, 10 | agent |
| `zoom-out` | rozpoznanie nieznanego kawałka projektu przed zmianą | 10, 12 | brak |
| `write-a-skill` | pisanie nowego skilla; u nas robią to `plan-nauki` i `przeglad-skilla` | 12 | brak |

## Gdzie nie wierzyć na słowo

- **Kod i Git.** Zbiór twierdzi, że kodu Luau nie trzyma się w Gicie. [Przewodnik Robloksa](https://github.com/Roblox/creator-docs/blob/main/content/en-us/ai/coding-harness.md) pokazuje odwrotną drogę: Script Sync (wersja beta) łączy Studio z folderem, a folder z Gitem. Wybierz drogę Robloksa, bo daje historię zmian i cofanie.
- **Narzędzia.** 22 z 23 nazw zgadzają się z oficjalną listą z listopada 2026. `set_active_studio` na niej nie ma: gdy otwarte są dwa okna Studio, zapytaj, które jest właściwe.
- **Brakujące skille.** `rbx-scene-analysis` i `rbx-device-simulator-lua`, na które zbiór się powołuje, nie są jego częścią. Sprawdź w Studio poleceniem `list_skills`, czy są wbudowane.
- **Liczby.** Pierwsza zabawa w 10–30 sekund, nagroda siódmego dnia czy treść na 2–3 godziny są podane bez źródła. Traktuj je jak punkt wyjścia do własnego pomiaru.
- **Regulamin.** Zasady płatnych losowań, reklam i wieku się zmieniają. Przed wydaniem czytaj aktualne strony Robloksa.

## Co jeszcze mamy o Robloksie

- [Rozdział 15: Frontlines w Robloksie](../../wiedza/15-frontlines-roblox.md): jak pięć osób zrobiło grę o wyglądzie dużej produkcji i jak ją przyspieszało. To jest nasza praca, ze źródłami.
- [Dokumentacja dla twórców](https://github.com/Roblox/creator-docs): całość w plikach, tekst na CC BY 4.0, przykłady kodu na MIT.

Inne zbiory znalezione w grudniu 2026, **nieczytane i niewgrane**: [EL4CTEO/roblox-skills](https://github.com/EL4CTEO/roblox-skills) (MIT, pilnuje nieaktualnego kodu), [TabooHarmony/roblox-brain](https://github.com/TabooHarmony/roblox-brain) (MIT), [Chrrxs/robloxstudio-mcp](https://github.com/Chrrxs/robloxstudio-mcp) (MIT, testy z kilkoma graczami), osiem skilli z kodem w [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) (Apache 2.0).
