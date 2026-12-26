# „Przed burzą”: decyzje ze studiów

Wspólna wiedza leży w `/wiedza`. Tu jest tylko to, co dotyczy tej gry. Stan: studia trwają, w kodzie gry nic jeszcze nie zmienione.

## Co jest dziś złe (ocena bez litości, zrzuty w gęstości telefonu)

1. Cały obraz w jednej sepii. Światło, cień, mgła i ściany mają ten sam odcień.
2. Wieże wyglądają jak brudne kartony: brak reliefu średniej wielkości i brak sylwetki.
3. Burza przypomina popcorn w niskiej rozdzielczości (tło ma ok. 224 px szerokości).
4. Niebo jest puste.
5. Odłamki wyglądają jak brązowe konfetti.
6. W pionie grzbiet czerwia zasłania ok. połowy ekranu.
7. Na ekranie tytułowym szal zasłania jeźdźca.
8. Bazalt czyta się jak kostki domina.
9. Na jakości „średnia” telefon 412×915 dostaje tylko 534×1184 pikseli: obraz jest miękki.

## Co musi zostać bez zmian

- Fizyka (`sim.js`) i układ rzeczy, w które można uderzyć. Boty muszą dać te same wyniki co w `a0e114b`: mistrz 55 215, bez ostrogi 55 920, bez pompowania 28 862, nowicjusz 29 246, spóźniony 28 929, ostrożny 7 888 (1 śmierć w burzy), bez nurkowania i skoków 9 685 (13 śmierci, tak ma być).
- Nic nie zmienia się w pasie |u| < szerokość toru + 40 m.
- Cały plik gry do ok. 6–8 MB.
- Dźwięk zostaje, jaki jest.

## Kierunek

- **Rzeźby ze skanów muzealnych** zamiast postaci z pola odległości: Atena jako strażniczka z własną koroną słoneczną i mieczem, siedząca Penelopa przy Wrotach, DeChalon (szkielet unoszący serce) w akcie IV, głowa Platona zasypana do połowy, Column03 na kolumny. Pole odległości zostaje do architektury, skał, czaszki i wraku.
- **Niebo z pieca:** panoramy i ściana burzy policzone wcześniej w najwyższej jakości, rozłożone na składowe i składane z bieżącym światłem.
- **Koniec sepii:** ciepło tylko w światłach, chłodne cienie, szaroniebieska mgła z dala od słońca, osobny zestaw barw dla każdego aktu.
- **Piasek** bez ziarna ze zdjęcia: gładka powierzchnia, zmarszczki, ostre dalekie cienie, ciepłe odbicie w cieniach, pióropusze z grani.
- **Czerw:** jedna funkcja wysokości na skórę, ciemne płyty na jaśniejszym ciele, dwie bruzdy w piasku prowadzące wzrok.
- **Ostrość:** skalowanie z wyostrzaniem i jakość, która umie też rosnąć.
- Czego nie robić: rozbijania figur żywych religii, aktów, nazw i znaków z „Diuny”.

## Mapa (metry wzdłuż toru `s`, w bok `u`)

| Akt | Co stanie |
|---|---|
| I | Dłoń s 520 u −135; głowa s 900 u +170, przechylona ok. 18°; wrak s 1500 u −120; dwoje rozbitych strażników s 1700 u ±110 |
| II | Świątynie s 2960 u +210, s 3700 u −230, s 5000 u +420; minarety s 2700 u −150, s 3350 u +190, s 4650 u −220; aleja 14 strażników s 4120–4500 zamiast wież; kolos s 5250, który pęka z krótkim spowolnieniem; powalony olbrzym s 3480 u +95 |
| III | Naturalne łuki nad torem s 5900, 6600, 7560, 8500; nowe ostańce zamiast bliskich mes |
| IV | Czaszka czerwia s ok. 10 210, paszczą do gracza, tuż przed żebrami s 10 250–10 706 |
| V | Dwa kolosy u ±62–80, s ok. 13 960; świątynie, ptaki, słońce za Wrotami |

Nowa scenografia ma własne ziarno losowania i dochodzi po zbudowaniu poziomu, żeby nie przesunąć losowości toru.

## Budżet

- 16 jednostek tekstur jest zajętych. Mapa rzeźby wchodzi na jednostkę 11 (używana tylko w shaderach wierzchołków czerwia) i jest potem przywracana.
- Dziś 0,84–1,48 mln indeksów wierzchołków na klatkę (jakość średnia).
