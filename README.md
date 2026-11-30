# www-grater

Statyczna strona wizytówka biura rachunkowego „GRATER” Urbańska i Bachurzewska sp.j. (Brańsk), hostowana na GitHub Pages.

## Źródła danych na stronie

Dane zebrane z publicznych rejestrów i katalogów firm (listopad 2026):

- KRS 0000117469, NIP 5431446275, REGON 050489002, wspólniczki: Grażyna Bachurzewska, Teresa Urbańska (KRS)
- adres, telefon 85 737 57 91, godziny pn–pt 8–17, zakres usług, rok założenia 1997, OC (pkt.pl)
- świadectwo kwalifikacyjne nr 6649/1997, G. Bachurzewska (cik.org.pl)

Zdjęcia w `assets/img/` pochodzą z Wikimedia Commons (autorzy i licencje w stopce strony). Licencje CC BY-SA wymagają pozostawienia tych podpisów.

Do potwierdzenia z firmą: aktualność telefonu i godzin, adres e-mail (nie znaleziono), pełny zakres usług.

## Struktura

```
index.html            strona główna
404.html              strona błędu
assets/css/style.css  style
assets/img/           grafiki (favicon, logo)
.nojekyll             wyłącza przetwarzanie Jekyll
robots.txt
```

## Publikacja

GitHub Pages publikuje gałąź `main` (katalog główny). Każdy push na `main` aktualizuje stronę.

Settings → Pages → Source: *Deploy from a branch*, Branch: `main` / `(root)`.

## Własna domena

1. Dodaj plik `CNAME` z nazwą domeny (np. `www.grater.pl`).
2. W DNS ustaw rekord `CNAME www → dawidbachurzewski.github.io`
   (dla domeny głównej rekordy `A`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153).
3. Settings → Pages → zaznacz *Enforce HTTPS*.
4. W `404.html` zamień ścieżki `/www-grater/...` na `/...` (strona będzie wtedy w katalogu głównym domeny).

## Lokalny podgląd

```
python -m http.server 8000
```

Następnie otwórz http://localhost:8000.
