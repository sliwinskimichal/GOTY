# Dla agentów pracujących w tym repozytorium

- `index.html` w głównym folderze to portal GOTY. Nie zmieniaj go bez wyraźnej prośby.
- `sandworm/` to gra „Przed burzą”. Zasady i narzędzia: `sandworm/README.md`.
- `wiedza/` to baza wiedzy o robieniu gier. **Zacznij od `wiedza/MAPA.md`**, a nie od czytania rozdziałów po kolei.
- `.claude/skills/` to małe, sprawdzone przepisy. Wybiera je skill `dyrygent` według mapy pokoi (`.claude/skills/dyrygent/mapa.md`).
- `biblioteka/` to cudze zbiory. Zasady: `biblioteka/README.md`.
  - Gra na Robloksa idzie tą samą drogą co każda inna: skill `dyrygent`, te same pokoje i drzwi. 40 skilli z `biblioteka/roblox/` to dodatkowi kandydaci obok naszych przepisów. Żaden zestaw nie jest z góry lepszy: rozstrzyga próba na tym samym zadaniu, a wynik trafia do `biblioteka/porownania.md`.
  - Przy „Przed burzą” i portalu zbiory na razie leżą nieużywane.
  - Nie kopiuj ich do `.claude/skills/` i nie uruchamiaj `setup-roblox-skills`: wpisuje do `CLAUDE.md` drugą mapę etapów, a prowadzi `dyrygent`.
- Trwa nauka i kod gry jest zamknięty. Stan i następny etap: `node .claude/warsztat/skille.mjs nauka`.
- Po każdej zmianie w `wiedza/`, `biblioteka/` lub `.claude/`: `node .claude/warsztat/skille.mjs mapa`, potem `sprawdz`.
- Repozytorium jest publiczne. Bez danych prywatnych, kluczy i cudzych plików bez licencji.

## Polecenia

- `node .claude/warsztat/skille.mjs`: lista poleceń warsztatu (próby, karty, mapy).
- `cd sandworm && node build.mjs`: składa grę do `dist/`. Dopóki trwa nauka, nie ma czego składać, bo kod gry się nie zmienia.
- `cd sandworm && node test/play.mjs`: boty przejeżdżają poziom bez grafiki (4 s). Wyniki nie mogą się zmienić, gdy zmieniasz tylko wygląd.

## Pułapki

- `sandworm/src/js/dane.js` to plik roboczy z modelami. Nie dodawaj go do commita, tworzy go `sandworm/tools/rzezba/pakuj.mjs`.
- Zmiana pliku, który importuje próba skilla, unieważnia jej wynik. Najpierw `skille.mjs proba <nazwa>`, potem karta.
- `package.json` w głównym folderze należy do portalu. Gra nie ma żadnych zależności i nie wymaga `npm install`.
