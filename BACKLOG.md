# Backlog – camboapps.de

## Offen – braucht deine Entscheidung oder Zuarbeit

- **Steuerstatus** klären (Kleinunternehmer oder Regelbesteuerung), dann in `src/content.js` `pricing.vatMode` auf `'klein'` oder `'regel'` setzen. Der Hinweis unter den Preisen ändert sich automatisch.
- **Referenzen** liefern: sobald echte Kundenprojekte da sind, kommen sie auf die Seite (der ausgeblendete Abschnitt „Eigene Apps“ in `Sections.jsx` kann dafür wiederverwendet werden).
- **Hosting bei netcup** einrichten: Webhosting 1000 buchen, Domain zuordnen, SSL, Postfach kontakt@camboapps.de, hochladen (Schritt für Schritt in `DEPLOY.md`). Hoster ist in der Datenschutzerklärung schon eingetragen.
- **Vorlage für „Website Start“ als eigenes Projekt** anlegen: wiederverwendbare statische Vorlage (Inhalte in einer Datei, 3 Farbstile), aus der echte Kundenseiten in wenigen Stunden entstehen. Klären: läuft Hosting über eigenen netcup-Sammeltarif oder pro Kunde?
- **FAQ-Antworten prüfen**: Nutzungsrechte/Quellcode, Projektdauer, Zahlungsplan (50/50) und Texte für 90 €/Seite sind Vorschläge – bitte bestätigen oder anpassen (`src/content.js` → `faq`).
- **Fachartikel gegenlesen**, sie erscheinen unter deinem Namen.
- **Kontaktformular**: Absender-Adresse kontakt@camboapps.de beim Hoster anlegen (siehe `DEPLOY.md`).
- **Search Console** einrichten (Anleitung in `DEPLOY.md`).

## Erledigt

