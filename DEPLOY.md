# Veröffentlichen auf camboapps.de

Die Seite ist eine statische Website: Nach `npm run build` liegt alles fertig im Ordner `dist/`. Dieser Ordner wird auf den Webspace hochgeladen. Eine Datenbank ist nicht nötig, PHP nur für das Kontaktformular.

## 1. Hosting bei netcup (Domain liegt schon dort)

**Günstigste passende Option: netcup Webhosting 1000** (rund 2 € im Monat, Preis bei Bestellung prüfen). Enthält PHP für das Kontaktformular, E-Mail-Postfächer, kostenlose SSL-Zertifikate, Server in Deutschland und eine .de-Domain. Für diese Website reicht das völlig.

Vercel bitte nicht dauerhaft nutzen: Der kostenlose Tarif ist nur für private Projekte erlaubt, und PHP läuft dort nicht.

1. Im netcup Customer Control Panel (CCP) **Webhosting 1000** bestellen.
2. **Domain zuordnen:** Die vorhandene Domain camboapps.de dem Webhosting zuordnen bzw. als Inklusiv-Domain nutzen. Im Zweifel kurz den netcup-Support fragen, damit die Domain nicht doppelt bezahlt wird. Mit netcup-Nameservern sind danach keine DNS-Änderungen nötig.
3. Falls früher DNS-Einträge für **Vercel** gesetzt wurden (A-Record 76.76.21.21 o. Ä., CNAME `cname.vercel-dns.com`): im CCP unter Domains → DNS **entfernen** bzw. auf Standard zurücksetzen.
4. Im **Webhosting Control Panel** (Plesk, aus dem CCP per Auto-Login): SSL/TLS → **Let's Encrypt** für `camboapps.de` und `www.camboapps.de` aktivieren.
5. **E-Mail:** Postfach `kontakt@camboapps.de` anlegen (optional mit Weiterleitung an camboapps@gmx.de).
6. **AV-Vertrag** (Auftragsverarbeitung) im CCP abschließen.

## 2. Kontaktformular einstellen

In `public/kontakt.php` oben:

- `EMPFAENGER`: wohin die Anfragen gehen (aktuell camboapps@gmx.de)
- `ABSENDER`: kontakt@camboapps.de (das Postfach aus Schritt 1.5)

In der Vorschau, bei `npm run dev` und auf Vercel gibt es kein PHP, dort bietet das Formular stattdessen das E-Mail-Programm an.

## 3. Bauen und hochladen

```bash
npm run build
```

`npm run build` erzeugt in `dist/` für jede Seite fertiges HTML, dazu `sitemap.xml`, `robots.txt` und `404.html`.

Hochladen, eine von zwei Varianten:

- **Plesk-Dateimanager (ohne Zusatzprogramm):** Inhalt von `dist/` zippen (im Finder alle Dateien in `dist` markieren, auch `.htaccess` → Rechtsklick → Komprimieren). In Plesk → Dateien → Ordner `httpdocs` öffnen, ZIP hochladen, dort **Entpacken**, ZIP danach löschen.
- **SFTP mit Cyberduck oder FileZilla:** Zugangsdaten stehen in Plesk unter „FTP-Zugang“ bzw. „SSH/SFTP“. Den **Inhalt** von `dist/` nach `httpdocs` laden.

Wichtig: Die versteckte Datei `.htaccess` muss mit (im Finder einblenden: Cmd + Shift + Punkt). Sie sorgt für HTTPS, die eigene 404-Seite und Caching.

## 4. Nach dem Hochladen

- [x] Hoster (netcup GmbH) ist in `src/content.js` → `hosting` eingetragen und erscheint in der Datenschutzerklärung
- [ ] SSL im Kundenmenü aktivieren und https://camboapps.de testen
- [ ] Impressum und Datenschutz einmal komplett lesen
- [ ] E-Mail-Adresse auf die eigene Domain umstellen (z. B. hallo@camboapps.de) und in `src/content.js` ändern
- [ ] Formular einmal selbst testen
- [ ] Vorschau beim Teilen prüfen: Link z. B. per WhatsApp an sich selbst schicken
- [ ] Google-Unternehmensprofil anlegen (business.google.com) und auf die Seite verlinken

## 5. Google Search Console (einmalig, ca. 10 Minuten)

Damit Google die Seite schnell findet und Sie sehen, wonach Leute suchen:

1. https://search.google.com/search-console aufrufen und mit einem Google-Konto anmelden.
2. **Property hinzufügen** → Variante **Domain** → `camboapps.de` eingeben.
3. Google zeigt einen **TXT-Eintrag** an. Diesen beim Domain-Anbieter in den DNS-Einstellungen eintragen, dann auf „Bestätigen“ klicken (kann bis zu einige Stunden dauern).
4. Links im Menü **Sitemaps** → `sitemap.xml` eingeben → Senden.
5. Oben in die Suchleiste `https://camboapps.de/` eingeben → **Indexierung beantragen**.
6. Nach ein paar Tagen unter **Leistung** schauen, bei welchen Suchbegriffen die Seite erscheint.

Optional: In den **Bing Webmaster Tools** lässt sich die Search-Console-Property mit einem Klick übernehmen.
