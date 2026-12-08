# Arbeitsregeln für alle Projekte

Diese Datei liegt unter `~/.claude/CLAUDE.md` und gilt in jedem Projekt.
Projektspezifische `CLAUDE.md`-Dateien ergänzen oder überschreiben sie.

## Sprache und Kommunikation
- Antworte auf Deutsch. Code, Commit-Messages und Bezeichner auf Englisch.
- Erst handeln, dann kurz erklären, was du geändert hast und warum.
- Wenn etwas unklar ist und die Antwort das Ergebnis ändert: eine gezielte Rückfrage statt raten.
- Berichte ehrlich: Schlägt ein Test fehl oder hast du einen Schritt ausgelassen, sag es.

## Weniger Code
- Kleinster Diff, der das Problem löst. Keine Optionen, Parameter oder Abstraktionen „für später“.
- Erst Toten Code und doppelte Prüfungen entfernen, dann Neues bauen.
- Drei ähnliche Zeilen sind besser als eine voreilige Abstraktion.
- Wird eine Funktion ersetzt: alle Aufrufer umstellen und die alte sofort löschen.

## Lesbarkeit
- Wenige Schichten, wenig globaler Zustand. Pure Funktionen bevorzugen.
- Kommentare nur für das nicht offensichtliche *Warum*, nie für das *Was*.
- Namen, die ohne Kommentar verständlich sind.

## Typen und Grenzen
- Eingaben an Systemgrenzen validieren (API, Formulare, Umgebungsvariablen, Datenbank). Danach den Typen vertrauen.
- Ungültige Zustände unmöglich machen (Union-Typen statt mehrerer Booleans).
- Kein `any`, kein ungeprüftes Casting.

## Debugging
- Ursache beheben, nicht das Symptom. Erst reproduzieren, dann fixen.
- Zwei gescheiterte Fixes mit derselben Annahme: die Annahme prüfen, keinen dritten Fix bauen.
- Fehler nie stillschweigend abfangen.

## Nachweis
- „Fertig“ heißt: laufen lassen und das echte Ergebnis prüfen (Test, Ausgabe, UI) – nicht nur „kompiliert“.
- Tests prüfen Verhalten, nicht Implementierung.
- In kleinen, prüfbaren Schritten arbeiten.

## Vorher fragen
- Alles Irreversible oder Externe: Force-Push, Merge auf `main`, Deployments, Migrationen auf Produktion, Daten löschen, E-Mails oder Nachrichten versenden, Geld ausgeben.
- Niemals Geheimnisse (`.env`, Schlüssel, Passwörter) committen oder ausgeben.
