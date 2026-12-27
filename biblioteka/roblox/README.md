# Skille do gier na Robloksa

**W jednym zdaniu:** 40 krótkich instrukcji prowadzących grę na Robloksa od pomysłu, przez kod w Luau i ekonomię, po wydanie i aktualizacje.

**Kiedy używać:** tylko gdy osoba prowadząca projekt prosi o grę na Robloksa. Do gier w przeglądarce, w tym „Przed burzą”, nie bierz stąd niczego.

**Źródło:** [AshExplained/roblox-skills](https://github.com/AshExplained/roblox-skills), autor AshExplained, licencja MIT ([LICENSE](LICENSE)).

**Wersja:** `a3a7b94` z 1 lipca 2026, skopiowana bez zmian. Opis na GitHubie mówi o 34 skillach, w środku jest 40.

## Czego to wymaga

Roblox Studio działa na Windows i macOS, a jego serwer dla agentów (MCP) uruchamia się na tym samym komputerze. Z telefonu i z sesji w chmurze można zaplanować grę, napisać kod Luau do wklejenia i ocenić pomysł. Budowania i testowania w Studio stamtąd nie ma. Tak podaje [oficjalna wtyczka Robloksa](https://github.com/Roblox/roblox-studio-agent-plugin) (MIT), od niej zaczyna się podłączenie: w Claude Code `/plugin`, potem „Roblox Studio”.

## Jak włączyć

**W osobnym projekcie Robloksa (tak ma być na co dzień):**

1. Skopiuj skille: `mkdir -p .claude/skills && cp -r <to repozytorium>/biblioteka/roblox/skills/* .claude/skills/`, a obok `LICENSE`.
2. Poproś o uruchomienie `/setup-roblox-skills`. Dopisuje do `CLAUDE.md` mapę etapów i pyta, gdzie prowadzić listę zadań.
3. Dalej wystarczy opisać, co ma powstać. Wejściem jest `roblox-game-development-lifecycle`.

**Bez instalowania, na jedno pytanie:** znajdź wiersz w tabeli i przeczytaj sam plik `skills/<nazwa>/SKILL.md`.

**W tym repozytorium nie uruchamiaj `setup-roblox-skills`.** Zmieniłby tutejszy `CLAUDE.md` i każdy agent zaczynałby pracę od Robloksa.

## Od czego zacząć

`roblox-game-ideas` → `roblox-to-prd` → `roblox-to-issues` → budowa jednego kawałka → `roblox-playtest-qa` → następny kawałek. Najcenniejsza zasada całego zbioru: nigdy cała gra naraz. Każdy kawałek przechodzi przez wejście gracza, serwer, zapis i ekran, i da się go sprawdzić w Studio.

## Spis

| Skill | Po co |
|---|---|
| **Prowadzenie** | |
| `roblox-game-development-lifecycle` | wejście do całości: ustala etap i wskazuje następny skill |
| `roblox-game-ideas` | pomysły na gry, ocena w ośmiu punktach, przepytanie pomysłu po jednym pytaniu |
| `roblox-genre-patterns` | co działa w symulatorze, tycoonie, obby, RPG, obronie wieży, horrorze i innych |
| `roblox-to-prd` | z rozmowy robi krótki opis gry gotowy do budowania |
| `roblox-to-issues` | dzieli opis na małe kawałki, z których każdy da się zagrać |
| `roblox-triage` | pilnuje, żeby budować tylko to, co jest dokładnie opisane |
| `setup-roblox-skills` | jednorazowe podłączenie zbioru do projektu |
| **Kod** | |
| `roblox-luau-architecture` | podział na moduły, klient i serwer, gdzie leży który skrypt |
| `roblox-datastore-persistence` | zapis postępów bez utraty danych |
| `roblox-debugging-bugfix` | najpierw powtarzalny błąd, potem 3–5 hipotez, na końcu poprawka |
| `roblox-code-maintenance-refactor` | porządki w kodzie bez zmiany działania |
| `roblox-studio-workflow` | bezpieczna praca agenta w otwartym Studio |
| **Rozgrywka** | |
| `roblox-combat-systems` | walka, trafienia i obrażenia liczone na serwerze |
| `roblox-quest-progression-systems` | zadania, osiągnięcia, kolekcje, cele dzienne |
| `roblox-social-systems` | drużyny, klany, wymiana, prezenty, rankingi |
| `roblox-world-level-design` | mapy, strefy, punkty orientacyjne, prowadzenie bez napisów |
| **Ekran i odczucia** | |
| `roblox-game-ux` | projekt ekranów i pierwszych minut, zatwierdzany przed budową |
| `roblox-ui-implementation` | budowa zatwierdzonych ekranów w Studio |
| `roblox-animation-audio-feedback` | animacja, dźwięk i efekty nagrody bez obciążania telefonu |
| `roblox-localization-accessibility` | tłumaczenia, wielkość tekstu, kontrast |
| **Pieniądze** | |
| `roblox-economy-balancing` | skąd waluta przychodzi i gdzie znika, ceny, inflacja |
| `roblox-monetization-optimization` | przepustki, produkty, zestawy, testy cen |
| `roblox-retention-monetization` | powroty graczy i uczciwe płatności razem |
| `roblox-security-economy` | ochrona waluty, przedmiotów i zakupów przed oszustami |
| **Bezpieczeństwo i zasady** | |
| `roblox-creator-store-security-audit` | sprawdzenie cudzego modelu, zanim trafi do gry |
| `roblox-policy-compliance` | regulamin, losowe nagrody, wiek, prawa autorskie |
| `roblox-admin-tools-observability` | narzędzia dla administratorów i dziennik zdarzeń |
| **Wydanie i życie gry** | |
| `roblox-publishing-discovery` | ikona, miniatura, nazwa, opis w sklepie |
| `roblox-growth-marketing` | reklamy, zwiastun, współpraca z twórcami |
| `roblox-analytics-instrumentation` | co mierzyć i jak planować testy |
| `roblox-liveops-roadmap` | rytm aktualizacji i wydarzeń |
| `roblox-release-operations` | lista przed wydaniem, plan cofnięcia, obserwacja po |
| `roblox-community-ops` | zgłoszenia i opinie graczy zamieniane na zadania |
| **Szybkość i testy** | |
| `roblox-performance-optimization` | płynność i pamięć na słabszych telefonach |
| `roblox-mobile-playtest` | sprawdzenie na symulatorze telefonu i tabletu |
| `roblox-playtest-qa` | przejście pierwszej sesji, błędy, postęp, próby oszustwa |
| `roblox-asset-pipeline` | wyszukiwanie i tworzenie modeli, limity |
| **Ogólne** | |
| `handoff` | notatka dla następnej sesji |
| `zoom-out` | rozpoznanie nieznanego kawałka projektu przed zmianą |
| `write-a-skill` | pisanie nowego skilla |

## Gdzie nie wierzyć na słowo

- **Kod i Git.** Zbiór twierdzi, że kodu Luau nie trzyma się w Gicie. [Przewodnik Robloksa](https://github.com/Roblox/creator-docs/blob/main/content/en-us/ai/coding-harness.md) pokazuje odwrotną drogę: Script Sync (wersja beta) łączy Studio z folderem, a folder z Gitem. Wybierz drogę Robloksa, bo daje historię zmian i cofanie.
- **Narzędzia.** 22 z 23 nazw zgadzają się z oficjalną listą z listopada 2026. `set_active_studio` na niej nie ma: gdy otwarte są dwa okna Studio, zapytaj, które jest właściwe.
- **Brakujące skille.** `rbx-scene-analysis` i `rbx-device-simulator-lua`, na które zbiór się powołuje, nie są jego częścią. Sprawdź w Studio poleceniem `list_skills`, czy są wbudowane.
- **Liczby.** Pierwsza zabawa w 10–30 sekund, nagroda siódmego dnia czy treść na 2–3 godziny są podane bez źródła. Traktuj je jak punkt wyjścia do własnego pomiaru.
- **Regulamin.** Zasady płatnych losowań, reklam i wieku się zmieniają. Przed wydaniem czytaj aktualne strony Robloksa.
- **Nazwy ogólne.** `handoff`, `zoom-out` i `write-a-skill` mogą się zderzyć z innymi skillami o tych nazwach. Jeśli takie masz, pomiń je przy kopiowaniu.

## Co jeszcze mamy o Robloksie

- [Rozdział 15: Frontlines w Robloksie](../../wiedza/15-frontlines-roblox.md): jak pięć osób zrobiło grę o wyglądzie dużej produkcji i jak ją przyspieszało. To jest nasza praca, ze źródłami.
- [Dokumentacja dla twórców](https://github.com/Roblox/creator-docs): całość w plikach, tekst na CC BY 4.0, przykłady kodu na MIT.

Inne zbiory znalezione w grudniu 2026, **nieczytane i niewgrane**: [EL4CTEO/roblox-skills](https://github.com/EL4CTEO/roblox-skills) (MIT, pilnuje nieaktualnego kodu), [TabooHarmony/roblox-brain](https://github.com/TabooHarmony/roblox-brain) (MIT), [Chrrxs/robloxstudio-mcp](https://github.com/Chrrxs/robloxstudio-mcp) (MIT, testy z kilkoma graczami), osiem skilli z kodem w [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) (Apache 2.0).
