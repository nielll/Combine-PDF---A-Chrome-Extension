# PDF Combine Chrome Extension

Eine Chrome-Extension zum Kombinieren und Konvertieren von PDFs, Bildern und Textdateien.

## Features

- Drag & Drop für Dateien
- Unterstützt PDF, PNG, JPEG, GIF, WebP und TXT-Dateien
- Dateien neu anordnen
- Kombiniert mehrere Dateien zu einem PDF
- Konvertiert Bilder und Textdateien zu PDF

## Installation

1. Dependencies installieren:
```bash
npm install
```

2. Extension bauen:
```bash
npm run build:extension
```

3. In Chrome laden:
   - Öffne `chrome://extensions/`
   - Aktiviere "Entwicklermodus"
   - Klicke auf "Entpackte Erweiterung laden"
   - Wähle den `dist` Ordner aus

## Entwicklung

```bash
# Development Build mit Watch-Mode
npm run watch

# Production Build
npm run build:extension
```

## Verwendung

1. Klicke auf das Extension-Icon in der Chrome-Toolbar
2. Ziehe Dateien in den Drop-Bereich oder klicke zum Durchsuchen
3. Ordne Dateien mit dem Hamburger-Menü neu an
4. Klicke auf "Convert" um die Dateien zu einem PDF zu kombinieren
5. Das kombinierte PDF wird automatisch heruntergeladen

## Technologien

- Angular 19
- pdf-lib für PDF-Manipulation
- TypeScript
- Chrome Extension Manifest V3

