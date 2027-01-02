# dsh-claude-move

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Asistente de migración de solo lectura desde cuatro fuentes para DeepSeek Harness: importa sesiones, memorias y habilidades de Claude Code, Codex, OpenCode y Hermes como sesiones reanudables de DSH.**

> Aviso de mantenimiento y Timed-Sunset: `dsh-claude-move` entró en congelación de funciones el `2026-10-05` y se encuentra en ventana Timed-Sunset de 180 días del `2026-12-20` al `2027-06-18`. La sincronización continua de sesiones pasa a `dsh-session-sync` y el injerto de habilidades externas pasa a `dsh-skill-graft`. Durante la ventana continúan las correcciones y actualizaciones de compatibilidad.

### Primera prueba tras instalar

> Ejecuta `/move` para iniciar la detección de solo lectura en las cuatro fuentes, o llama a `move_detect` para previsualizar sesiones y habilidades locales listas para importar.

## Descripción

`dsh-claude-move` es un plugin de migración para DeepSeek Harness (DSH) que escanea e importa historiales de sesiones, fragmentos de memoria, definiciones de habilidades e instrucciones de proyecto desde Claude Code, Codex, OpenCode y Hermes. Las sesiones importadas continúan de forma nativa en DSH conservando su contexto de trabajo.

Aplica por defecto tres principios de seguridad: copia de solo lectura (copy-only), aprobación explícita (`requireApproval: true`) y registro idempotente (`move.json`).

## Inicio rápido

Instala el plugin en tu perfil Web de DeepSeek Harness:

```bash
dsh plugin --profile web add dsh-claude-move
```

Al iniciar DSH, ejecuta `/move` en el chat para previsualizar y aprobar la migración:

```text
/move
```

Si solo deseas inspeccionar los datos locales, abre el panel flotante inferior derecho de Web UI o invoca `move_detect` y `move_preview`.

## Capacidades clave

- **Detección e importación unificadas en cuatro fuentes**: Reconoce registros, memorias y habilidades locales de Claude Code, Codex, OpenCode y Hermes en una sola pasada.
- **Reconstrucción de sesiones reanudables**: Convierte conversaciones de origen en sesiones nativas de DSH reanudables mediante `/resume-claude`.
- **Mapeo automático de memoria y habilidades**: Lleva memorias a largo plazo al prompt de sistema de DSH y registra habilidades compatibles como DSH skills.
- **Traducción segura de reglas y configuración**: Mapea `CLAUDE.md` a instrucciones iniciales y genera sugerencias de fusión de solo lectura para `settings.json`.
- **Exportación bidireccional y reejecución idempotente**: `move.json` evita duplicados y `/claude-export` exporta respaldos.

## Cómo funciona

![Flujo de migración de cuatro fuentes de dsh-claude-move](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **Detección (Detect)**: Escanea los directorios locales de las cuatro fuentes respetando `scanConcurrency` y `maxTranscriptBytes`.
2. **Vista previa y aprobación (Preview & Approve)**: Genera el plan de migración y espera confirmación explícita cuando `requireApproval: true`.
3. **Copia y registro (Copy & Ledger)**: Escribe en el espacio de trabajo DSH según `workspaceMode` (`claudecode` o `per-project`) y guarda los hashes en `move.json`.

## Comandos, herramientas e interfaz

| Tipo | Nombre | Propósito |
| --- | --- | --- |
| Comando slash | `/move` | Inicia el asistente interactivo de migración de cuatro fuentes |
| Comando slash | `/claude-import-all` | Importa en lote las sesiones y activos detectados de Claude Code |
| Comando slash | `/resume-claude` | Lista y reanuda sesiones importadas en DSH |
| Comando slash | `/claude-move-reset` | Restablece el registro local `move.json` |
| Comando slash | `/claude-export` | Exporta sesiones y registros de migración |
| Herramientas | `move_detect` / `move_preview` / `move_run` | Detección, vista previa del plan y ejecución controlada |
| Herramientas | `claude_scan` / `import_claude` / `claude_export` | Escaneo, importación dirigida y exportación para Claude Code |
| Web UI | Panel flotante de migración | Muestra resultados de detección y progreso en DSH Web UI |

Consulta [docs/configuration.md](docs/configuration.md) para los esquemas completos.

## Configuración

Claves principales configurables (detalle completo en [docs/configuration.md](docs/configuration.md)):

- `workspaceMode`: Organización del espacio de trabajo destino (`claudecode` o `per-project`).
- `requireApproval`: Por defecto `true`; exige confirmación manual antes de escribir sesiones, memorias o habilidades.
- `scanConcurrency`: Número máximo de tareas simultáneas al escanear directorios de origen.
- `maxTranscriptBytes`: Límite máximo de bytes por archivo de transcripción.

## Límites de seguridad, permisos y limitaciones

- **Directorios de origen de solo lectura**: Nunca modifica ni elimina los archivos originales de las cuatro fuentes.
- **Sin sobrescritura silenciosa de configuración**: `settings.json` solo genera sugerencias legibles para revisión manual.
- **Puerta de aprobación**: `requireApproval: true` viene activo por defecto.
- **Congelación y ventana Timed-Sunset**: Sin nuevas funciones desde `2026-10-05`; tras `2027-06-18` usa `dsh-session-sync` y `dsh-skill-graft`.

## Compatibilidad

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (alineado con `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **ID de plugin**: Cordis ID `perrylink-claude-move`
- **Sistemas operativos**: Windows, macOS y Linux

## Extensiones y uso avanzado

- **Aislamiento por proyecto**: Configura `workspaceMode` en `per-project` para entornos multirrepositorio.
- **Reejecución incremental y reinicio**: `/move` omite elementos ya importados en `move.json`; usa `/claude-move-reset` para reiniciar desde cero.
- **Transición gradual**: Respalda con `/claude-export` y migra la sincronización diaria a `dsh-session-sync` y habilidades externas a `dsh-skill-graft`.

## FAQ

**¿La migración modifica o borra mis datos originales de Claude Code / Codex / OpenCode / Hermes?**
No. Todo el proceso es estrictamente de copia en modo solo lectura.

**¿Por qué no se aplica automáticamente `settings.json`?**
Para evitar elevar permisos silenciosamente entre modelos distintos; solo se muestran sugerencias revisables.

**¿Se puede usar durante la ventana Timed-Sunset?**
Sí. Las correcciones de errores y compatibilidad continúan hasta el `2027-06-18`.

## Ecosistema e interoperabilidad

`dsh-claude-move` forma parte de la familia de plugins DSH de PerryLink y trabaja junto a `dsh-session-sync`, `dsh-skill-graft` y `dsh-memento`. Consulta el catálogo completo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

Publicado bajo licencia [Apache-2.0](LICENSE).
