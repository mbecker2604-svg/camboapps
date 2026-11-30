# Cambo Apps Allgäu – Website

Projektseite für **camboapps.de**, gebaut mit React + Vite.

## Schnell anschauen (ohne Installation)

`vorschau/index.html` im Browser öffnen (Doppelklick). Das ist ein fertig gebauter Stand der ersten Version.

## Entwickeln

Voraussetzung: [Node.js](https://nodejs.org) ab Version 20.

```bash
npm install      # einmalig
npm run dev      # Entwicklungsserver auf http://localhost:5173
npm run build    # fertige Seite nach dist/ bauen, inkl. vorab erzeugter Seiten, Sitemap & robots.txt
```

## Wo ändere ich was?

| Was | Datei |
| --- | --- |
| Texte, Leistungen, Preise, Apps, Kontaktdaten | `src/content.js` |
| Häufige Fragen (FAQ) | `src/content.js` → `faq` |
| Preisrechner (Preise, Optionen) | `src/content.js` → `calculator` |
| Fachartikel | `src/articles.js` (neuer Eintrag = neue Seite unter /wissen/…) |
| Beispielprojekte (fiktiv) | `src/components/Showcase.jsx` |
| Digital-Check (Fragen, Empfehlungen), Branchenideen, BFSG-Info | `src/content.js` → `digitalCheck`, `offerOptions`, `industries`, `bfsgInfo` |
| Seitentitel & Google-Beschreibungen | `src/seo.js` |
| Kontaktformular (Empfänger) | `public/kontakt.php` |
| Vorschaubild beim Teilen, Handy-Icons | `public/og-image.png`, `public/apple-touch-icon.png`, `public/icon-*.png` |
| Farben, Schriften, Abstände | `src/styles.css` (oben: Design-Tokens für hell und dunkel) |
| Logo | `public/logo.svg` und `src/components/Logo.jsx` |
| Impressum / Datenschutz | `src/components/Legal.jsx` (Hosting-Angaben in `src/content.js` → `hosting`) |
| Über-mich-Seite und Porträt | `src/content.js` → `about`, Foto als `public/portrait.jpg` |
| Startangebot (Plätze, Rabatt) | `src/content.js` → `launchOffer` |
| Umsatzsteuer-Hinweis | `src/content.js` → `pricing.vatMode` (`'regel'` oder `'klein'`) |
| Schriften | `public/fonts/` (Inter, lokal eingebunden) |
| Startbild mit Bergen | `src/components/Hero.jsx` |

**Screenshots einbauen:** Bild nach `public/screenshots/` legen (Hochformat, ca. 9:19) und in `src/content.js` beim jeweiligen App-Eintrag `screenshot: '/screenshots/dateiname.png'` setzen.

## Seiten

| Adresse | Inhalt |
| --- | --- |
| `/` | Startseite mit allen Abschnitten (Leistungen, Handwerk, Preise, Preisrechner, FAQ, Wissen, Kontakt) |
| `/digital-check/` | Selbsttest mit Empfehlungen |
| `/beispiele/` | Drei interaktive Beispielprojekte |
| `/preisrechner/` | Preisrechner mit Kontaktformular |
| `/wissen/` und `/wissen/<artikel>/` | Fachartikel |
| `/ueber-mich/`, `/impressum/`, `/datenschutz/` | |

## Vor dem Livegang

- [ ] Impressum und Datenschutzerklärung prüfen (sind Entwürfe, keine Rechtsberatung)
- [ ] Steuerstatus klären und `pricing.vatMode` setzen
- [ ] Hosting wählen und eintragen, Seite hochladen: siehe `DEPLOY.md`
- [ ] ggf. zweiten Kontaktweg (Telefon) und USt-ID im Impressum ergänzen
- [ ] E-Mail auf eigene Domain umstellen (`src/content.js`)
- [ ] App-Screenshots nach `public/screenshots/` legen

Preisliste: siehe `PREISE.md`. Offene Aufgaben: siehe `BACKLOG.md`. Mehr zum Design: siehe `DESIGN.md`. Logo als PNG und Vorschaubilder der Seite liegen in `design/`.
