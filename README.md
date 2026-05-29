# CARSTAGE — Showroom Studio 🚗

Eine eigenständige Android-App für die Fahrzeugfotografie: Auto fotografieren,
per KI freistellen, in einen professionellen Showroom-Hintergrund setzen, mit
Logo/Wasserzeichen versehen und exportieren.

> Eigenständiges Projekt mit eigener Marke. Du kannst Name, Farben, Icon und
> Showrooms frei anpassen.

---

## ✨ Funktionen

- **Fahrzeugverwaltung** — mehrere Fahrzeuge mit VIN, Marke, Modell, Baujahr, KM, Preis
- **VIN-Erkennung** — Hersteller & Baujahr werden offline aus der VIN vorgeschlagen
- **Mehrere Fotos pro Fahrzeug** — Galerie pro Auto
- **KI-Hintergrundentfernung** — direkt auf dem Gerät (imgly background-removal)
- **7 Showroom-Szenen** + **eigener Hintergrund** (eigenes Bild hochladen)
- **Feinjustierung** — Größe, Höhe, Schatten
- **Logo-Overlay & Wasserzeichen** — aus den Einstellungen
- **Export & Teilen** — einzeln oder alle Bilder eines Fahrzeugs auf einmal
- Daten bleiben lokal auf dem Gerät (IndexedDB)

---

## 📱 So bekommst du die fertige APK (empfohlen, OHNE Installation auf dem PC)

Der einfachste Weg. GitHub baut die APK für dich in der Cloud.

1. **GitHub-Konto** erstellen (kostenlos): https://github.com
2. Oben rechts auf **„+" → „New repository"**, einen Namen vergeben (z. B. `carstage`),
   **Public** lassen, **Create repository**.
3. Auf der neuen Repo-Seite: **„uploading an existing file"** anklicken.
4. **Den gesamten Inhalt dieses Ordners** (alle Dateien und Ordner) per Drag & Drop
   ins Browserfenster ziehen → **Commit changes**.
   > Wichtig: die Dateien selbst hochladen (package.json, src/, resources/, .github/ …),
   > nicht den äußeren Ordner als ZIP.
5. Oben auf den Tab **„Actions"** gehen. Der Build („Build Android APK") startet
   automatisch. Dauer: ca. 5–10 Minuten.
6. Wenn der grüne Haken erscheint: den Build-Eintrag öffnen → unten unter
   **„Artifacts"** liegt **`carstage-apk`**. Herunterladen → enthält **`app-debug.apk`**.
7. Die `.apk` auf dein Android-Handy übertragen und installieren
   (in den Android-Einstellungen „Installation aus unbekannten Quellen" erlauben).

Fertig. 🎉 Bei jeder weiteren Änderung im Repo wird automatisch eine neue APK gebaut.

---

## 💻 Alternative: Lokal mit Android Studio bauen

Nur nötig, wenn du lieber selbst auf dem Rechner baust.

Voraussetzungen: **Node.js 18+** und **Android Studio**.

```bash
npm install            # Abhängigkeiten installieren
npm run build          # Web-App nach dist/ bauen
npx cap add android    # Android-Projekt anlegen (nur beim ersten Mal)
npx cap sync android   # Web-Build ins Android-Projekt kopieren
npm run icons          # App-Icon & Splash erzeugen (optional)
npx cap open android   # öffnet Android Studio
```

In Android Studio: **Run ▶** (auf Gerät/Emulator) oder
**Build → Build Bundle(s)/APK(s) → Build APK(s)** für eine `.apk`-Datei.

Zum Testen im Browser (ohne Handy):
```bash
npm run dev            # lokale Vorschau, KI-Freistellen funktioniert hier auch
```

---

## 🎨 Anpassen

| Was | Wo |
|-----|-----|
| App-Name / Paket-ID | `capacitor.config.json` (`appName`, `appId`) |
| Farben & Look | `src/style.css` (CSS-Variablen ganz oben) |
| Showroom-Szenen | `src/scenes.js` (eigene `draw`-Funktionen hinzufügen) |
| VIN-Hersteller-Liste | `src/vin.js` (`WMI`-Tabelle erweitern) |
| App-Icon / Splash | `resources/icon.png`, `resources/splash.png` neu erzeugen, dann `npm run icons` |

---

## ⚠️ Ehrliche Hinweise

- **Erstes Freistellen braucht Internet.** Die KI-Modelle (~80 MB) werden beim
  ersten Mal vom CDN geladen und dann zwischengespeichert. Danach geht es schneller.
- **Qualität:** Die Hintergrundentfernung läuft komplett auf dem Gerät und ist sehr
  gut für ein eigenes Tool, erreicht aber nicht ganz das Niveau spezialisierter
  Server-Modelle. Für Studio-Perfektion könntest du später ein serverseitiges
  Segmentierungsmodell (z. B. BiRefNet/SAM 2) anbinden — die App ist dafür vorbereitet
  (zentrale Stelle: `runRemoval()` in `src/app.js`).
- **Debug-APK:** Der Cloud-Build erzeugt eine *Debug*-APK zum Testen und Verteilen.
  Für den Play Store brauchst du eine signierte *Release*-APK/AAB (eigener Signing-Key).
- **Showrooms** sind aktuell prozedural gezeichnet (keine Foto-Hintergründe). Über die
  Funktion „eigener Hintergrund" kannst du jederzeit echte Studio-Fotos verwenden.

---

## 🗂 Projektstruktur

```
carstage/
├── index.html                  # Einstiegspunkt (Vite)
├── package.json
├── vite.config.js
├── capacitor.config.json
├── .github/workflows/build-apk.yml   # automatischer APK-Cloud-Build
├── resources/
│   ├── icon.png                # App-Icon (1024×1024)
│   └── splash.png              # Startbildschirm
└── src/
    ├── main.js                 # Bootstrap
    ├── app.js                  # gesamte App-Logik & Views
    ├── style.css               # Design
    ├── db.js                   # lokale Datenbank (IndexedDB)
    ├── scenes.js               # Showroom-Hintergründe
    ├── vin.js                  # VIN-Decoder
    └── imaging.js              # Bild-Hilfsfunktionen
```
