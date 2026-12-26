# Obraz i światło

Zdanie, od którego warto zacząć: wygląd mieszka w świetle i obróbce obrazu, a nie w wielokątach. Najpierw cały łańcuch obrazu, potem detale. **[K]** (michaelheina/threejs-cinematic-skill-for-agents)

## Słońce i pora dnia

- Złota godzina: słońce 12–15° nad horyzontem i **za** bohaterem. Daje światło krawędziowe, promienie i świecący pył. **[K]**
- Kolor słońca z wysokości: 13° ≈ (1; 0,76; 0,47), 34° ≈ (1; 0,93; 0,80). **[K]**
- Stosunek światła do cienia w pełnym słońcu 5–8 : 1 w wartościach liniowych. Mierzyć na całym pasie gruntu, nie na dwóch pikselach. **[K]** (Leonxlnx)
- Grunt odbija ciepłe światło w cienie. Bez tego cień pod samym niebem wychodzi turkusowy. **[K]**

## Ekspozycja

- Klucz 18% szarości robi z pustyni pochmurny dzień, bo średnia klatki to piasek. Klucz 0,38: piasek 118 → 141, p99 196 → 209, prawie zero czerni. **[K]** (Leonxlnx)
- Zawsze dithering przed zapisem do 8 bitów (szum trójkątny). Niebo bez niego robi schodki po 40–60 px. **[K]**
- Automatyczna ekspozycja nie może mierzyć jasnego nieba, bo zaciemni ziemię. Oko rozjaśnia się wolno, a ściemnia szybko, więc adaptacja ma być niesymetryczna. **[K]** (mshumer)
- Odbicie własne materiałów trzymać w zakresie 0,05–0,7 i rozjaśniać **światło**, a nie materiał. **[K]** (gokayfem)

## Barwa: największa pułapka to jedna sepia

- Ciepło tylko w światłach, cienie chłodne, mgła szaroniebieska z dala od słońca (0,60; 0,67; 0,75) i ciepła tylko w jego stronę. **[K]**
- Przepis korekcji: światła ×(1,045; 1; 0,91), cienie ×(0,90; 0,985; 1,10) z wagą 0,65 poniżej luminancji 0,38; krzywa S 0,5; nasycenie ×1,1; odrobina uniesionej czerni. **[K]**
- Jeden kolor to jedno znaczenie. Barwa niebezpieczeństwa i barwa celu są zarezerwowane i nie pojawiają się nigdzie indziej. **[K]** (gamedev-craft)
- **Dlaczego jasna powierzchnia robi się brudna.** Krzywa AgX odbarwia światła dopiero blisko szczytu. Pół stopnia ciemniej ten sam ciepły promień na tej samej jasnej powierzchni wraca jako brąz. Dlatego szerokie, łagodne przyciemnienie (typowa okluzja) nie wygląda jak cień, tylko jak brud. Ciemnić tylko to, co naprawdę zamknięte, a razem z ciemnieniem przesuwać odcień w stronę koloru cienia. **[K]** (Noniv/snowflow_demo)

## Mgła i powietrze

- Kolor mgły musi zależeć od kąta do słońca. **[K]** (mshumer, volumetrics)
- Dwa osobne pokrętła: rozpraszanie (widoczne smugi światła) i tłumienie (zanik z odległością). Jedno pokrętło zawsze psuje któreś z nich. **[K]**
- Smugi słońca liczone w połowie rozdzielczości, 24–56 kroków, rozrzucony start promienia, potem wygładzanie w czasie. **[K]**
- Smugi potrzebują jasnego nieba tuż przy słońcu i czegoś, co je zasłania: wieży, chmury, potwora. Gdy mgła przy słońcu ciemnieje, smugi znikają. **[K]**

## Kontakt z ziemią i cienie

- Okluzja działająca tylko na świetle otoczenia jest niewidoczna w pełnym słońcu. Potrzebny też człon kontaktowy na świetle bezpośrednim. **[K]**
- Przedmiot musi dotykać ziemi: pas brudu lub piasku przy styku i cień kontaktowy. **[K]**
- Cienie chmur na ziemi z **tej samej** mapy co widoczne chmury, kolor cienia (0,46; 0,52; 0,60), siła 0,85. Plamy światła dają głębię pustej równinie. **[K]**
- Okluzja z ekranu (GTAO): kroki rozłożone **kwadratowo**, gęsto przy pikselu. Przy liniowych pierwsza próbka lądowała 16 px dalej i wszystkie styki z ziemią znikały. **[K]** (mshumer)
- Wyniku pojedynczego przekroju nie obcinać do 1. Obcinanie przyciemnia cały obraz i to jest klasyczne „moje SSAO wygląda jak brud”. **[K]**
- Krótki promień po buforze głębi w stronę słońca (0,3–1 m) przywraca cień ostatnich centymetrów, których mapa cieni nie widzi. Bez niego każdy przedmiot jest naklejką. **[K]**

## Połysk, metal, poświata

- Złoto bez białych pasków: ograniczyć szczyt odblasku `s/(1+s/3,2)`, przygasić go na sylwetce (N·V 0,04–0,30), wzmocnić odbicie nieba ×1,9. **[K]**
- Wariancję mapy normalnych przenieść do szorstkości, inaczej daleki połysk migocze. **[K]** (marginsystems)
- Poświata tylko dla wartości powyżej 1 w HDR i wąski promień. Poświata słońca nie może ucinać czerwieni do płaskiej plamy. **[K]**
- „Podłoga iskrzy, gdy się ruszam” to nie efekt, tylko aliasing: za ostre normalne, brak filtrowania, krawędzie mniejsze od piksela. **[K]** (game-visuals)

## Obiektyw

- Aberracja chromatyczna zero w środku i najwyżej 0,4 px na brzegu; długość rozmycia ruchu ograniczona. **[K]**
- Falę uderzeniową, drżenie gorącego powietrza i klatkę uderzenia połączyć w jeden przebieg optyczny, który przy bezczynności od razu się kończy. **[K]** (majidmanzarpour)
- Poświatę **dodawać**, a nie mieszać. `mix()` z nieprogowaną piramidą to mleczna mgiełka na całym obrazie. **[K]** (mshumer)
- Winieta w świetle liniowym, przed krzywą tonalną. Nałożona po niej ustawia twardy sufit jasności nieba. **[K]**
- Wyostrzać tylko jasność, i to z próbki bez aberracji. Wyostrzanie kanałów przesuniętych przez aberrację daje różowo-zielone obwódki. **[K]**
- Kolejność: ekspozycja → krzywa tonalna → jednokrotne kodowanie sRGB → dithering. Wyblakły obraz zwykle oznacza podwójne kodowanie. **[K]** (gokayfem)
- AgX dla scen 3D, nieba i ognia: światła schodzą do bieli bez zmiany odcienia. ACES jest ciemniejszy, potrzebuje ok. 1,6× większej ekspozycji. **[K]**

## Bezpieczne shadery

- `pow(x, y)` z ujemnym `x` daje NaN na Metalu (iPhone, Mac), a na innych kartach często działa. Zamiast `pow(x,2.0)` pisać `x*x`. **[K]**
- `normalize(v + 1e-5)`, sufit HDR 4–6 na efektach. Jeden NaN przechodzi przez poświatę i gasi cały ekran. **[K]**
- Nigdy piły (`fract`) w wysokości ani w normalnych: na dalekich górach rysuje cegiełki. Sinus i zanik według śladu piksela. **[K]**
