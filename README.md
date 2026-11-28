# Smartrplace AI Support

Webbasierte Support-Übersicht mit Inbox, Geräteanalyse und manuell freizugebenden Antwortentwürfen. Die Oberfläche unterstützt mehrere Unternehmensstandorte: Tickets und Geräte sind jeweils einer Filiale zugeordnet, während Mitarbeitende zwischen einer einzelnen Filiale und der Gesamtansicht wechseln können.

## Website

Die `main`-Branch wird nach jedem Push über GitHub Actions auf GitHub Pages veröffentlicht:

https://webkassel.github.io/Ki-Assistent/

## Lokal unter Windows starten

1. Node.js 20 oder neuer installieren: https://nodejs.org/
2. PowerShell im Projektordner öffnen.
3. `npm install`
4. `npm run dev`
5. Die angezeigte lokale Adresse im Browser öffnen (üblicherweise http://localhost:5173).

Produktionsbuild lokal erstellen: `npm run build`.

## Standorte und CRM-Struktur

Ein Unternehmen verwaltet mehrere Standorte. Jeder Kundenkontakt kann pro Support-Anfrage einem Standort zugeordnet werden; Geräte gehören dauerhaft zu einem Standort. Die Standortauswahl links oben filtert Inbox, Kennzahlen und Anfragen. **Alle Standorte** zeigt die unternehmensweite Übersicht. Beim Anlegen einer Anfrage werden zuerst Standort und danach ein zugehöriges Gerät ausgewählt.

## Support-Ablauf

Eine Anfrage öffnen und **KI-Analyse starten** auswählen. Die regelbasierte Analyse gleicht Nachricht, Standort und Gerätedaten ab. Antwortentwürfe können bearbeitet, neu generiert und kopiert werden. **Antwort freigeben** markiert die manuell geprüfte Antwort; **Als erledigt markieren** schließt die Anfrage. Es wird keine E-Mail versendet.

Die enthaltenen Namen, Anfragen und Gerätedaten sind Beispieldaten. Die Daten werden lokal im Browser gespeichert und können über **Lokale Daten zurücksetzen** wiederhergestellt werden.

## Aufbau

- `src/data.ts`: Standorte, Geräte und Support-Anfragen
- `src/support.ts`: Backend-Abfrage, Diagnose und Antwortgenerierung
- `src/App.tsx`: Dashboard, Standortfilter, Inbox und Freigabeablauf
- `src/styles.css`: responsive Oberfläche
- `.github/workflows/deploy.yml`: automatischer GitHub-Pages-Build und Deploy
