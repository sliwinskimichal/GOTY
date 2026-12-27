---
name: plan-nauki
description: Strażnik nauki. Liczy z plików, ile elementów gry zostało do poznania, układa następny etap i pilnuje, żeby nie zacząć budowania za wcześnie. Użyj zawsze, gdy kończy się etap nauki, gdy wraca się do pracy po przerwie, gdy pojawia się pokusa zmiany kodu gry oraz na pytanie „ile jeszcze zostało”.
metadata:
  rola: prowadzący
---

# Plan nauki

Dwa razy zdarzyło się to samo: jeden element rozrósł się na cały etap, a reszta czekała. Dlatego o postępie decyduje licznik z plików, a nie poczucie, że już wystarczy.

## Po każdym etapie

```
node .claude/warsztat/skille.mjs mapa       # pokoje, regały, mapa wiedzy, plan
node .claude/warsztat/skille.mjs sprawdz    # karty, próby, aktualność map
node .claude/warsztat/skille.mjs nauka      # ile zostało i co dalej
```

Potem zapis w gicie i wypchnięcie. Dopiero wtedy etap jest zamknięty.

## Jak wygląda etap

1. Weź listę z `nauka`: jedna dziedzina, najwyżej dwanaście elementów.
2. Przeczytaj lektury z planu i zapisz w rozdziale to, co nowe, z liczbą i źródłem.
3. Dla każdego elementu: osobna próba, wersja zwykła kontra wersja z przepisem, pomiar i obejrzenie wyniku.
4. Wygrywa przepis: powstaje karta (`karta`). Wygrywa wersja zwykła: wpis `odrzucone: powód` w katalogu. Oba wyniki zamykają element.
5. Na koniec etapu próba w parze: nowe elementy razem z tym, co już działa.

## Limity

- Najwyżej trzy podejścia do jednego elementu. Potem zapis tego, co wiadomo, razem z granicami.
- Najwyżej jeden etap pod rząd w tej samej dziedzinie ponad to, co wynika z listy.
- Rzeczy, której nie da się tu sprawdzić (telefon, słuch, iPhone), nie udaje się sprawdzonej. Idzie do działu „Granice” albo do odrzuconych z powodem.

## Objawy ucieczki do budowania

Zatrzymaj się i wróć do listy, gdy:

- trzeci raz poprawiasz tę samą rzecz,
- od dwóch godzin nie przybyła żadna karta,
- powstaje coś, co nie ma nazwy w katalogu,
- otwierasz pliki gry po coś innego niż czytanie,
- myślisz „to tylko drobna poprawka w grze”.

## Klucz

Kod gry jest zamknięty (`.claude/warsztat/nauka.json`, pilnuje go hook). Otwiera go wyłącznie wyraźna wiadomość osoby prowadzącej projekt, że nauka się kończy. Wtedy:

```
node .claude/warsztat/skille.mjs zamknij-nauke "<jej dosłowne słowa>"
```

Pełny katalog bez jej słów nie wystarcza. Jej słowa przy niepełnym katalogu wystarczają, ale najpierw powiedz, ile elementów zostaje bez skilla.

## Nowe elementy i cudze skille

- Brakuje czegoś w katalogu: dopisz wiersz do `.claude/warsztat/katalog.md`. Licznik wzrośnie i tak ma być.
- Cudzy skill wart użycia: sprawdź licencję, przeczytaj cały plik i skrypty, przepisz własnymi słowami, podaj autora w polu `pochodzenie` i przeprowadź tę samą próbę. Skryptów z obcych repozytoriów nie uruchamiaj w ciemno. Bez licencji pozwalającej na użycie zostaje tylko pomysł, zapisany w rozdziale.
