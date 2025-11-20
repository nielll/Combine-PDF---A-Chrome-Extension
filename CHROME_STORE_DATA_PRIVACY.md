# Chrome Web Store - Datenschutz-Formular Anleitung

## Wichtige Informationen

**PDF Combine sammelt KEINE Daten!** Alle Verarbeitungen erfolgen vollständig lokal in deinem Browser.

## Formular-Antworten

### 1. Sammelt deine Erweiterung persönliche oder sensible Benutzerdaten?

**Antwort: NEIN**

✅ **Keine persönlichen Daten werden gesammelt**
- Keine Namen, E-Mails oder andere persönliche Informationen
- Keine Nutzungsstatistiken
- Keine Tracking-Daten

### 2. Verwendet deine Erweiterung die Chrome-Storage-API?

**Antwort: NEIN**

✅ **Keine Storage API verwendet:**
- Die Extension verwendet keine Chrome Storage API
- Alle Daten existieren nur im Arbeitsspeicher während der aktiven Nutzung
- Keine dauerhafte Speicherung
- Alle Daten werden beim Schließen der Extension automatisch gelöscht

### 3. Verwendet deine Erweiterung Remote-Hosting (Code, der von einem Remote-Server geladen wird)?

**Antwort: NEIN**

✅ **Keine Remote-Verbindungen**
- Alle Code-Dateien sind lokal in der Extension
- Keine externen Scripts werden geladen
- Keine API-Aufrufe
- Keine Cloud-Services

### 4. Verwendet deine Erweiterung verschlüsselte Verbindungen (HTTPS)?

**Antwort: NEIN** (da keine Verbindungen hergestellt werden)

✅ **Keine Netzwerkverbindungen**
- Die Extension stellt keine Verbindungen zu Servern her
- Alle Verarbeitungen erfolgen lokal

### 5. Gibt es eine Datenschutzerklärung (Privacy Policy)?

**Antwort: JA**

**URL:** (Du musst die Privacy Policy online hosten)
- Option 1: GitHub Pages (kostenlos)
- Option 2: Deine eigene Website
- Option 3: Ein kostenloser Hosting-Service

**Inhalt:** Siehe `PRIVACY_POLICY.md` in diesem Projekt

### 6. Welche Daten werden gesammelt?

**Antwort: KEINE**

✅ **Keine Datensammlung:**
- Keine persönlichen Daten
- Keine Nutzungsdaten
- Keine Datei-Inhalte werden gespeichert
- Keine Tracking-Informationen

### 7. Wie werden die Daten verwendet?

**Antwort: N/A** (da keine Daten gesammelt werden)

### 8. Werden Daten an Dritte weitergegeben?

**Antwort: NEIN**

✅ **Keine Datenübertragung:**
- Keine Daten werden an externe Server gesendet
- Keine Daten werden an Dritte weitergegeben
- Keine Analytics-Dienste
- Keine Werbe-Netzwerke

## Zusammenfassung für das Formular

**Kurzfassung:**
```
Diese Extension sammelt keine persönlichen oder sensiblen Benutzerdaten. 
Alle Dateiverarbeitungen erfolgen vollständig lokal im Browser des Benutzers. 
Keine Daten werden gesammelt, gespeichert oder an externe Server übertragen.
Die Extension verwendet die Chrome Storage API nur für temporäre lokale 
Speicherung während der aktiven Nutzung. Alle Daten werden beim Schließen 
der Extension gelöscht.
```

## Checkliste vor dem Ausfüllen

- [ ] Privacy Policy online gehostet (URL bereit)
- [ ] Extension getestet (funktioniert ohne Internet)
- [ ] Manifest.json überprüft (keine unnötigen Permissions)
- [ ] Code-Review durchgeführt (keine versteckten API-Calls)

## Wichtige Hinweise

1. **Sei ehrlich:** Google prüft die Extension. Falsche Angaben führen zur Ablehnung.

2. **Privacy Policy URL:** Du MUSST eine Privacy Policy online hosten. Die URL wird im Formular abgefragt.

3. **Chrome Storage API:** Auch wenn du `chrome.storage` verwendest, ist das OK, solange du angibst, dass es nur lokal verwendet wird.

4. **Keine Remote-Hosting:** Da alle Dateien lokal sind, ist das ein großer Vorteil für die Genehmigung.

## Beispiel-Antworten (Copy & Paste)

### Kurzbeschreibung der Datensammlung:
```
Diese Extension sammelt keine Daten. Alle Verarbeitungen erfolgen lokal im Browser.
```

### Detaillierte Beschreibung:
```
PDF Combine verarbeitet Dateien vollständig lokal im Browser des Benutzers. 
Keine persönlichen Daten, Nutzungsstatistiken oder Datei-Inhalte werden 
gesammelt, gespeichert oder übertragen. Die Extension verwendet die Chrome 
Storage API ausschließlich für temporäre lokale Speicherung während der 
aktiven Nutzung. Alle temporären Daten werden beim Schließen der Extension 
automatisch gelöscht. Es werden keine Verbindungen zu externen Servern 
hergestellt und keine Daten an Dritte weitergegeben.
```

## Nächste Schritte

1. ✅ Privacy Policy online hosten (z.B. GitHub Pages)
2. ✅ Formular mit den oben genannten Antworten ausfüllen
3. ✅ Extension einreichen
4. ✅ Auf Review warten (1-3 Werktage)