- **Beispiel „Fertig-Website“ neu als Yoga-Studio** (02.12.2026): fiktives Studio „Illerblick Yoga“ mit eigenem Logo (Lotus), gezeichneten Bildern (Baum-Haltung vor Allgäuer Bergen und Iller, vier Kurs-Bilder mit Yoga-Haltungen, Studio mit Bergblick, Porträt der Lehrerin), klickbarem Kursplan Mo–Sa, Preisen, Anfrageformular und drei Farbstilen Salbei, Terrakotta, Abend (je eigenes Layout im Kopfbereich).
- **Zielgruppe umgestellt auf Selbstständige und kleine Unternehmen** (02.12.2026): Startbild, Leistungen, neuer Abschnitt „Für Selbstständige & kleine Unternehmen“ mit 8 Branchen (Coaching, Praxis, Fotografie, Friseur & Kosmetik, Ferienwohnung & Gastro, Handwerk, Laden, Kurse), Paketnamen „Standard“/„Plus“, FAQ, Fachartikel (neue Titel und Adressen), Google-Titel und -Beschreibungen, Vorschaubild. „Website + App“ steht jetzt unter „Apps & Web-Apps“.
- **Fertig-Website „Website Start“** (02.12.2026): 299 € einmalig + 29 €/Monat (Hosting, Domain, E-Mail, Updates; 12 Monate Mindestlaufzeit, bitte prüfen). Preiskarte, FAQ, Hinweis im Preisrechner, Branchen-Ideen, `PREISE.md`, neues erstes Beispiel „Fertig-Website“ (Coachin Lena Hartmann, fiktiv) mit drei umschaltbaren Farbstilen Klar, Warm, Nacht.
- **Digital-Check ausgeblendet** (02.12.2026): Abschnitt, Unterseite, Menü- und Footer-Link, Sitemap. Code bleibt (`DigitalCheck.jsx`, `digitalCheck` in `content.js`), Wiedereinschalten über `App.jsx`. Startangebot: „kostenloses Erstgespräch mit Einschätzung“ statt Digital-Check.
- **Abschnitt „Eigene Apps“ ausgeblendet** (30.11.2026): zu wenig für Werbung, Referenzen folgen. Kennzahl „4 eigene Apps“ ersetzt durch „Prof. für Informatik“.
- **Auftragszettel-Demo im Dunkelmodus** (30.11.2026): Handy-App „Elektro Funkenflug“ folgt jetzt dem hellen/dunklen Design.
- **Prototypen & E-Rechnung** (30.11.2026): neue Preis-Kategorien „Prototypen“ (ab 149 €, voll anrechenbar) und „E-Rechnung“ (Check 190 €, Einrichtung ab 490 €), in Leistungen, Infobox, Digital-Check, Preisrechner und FAQ. App-Prototyp 990 € → 490 €.
- **Schreinerei-Demo neu** (30.11.2026): Schwarz & Gold, realistischere Räume (Küche mit Oberschränken, Schwebetreppe, Wohnwand, Esstisch).
- **Logo vereinfacht, mit Sendemast** (30.11.2026): Gipfel-Linie mit kleinem, in den Berg integriertem Sendemast und Funkwellen (Grünten), überall: Kopfzeile, Fußzeile, Favicon, App-Icons, Vorschaubild, große Startgrafik.
- **Vor dem Release** (30.11.2026): dunkles Design ist jetzt Standard, Schreinerei-Demo auch im Dunkelmodus, Hero-Text kontrastreicher, Kontaktformular bietet ohne PHP-Server (lokal) „Mit E-Mail-Programm senden“ an.
- **Beispiel-Website ausgebaut** (30.11.2026): Schreinerei-Demo als Mini-Website mit 5 Bereichen, klickbaren Leistungen (Küchen, Treppen, Innenausbau, Möbel), Referenz-Galerie mit Filter und Großansicht, Über uns, funktionierendem Demo-Formular, Anruf-Knopf, Zurück-Knopf & Adresszeile, Handy-Menü.
- **Digital-Check** (30.11.2026): Selbsttest in 4 Schritten (Branche & Größe, 10 Fragen zum Ist-Zustand, Wünsche, Ergebnis) mit Prozentwert, Empfehlungen inkl. Preisen, Branchenideen, Hinweisen zu BFSG und Förderung; Ergebnis landet im Kontaktformular. Startseite + `/digital-check/`.
- **Branchenideen** (30.11.2026): im Abschnitt „Für Handwerksbetriebe“ umschaltbar für Elektro, Sanitär & Heizung, Schreiner, Maler, Dachdecker & Zimmerer, Kfz, Bäckerei & Metzgerei, Friseur & Kosmetik.
- **Barrierefreiheit als Zusatzleistung** (30.11.2026): Check 390 €, Umsetzung ab + 490 €; Info zum BFSG (seit 28.06.2025) auf der Startseite, im Digital-Check, in der FAQ und als Fachartikel.
- **Neues Paket „Website + App“** (30.11.2026): ab 4.900 €, auch im Preisrechner.
- **Beispielprojekte** (30.11.2026): Bereich „Beispiele“ (Startseite + `/beispiele/`) mit drei klar als fiktiv gekennzeichneten, interaktiven Demos: Handwerker-Website (Schreinerei Alpholz), digitaler Auftragszettel (Elektro Funkenflug), lokaler KI-Assistent (Sanitär Quellklar). Sobald echte Kundenprojekte da sind, ergänzen/ersetzen in `src/components/Showcase.jsx`.
- **Google-Optimierung** (30.11.2026): echte Seitenadressen statt #, jede Seite beim Build als fertiges HTML, eigener Titel & Beschreibung pro Seite, `sitemap.xml`, `robots.txt`, strukturierte Daten (Betrieb in Kempten, FAQ, Artikel, Person), eigene 404-Seite.
- **Vorschaubild & Icons** (30.11.2026): `og-image.png` für WhatsApp/LinkedIn, App-Icon fürs Handy, Web-Manifest.
- **Preisrechner** (30.11.2026): Webseite, Web-App, App, KI; Startkunden-Preis, Förderhinweis, Ergebnis als Anfrage ins Formular.
- **Kontaktformular** (30.11.2026): `kontakt.php` mit Spamschutz, Vorausfüllen aus Preisrechner und Preiskarten.
- **FAQ** (30.11.2026): 8 Fragen, aufklappbar, als Google-FAQ ausgezeichnet.
- **Fachartikel** (30.11.2026): Bereich „Wissen“ mit 4 Artikeln (KI im Handwerk, lokale KI, Handwerker-Website, Digitalbonus.Bayern).
- **Porträtfoto eingebaut** (30.11.2026): `public/portrait.jpg`, rund auf der Über-mich-Seite und im Abschnitt „Warum Cambo?“.
- **Über-mich-Seite** (30.11.2026): eigene Seite `#/ueber-mich` mit rundem Porträt (Farbring + Netzwerk-Knoten), Werdegang, Stärken; Link im Menü, im Footer und im Abschnitt „Warum Cambo?“.

- **Startangebot für die ersten 5 Kunden** (30.11.2026): 25 % auf das erste Projekt, 3 Monate Betreuung gratis, kostenloser Digital-Check; Platzanzeige mit fünf Bergen, Hinweis im Startbild, Startkunden-Preis auf jeder Preiskarte.
- **Schriften lokal eingebunden** (30.11.2026): Inter und Inter Display aus `public/fonts/`, keine externen Anfragen.
- **Umsatzsteuer-Hinweis umschaltbar** (30.11.2026): `pricing.vatMode` in `src/content.js`.
- **Veröffentlichung vorbereitet** (30.11.2026): `DEPLOY.md` mit Anleitung, `.htaccess` für HTTPS und Caching, Hosting-Angabe in der Datenschutzerklärung über `src/content.js`.
- **Wechselnde Wörter ruhiger** (30.11.2026)
- **Leuchtender Gipfel sichtbar** (30.11.2026)
- **Zielgruppe KMU & Handwerk** (30.11.2026)
- **Leistungen erweitert** um Webseiten und KI-Beratung (30.11.2026)
- **Preise** mit umschaltbaren Kategorien (30.11.2026)
- Helles Design als Standard, dunkles Design umschaltbar (30.11.2026)
