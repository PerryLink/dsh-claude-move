# dsh-claude-move

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README.en.md) | [简体中文](README.md)

**Un asistente de migración de cuatro fuentes y solo copia para DeepSeek Harness: importe sesiones, memoria y habilidades de Claude Code, Codex, OpenCode y Hermes en sesiones DSH reanudables.**

> Aviso de mantenimiento y retiro programado: `dsh-claude-move` tiene sus funciones congeladas desde `2026-10-05` y se encuentra en una ventana de migración de 180 días desde `2026-12-20` hasta `2027-06-18` mientras la sincronización de sesiones se consolida en `dsh-session-sync`. Las versiones de compatibilidad y corrección de errores continúan durante la ventana; el complemento no está retirado.

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · Cordis ID `perrylink-claude-move`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **19,964** (2026-08-16 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-claude-move); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-claude-move` es un complemento de migración de DeepSeek Harness (DSH) que analiza espacios de trabajo locales de Claude Code, Codex, OpenCode y Hermes e importa transcripciones, entradas de memoria, habilidades e instrucciones de proyecto en sesiones nativas de DSH reanudables de inmediato.

Cada migración sigue tres garantías de seguridad de forma predeterminada: lecturas de solo copia sobre los directorios de origen, aprobación explícita del usuario (`requireApproval: true`) antes de escribir y un registro idempotente (`move.json`) para evitar duplicar sesiones o sobrescribir la configuración de DSH.

## Inicio rápido

Instale el complemento en su espacio de trabajo de DeepSeek Harness:

```bash
dsh plugin --profile web add dsh-claude-move
```

Inicie DSH y ejecute el asistente interactivo de migración:

```text
/move
```

Si desea inspeccionar los elementos detectados antes de importar, abra el panel flotante de migración en la interfaz web de DSH o llame a `move_detect` seguido de `move_preview`.

## Capacidades principales

- **Detección e importación de cuatro fuentes**: Detecta sesiones locales, memoria y habilidades de Claude Code, Codex, OpenCode y Hermes en un único flujo.
- **Reconstrucción de sesiones DSH reanudables**: Convierte las transcripciones de origen en sesiones nativas de DSH que puede continuar mediante `/resume-claude`.
- **Mapeo de memoria y habilidades**: Importa la memoria persistente en secciones activas del prompt del sistema y registra definiciones compatibles como habilidades de DSH.
- **Traducción segura de instrucciones y configuración**: Mapea `CLAUDE.md` a indicaciones iniciales de DSH y genera sugerencias `settings.json` de solo lectura sin aplicar cambios automáticamente al host.
- **Registro idempotente y exportación**: Registra los elementos importados en `move.json` para reejecuciones seguras y admite la exportación mediante `/claude-export`.

## Cómo funciona

![dsh-claude-move four-source migration flow](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **Detectar**: Analiza directorios locales de Claude Code, Codex, OpenCode y Hermes con concurrencia limitada (`scanConcurrency`) y límite de tamaño por archivo (`maxTranscriptBytes`).
2. **Previsualizar y aprobar**: Crea un plan de migración con sesiones, memoria, habilidades y sugerencias de configuración; pausa para confirmación explícita cuando `requireApproval: true`.
3. **Copiar y registrar**: Escribe los registros convertidos según `workspaceMode` (`claudecode` o `per-project`) y guarda hashes en `move.json` para mantener la idempotencia.

## Comandos, herramientas e interfaz

`dsh-claude-move` expone comandos de barra, herramientas invocables por el agente y un panel flotante de interfaz web:

| Superficie | Nombre | Propósito |
| --- | --- | --- |
| Comando | `/move` | Ejecuta el asistente interactivo de migración de cuatro fuentes |
| Comando | `/claude-import-all` | Importa en lote las sesiones y recursos detectados de Claude Code |
| Comando | `/resume-claude` | Lista y reanuda sesiones importadas de DSH |
| Comando | `/claude-move-reset` | Reinicia el registro de idempotencia local `move.json` |
| Comando | `/claude-export` | Exporta sesiones y registros de migración para respaldo |
| Herramienta | `move_detect` / `move_preview` / `move_run` | Detección de cuatro fuentes, vista previa del plan y ejecución con aprobación |
| Herramienta | `claude_scan` / `import_claude` / `claude_export` | Análisis específico de Claude Code, importación dirigida y exportación |
| UI Web | Panel flotante de migración | Inspecciona resultados y sigue el progreso en la interfaz web de DSH |

Consulte [docs/configuration.md](docs/configuration.md) para los esquemas completos de herramientas y parámetros.

## Configuración

Las opciones principales pueden ajustarse en la configuración del complemento; consulte [docs/configuration.md](docs/configuration.md) para la referencia completa y ejemplos:

- `workspaceMode`: Diseño del espacio de trabajo de destino (`claudecode` compartido o `per-project` aislado).
- `requireApproval`: Predeterminado `true`; exige confirmación explícita antes de escribir sesiones, memoria o habilidades.
- `scanConcurrency`: Número máximo de trabajadores concurrentes de escaneo.
- `maxTranscriptBytes`: Límite de bytes por transcripción para evitar exceso de memoria.

## Límites de seguridad, permisos y limitaciones conocidas

- **Acceso de solo copia al origen**: Nunca se modifican ni eliminan los directorios de origen de Claude Code, Codex, OpenCode o Hermes.
- **Sin cambios silenciosos de configuración**: Las entradas de `settings.json` se emiten como sugerencias no aplicadas automáticamente.
- **Control de aprobación**: Mantenga `requireApproval: true` salvo que ya haya verificado las rutas con `move_preview`.
- **Congelación de funciones y retiro programado**: Congelado desde `2026-10-05`; solo correcciones y compatibilidad durante `2026-12-20` a `2027-06-18`. Las nuevas instalaciones deben considerar `dsh-session-sync`.

## Compatibilidad

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Cordis ID**: `perrylink-claude-move`
- **SO**: Windows, macOS y Linux con directorios de agentes locales compatibles

## Extensiones y uso avanzado

- **Aislamiento por proyecto**: Configure `workspaceMode: "per-project"` en entornos multirepositorio.
- **Reejecuciones incrementales y reinicios**: Volver a ejecutar `/move` omite elementos ya registrados en `move.json`; use `/claude-move-reset` para una reimportación limpia.
- **Transición a `dsh-session-sync`**: Use `/claude-export` para archivar una instantánea tras la migración inicial y traslade la sincronización continua a `dsh-session-sync`.

## Preguntas frecuentes

**¿`dsh-claude-move` modifica o elimina mis archivos existentes de Claude Code, Codex, OpenCode o Hermes?**
No. Todas las lecturas de origen son estrictamente de solo copia; sus directorios originales permanecen intactos.

**¿Por qué no se aplican automáticamente las reglas de `settings.json`?**
Los modelos de permisos y ganchos difieren entre agentes. Emitir sugerencias evita escaladas silenciosas de privilegios.

**¿Sigue siendo utilizable durante la ventana de retiro programado?**
Sí. Las versiones de compatibilidad y corrección continúan entre `2026-12-20` y `2027-06-18`.

## Ecosistema e interoperabilidad

`dsh-claude-move` forma parte de la familia de complementos DSH de PerryLink y se integra con `dsh-session-sync` y `dsh-memento`. Consulte [docs/family.md](docs/family.md) para el catálogo completo.

## Desarrollo y licencia

```bash
npm install
npm test
```

Bajo licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
