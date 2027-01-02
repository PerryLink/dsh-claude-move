# dsh-claude-move

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Schreibgeschützter Vier-Quellen-Migrationsassistent für DeepSeek Harness: Importiere Sitzungen, Erinnerungen und Skills aus Claude Code, Codex, OpenCode und Hermes als fortsetzbare DSH-Sitzungen.**

> Wartungs- und Timed-Sunset-Hinweis: `dsh-claude-move` ist seit `2026-10-05` im Feature-Freeze und befindet sich vom `2026-12-20` bis `2027-06-18` (180 Tage) im Timed-Sunset-Fenster. Laufende Sitzungssynchronisierung geht an `dsh-session-sync`, laufende externe Skill-Integration an `dsh-skill-graft`. Kompatibilitäts- und Fehlerkorrekturen werden im Fenster weiter ausgeliefert.

### Erster Test nach der Installation

> Führe `/move` aus, um die schreibgeschützte Vier-Quellen-Erkennung zu starten, oder rufe `move_detect` auf, um lokale Sitzungen und Skills in der Vorschau anzuzeigen.

## Überblick

`dsh-claude-move` ist ein Migrations-Plugin für DeepSeek Harness (DSH), das Sitzungsverläufe, Erinnerungen, Skills und Projektanweisungen aus Claude Code, Codex, OpenCode und Hermes einliest und als native, fortsetzbare DSH-Sitzungen importiert.

Es befolgt standardmäßig drei Sicherheitsprinzipien: reines Kopieren (copy-only), explizite Freigabe (`requireApproval: true`) und ein idempotentes Migrationsprotokoll (`move.json`).

## Schnellstart

Plugin im DeepSeek Harness Web-Profil installieren:

```bash
dsh plugin --profile web add dsh-claude-move
```

Nach dem Start von DSH `/move` im Chat ausführen, um den Migrationsplan zu prüfen und freizugeben:

```text
/move
```

Für eine reine Vorschau ohne Import öffne das schwebende Migrationspanel unten rechts in der Web UI oder nutze `move_detect` und `move_preview`.

## Kernfunktionen

- **Einheitliche Vier-Quellen-Erkennung & Import**: Erkennt Sitzungslogs, Erinnerungen und Skills aus Claude Code, Codex, OpenCode und Hermes in einem Durchlauf.
- **Fortsetzbare Sitzungen**: Wandelt Quellverläufe in native DSH-Sitzungen um, die über `/resume-claude` direkt weitergeführt werden können.
- **Automatisches Speicher- & Skill-Mapping**: Übernimmt Langzeiterinnerungen in den DSH-Systemprompt und registriert kompatible Skills.
- **Sichere Regel- & Konfigurationsübersetzung**: Überträgt `CLAUDE.md` als frühe Anweisung und erzeugt schreibgeschützte Merge-Vorschläge für `settings.json`.
- **Export & idempotente Wiederholung**: `move.json` verhindert Duplikate; `/claude-export` exportiert Archive.

## Funktionsweise

![Vier-Quellen-Migrationsfluss von dsh-claude-move](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **Erkennen (Detect)**: Durchsucht lokale Quellverzeichnisse unter `scanConcurrency` und `maxTranscriptBytes`.
2. **Vorschau & Freigabe (Preview & Approve)**: Erstellt den Plan und wartet bei `requireApproval: true` auf deine Bestätigung.
3. **Kopieren & Protokoll (Copy & Ledger)**: Schreibt gemäß `workspaceMode` (`claudecode` oder `per-project`) in den DSH-Workspace und sichert Hashes in `move.json`.

## Befehle, Tools und Oberfläche

| Typ | Name | Zweck |
| --- | --- | --- |
| Slash-Befehl | `/move` | Startet den interaktiven Vier-Quellen-Migrationsassistenten |
| Slash-Befehl | `/claude-import-all` | Importiert erkannte Claude-Code-Sitzungen und Assets im Stapel |
| Slash-Befehl | `/resume-claude` | Listet importierte DSH-Sitzungen auf und setzt sie fort |
| Slash-Befehl | `/claude-move-reset` | Setzt das lokale `move.json`-Protokoll zurück |
| Slash-Befehl | `/claude-export` | Exportiert Sitzungen und Migrationsdatensätze |
| Agent-Tools | `move_detect` / `move_preview` / `move_run` | Erkennung, Planvorschau und freigegebene Ausführung |
| Agent-Tools | `claude_scan` / `import_claude` / `claude_export` | Scan, gezielter Import und Export für Claude Code |
| Web UI | Schwebendes Migrationspanel | Visualisiert Erkennungsergebnisse und Fortschritt in der DSH Web UI |

Vollständige Schemas siehe [docs/configuration.md](docs/configuration.md).

## Konfiguration

Wichtige Konfigurationsschlüssel (Details in [docs/configuration.md](docs/configuration.md)):

- `workspaceMode`: Ziel-Workspace-Struktur (`claudecode` oder `per-project`).
- `requireApproval`: Standard `true`; verlangt manuelle Bestätigung vor jedem Schreibvorgang.
- `scanConcurrency`: Maximale Parallelität beim Scannen der Quellverzeichnisse.
- `maxTranscriptBytes`: Maximale Lesegrenze in Bytes pro Transkriptdatei.

## Sicherheitsgrenzen, Berechtigungen und bekannte Einschränkungen

- **Schreibgeschützte Quellen**: Originaldaten der vier Quell-Agenten werden niemals verändert oder gelöscht.
- **Kein stilles Überschreiben**: `settings.json` liefert ausschließlich lesbare Merge-Vorschläge.
- **Freigabeschranke**: `requireApproval: true` ist standardmäßig aktiv.
- **Feature-Freeze & Timed-Sunset**: Keine neuen Features seit `2026-10-05`; nach dem `2027-06-18` auf `dsh-session-sync` und `dsh-skill-graft` umsteigen.

## Kompatibilität

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (abgestimmt auf `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Plugin-ID**: Cordis ID `perrylink-claude-move`
- **Betriebssysteme**: Windows, macOS und Linux

## Erweiterungen und Fortgeschrittenes

- **Projektbezogene Isolation**: Nutze `workspaceMode: "per-project"` für Multi-Repo-Setups.
- **Inkrementelle Läufe & Reset**: `/move` überspringt bereits importierte Einträge; `/claude-move-reset` ermöglicht einen kompletten Neuimport.
- **Sanfter Übergang**: Mit `/claude-export` sichern und anschließend auf `dsh-session-sync` sowie `dsh-skill-graft` wechseln.

## FAQ

**Verändert die Migration meine ursprünglichen Claude Code / Codex / OpenCode / Hermes Daten?**
Nein. Es wird ausschließlich schreibgeschützt kopiert.

**Warum wird `settings.json` nicht automatisch angewendet?**
Um stille Rechteausweitungen zwischen unterschiedlichen Berechtigungsmodellen zu vermeiden; es gibt nur prüfbare Vorschläge.

**Kann das Plugin während Timed-Sunset weiter genutzt werden?**
Ja, Kompatibilitäts- und Fehlerkorrekturen laufen bis `2027-06-18`.

## Ökosystem und Interoperabilität

`dsh-claude-move` gehört zur PerryLink-DSH-Plugin-Familie und arbeitet mit `dsh-session-sync`, `dsh-skill-graft` und `dsh-memento` zusammen. Vollständiger Katalog in [docs/family.md](docs/family.md).

## Entwicklung und Lizenz

```bash
pnpm install
pnpm run check
```

Veröffentlicht unter der [Apache-2.0](LICENSE)-Lizenz.
