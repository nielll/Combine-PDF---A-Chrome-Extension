# Chrome Web Store Listing Informationen

## Basis-Informationen

**Name:** PDF Combine - Convert and Merge

**Kurze Beschreibung (132 Zeichen):**
Kombiniere und konvertiere PDFs, Bilder und Textdateien zu einem einzigen PDF-Dokument.

**Ausführliche Beschreibung:**
PDF Combine ist eine leistungsstarke Chrome-Extension, die es dir ermöglicht, mehrere PDF-Dateien, Bilder (PNG, JPEG, GIF, WebP) und Textdateien zu einem einzigen PDF-Dokument zu kombinieren.

**Features:**
- 🎯 Einfaches Drag & Drop Interface
- 📄 Unterstützt PDF, PNG, JPEG, GIF, WebP und TXT-Dateien
- 🔄 Dateien neu anordnen mit einfachen Buttons
- 🖼️ Konvertiert Bilder automatisch zu PDF
- 📝 Konvertiert Textdateien zu PDF
- 👁️ PDF-Vorschau vor dem Kombinieren
- ⚡ Schnell und lokal - alle Verarbeitungen erfolgen in deinem Browser
- 🔒 Privatsphäre - keine Daten werden an Server gesendet

**Kategorien:**
- Productivity (Hauptkategorie)
- Tools (Sekundärkategorie)

**Sprache:** Deutsch (Deutschland)

## Screenshots

Du benötigst mindestens 1 Screenshot (empfohlen: 1280x800 oder 640x400 Pixel).

**Empfohlene Screenshots:**
1. Hauptansicht mit Drag & Drop Bereich
2. Dateiliste mit mehreren Dateien
3. PDF-Vorschau im Popup

## Privacy Policy

Da die Extension keine Daten sammelt oder an Server sendet, kannst du eine einfache Privacy Policy erstellen:

```
PDF Combine - Privacy Policy

Diese Extension sammelt keine persönlichen Daten.
Alle Dateiverarbeitungen erfolgen lokal in deinem Browser.
Keine Daten werden an externe Server gesendet oder gespeichert.

Die Extension verwendet nur lokalen Speicher (Chrome Storage API) für temporäre Daten während der Verwendung.
```

## Store Listing Checkliste

- [x] Manifest V3 kompatibel
- [x] Icons in allen Größen vorhanden (16, 48, 128)
- [x] Content Security Policy konfiguriert
- [ ] Screenshots erstellt (mindestens 1)
- [ ] Privacy Policy erstellt (kann einfach sein, da keine Daten gesammelt werden)
- [ ] Store Listing Text geschrieben
- [ ] ZIP-Package erstellt (`npm run package`)

## Veröffentlichung

1. **ZIP-Package erstellen:**
   ```bash
   npm run package
   ```

2. **Chrome Web Store Developer Console:**
   - Gehe zu: https://chrome.google.com/webstore/devconsole
   - Erstelle ein Google Developer Account (einmalige Gebühr: $5)
   - Klicke auf "New Item"
   - Lade die `pdf-combine-extension.zip` hoch

3. **Store Listing ausfüllen:**
   - Name, Beschreibung, Screenshots
   - Privacy Policy URL (kann auf GitHub Pages gehostet werden)
   - Kategorien auswählen
   - Sprache: Deutsch

4. **Review-Prozess:**
   - Google prüft die Extension (meist 1-3 Werktage)
   - Bei Problemen erhältst du Feedback

## Wichtige Hinweise

- **Keine Datenübertragung:** Die Extension funktioniert vollständig lokal
- **Keine externen APIs:** Alle Verarbeitungen erfolgen im Browser
- **Manifest V3:** Die Extension verwendet das neueste Manifest Format
- **Content Security Policy:** Konfiguriert und sicher

## Support

Für Support oder Fragen kannst du:
- Ein GitHub Repository erstellen
- Eine Support-Email angeben
- Eine Website/Homepage angeben

