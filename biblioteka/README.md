# Biblioteka: cudze zbiory

Skille i wtyczki innych osób, zapisane z licencją i numerem wersji. Przy „Przed burzą” i portalu GOTY na razie leżą nieużywane.

| Zbiór | Kiedy go otworzyć | Co jest w środku |
|---|---|---|
| [roblox](roblox/README.md) | Przy grze na Robloksa: w każdym pokoju dokłada kandydatów obok naszych przepisów | 40 skilli od pomysłu po utrzymanie gry |
| [agent](agent/README.md) | Gdy zakładasz nowy projekt z Claude Code albo porządkujesz sposób pracy | trzy zbiory: ucieczka od banalnych pomysłów, prowadzenie większej funkcji, porządek w `CLAUDE.md` |

[porownania.md](porownania.md) to zapis wyników: co lepiej rozwiązało konkretne zadanie i co brać następnym razem.

## Zasady dla agentów

1. **Pracę prowadzi `dyrygent`,** także przy grze na Robloksa. Kolejność kroków podaje jego dział [„Gra na Robloksa”](../.claude/skills/dyrygent/SKILL.md).
2. **Żaden zestaw nie jest z góry lepszy.** Skille ze zbiorów zostały u nas tylko przeczytane, a nasze przepisy przeszły próby poza Roblox Studio. Rozstrzyga próba na tym samym zadaniu, zapisana w [porownania.md](porownania.md).
3. Najpierw README zbioru. Mówi, co jest w środku, jak to podłączyć i czemu nie wierzyć na słowo.
4. Te pliki leżą poza `.claude/skills/`, więc nic nie ładuje się samo. Nie kopiuj ich tam: pokoje linkują tutaj, a `skille.mjs sprawdz` wziąłby je za nasze karty.
5. Oryginałów nie poprawiaj. Uwagi dopisuj w README zbioru, wtedy nowszą wersję da się podmienić jednym ruchem.

## Dokładanie nowego zbioru

Folder musi mieć `LICENSE` i `README.md` z liniami „W jednym zdaniu”, „Kiedy używać”, „Źródło” i „Wersja”. Pilnuje tego `node .claude/warsztat/skille.mjs sprawdz`, a `mapa` dopisuje zbiór do [mapy bazy wiedzy](../wiedza/MAPA.md). Bez licencji zapisujemy tylko odnośnik.
