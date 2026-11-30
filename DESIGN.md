# Designvorschlag Cambo Apps Allgäu

## Idee

**Cambo** kommt von *Cambodunum*, dem römischen Namen von Kempten. Die Marke verbindet drei Dinge:
**Berge** (Allgäu), **Kempten** (Stadt, Iller, Geschichte) und **Digitales** (Netzwerk, Pixel).

## Logo

- **Bildmarke** (30.11.2026): ein Allgäuer Gipfel als türkise Linie auf Enzianblau. Auf dem Gipfel steht ein **Sendemast** wie auf dem Grünten, mit orangefarbener Spitze und Funkwellen (Berge + digital). Bleibt auch als kleines Icon (Favicon, App-Icon) erkennbar.
- Derselbe Sendemast steht groß auf dem Hauptgipfel der Startgrafik (Funkwellen pulsieren) und im Vorschaubild `og-image.png`.
- Wortmarke: **cambo**apps · ALLGÄU (Gletscher-Türkis für „apps“)

## Farben

| Name | Hex | Einsatz |
| --- | --- | --- |
| Nachthimmel | `#0B1426` | Hintergrund |
| Enzianblau | `#3B5BDB` | Berge, Flächen, Primärfarbe |
| Gletscher | `#4FD1C5` | digitale Akzente, Links, Netzwerk |
| Alpenglühen | `#FF6B4A` | Buttons, Call-to-Action, Gipfel |
| Fensterlicht | `#FFB547` | kleine warme Akzente |
| Schnee | `#F5F7FB` | Text |

## Hell und dunkel

- **Standard ist das dunkle Design**: Nachthimmel mit Sternen über den Bergen.
- Über den Sonnen-/Mond-Knopf oben rechts lässt sich das **helle Design** (Morgenhimmel, Enzianblau-Verlauf) einschalten. Nur eine bewusste Wahl merkt sich der Browser (`cambo-theme-choice`).
- Die Schreinerei-Demo unter „Beispiele“ ist **Schwarz & Gold** und folgt dem hellen/dunklen Design (Variablen `--ws-*` und `--illu-*` an `.browser`). Die Bilder sind gezeichnete Räume (SVG) mit Licht, Schatten, Holzmaserung und LED-Leisten.
- Der Einleitungstext im Hero hat eine eigene Farbe (`--hero-lead`) und einen leichten Schatten, damit er sich vom Hintergrund abhebt.
- Alle Farben pro Design stehen als Variablen oben in `src/styles.css`.

## Schrift

- Überschriften: **Inter Display Bold** (für große Schriftgrade optimierte Variante von Inter)
- Fließtext: **Inter** Regular, Medium, SemiBold
- Lokal eingebunden aus `public/fonts/` (keine Verbindung zu Google Fonts, DSGVO-freundlich), Lizenz: SIL Open Font License, siehe `public/fonts/LICENSE.txt`

## Bewegung

- Startbild: Bergkette in Ebenen mit Parallax (Maus und Scrollen), Netzwerk-Grat zeichnet sich ein, Gipfel pulsiert, Sterne funkeln, Iller fließt, Fenster in Kempten flackern
- Wechselndes Wort in der Überschrift („die begeistern / funktionieren / sicher sind / Spaß machen“)
- Inhalte gleiten beim Scrollen ein, App-Karten kippen leicht mit der Maus (3D)
- Respektiert die Systemeinstellung „Bewegung reduzieren“
