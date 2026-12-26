# Poziom i tempo

- **Najpierw zmierzyć bohatera.** Zasięg skoku, czas w powietrzu i promień skrętu odczytać z działającej gry, nie ze wzoru. Wymagane przerwy ok. 0,7 zmierzonego zasięgu, 0,95 tylko dla chętnych. **[K]** (awesome-gamedev-agent-skills)
- Cały poziom najpierw z szarych brył w prawdziwej skali. Upiększanie na końcu i po każdej zmianie kształtu powtórka testów. **[K]**
- **Tempo jak zęby piły:** napięcie rośnie, a przed każdym szczytem jest oddech. Zapisane jako lista z liczbą 0–1 da się sprawdzić skryptem: nigdy więcej niż dwa mocne odcinki z rzędu. **[K]**
- Każda mechanika pojawia się najpierw tam, gdzie błąd kosztuje mało, a dopiero potem pod presją. **[K]**
- Biegacz bez końca: tor uczy w bezpiecznym początku, na przemian ścisk i oddech, każde zagrożenie ma inną sylwetkę i inną zapowiedź. **[K]** (majidmanzarpour)
- Pierwsze sensowne wyzwanie w ok. minutę, a coś do zrobienia co kilka sekund. Pierwsze 30 s bez prawdziwej decyzji to sygnał do poprawki. **[K]**
- Ostrzeżenie musi zostawiać wybór. Jeżeli coś wygląda na twarde, ma być twarde. **[K]** (gamedev-craft)
- Potknięcie przed śmiercią: pierwszy błąd kosztuje prędkość, drugi w ciągu ok. 5,5 s kończy bieg. **[K]** (game-juice)
- Projektować chwilami: lista 5–7 obrazów, które gracz opowie znajomym. **[S]**

## Uczenie i pomoc

- Karta z lekcją dopiero po ok. sekundzie spokoju, jedna naraz. Znika, gdy gracz zrobi to, o czym mówi. Nigdy nie pokazywać jej komuś, kto już to umie. **[K]** (gamedev-craft)
- Wykrywanie, że ktoś utknął: trzy śmierci w tym samym miejscu, 120 s bez postępu, pięć prób w tym samym promieniu w 40 s. Jedna osoba poddała się bez śmierci i bez stania w miejscu, a złapał to dopiero licznik prób. **[K]**
- Oddzielić „nie zauważył” od „wie, ale nie umie wykonać”. Pierwsze naprawia wskazówka, drugie łagodniejsza próba. **[K]**

## Zagrożenia

- Ostrzeżenie przed atakiem: 0,45 s zwykły przeciwnik, 0,9 s boss. Przez pierwszą połowę celuje, potem jest zdecydowany i nie zmienia kierunku. **[K]**
- Alarm ustawiać z danych. Jeżeli 90% ciosów zabiera do 31% życia, alarm przy 25% przychodzi razem ze śmiercią. Zadziałało wejście przy 35% i wyjście przy 39%. **[K]**
- Fazy walki w jednej tabeli: życie, długość okna, przerwa, długość ostrzeżenia. **[K]**
- Pierwszy odcinek gry doprowadzić do pełnej jakości, zanim doda się kolejne. **[K]**

## Biegacze

- Sama rosnąca prędkość wystarcza za krzywą trudności, jeżeli naprawdę rośnie. Jeżeli nie, układać odcinki według trudności. **[S]**
- Po odpoczynku najpierw łatwa przeszkoda na rozgrzewkę, dopiero potem wielki pokaz. **[S]**
- Alto's Adventure: zadania układane ręcznie, a każde albo uczy nowej rzeczy, albo podnosi umiejętność. Trudność nigdy nie przytłacza. **[S]**

## Testy z ludźmi (Steve Bromley) **[K]** z notatek z wykładu

- Zapisać hipotezę: „gracz zrobi X, bo Y”, i sprawdzać te najbardziej ryzykowne.
- Żeby zmierzyć, użyć ankiety. Żeby zrozumieć, obserwować. Żeby wiedzieć dlaczego, zapytać.
- Zachowanie jest dowodem, opinia tylko tropem. Dziesięć małych testów zamiast jednego dużego.

## Pierwsze sekundy

- Gracz decyduje w 15–30 s. Przy grze na dziesięć godzin najważniejsze okazało się pierwsze pół minuty. **[S]**
- Pierwsze uruchomienie bez menu: jeden dotyk i już się gra. **[S]**
- Jedna, prosta rzecz do pokazania znajomym. Wordle rozniósł się dzięki wynikowi, który daje się wkleić w rozmowę. **[K]** (notatki GDC 2026)

## Co gracze chwalą i co karzą (wątki o grach w przeglądarce) **[K]**

**Messenger** (trzy osoby, 2131 głosów na Hacker News):

- Chwalone: jeden spójny styl, płynność na słabym telefonie, muzyka, mała i gęsta planeta („prawie każdy kadr wygląda dobrze”), zapamiętany postęp, sekrety w miejscach, do których trzeba się wdrapać. Projekt zaczął się od pytania, **co gracz ma czuć**.
- Karane: kamera, która sama się obraca i jest zbyt czuła. Dwanaście osób na 338 komentarzy pisze o mdłościach, część wyszła po 30 sekundach do 5 minut. Podejrzani: wąski kąt widzenia, pagórki i obrót bez udziału gracza.
- Karane: nie wiadomo, co robić, niewidzialne ściany, brak możliwości rozejrzenia się przy ładnym widoku, biały ekran bez informacji, że coś się ładuje.

**Vesper:** „10/10 za oprawę, 5/10 za zrozumiałość”. Nazwy i opisy były nastrojowe zamiast mówić, co nacisnąć.

**Tides of Fortune:** walka ruszała, zanim gracz skończył czytać kartę. Teraz czeka na „gotowe”. Powiadomienia zasłaniały widok.

**Drift World:** wielu graczy wychodziło na początku trasy. Autor uznał, że brakuje bodźca, i ustawił wyścig z rywalami jako tryb domyślny zamiast jazdy solo.

**Taco Rush:** gracz nie wiedział, co to za gra. Pomogła postać, która podaje cel z liczbą i czasem, oraz strzałka na start.

**Grid Hour:** link do gry z duchem i własną tabelą wyników. Znajomy dostaje wyzwanie, a nie reklamę.

- Wspólny wniosek: ludzie wybaczają prostą grafikę, nie wybaczają mdłości, niejasnego celu i ekranu, który nic nie mówi.
- Po pierwszych pięciu sekundach widać „DNA prototypu”: głębia, spójność i szlif nie dorównują pierwszemu wrażeniu. To najczęstszy zarzut wobec gier robionych z agentem.

## Przepływ jako drogowskaz (Valve, 2010) **[K]**

W Left 4 Dead 2 gracze gubili się na bagnach: miękkie światło bez kierunku, drzewa wszędzie. Woda płynąca w stronę wyjścia zmniejszyła liczbę złych skrętów o 17 % i skróciła przejście poziomu. Nikt z testerów nie musiał wiedzieć, że coś go prowadzi. Odpowiedniki na lądzie: niesiony piasek, chorągwie, ptaki, dym, kierunek zmarszczek.
