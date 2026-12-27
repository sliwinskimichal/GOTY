# Biblioteka: gotowe zbiory na inne projekty

Cudze skille i wtyczki zapisane na później, z licencją i numerem wersji. **Gra „Przed burzą” i portal GOTY z nich nie korzystają.**

| Zbiór | Kiedy go otworzyć | Co jest w środku |
|---|---|---|
| [roblox](roblox/README.md) | Tylko gdy zadanie dotyczy gry na Robloksa | 40 skilli od pomysłu po utrzymanie gry |
| [agent](agent/README.md) | Gdy zakładasz nowy projekt z Claude Code albo porządkujesz sposób pracy | trzy zbiory: ucieczka od banalnych pomysłów, prowadzenie większej funkcji, porządek w `CLAUDE.md` |

## Zasady dla agentów

1. Te pliki leżą poza `.claude/skills/`, więc nic nie ładuje się samo. Nie kopiuj ich tam w tym repozytorium.
2. Zaglądaj do zbioru tylko wtedy, gdy zadanie pasuje do kolumny „Kiedy go otworzyć”. W innym wypadku udawaj, że go nie ma.
3. Najpierw README zbioru. Mówi, co jest w środku, jak to włączyć i czemu nie wierzyć na słowo.
4. To teksty innych osób. Zostały przeczytane, ale nie przeszły prób w tym repozytorium. Sprawdzone przepisy leżą w `.claude/skills/`.
5. Oryginałów nie poprawiaj. Uwagi dopisuj w README zbioru, wtedy nowszą wersję da się podmienić jednym ruchem.

## Dokładanie nowego zbioru

Folder musi mieć `LICENSE` i `README.md` z liniami „W jednym zdaniu”, „Kiedy używać”, „Źródło” i „Wersja”. Pilnuje tego `node .claude/warsztat/skille.mjs sprawdz`, a `mapa` dopisuje zbiór do [mapy bazy wiedzy](../wiedza/MAPA.md). Bez licencji zapisujemy tylko odnośnik.
