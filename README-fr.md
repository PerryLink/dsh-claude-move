# dsh-claude-move

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Assistant de migration en lecture seule depuis quatre sources pour DeepSeek Harness : importez sessions, mémoires et compétences de Claude Code, Codex, OpenCode et Hermes en sessions DSH reprenables.**

> Avis de maintenance et Timed-Sunset : `dsh-claude-move` est en gel fonctionnel depuis le `2026-10-05` et en fenêtre Timed-Sunset de 180 jours du `2026-12-20` au `2027-06-18`. La synchronisation continue des sessions passe sur `dsh-session-sync` et la greffe de compétences externes sur `dsh-skill-graft`. Les correctifs et adaptations de compatibilité continuent pendant cette fenêtre.

### Premier essai après installation

> Exécutez `/move` pour lancer la détection en lecture seule sur les quatre sources, ou appelez `move_detect` pour prévisualiser les sessions et compétences locales disponibles.

## Présentation

`dsh-claude-move` est un plugin de migration pour DeepSeek Harness (DSH) qui analyse et importe les historiques de sessions, fragments de mémoire, compétences et instructions de projet depuis Claude Code, Codex, OpenCode et Hermes. Les conversations importées se poursuivent nativement dans DSH.

Il applique par défaut trois principes de sécurité : copie seule (copy-only), approbation explicite (`requireApproval: true`) et registre idempotent (`move.json`).

## Démarrage rapide

Installez le plugin dans votre profil Web DeepSeek Harness :

```bash
dsh plugin --profile web add dsh-claude-move
```

Après le démarrage de DSH, lancez `/move` dans la discussion pour prévisualiser et confirmer la migration :

```text
/move
```

Pour inspecter sans importer, utilisez le panneau flottant en bas à droite de Web UI ou invoquez `move_detect` et `move_preview`.

## Fonctionnalités clés

- **Détection et import unifiés sur quatre sources** : Reconnaît journaux, mémoires et compétences de Claude Code, Codex, OpenCode et Hermes en une passe.
- **Reconstruction de sessions reprenables** : Convertit les historiques en sessions DSH natives reprenables via `/resume-claude`.
- **Mappage automatique mémoire et compétences** : Injecte les mémoires long terme dans le prompt système DSH et enregistre les compétences compatibles.
- **Traduction sûre des règles et réglages** : Mappe `CLAUDE.md` vers les instructions initiales et produit des suggestions de fusion en lecture seule pour `settings.json`.
- **Export et réexécution idempotente** : `move.json` évite tout doublon et `/claude-export` exporte les archives.

## Fonctionnement

![Flux de migration quatre sources de dsh-claude-move](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **Détection (Detect)** : Analyse les répertoires locaux selon `scanConcurrency` et `maxTranscriptBytes`.
2. **Prévisualisation et approbation (Preview & Approve)** : Construit le plan et attend une confirmation explicite sous `requireApproval: true`.
3. **Copie et registre (Copy & Ledger)** : Écrit dans l'espace de travail selon `workspaceMode` (`claudecode` ou `per-project`) et journalise les empreintes dans `move.json`.

## Commandes, outils et interface

| Type | Nom | Rôle |
| --- | --- | --- |
| Commande slash | `/move` | Lance l'assistant interactif de migration quatre sources |
| Commande slash | `/claude-import-all` | Importe en lot les sessions et actifs Claude Code détectés |
| Commande slash | `/resume-claude` | Liste et reprend les sessions DSH importées |
| Commande slash | `/claude-move-reset` | Réinitialise le registre local `move.json` |
| Commande slash | `/claude-export` | Exporte sessions et journaux de migration |
| Outils agent | `move_detect` / `move_preview` / `move_run` | Détection, aperçu du plan et exécution contrôlée |
| Outils agent | `claude_scan` / `import_claude` / `claude_export` | Analyse, import ciblé et export Claude Code |
| Web UI | Panneau flottant de migration | Visualise la détection et l'avancement dans DSH Web UI |

Voir [docs/configuration.md](docs/configuration.md) pour les schémas complets.

## Configuration

Clés principales configurables (détails dans [docs/configuration.md](docs/configuration.md)) :

- `workspaceMode` : Organisation de l'espace cible (`claudecode` ou `per-project`).
- `requireApproval` : Par défaut `true` ; exige une confirmation avant toute écriture de session, mémoire ou compétence.
- `scanConcurrency` : Concurrence maximale lors de l'analyse des répertoires sources.
- `maxTranscriptBytes` : Taille maximale lue par fichier de transcription source.

## Limites de sécurité, autorisations et restrictions

- **Sources en lecture seule** : Aucune modification ni suppression dans les répertoires d'origine.
- **Aucune surcharge silencieuse** : `settings.json` génère uniquement des suggestions de fusion lisibles.
- **Porte d'approbation** : `requireApproval: true` est activé par défaut.
- **Gel et Timed-Sunset** : Aucune nouvelle fonctionnalité depuis `2026-10-05` ; après le `2027-06-18`, passez à `dsh-session-sync` et `dsh-skill-graft`.

## Compatibilité

- **DeepSeek Harness** : `>=0.4.0-rc.1 <0.5.0-0` (aligné `0.4.1-alpha.1`)
- **Node.js** : `^24.22.3 || >=26.13.1`
- **ID plugin** : Cordis ID `perrylink-claude-move`
- **OS** : Windows, macOS et Linux

## Extensions et usages avancés

- **Isolation par projet** : Définissez `workspaceMode` sur `per-project` en environnement multi-dépôts.
- **Réexécution incrémentale et réinitialisation** : `/move` ignore les entrées déjà présentes dans `move.json` ; utilisez `/claude-move-reset` pour tout réimporter.
- **Transition en douceur** : Archivez avec `/claude-export`, puis basculez sur `dsh-session-sync` et `dsh-skill-graft`.

## FAQ

**La migration modifie-t-elle mes données d'origine Claude Code / Codex / OpenCode / Hermes ?**
Non. L'opération est strictement en copie seule.

**Pourquoi `settings.json` n'est-il pas appliqué automatiquement ?**
Pour éviter toute élévation silencieuse de privilèges ; seules des suggestions structurées sont générées.

**Le plugin reste-t-il utilisable pendant le Timed-Sunset ?**
Oui, jusqu'au `2027-06-18` avec correctifs et mises à jour de compatibilité.

## Écosystème et interopérabilité

`dsh-claude-move` appartient à la famille de plugins DSH PerryLink et fonctionne avec `dsh-session-sync`, `dsh-skill-graft` et `dsh-memento`. Catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm run check
```

Publié sous licence [Apache-2.0](LICENSE).
