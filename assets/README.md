# Assets

Dieser Ordner enthält die Icon-Dateien für die Chrome Extension:

- `icon-16.svg` - 16x16 Pixel Icon (SVG)
- `icon-48.svg` - 48x48 Pixel Icon (SVG)
- `icon-128.svg` - 128x128 Pixel Icon (SVG)

## Icon-Design

Die Icons zeigen zwei überlappende PDF-Dokumente mit einem Plus-Zeichen, was das Kombinieren von PDFs symbolisiert. Die Icons verwenden eine rote Farbe (#E53E3E), die zur Extension passt.

## SVG vs PNG

Chrome Extensions unterstützen SVG-Icons direkt, daher werden SVG-Dateien verwendet. Diese haben folgende Vorteile:
- Skalierbar ohne Qualitätsverlust
- Kleinere Dateigröße
- Einfacher zu bearbeiten

Falls PNG-Dateien benötigt werden, können die SVG-Dateien mit folgenden Tools konvertiert werden:
- Online: https://svgtopng.com/
- ImageMagick: `magick convert icon-16.svg icon-16.png`
- Inkscape: `inkscape icon-16.svg --export-filename=icon-16.png`

