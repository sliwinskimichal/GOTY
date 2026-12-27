# Sposób pracy z Claude Code

**W jednym zdaniu:** trzy zbiory o tym, jak pracuje agent: ucieczka od banalnych pomysłów, prowadzenie większej funkcji krok po kroku, porządek w `CLAUDE.md`.

**Kiedy używać:** gdy zakładasz nowy projekt z Claude Code, planujesz większą funkcję w istniejącym kodzie albo pomysły wychodzą nijakie. W tym repozytorium te zadania prowadzą własne skille: `dyrygent`, `plan-nauki` i `przeglad-skilla`.

**Źródło:** [mankidev/antialgorithm](https://github.com/mankidev/antialgorithm) (MIT) oraz [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official), wtyczki `feature-dev` i `claude-md-management` (Apache 2.0). Każdy folder ma własny plik `LICENSE`.

**Wersja:** antialgorithm 1.1.0, `71e13cd` z 23 grudnia 2026; wtyczki `c9308d8` z 18 grudnia 2026 (feature-dev 1.0.1, claude-md-management 1.0.0). Pominięte: obrazki, tłumaczenia i pliki README autorów.

## antialgorithm: ucieczka od pierwszej, przeciętnej odpowiedzi

Agent najpierw nazywa rozwiązanie, które przyszłoby do głowy każdemu, a potem odchodzi od niego z powodu wziętego z tego konkretnego projektu. Trzy pytania na koniec: czy to pasowałoby do innego projektu, czy większość ludzi zrobiłaby to samo, czy umiem jednym zdaniem powiedzieć, skąd ten wybór.

- **Sięgnij po to**, gdy powstają pomysł na grę, nazwa, historia, plakat, styl menu albo tekst na stronę sklepu.
- **Skrypty** (Python, bez sieci): `seed.py` losuje punkt wyjścia, `moves.py` pamięta użyte chwyty, `rough.py` łamie zbyt równe linie w SVG, `check.py` szuka w SVG tekstu za krawędzią, zakrytego, bladego albo za małego (potrzebuje numpy i Pillow oraz `rsvg-convert` albo cairosvg).
- **Uwaga:** historia zapisuje się w `~/.local/state/antialgorithm/`. W sesji w chmurze znika razem z maszyną, więc ustaw `ANTIALGORITHM_HISTORY` na plik w projekcie.
- **Instalacja gdzie indziej:** skopiuj folder do `.claude/skills/antialgorithm/`. Uruchamia się sam przy każdym zadaniu twórczym. Kto woli wołać go tylko po nazwie, podmienia linię `description` na wersję „Opt-in” z [README autora](https://github.com/mankidev/antialgorithm#readme).

## feature-dev: większa funkcja w siedmiu krokach

Cel → poznanie kodu → pytania → dwa lub trzy układy do wyboru → budowa po zgodzie → przegląd → podsumowanie. Trzej pomocnicy: `code-explorer` śledzi działanie kodu i oddaje listę plików do przeczytania, `code-architect` wybiera jeden układ, `code-reviewer` zgłasza tylko uwagi z pewnością co najmniej 80 na 100.

- **Sięgnij po to**, gdy zmiana dotyka wielu plików, a wymagania są niedopowiedziane.
- **Nie sięgaj**, gdy to poprawka w jednym miejscu. Kilku pomocników naraz zużywa wielokrotnie więcej limitu niż praca w jednej rozmowie.
- **Instalacja gdzie indziej:** `/plugin`, wyszukaj `feature-dev`, potem `/feature-dev <opis>`.

## claude-md-management: porządek w pliku, który agent czyta zawsze

`claude-md-improver` ocenia `CLAUDE.md` w sześciu punktach (polecenia 20, układ projektu 20, pułapki 15, zwięzłość 15, aktualność 15, wykonalność 15) i proponuje krótkie dopiski. `/revise-claude-md` po sesji zbiera to, czego zabrakło na początku.

- **Sięgnij po to**, gdy agent w kolejnych sesjach powtarza te same błędy albo szuka tych samych poleceń.
- **Najcenniejsza zasada:** jedna linia na jedną rzecz, a każda linia musi się należeć tylko temu projektowi.
- **Instalacja gdzie indziej:** `/plugin`, wyszukaj `claude-md-management`.
