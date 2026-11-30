# www-grater

Statyczna strona wizytówka firmy Grater, hostowana na GitHub Pages.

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

## Lokalny podgląd

```
python -m http.server 8000
```

Następnie otwórz http://localhost:8000.
