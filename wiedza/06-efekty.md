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
