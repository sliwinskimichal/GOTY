---
name: samouczek-cel-na-horyzoncie
description: "Cel przejazdu widoczny od trzeciej sekundy: dwa rogi skalne i światło między nimi, które rosną o co najmniej 38% w każdym akcie. Sięgnij, gdy ktoś nie wie, dokąd jedzie, gdy horyzont jest pusty albo gdy cel pojawia się dopiero w połowie drogi."
disable-model-invocation: true
metadata:
  dziedzina: samouczek
  pokoje: wycinek, uklad
  sprawdzony: 2026-12-28
---

# Cel na horyzoncie

## Problem

Dzisiejszy masyw Wrót rośnie według prawdziwej perspektywy i tonie w mgle, więc widać go dopiero po 7000 m, w połowie drogi. Przez pierwsze dwa akty jazda nie ma celu.

## Przepis

1. Cel narysuj w shaderze nieba, za wszystkimi obiektami. Wydmy, ruiny i pył zasłonią go same.
2. Wybierz kształt, którego nie ma nic innego na trasie: dwa rogi wygięte do siebie i pusty przesmyk.
3. W przesmyku postaw słup światła. Ciemna skała przy jasnym słupie daje kontrast także w burzy i o zmierzchu.
4. Wielkość licz z postępu, nie z odległości: `wysokosc(p)` rośnie od 0,10 do 0,78 radiana o stały procent na metr trasy.
5. Mgła może zabrać skale najwyżej 38% krycia. Prawdziwa mgła na 14 km zabrałaby wszystko.
6. Podstawę skał rozjaśnij pyłem, żeby ciemne ruiny przed nimi nie straciły zarysu.
7. W burzy utop podstawy rogów w pyle (`pyl` = 1): szczyty i światło zostają, dół znika. Rzecz namalowana na niebie nie może być ciemniejsza niż to, co stoi przed nią we mgle, bo bliższa skała wycina w niej jasne okno.
8. Kierunek licz z prawdziwego położenia Wrót. W pionowym kadrze cel jest wtedy w polu widzenia na całej trasie, bo droga odchyla się od niego najwyżej o 14°.

## Kod

float az = atan(d.x,-d.z) - atan(xWrot-uCam.x, max(zWrot,1700.)), el = atan(d.y,length(d.xz));
c = wrota(c, az, el, uWysokosc, uPostep, vec3(1.,.74,.42), uPyl); // uWysokosc = wysokosc(s/14000); uPyl: 0 czyste powietrze, 1 burza

## Próba

Czy z każdego miejsca trasy widać, dokąd się jedzie, i czy widać, że jest bliżej?

| Miara | zwykła wersja (prawdziwa odległość i mgła) | dziś w grze | stała wielkość (namalowany na niebie) | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| miejsca trasy, z których widać cel (%) | 50 | 33,3 | 100 | 100 | > 90 |
| najmniejszy przyrost wielkości celu w ciągu aktu (%) | 18,1 | 16,9 | 0 | 38,1 | > 25 |
| gdzie widać go po raz pierwszy (m trasy) | 5601 | 7001 | 121 | 121 | < 500 |
| zarysy ruin, które cel zgasił (%) | 2,9 | 2,3 | 1,8 | 4,3 | < 6 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba samouczek-cel-na-horyzoncie`. Trzy miejsca trasy w dwóch wersjach. U góry dzisiejsza gra: na 1000 m i 5600 m za ruinami jest pusty horyzont, na 11 900 m widać blade zbocze po lewej. Na dole przepis w tych samych kadrach: małe rogi ze światłem w środku już na 1000 m, dwa razy większe na 5600 m, a na 11 900 m ogromna brama, w której stoi słońce.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Prawdziwa odległość i mgła: cel widać z połowy miejsc, dopiero od 5600 m. Obraz stałej wielkości na niebie: widać go wszędzie, lecz nie rośnie, więc nie widać też postępu. Ząbkowany brzeg skał: z daleka wyglądał jak palma. Rogi w burzy aż do ziemi: wydma i skała przed nimi, rozjaśnione pyłem, wyglądały jak dziury w rogu.

## Odbiór

- [ ] Na pierwszym kadrze z jazdy ktoś, kto nie zna gry, pokazuje palcem, dokąd się jedzie.
- [ ] Kadry z początku dwóch kolejnych aktów położone obok siebie różnią się wielkością celu na pierwszy rzut oka.
- [ ] W burzy słup światła nadal widać, a podstawy rogów giną w pyle.
- [ ] Wieże i kolumny stojące przed rogami mają czytelny zarys.

## Granice

Sprawdzone na dwunastu prawdziwych kadrach z gry, w pionie. Pomiar mówi, że cel widać, a nie że ciągnie. W ostatnim akcie rogi wychodzą poza wąski kadr i musi je przejąć prawdziwa geometria Wrót. Kształt skały jest prosty, dopracowanie należy do działu terenu i kompozycji.

## Źródło

[Z] miejsca, z których widać cel, 50 (prawdziwa odległość) → 33 (dziś) → 100 (stała wielkość) → 100%; najmniejszy przyrost w akcie 18 → 17 → 0 → 38%; pierwszy raz widać go na 5601 → 7001 → 121 → 121 m; zgaszone zarysy ruin 2,9 → 2,3 → 1,8 → 4,3%. [K] W „Shadow of the Colossus” słup światła po pokonanym kolosie widać niemal z całego świata i służy jako drogowskaz, Ian Colquhoun 2017.
