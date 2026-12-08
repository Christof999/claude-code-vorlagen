#!/usr/bin/env node
// PreToolUse-Hook für Edit/Write: schützt Dateien, die Claude nie ändern soll.
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
const file = (input.tool_input?.file_path ?? "").replace(/\\/g, "/");

const PROTECTED = [
  [/(^|\/)\.env(\.|$)/, "Umgebungsdateien enthalten Geheimnisse."],
  [/(^|\/)package-lock\.json$|(^|\/)pnpm-lock\.yaml$|(^|\/)yarn\.lock$/, "Lockfiles nur über den Paketmanager ändern."],
  [/(^|\/)supabase\/migrations\/.+\.sql$/, "Bestehende Migrationen nicht ändern – neue Migration anlegen."],
  [/(^|\/)\.git\//, "Das .git-Verzeichnis ist tabu."],
];

for (const [pattern, reason] of PROTECTED) {
  if (pattern.test(file)) {
    process.stderr.write(`Blockiert durch protect-files: ${file}\n${reason}\n`);
    process.exit(2);
  }
}
process.exit(0);
