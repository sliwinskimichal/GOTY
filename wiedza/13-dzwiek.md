# Dźwięk

Na razie notatki z czytania, bez własnych pomiarów. Źródła: gamedev-skills/awesome-gamedev-agent-skills (Apache-2.0) i wnioski z guizang-game-skill.

## Szyny i głośność **[K]**

- Układ: Master ← Muzyka ← szyna przyciszania, Efekty, Otoczenie, Interfejs, Głos. Każdy suwak do kwadratu przed zamianą na decybele, bo liniowy działa tylko w dolnej ćwiartce.
- Szczyt rzeczywisty najwyżej −1 dBTP. Średnia głośność na telefon ok. −18 LUFS (±2), na telewizor ok. −24. Mierzyć programem, nie uchem: `ffmpeg -i plik -af ebur128 -f null -`.
- Muzyka ok. jednej trzeciej głośności efektów. Dźwięk sukcesu ma być najgłośniejszy i najczystszy.
- Przyciszanie muzyki pod efekty: próg −30 dB, stosunek 4:1 do 8:1, powrót 300–500 ms.

## Muzyka, która reaguje **[K]**

- Warstwy pionowe: ten sam utwór w kilku ścieżkach, których głośność idzie za napięciem.
- Przejścia tylko na granicy taktu. Krótkie wstawki przykrywają zmianę.
- Rozpoczyna się dopiero po pierwszym dotknięciu ekranu, bo przeglądarka inaczej nie pozwoli.

## Projektowanie efektu dźwiękowego **[K]**

- Ruch efektu powiedzieć na głos. Rytm głosu jest rytmem efektu: „szszsz… **bum** …trr trr”. (rng-vfx)
- Wybrać dwa, trzy kanały odpowiedzi na zdarzenie: obraz, dźwięk, wibracja. Wszystkie naraz są szumem.

## Wiatr i jazda z samego szumu (Versant, MIT) **[K]**

- Wiatr: szum brązowy (`ostatni = ostatni·0,92 + biały·0,08`, ×3,2) → filtr dolnoprzepustowy 320 + 1200·prędkość Hz → podbicie 220 Hz o 6 dB. Głośność 0,035 + 0,13·prędkość, podmuchy z powolnego oscylatora 0,15 + 0,25·prędkość Hz.
- Skręt: szum przez filtr pasmowy 1800 + 1600·siła Hz, przesunięty w stronę skrętu o 0,6.
- Świst przy starcie: 700 → 3400 Hz w 0,22 s, a wiatr w tym czasie cichnie do 0,3.
- Lądowanie: sinus 95 → 48 Hz w 0,18 s i szum poniżej 1100 Hz.
- iPhone z przełącznikiem ciszy: przed utworzeniem kontekstu ustawić `navigator.audioSession.type = 'playback'`.
- Pauza: najpierw ściszyć całość, po 200 ms uśpić kontekst. Odwrotna kolejność trzaska.
