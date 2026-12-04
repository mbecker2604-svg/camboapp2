# Design – Version 2 (Redesign „Allgäu Digital Studio“, Dezember 2026)

Version 2 übernimmt Inhalte und Funktionen von Version 1 und setzt sie im Look des Redesign-Entwurfs (`../cambo-redesign`) um. Die Regeln dafür stehen in `src/v2.css`, das über `src/styles.css` liegt.

- **Farben:** Waldnacht `#111916` (Hintergrund), Moos `#243a30` / `#1c2b24` (Flächen), Creme `#f4f2eb` (Text, helles Design), Limette `#c5f36b` (Akzent, Buttons, zweite Zeile der Überschriften), Morgensonne `#f2b35b` (Nebenakzent).
- **Startbild:** großes Foto „Bergwald im Morgenlicht“ (`public/images/forest.webp`) mit dunklem Verlauf von links, leichter Parallax-Effekt beim Scrollen, Koordinaten von Kempten unten rechts.
- **Überschriften:** sehr groß und eng gesetzt (Inter Display), der zweite Teil in Limette. In `Sections.jsx` trennt ein `|` im Titel die beiden Teile.
- **Abschnitte:** automatisch durchnummeriert („01 / Leistungen“, „02 / …“) per CSS-Zähler.
- **Logo:** Wortmarke „cambo.apps“ mit Limetten-Punkt und „Allgäu Digital Studio“. Die Bildmarke mit Gipfel und Sendemast bleibt für Favicon und App-Icon, jetzt in Waldgrün und Limette.
- **Buttons:** kantiger (6 px Rundung), Limette auf Wald; im hellen Design Wald mit Limetten-Schrift.
- **Cambo Lab:** Die Beispiele heißen jetzt „Cambo Lab“, darunter drei Designstudien als Foto-Karten mit Großansicht (Timber & Soul, Ember & Bean, Habitat).
- **Helles Design:** Creme und Wald, umschaltbar wie bisher. Standard bleibt dunkel.

- **Grafikpaket (04.12.2026):** Bilder aus `cambo-apps-grafikpaket` in `public/images/`: Leistungs-Karten (alle Karten-Bilder im Format 4:3, damit Webdesign- und App-Bild ganz zu sehen sind, digitale Topografie, digitale Rechnungsverwaltung bei E-Rechnung, App-Design Natur, Digitalstudio), Cambo Lab (Chalet, Smart-Home-App, Terminbuchung, Analytics). Im hellen Design zeigt das Startbild den Allgäuer Sonnenaufgang statt des Waldes.
- **Cambo Lab:** vier Karten mit Link: die eigenen Apps KlickUmi und LuvLee (Kategorie „App“) und die fiktiven Designstudien Timber & Soul und Ember & Bean. Referenzen, Designstudien und Demos als Karten. Daten in `src/content.js` → `labItems`; mit `type: 'Referenz'` und einer `url` wird daraus ein echtes Referenzprojekt mit Link „Website ansehen ↗“.
- **Musterkonzept:** Seitenbilder in `public/images/konzept/` (seite-1…8, mini-1…8), PDF unter `public/designkonzept-beispiel.pdf`. Neues Konzept: Seiten mit `pdftoppm` als Bilder exportieren und Dateien ersetzen.
- **Leistungen:** kompakte Karten, Bild links (4:3), Text rechts, zwei Spalten.
- **Helles Design (sanfter):** warmes Off-White `#f4f3ee`, Salbei-Grün `#6f9446` statt Schwarz für Buttons, weiche Schatten, rundere Ecken (20 px Karten, 12 px Buttons), Startangebot und Preisrechner in Salbei statt Waldnacht.

**Bilder:** Die Fotos stammen aus dem Redesign-Entwurf und dem Grafikpaket. Vor der Veröffentlichung klären, woher sie stammen und ob sie kommerziell genutzt werden dürfen (z. B. KI-generiert oder Stockfoto mit Lizenz).

---

# Design – Version 1 (Stand 30.11.2026)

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
