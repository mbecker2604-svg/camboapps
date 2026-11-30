# Designvorschlag Cambo Apps Allgäu

## Idee

**Cambo** kommt von *Cambodunum*, dem römischen Namen von Kempten. Die Marke verbindet drei Dinge:
**Berge** (Allgäu), **Kempten** (Stadt, Iller, Geschichte) und **Digitales** (Netzwerk, Pixel).

## Logo

- **Bergkette** der Allgäuer Alpen mit Schneekappen
- Der **Grat ist ein Netzwerk**: Linien und Knotenpunkte, der Gipfel leuchtet im Alpenglühen-Orange
- **Doppeltürme der Basilika St. Lorenz** (Kempten) im Vordergrund
- **Iller** als Welle am unteren Rand
- **Pixel-Sterne** am Himmel als digitales Detail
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

- **Standard ist das helle Design**: Morgenhimmel über den Bergen, Enzianblau-Verlauf, dunkler Text auf hellem Grund.
- Über den Mond-/Sonnen-Knopf oben rechts lässt sich das **dunkle Design** (Nachthimmel mit Sternen) einschalten. Die Wahl merkt sich der Browser.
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
