# Dla agentów pracujących w tym repozytorium

- `index.html` w głównym folderze to portal GOTY. Nie zmieniaj go bez wyraźnej prośby.
- `sandworm/` to gra „Przed burzą”. Zasady i narzędzia: `sandworm/README.md`.
- `wiedza/` to baza wiedzy o robieniu gier. **Zacznij od `wiedza/MAPA.md`**, a nie od czytania rozdziałów po kolei.
- `.claude/skills/` to małe, sprawdzone przepisy. Wybiera je skill `dyrygent` według mapy pokoi (`.claude/skills/dyrygent/mapa.md`).
- `biblioteka/` to cudze zbiory na **inne** projekty. Tutaj się ich nie używa.
  - `biblioteka/roblox/`: 40 skilli do gier na Robloksa. Otwórz `biblioteka/roblox/README.md` tylko wtedy, gdy ktoś prosi o grę na Robloksa. Do „Przed burzą” i portalu nic stamtąd nie bierz.
  - Nie kopiuj tych folderów do `.claude/skills/` i nie uruchamiaj tu `setup-roblox-skills`: zmienia `CLAUDE.md`.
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
