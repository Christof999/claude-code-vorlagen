---
name: pruefen
description: Prüft die aktuellen Änderungen vor einem Commit – Typen, Tests, Lint, Fehlerbehandlung, Geheimnisse und unnötigen Code. Nutzen, wenn der Nutzer "prüfen", "review", "ist das fertig?" oder "vor dem Commit" sagt.
---

# Änderungen prüfen

Gehe in dieser Reihenfolge vor und berichte am Ende in einer kurzen Liste.

1. **Überblick:** `git status` und `git diff` (inkl. `git diff --staged`) lesen. Fasse in zwei Sätzen zusammen, was sich geändert hat.
2. **Automatische Prüfungen** ausführen (Befehle aus der CLAUDE.md, z. B. Typprüfung, Tests, Lint). Echte Ausgabe zeigen, nichts schönreden.
3. **Inhaltlich prüfen** – nur echte Probleme melden, keine Geschmacksfragen:
   - Logikfehler, nicht behandelte Fälle (leere Listen, `null`, Netzwerkfehler)
   - Fehler, die still verschluckt werden
   - Geheimnisse, Schlüssel, `.env`-Werte im Diff
   - Toter Code, Debug-Ausgaben (`console.log`), auskommentierte Blöcke
   - Neue Abstraktionen, die nur einen Aufrufer haben
4. **Ergebnis:**
   - ✅ Was in Ordnung ist (ein Satz)
   - ❌ Probleme mit Datei:Zeile und konkretem Vorschlag
   - Frage am Ende, ob du die Probleme beheben sollst. Behebe nichts ungefragt.
