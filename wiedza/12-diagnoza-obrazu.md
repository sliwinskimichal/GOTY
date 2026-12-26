# Diagnoza obrazu: co jest nie tak i czym to naprawić

Główne źródło: umiejętności agenta z projektu HuberyLL/ponlai (MIT), napisane po realnych pomyłkach. Wszystko **[K]**, chyba że zaznaczono inaczej.

## Zasada kolejności

Warstwy zależą od siebie w jedną stronę: **ekspozycja i krzywa → słońce i niebo → mgła i powietrze → duże powierzchnie → małe powierzchnie**. Naprawianie dolnej warstwy przed górną daje poprawkę, która zepsuje się przy pierwszej zmianie światła. Materiał ma wartości prawdziwej rzeczy i nigdy nie służy do ratowania oświetlenia.

- Błąd wspólny dla całego kadru siedzi na górze (ekspozycja, balans bieli).
- Błąd tylko w cieniach siedzi w świetle otoczenia.
- Błąd rosnący z odległością siedzi w powietrzu.

## Tabela objawów

| Co widać | Najpierw | Potem | Nigdy |
|---|---|---|---|
| Cały kadr za ciemny lub za jasny | ekspozycja | środek krzywej tonów | kolory materiałów |
| Cienie za ciemne albo za jasne względem słońca | jasność nieba, światło odbite od ziemi | siła okluzji, lokalna krzywa | kolory materiałów |
| Zafarb na wszystkim | balans bieli, kolor słońca i nieba | gradacja barw | materiały |
| Dal zbyt czysta, mleczna albo w złym kolorze | gęstość, wysokość i kolor mgły | ekspozycja | dalekie materiały |
| Wypalone niebo i światła | górna granica ekspozycji, ramię krzywej | poświata | sama jasność nieba |
| Płasko i szaro | kontrast krzywej, lokalna krzywa | stosunek słońca do otoczenia | kontrast tekstur |
| Noc jak ciemniejszy dzień | osobna ekspozycja nocy, przesunięcie ciemnych barw w błękit | światło nocy | materiały |
| Jeden materiał zły, reszta dobra | model materiału (prześwit, mokra warstwa) | jego wartości z natury | |

## Dopasowanie do obrazu wzorcowego

1. Wzorzec bez interfejsu, filtrów i winiety, z zapisaną wysokością słońca i kątem między słońcem a kierunkiem patrzenia. Obrazki znalezione w sieci są przeskalowane i przekolorowane, więc nadają się do oceny okiem, a nie do pomiaru.
2. Ustawić własny kadr z **tą samą geometrią**: wysokość słońca, kąt, rodzaj powierzchni. Porównanie przy innym kącie mierzy geometrię, a nie wygląd.
3. Mierzyć klasami: grunt w słońcu, jego cień, niebo przy słońcu, niebo z dala od słońca, daleka ziemia. Mediana jasności, nasycenia i odcienia w Oklab, a do tego stosunki: słońce/cień, niebo/ziemia, dal/bliż.
4. Każdy podejrzany parametr ruszyć raz w górę i raz w dół. Jeżeli różnica się nie zmienia, to nie ta przyczyna.
5. Przed dopasowaniem liczb sprawdzić **kształt** zależności. Jeżeli wzorzec rośnie tam, gdzie u mnie jest płasko, żadna wartość parametru nie pomoże i trzeba zmienić wzór.
6. Cztery piąte pomiarów w granicy tego, co widać obok siebie, wystarczy. Resztę zapisać i iść dalej.

## Polowanie na usterkę

- Najpierw opis jednym zdaniem i najtańszy widok, który ją pokazuje. Dwa razy to samo ujęcie: jeżeli się różnią, problemem jest niepowtarzalność, a nie usterka.
- Wyłączać po jednej części: przebiegi, światła, mgłę, kroki końcowe. Przy wielu częściach dzielić na pół.
- Część, po której wyłączeniu usterka znika, to dopiero podejrzany. Potwierdza ją przesuwanie jej parametru: usterka ma się zmieniać tak, jak przewiduje przyczyna.
- Sprawdzić, czy podejrzana wielkość jest w ogóle możliwa w naturze (nachylenie, kolor, stosunek świateł).
- Naprawiać tam, gdzie błąd powstaje. Przycięcie, rozmycie i próg dołożone na zewnątrz ukrywają przyczynę i usterka wraca.
- Migotanie oceniać na serii klatek, nigdy na pojedynczym obrazie.

| Kształt usterki | Pierwszy podejrzany |
|---|---|
| Pas o ostrej krawędzi na stałej wysokości lub kącie | próg albo składnik policzony dwa razy |
| Kropki na powierzchni oglądanej przez inną | normalna stromsza niż w naturze, brak uśredniania w pikselu |
| Kilka pikseli na krawędzi zmieniających się od niezwiązanych zmian | pochodne lub próbkowanie wewnątrz warunku |
| Coś znika na jedną klatkę po zmianie rozmiaru | bufor odtworzony i wyczyszczony przed odczytem |
| Brakujące obiekty, czarne lub białe bloki | NaN wyżej w łańcuchu |

## Szarpanie ruchu

