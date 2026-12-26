# Przed burzą

Gra w przeglądarce: jeden pełny poziom, 14 km w pięciu aktach, około czterech minut jazdy. Jedziesz na czerwiu przez pustynię i musisz dotrzeć do Wrót, zanim dogoni cię burza.

Bez silnika i bez bibliotek. Czysty WebGL 2, a teren, skały, tkanina, burza i dźwięk powstają w kodzie. Całość to jeden plik HTML (ok. 700 KB, w tym dwa kroje pisma).

## Zasady

- **Burza** stale cię goni. Ostrożna jazda środkiem drogi kończy się w jej chmurze.
- **Piaskowiec** możesz taranować. Każda ruina dodaje prędkości, ale zabiera chwyt. Gdy chwyt spadnie do zera, czerw cię zrzuca.
- **Czarny bazalt** nie ustępuje: omijaj go, przeskakuj progi, nurkuj pod płytami.
- **Nurkowanie** kosztuje trochę prędkości, ale na zboczu w dół ją oddaje. Po puszczeniu przycisku czerw wyskakuje.
- **Bursztyn** napędza ostrogę, czyli dopalacz.
- Na trasie jest pięć dzwonów. Platyna wymaga 46 000 punktów, wszystkich dzwonów i przejazdu bez upadku.

## Sterowanie

| | Klawiatura | Dotyk | Pad |
|---|---|---|---|
| Skręt | A, D albo strzałki | przesuwaj palcem | lewa gałka |
| Nurkowanie i skok | Spacja (przytrzymaj, puść) | Nurkuj | A |
| Ostroga | Shift | Ostroga | RT |
| Spojrzenie za siebie | C | oko | Y |
| Pauza | Esc | przycisk u góry | Start |

R wraca na początek aktu, M wyłącza dźwięk.

## Uruchomienie

```
node build.mjs          # składa dist/index.html i dist/artifact.html
```

Otwórz `dist/index.html` w przeglądarce, serwer nie jest potrzebny. `dist/artifact.html` to ta sama gra bez znaczników `<html>` i `<body>`, do osadzenia w innej stronie.

## Testy

```
node test/play.mjs           # siedem botów przejeżdża poziom bez grafiki
node test/tempo.mjs          # dobór rozdzielczości i ogranicznik 120 Hz
node test/input.cjs k        # klawiatura, menu, nauka nurkowania (t = dotyk)
node test/strona.cjs         # gotowy plik w ramce bez pamięci i bez sieci
node tools/kadr.cjs 412 915  # czy jeździec jest w kadrze, a kamera poza skałami
```

Testy w przeglądarce wymagają Playwrighta z Chromium. Boty sprawdzają też obietnice projektu: „ostrożny” ma przegrać z burzą, a „bez nurkowania” ma nie dojechać.

Pozostałe narzędzia: `tools/play.cjs` robi zrzuty z dowolnego miejsca trasy, `tools/prof.cjs` mierzy koszt poszczególnych shaderów, `tools/licz.cjs` liczy wierzchołki, `tools/audio.cjs` mierzy głośność dźwięku.

## Układ kodu (`src/js`)

- `sim.js`, `level.js`, `course.js`, `terrain.js`: zasady, trasa i teren, bez grafiki
- `renderer.js`, `gl.js`, `sh_*.js`: potok obrazu i shadery
- `wormgfx.js`, `rider.js`, `ruins.js`, `build.js`, `fx.js`: czerw, jeździec z szalem, ruiny, burza i pył
- `stage.js`, `director.js`: kamera, pozy, reakcje na zdarzenia
- `audio.js`: cały dźwięk syntetyzowany na żywo
- `main.js`, `input.js`: przebieg gry, menu, sterowanie, płynność

Adres z dopiskiem `#dev` zatrzymuje pętlę gry i udostępnia obiekt `pb` do sterowania klatka po klatce.

## Licencje

Kroje Arsenal SC i National Park są na licencji SIL Open Font License, treść w `src/fonts/`.
