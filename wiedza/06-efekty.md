# Efekty

## Budowa pojedynczego efektu

- Pięć uderzeń: zapowiedź 15–25% czasu → wskazanie miejsca 10–20% → bezdech 50–110 ms i szczyt 1–3 klatki → trwanie 30–45% → stygnięcie 15–25%. **[K]** (majidmanzarpour)
- Uderzenie otwiera się w 30–70 ms i gaśnie 400–1200 ms. Nigdy symetrycznie. **[K]**
- Najjaśniejszy element żyje najkrócej, a kurz 5–10 razy dłużej. **[K]** (game-juice)
- Uderzenie składane z małych warstw: błysk 0,05 s, 4–6 szybkich iskier przez 0,2 s, 4–6 wolnych kłębów przez ok. 1 s. Każdy parametr z zakresu, nigdy stały. Przy dużym trafieniu drugi akcent po 80–180 ms. **[K]** (game-juice)
- Każdy efekt ma mieć inną **sylwetkę**. „Świecące kółko” przy wszystkim to brak projektu. **[K]**

## Kurz i dym

- Osobne cząstki wyglądają jak konfetti. Potrzebne miękkie kłęby podgryzane szumem, duże i nachodzące na siebie, oraz oświetlenie zgodne ze słońcem. **[K]** (worm-rider, `fx.js`) **[Z]**
- Film robi to samo warstwami: ziarna wielkości piłki plażowej do prób, a potem coraz drobniejsze; pod potworem piasek zachowuje się jak ciecz i „wydma topnieje”. **[S]** (Dune: Part Two, DNEG)
- Klatki dymu z oświetleniem sześciokierunkowym i wektorami ruchu można policzyć własną symulacją offline. Agent ma na to czas, telefon nie. **[S]** metoda znana z VFX Graph

## Rozpad budowli

- Rozpad przekonuje, gdy kawałki mają prawdziwy przekrój (podział przestrzeni na komórki), a każdy ruch jest policzony raz: lot, odbicie, toczenie, zagrzebanie. **[Z]** próba w `tools/rzezba/gruz.mjs`: 66 kawałków, 9887 trójkątów
- Odłamki odsuwać z toru gracza i zmniejszać przy kamerze, inaczej zasłaniają widok. **[Z]**

## Bezpieczeństwo

- Najwyżej 3 błyski na sekundę na dużej części ekranu, żadnych nasyconych czerwonych błysków, przełącznik ograniczający ruch i wstrząsy. **[K]** (game-juice)

## Fala spod olbrzyma: siatka, a nie cząstki (snowflow, MIT) **[K]**

Najmocniejsza pojedyncza technika znaleziona na studiach. Śnieg spod deski (u nas: piasek przed cielskiem) to **przeciągnięta siatka o przekroju załamującej się fali**.

1. Kręgosłup to droga, którą przejechano, próbka co 30 cm (przy olbrzymie co kilka metrów), zapisana w małej teksturze 96×3. Siatka jest stała, wierzchołki ustawia shader, więc fala 2 m i 19 m kosztuje tyle samo.
2. Przekrój opisany **kątem stycznej**, a nie położeniem: od −0,24 rad przy ziemi do 1,65 + 3,3·zawinięcie na czubku, z wykładnikiem 1,65. Jeden parametr prowadzi od niskiego wału do przewieszonej, załamującej się fali.
3. Długość fali = czas życia (0,88 s) × prędkość. Szybciej jedziesz, dłuższa fala, bez drugiej stałej.
4. Dwie ściany zaczynają się blisko siebie na dziobie i rozchodzą się za nim. Czyta się to jak wodę rozcinaną przez okręt.
5. Zewnętrzna strona zakrętu dostaje prawie cały piasek.
6. Normalne liczone różnicami z tej samej funkcji, która ustawia wierzchołki. Uwaga na lustrzaną ścianę: iloczyn wektorowy trzeba pomnożyć przez stronę.
7. Grube i nieprzezroczyste u podstawy, cienkie i **prześwietlone słońcem na grzbiecie**. Ten jeden gradient odróżnia falę od białej wstążki.
8. Wnętrze zawinięcia ciemne i chłodne (do 30%). Otwarte ściany w pełnej jasności, bo inaczej brązowieją.
9. Grudki przesuwają powierzchnię wzdłuż normalnej przekroju, silniej ku grzbietowi, i dryfują w czasie. Nieruchome grudki wyglądają jak naklejona tekstura, a jedna częstotliwość jak gąsienica.
10. Rozrywać wolno tylko górną szóstą część i koniec życia fali. Dziury w połowie wysokości wyglądają jak podarta siatka.
11. Pył i ziarna wylatują z grzbietu, który **naprawdę jest rysowany**, a nie z osobnego przybliżenia. Inaczej w zakręcie mijają się z falą.
12. Fala wyższa, niż wynika z fizyki: 1,45 m czytało się jak zmarszczka, 2,4 m jak fala.

## Dym i ogień

- Battlefront II: dym i ogień na osobnych warstwach zapętlonych klatek, idealnie zgranych, bez map normalnych i bez wektorów ruchu. **[S]** (Simon Schreibt)
- Wektory ruchu opłacają się, gdy klatek jest mało albo gra zwalnia czas. **[S]**
- Oświetlenie sześciokierunkowe: światło z góry, dołu, lewej, prawej, przodu i tyłu wypieczone w dwóch teksturach, w grze mieszane według kierunku słońca. Wada: bywa płaskie. **[S]** (Unity)

## Czytelność (przewodnik League of Legends) **[S]**

- Każdy efekt ma element główny (gdzie i kiedy boli) i poboczne (smak). Gdy się kłócą, wygrywa główny.
- Żadnej czystej czerni ani bieli w efektach, bo zleją się z postaciami i interfejsem.