- Sprawdzać to, co jest **rysowane**, a nie stan symulacji. Gładki stan liczony 20 razy na sekundę potrafi rysować się jako łamana.
- Dwie reguły wykrywania na danych z każdej klatki: krok nieproporcjonalny do poprzedniego oraz skok prędkości kąta. Próg ustawić na ok. dwukrotność najszybszego zamierzonego ruchu.
- Ruch od zera przybliżaniem wykładniczym zaczyna się od największej prędkości. Sprężyna krytycznie tłumiona zaczyna i kończy w spoczynku.
- Poprawki robić na prędkości, a nie na położeniu.
- Nowy test udowodnić, wkładając z powrotem starą usterkę. Test, który nigdy nie zawiódł, niczego nie dowodzi.

## Pomiar szybkości, któremu można wierzyć

- Najpierw ten sam program jako A i jako B. Różnica mniejsza niż ten rozrzut nie jest wynikiem.
- Zanim powstanie optymalizacja, zmierzyć jej górną granicę: ukryć obiekt albo pominąć przebieg. Jeżeli nawet to mało daje, odpuścić.
- Koszt przebiegu mierzyć w dwóch rozdzielczościach. Część, która się nie zmienia, siedzi w wierzchołkach i wywołaniach, a nie w pikselach.
- Na układach kafelkowych czasy przebiegów zachodzą na siebie, więc pewny jest tylko pomiar całości z przebiegiem i bez niego.

## Zanim powiesz „nic się nie zmieniło” (ponlai, MIT) **[K]**

- Nazwij rodzaj zmiany **przed** sprawdzeniem: „obraz ma być identyczny” sprawdza się bajt w bajt, „ma być lepszy” porównuje się wycinkami obok siebie.
- Próg tolerancji bierz z porównania tej samej wersji z samą sobą. Dopiero różnica większa od niego coś znaczy.
- Porównuj wycinki w powiększeniu, nie całe kadry. Całość ukrywa wszystko, co mniejsze od kilku procent.

## Cztery liczby, które łapią płaski kadr (Hushfall) **[K]**

Mierzone na samym świecie: interfejs, broń i minimapa zasłonięte. Jasność 0–255.

| Miara | Podłoga | Dlaczego |
|---|---|---|
| Rozpiętość (95. minus 5. percentyl) | ≥ 130 | w kadrze jest prawdziwa ciemność i prawdziwe światło |
| Udział jasnych (powyżej 180) | 2–15 % | coś jest najjaśniejsze i nie jest to całe niebo |
| Udział ciemnych (poniżej 40) | 12–55 % | ciemność istnieje, a da się grać |
| Udział barwnych (nasycenie > 0,2) | ≥ 50 % | miejsce ma swoją barwę |

- **To podłoga, a nie nagroda.** Najbrzydszy kadr zestawu miał rozpiętość 173 dzięki bladoszaremu niebu. Liczby wyłapują kandydatów, a decyduje oko.
- Dwa typowe odcienie: policzyć, jaki udział barwnych pikseli mają dwa najczęstsze z dwunastu koszyków. Brak pary ciepły–zimny to sygnał do zmiany lamp.
- Czytelność przeciwnika mierzyć jako różnicę jasności między nim a pierścieniem tła wokół. Bohater w barwie tła odróżnia się odcieniem, a nie jasnością, i to też trzeba sprawdzić.

## Wady, które wracały na 29 mapach jednej gry (Hushfall, 581 klatek zmierzonych) **[K]**

- **Podłoga.** Ściany i niebo niosły szczegół, a grunt był jednym tonem albo równym prążkiem. Najsłabsze kadry były słabe prawie zawsze z tego powodu. Lekarstwo: drugi ton w dużej skali, ślady użycia, mokre lub ciemniejsze plamy pod światłem.
- **Przedmiot przy kamerze poza światłem miejsca.** Broń miała jasność 109–116 w czarnych katakumbach i na białym nabrzeżu. Korelacja z jasnością otoczenia 0,22, po poprawce 0,83. To da się policzyć: jasność bohatera i pierścienia wokół niego w kilkudziesięciu kadrach.
- **Czerwony błysk niezależny od siły ciosu.** 45 na 45 trafień za 2–8 punktów malowało ekran na 52–100 %. Po poprawce mediana 14 %.
- **Prześwietlenie zamiast blasku.** Udział pikseli powyżej 230 w najjaśniejszych salach spadł z 14,6 % do 3 % dzięki łagodniejszemu ramieniu krzywej tonów. Samo lekkie zmiękczenie nic nie dało, pięć krzywych trzeba było porównać na tych samych kadrach.
- **Ciemność nie była wadą.** Najlepszy kadr zestawu był w 43 % czarny, ale miał oświetlony środek. Wadą jest ciemność bez środka.
- Boss mały w kadrze i zasłonięty własnym paskiem życia. Stos powiadomień na środku ekranu w każdej walce. Jeden materiał na każdej ścianie, nawet najładniejszy, robi z pokoju tapetę.
- Niebo z kolorowymi drobinami na nieruchomym obrazie wygląda jak szum. Ruchu nie da się ocenić ze zdjęcia, trzeba dwóch klatek obok siebie.
- **Miara też bywa brudna.** Pierwszy prostokąt na broni obejmował tło i pokazał korelację 0,71 zamiast 0,22. Każdą miarę sprawdzić najpierw na kadrze, którego wynik z góry się zna.
- Bot, który przechodzi mapę i robi zdjęcie w ustalonych stanach gry (start, pierwsza walka, trafienie, boss, wyjście), daje porównywalne kadry przed i po. Ręczne zrzuty nie dają.
