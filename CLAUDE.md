# Drivenbylight website

Portfoliosite van Studio Drivenbylight (video & fotografie), live op https://drivenbylight.nl.

## Techniek
- Statische site: `index.html` + `styles.css` + `script.js`, geen framework en geen build-stap. Houd het zo, tenzij expliciet anders gevraagd.
- Hosting: GitHub Pages vanuit repo `PEAJ25/drivenbylight`, branch `main`. Een push naar `main` gaat direct live.
- Domein via het bestand `CNAME`: niet verwijderen of wijzigen.
- Lokaal bekijken: `python3 -m http.server 8000` in deze map, dan http://localhost:8000.

## Structuur
- `index.html`: één pagina met secties hero (YouTube-achtergrondvideo), projecten, services, photo services, clients, contact, footer en een cookiemelding.
- `styles.css`: alle styling; ontwerpwaarden staan als CSS-variabelen in `:root`.
- `script.js`: alle JavaScript (cookiemelding, carrousels, fade-in, navigatie).
- `images/`: `icons/`, `logos/`, `projects/`, `photo service/`, `video service/`.
- `fonts/`: Metropolis Regular/SemiBold/Bold (sans) en SangBleu Empire Bold (serif, koppen). Alleen gebruikte gewichten staan erin.
- `algemene voorwaarden/`: PDF met de algemene voorwaarden.

## Huisstijl
- Kleuren: primair `#001427` (donker navy), achtergrond `#f8f9fa`, wit, grijs `#6c757d`.
- Lettertypes: `--font-serif` (SangBleu Empire) voor koppen, `--font-sans` (Metropolis) voor tekst.
- Gebruik altijd de bestaande CSS-variabelen (kleuren, spacing, radius, shadows) in plaats van losse waarden.
- Navigatie en koppen zijn in kleine letters ("projecten", "services", "contact").
- Taal van de site: Nederlands.

## Werkafspraken
- Grotere wijzigingen op een aparte branch; pas naar `main` als de eigenaar akkoord is.
- Controleer elke wijziging op desktop én mobiel (375px breed) voordat je commit.
- Afbeeldingen voor het web comprimeren (liefst WebP/JPG, niet groter dan nodig).
- Bij elke wijziging aan `styles.css`, `script.js` of `thema.js`: verhoog het versienummer `?v=JJJJMMDD` in de links in alle HTML-pagina's (ook `en/`), anders tonen browsers soms nog de oude versie.

## Bekende problemen
- In `styles.css` zijn twee `@media (max-width: 414px)`-blokken ('PHOTO SERVICES — MOBILE') nooit afgesloten; alles daarna geldt alleen op schermen tot 414px. De accolades staan nu expliciet onderaan het bestand. Echt repareren verandert het uiterlijk op tablet/desktop: alleen in overleg.
