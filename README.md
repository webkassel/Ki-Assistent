# Smartrplace AI Support – Demo

Eine lokal ausführbare Demo einer KI-gestützten Support-Automation. Die App nutzt fiktive Beispieldaten, Local Storage und eine nachvollziehbare regelbasierte Analyse. Es gibt keinen E-Mail-Versand und keine externen Dienste.

## Website

Nach dem Push auf `main` baut GitHub Actions die Website und veröffentlicht sie mit GitHub Pages. Die Adresse lautet:

**https://webkassel.github.io/Ki-Assistent/**

Falls GitHub Pages im Repository noch nicht aktiviert ist: Repository **Settings → Pages → Build and deployment → Source: GitHub Actions** wählen. Der erste Workflow-Start veröffentlicht die Website.

## Lokal unter Windows starten

1. Node.js 20 oder neuer installieren: https://nodejs.org/
2. PowerShell im Projektordner öffnen.
3. `npm install`
4. `npm run dev`
5. Die angezeigte lokale Adresse im Browser öffnen (üblicherweise http://localhost:5173).

Produktionsbuild lokal erstellen: `npm run build`.

## Demo-Ablauf

In der Inbox eine Anfrage öffnen und **KI-Analyse starten** wählen. Die Analyse liest die Nachricht, sucht Gerätedaten anhand der Geräte-ID (mit Kunden-E-Mail als Rückfall) und leitet Diagnose sowie Antwort aus Status, Messwerten, Fehlercode und Anfrageinhalt ab. Antworten können bearbeitet, neu generiert und kopiert werden. **Freigeben** markiert sie als freigegeben; **Als erledigt markieren** schließt den Vorgang. Es wird keine E-Mail versendet.

**Neue Anfrage erstellen** fügt einen eigenen Demo-Fall hinzu. Für unbekannte IDs lassen sich die Regeln für eine generische Prüfung nachvollziehen. Die App bietet drei vorbereitete Szenarien.

## Aufbau

- `src/data.ts`: Demo-Geräte und Support-Anfragen
- `src/support.ts`: simulierte Backend-Abfrage, regelbasierte Diagnose und Antwortgenerierung
- `src/App.tsx`: Inbox, Dashboard und Freigabeablauf
- `src/styles.css`: responsive Oberfläche
- `.github/workflows/deploy.yml`: automatischer GitHub Pages Build und Deploy

Die Demo-Daten werden lokal im Browser gespeichert und über **Demo zurücksetzen** wiederhergestellt.
