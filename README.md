# Claude Code Vorlagen (Deutsch): CLAUDE.md, Sicherheits-Hooks und Review-Skill

Hier finden Sie deutsch kommentierte Projektdateien für [Claude Code](https://docs.anthropic.com/en/docs/claude-code).

![Bash-Hook mit den Schutzregeln im GitHub-Quelltext](vorschau.png)

## Wie viel Einrichtungszeit spare ich?

| Aufgabe | Freies Repository | [Kaufpaket für 24 €](https://vorlagen.soergel-design.de/claude-code-kit/) |
| --- | --- | --- |
| Start | Globale Regeln, Berechtigungen, zwei Hooks und Review-Skill | Zusätzlich Projektregeln, MCP-Vorlage und Statuszeile |
| Eigene Erweiterungen | Commit- und Fehlersuche-Skill sowie zwei Subagenten selbst schreiben | Beide Skills und beide Subagenten an das Projekt anpassen |
| Zeitbeispiel | Je 20 Minuten zum Schreiben der vier Erweiterungen ergeben 80 Minuten. | Bei je 5 Minuten zum Anpassen brauchen Sie 20 Minuten und sparen 60 Minuten. |

Die Zeiten sind Rechenbeispiele ohne Vergleichsmessung. Die Rechnung betrifft nur die vier Erweiterungen. Die Anleitung sieht für die gesamte Einrichtung des Kits rund eine Stunde vor.

## Dateien im Repository

| Datei | Wohin | Was sie tut |
|---|---|---|
| `global/CLAUDE.md` | `~/.claude/CLAUDE.md` (Windows: `%USERPROFILE%\.claude\`) | Arbeitsregeln für alle Projekte: kleine Diffs, Ursachen statt Symptome, Nachweis statt „kompiliert“, vorher fragen bei Irreversiblem |
| `projekt/.claude/settings.json` | Projektwurzel | Berechtigungen (allow/ask/deny) und Hook-Verdrahtung |
| `projekt/.claude/hooks/guard-bash.mjs` | Projektwurzel | blockiert gefährliche Befehle: `rm -rf /`, Force-Push, `reset --hard`, Push auf main, `DROP TABLE`, `.env` ausgeben, `curl … \| sh` |
| `projekt/.claude/hooks/protect-files.mjs` | Projektwurzel | schützt `.env`, Lockfiles, bestehende Migrationen und `.git/` vor Änderungen |
| `projekt/.claude/skills/pruefen/SKILL.md` | Projektwurzel | Skill „prüfen“: Review der Änderungen vor dem Commit mit echter Test-/Lint-Ausgabe |

Voraussetzung für die Hooks: Node.js 18+.

## Installation

```bash
git clone https://github.com/Christof999/claude-code-vorlagen.git
mkdir -p ~/.claude && cp claude-code-vorlagen/global/CLAUDE.md ~/.claude/
cp -r claude-code-vorlagen/projekt/.claude /pfad/zu/deinem/projekt/
```

Danach Claude Code im Projekt starten und mit `/hooks` prüfen, ob beide Hooks geladen sind. Test: Bitte Claude, `git push --force` auszuführen – der Hook blockiert und nennt den Grund.

## Das vollständige Starter-Kit

Dieses Repo ist ein Auszug. Das **[Claude Code Starter-Kit (24 €)](https://vorlagen.soergel-design.de/claude-code-kit/)** enthält zusätzlich:

- Anleitung als PDF (18 Seiten, Deutsch): Einrichtung, Berechtigungen, Hooks, Skills, Subagenten, MCP, Arbeitsablauf, Checkliste
- Projekt-`CLAUDE.md`-Vorlage, `.mcp.json` mit sinnvollen MCP-Servern
- weitere Hooks: automatisches Formatieren nach jeder Änderung, Benachrichtigung bei „fertig“
- Skills „commit“ und „fehler-finden“, Subagenten „recherche“ und „test-runner“
- Statuszeile mit Modell, Kontext und Git-Branch
- Bibliothek mit 25 erprobten Prompts

**Claude Code für Ihr Team einrichten lassen?** Ich richte Claude Code, Skills, Hooks und MCP-Verbindungen zum Festpreis ein: [info@soergel-design.de](mailto:info@soergel-design.de)

## Lizenz

MIT. Unabhängiges Projekt, nicht mit Anthropic verbunden. „Claude“ ist eine Marke von Anthropic. Vorlagen ohne Gewähr – Hooks vor dem Einsatz lesen.
