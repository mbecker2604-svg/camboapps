# Veröffentlichen auf camboapps.de

Die Seite ist eine statische Website: Nach `npm run build` liegt alles fertig im Ordner `dist/`. Dieser Ordner wird auf den Webspace hochgeladen. Eine Datenbank oder PHP ist nicht nötig.

## 1. Hosting wählen

Empfehlung: ein **deutscher Anbieter mit Servern in Deutschland**. Das hält die Datenschutzerklärung einfach und bringt einen AV-Vertrag nach Art. 28 DSGVO gleich mit.

- **Am einfachsten:** dort hosten, wo die Domain camboapps.de registriert ist, falls der Tarif Webspace enthält.
- Typische Anbieter mit günstigem Webspace: ALL-INKL.COM, IONOS, Strato, netcup, Hetzner.
- Wichtig: kostenloses SSL-Zertifikat (Let's Encrypt), FTP/SFTP-Zugang, Server in Deutschland.

## 2. Kontaktformular einstellen

In `public/kontakt.php` oben:

- `EMPFAENGER`: wohin die Anfragen gehen (aktuell camboapps@gmx.de)
- `ABSENDER`: eine Adresse **Ihrer Domain**, z. B. kontakt@camboapps.de. Diese im Kundenmenü des Hosters als Postfach oder Weiterleitung anlegen, sonst landen die Mails oft im Spam.

Das Formular braucht PHP auf dem Webspace (bei allen genannten Anbietern Standard). In der Vorschau und bei `npm run dev` gibt es kein PHP, dort öffnet das Formular stattdessen das E-Mail-Programm.

## 3. Bauen und hochladen

```bash
npm install      # einmalig nach diesem Update
npm run build
```

`npm run build` erzeugt in `dist/` für jede Seite fertiges HTML (gut für Google), dazu `sitemap.xml`, `robots.txt` und `404.html`.

Dann den **Inhalt** von `dist/` (nicht den Ordner selbst) per SFTP in das Hauptverzeichnis der Domain laden, z. B. mit FileZilla oder Cyberduck. Wichtig: Auch die versteckte Datei `.htaccess` mit hochladen (in FileZilla: Server → Versteckte Dateien anzeigen). Sie sorgt für HTTPS, die eigene 404-Seite und Caching.

## 4. Nach dem Hochladen

- [ ] In `src/content.js` bei `hosting` Anbieter und Anschrift eintragen, neu bauen, erneut hochladen
- [ ] AV-Vertrag beim Hoster abschließen (meist ein Klick im Kundenmenü)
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
