# finch. – Portfolio

Portfolio-Website von Finja Sindemann: 3D, Motion Design, Installation.
Reines HTML, CSS und JavaScript, ohne Framework, ohne Build-Schritt und ohne externe Dienste.

## Ordnerstruktur

```
finch-portfolio/
├── index.html            Startseite (Collage + Projektansicht + Über/Kontakt)
├── impressum.html        Impressum
├── datenschutz.html      Datenschutzerklärung (Vorlage – Hosting-Anbieter eintragen)
├── content/
│   └── inhalt.js         ← ALLE TEXTE: Projekte, Reihenfolge, Über-Text, E-Mail
├── media/
│   └── projekte/
│       └── 01-zehrstrasse/
│           ├── video.mp4   ganzes Video (Projektansicht)
│           ├── loop.mp4    kurzer Loop ohne Ton (Startseite)
│           ├── loop-2.mp4  optional: zweiter Ausschnitt für die zweite Kachel
│           └── poster.jpg  Standbild
├── assets/
│   ├── css/style.css     Gestaltung (Farben, Schrift, Abstände)
│   ├── js/main.js        Verhalten (Bewegung, Videos, Projektansicht)
│   ├── fonts/            Schrift Inter Tight (lokal, SIL Open Font License)
│   └── favicon.svg
├── scripts/
│   └── neues-video.sh    macht aus einem Original-Video video/loop/poster
├── _headers              Sicherheits-Header für Netlify / Cloudflare Pages
├── robots.txt
└── .gitignore            hält große Originale und Zugangsdaten aus dem Repository
```

Inhalt (`content/`), Gestaltung (`assets/css`), Verhalten (`assets/js`) und Medien (`media/`) sind getrennt.
Für Texte musst du nur `content/inhalt.js` anfassen.

## Texte ändern

`content/inhalt.js` in einem Texteditor öffnen (z. B. VS Code oder TextEdit im Modus „Reiner Text“).
Jedes Projekt ist ein Block:

```js
{
  ordner: "05-waescheleinen",   // Name des Ordners in media/projekte/
  titel: "Wäscheleinen",
  art: "Multimedia-Installation",
  jahr: "2025",
  format: "16:9",               // "9:16" für Hochformat
  text: "Erster Absatz.\n\nZweiter Absatz."
},
```

- Reihenfolge ändern: Blöcke verschieben.
- Projekt entfernen: Block löschen (und das Komma danach).
- Ein Projekt mit mehreren Fotos statt Video: `fotos: [{ datei: "foto-1.jpg" }, { datei: "foto-2.jpg" }]` ergänzen und die Bilder in den Projektordner legen. Ein `poster.jpg` und ein `loop.mp4` braucht es trotzdem für die Startseite.

## Neues Projekt hinzufügen

1. ffmpeg installieren (einmalig, Mac: `brew install ffmpeg`).
2. Im Terminal im Projektordner:
   ```
   bash scripts/neues-video.sh "/Pfad/zum/Original.mov" 08-projektname 10 7
   ```
   (10 = Startsekunde des Loops, 7 = Länge in Sekunden)
3. Projekt in `content/inhalt.js` eintragen.

Originale (.mov, ProRes, .blend …) gehören **nicht** in diesen Ordner. Die `.gitignore` blockiert sie zur Sicherheit.
GitHub erlaubt höchstens 100 MB pro Datei, am besten bleibt jedes `video.mp4` unter 50 MB.

## Nach Änderungen: Versionsnummer erhöhen

Browser merken sich CSS- und JavaScript-Dateien eine Weile. Damit Besucher nach einer Änderung
sofort die neue Version bekommen, steht hinter den Dateien in `index.html`, `impressum.html` und
`datenschutz.html` eine Versionsnummer wie `?v=20261229b`. Nach jeder Änderung an `style.css`,
`main.js` oder `inhalt.js` diese Nummer überall gleich ändern (z. B. auf das heutige Datum).

## Lokal anschauen

Im Projektordner im Terminal:

```
npx http-server -p 8000
```

Dann im Browser `http://localhost:8000` öffnen. (Benötigt Node.js. `python3 -m http.server 8000` geht auch, dort funktioniert aber das Spulen im Video nicht – online klappt es überall.)

## Veröffentlichen

1. Den Ordner in ein GitHub-Repository hochladen (am besten privat).
2. Bei **Netlify** oder **Cloudflare Pages** mit GitHub anmelden, das Repository auswählen und veröffentlichen.
   - Build-Befehl: leer lassen
   - Veröffentlichungsordner: `/` (das Hauptverzeichnis)
   Jede Änderung, die du auf GitHub hochlädst, geht danach automatisch online.
3. Die eigene Domain im Netlify- bzw. Cloudflare-Konto unter „Domains“ verbinden.

## Sicherheit

- Im Repository liegen **keine Passwörter, Schlüssel oder Tokens**, und die Seite braucht auch keine.
- Keine Cookies, kein Tracking, keine Drittanbieter: Schrift und Videos kommen vom eigenen Server.
- Eine Content-Security-Policy erlaubt nur Dateien von der eigenen Domain (in `index.html` und `_headers`).
- Logins (GitHub, Netlify, Domain-Anbieter) mit Zwei-Faktor-Authentifizierung schützen.

## Noch offen

- [ ] Datenschutz: Hosting-Anbieter eintragen (`datenschutz.html`)

## Links zu einzelnen Projekten

Jedes Projekt hat eine eigene Adresse, z. B. `https://finjasindemann.com/#zehrstrasse`.
Der Name ist der Ordnername ohne Nummer (`01-zehrstrasse` → `zehrstrasse`).
`#ueber` öffnet Über & Kontakt.
