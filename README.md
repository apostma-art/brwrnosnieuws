# NOS Headlines Dashboard voor GitHub Pages

Deze versie voorkomt CORS-problemen. De browser haalt de NOS RSS-feed niet rechtstreeks op. In plaats daarvan haalt GitHub Actions de feed iedere 15 minuten op en schrijft de koppen naar `news.json`. De dashboardpagina leest alleen dit lokale bestand.

## Bestanden

- `index.html` - de dashboardpagina
- `style.css` - vormgeving
- `script.js` - leest `news.json` en toont headlines
- `fetch-news.js` - haalt de NOS RSS-feed op en maakt `news.json`
- `.github/workflows/update-news.yml` - GitHub Action voor automatisch bijwerken
- `news.json` - lokaal nieuwsbestand

## Installeren op GitHub

1. Open je repository op GitHub.
2. Upload alle bestanden uit deze map.
3. Let op: de map `.github/workflows/update-news.yml` moet exact zo in je repository staan.
4. Ga naar **Settings > Pages**.
5. Kies bij **Build and deployment** voor **Deploy from a branch**.
6. Kies je branch, meestal `main`, en de map `/root`.
7. Sla dit op.

## GitHub Actions aanzetten

1. Ga naar het tabblad **Actions**.
2. Als GitHub vraagt om workflows te activeren, klik op **I understand my workflows, go ahead and enable them**.
3. Klik links op **Update NOS headlines**.
4. Klik rechts op **Run workflow**.
5. Wacht tot de workflow klaar is.
6. Daarna is `news.json` gevuld met actuele NOS-headlines.

## Belangrijk

De geplande workflow draait meestal iedere 15 minuten, maar GitHub kan geplande taken soms iets later uitvoeren. Voor een dashboard is dat normaal gesproken geen probleem.

## URL gebruiken in Brandweerrooster

Gebruik de GitHub Pages URL, bijvoorbeeld:

`https://jouwgebruikersnaam.github.io/jouw-repository/`

Niet de losse RSS-feed gebruiken, maar de GitHub Pages URL van deze pagina.
