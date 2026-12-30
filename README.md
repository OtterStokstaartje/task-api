# ✅ Task-API

![Node.js](https://img.shields.io/badge/Node.js-18+-5FA04E?logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-4-black?logo=express&logoColor=white)
![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0-6BA539?logo=openapiinitiative&logoColor=white)

REST-API zum Verwalten von Aufgaben, mit Login über Sessions und einer OpenAPI-Beschreibung.

Entstanden als Prüfung im Modul 295 (Backend für Applikationen realisieren), später überarbeitet.

## ✨ Funktionen

- **Aufgaben** anlegen, anzeigen, ändern und löschen
- **Zugriff nur nach Login**, sonst antwortet die API mit Status 403
- **Prüfung der Eingaben**, zum Beispiel darf der Titel nicht leer sein
- **Dokumentation** aller Endpunkte als [OpenAPI-Beschreibung](LB2-Prüfung/documentation/swagger-description.yaml)

## 🚀 Starten

Voraussetzung: Node.js ab Version 18.

```bash
npm install
npm start
```

Die API läuft auf http://localhost:3000. Die Daten liegen im Arbeitsspeicher und sind nach einem Neustart zurückgesetzt.

### Ausprobieren

Zum Anmelden genügt eine beliebige E-Mail-Adresse mit dem Passwort `m295`.

```bash
curl -c cookies.txt -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"m295"}'

curl -b cookies.txt http://localhost:3000/tasks
```

## 📡 Endpunkte

| Methode | Pfad | Zweck | Login nötig |
| --- | --- | --- | --- |
| POST | `/login` | Anmelden | nein |
| GET | `/verify` | Prüfen, ob man angemeldet ist | nein |
| DELETE | `/logout` | Abmelden | nein |
| GET | `/tasks` | Alle Aufgaben | ja |
| POST | `/tasks` | Aufgabe anlegen | ja |
| GET | `/tasks/{id}` | Eine Aufgabe | ja |
| PUT | `/tasks/{id}` | Aufgabe ändern | ja |
| DELETE | `/tasks/{id}` | Aufgabe löschen | ja |

## 🧪 Tests

```bash
npm test
```

10 Tests prüfen Login, Zugriffsschutz und alle Änderungen an Aufgaben.

## 📁 Aufbau

| Ordner | Inhalt |
| --- | --- |
| `LB2-Prüfung/` | Die Task-API mit Tests und Dokumentation |
| `uebungen/` | Übungen aus dem Modul, unter anderem eine Bücher-API |
