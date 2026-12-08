#!/usr/bin/env node
// PreToolUse-Hook für Bash: blockiert gefährliche Befehle, bevor sie laufen.
// Exit-Code 2 = blockieren; der Text auf stderr geht als Begründung an Claude zurück.
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
const command = input.tool_input?.command ?? "";

const RULES = [
  [/\brm\s+-[a-z]*r[a-z]*f?\s+(\/|~|\$HOME|\*)(\s|$)/i, "Rekursives Löschen von /, ~ oder * ist gesperrt."],
  [/\bgit\s+push\b.*(--force\b|-f\b)(?!-with-lease)/, "Force-Push ist gesperrt. Nutze --force-with-lease nach Rückfrage."],
  [/\bgit\s+reset\s+--hard\b/, "git reset --hard verwirft Arbeit. Bitte erst nachfragen."],
  [/\bgit\s+(push|merge)\b.*\b(main|master)\b/, "Push/Merge auf main/master nur nach ausdrücklicher Freigabe."],
  [/\b(drop\s+table|drop\s+database|truncate\s+table)\b/i, "Destruktive SQL-Befehle sind gesperrt."],
  [/\bcat\b.*\.env\b|\bprintenv\b|\benv\s*$/, "Geheimnisse (.env, Umgebungsvariablen) nicht ausgeben."],
  [/\bcurl\b[^|]*\|\s*(sh|bash)\b/, "Skripte aus dem Netz nicht direkt ausführen."],
];

for (const [pattern, reason] of RULES) {
  if (pattern.test(command)) {
    process.stderr.write(`Blockiert durch guard-bash: ${reason}\nBefehl: ${command}\n`);
    process.exit(2);
  }
}
process.exit(0);
