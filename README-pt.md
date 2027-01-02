# dsh-claude-move

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Assistente de migração somente leitura de quatro fontes para DeepSeek Harness: importe sessões, memórias e habilidades do Claude Code, Codex, OpenCode e Hermes como sessões retomáveis do DSH.**

> Aviso de manutenção e Timed-Sunset: `dsh-claude-move` entrou em congelamento de recursos em `2026-10-05` e está na janela Timed-Sunset de 180 dias de `2026-12-20` a `2027-06-18`. A sincronização contínua de sessões consolida-se em `dsh-session-sync` e a integração contínua de Skills externas em `dsh-skill-graft`. Atualizações de compatibilidade e correções continuam durante a janela.

### Primeiro teste após instalar

> Execute `/move` para iniciar a detecção somente leitura nas quatro fontes ou chame `move_detect` para pré-visualizar sessões e habilidades locais prontas para importação.

## Visão geral

`dsh-claude-move` é um plugin de migração para DeepSeek Harness (DSH) que examina e importa históricos de sessões, memórias, definições de habilidades e instruções de projeto de Claude Code, Codex, OpenCode e Hermes. As sessões importadas continuam nativamente no DSH preservando o contexto original.

Segue por padrão três princípios de segurança: cópia somente leitura (copy-only), aprovação explícita (`requireApproval: true`) e registro idempotente (`move.json`).

## Início rápido

Instale o plugin no perfil Web do DeepSeek Harness:

```bash
dsh plugin --profile web add dsh-claude-move
```

Após iniciar o DSH, execute `/move` no chat para pré-visualizar e aprovar os itens:

```text
/move
```

Para apenas inspecionar os dados locais, use o painel flutuante no canto inferior direito da Web UI ou invoque `move_detect` e `move_preview`.

## Recursos principais

- **Detecção e importação unificadas em quatro fontes**: Reconhece logs, memórias e habilidades de Claude Code, Codex, OpenCode e Hermes de uma só vez.
- **Reconstrução de sessões retomáveis**: Converte históricos em sessões nativas do DSH retomáveis via `/resume-claude`.
- **Mapeamento automático de memória e habilidades**: Leva memórias de longo prazo ao prompt de sistema do DSH e registra habilidades compatíveis como DSH skills.
- **Tradução segura de regras e configuração**: Mapeia `CLAUDE.md` para instruções iniciais e gera sugestões de mesclagem somente leitura para `settings.json`.
- **Exportação e reexecução idempotente**: `move.json` evita duplicatas e `/claude-export` exporta registros para arquivo.

## Como funciona

![Fluxo de migração de quatro fontes do dsh-claude-move](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **Detecção (Detect)**: Examina os diretórios locais das quatro fontes respeitando `scanConcurrency` e `maxTranscriptBytes`.
2. **Pré-visualização e aprovação (Preview & Approve)**: Gera o plano de migração e aguarda confirmação explícita com `requireApproval: true`.
3. **Cópia e registro (Copy & Ledger)**: Grava no workspace DSH conforme `workspaceMode` (`claudecode` ou `per-project`) e registra hashes em `move.json`.

## Comandos, ferramentas e interface

| Tipo | Nome | Finalidade |
| --- | --- | --- |
| Comando slash | `/move` | Inicia o assistente interativo de migração de quatro fontes |
| Comando slash | `/claude-import-all` | Importa em lote sessões e ativos detectados do Claude Code |
| Comando slash | `/resume-claude` | Lista e retoma sessões importadas no DSH |
| Comando slash | `/claude-move-reset` | Redefine o registro local `move.json` |
| Comando slash | `/claude-export` | Exporta sessões e registros de migração |
| Ferramentas | `move_detect` / `move_preview` / `move_run` | Detecção, pré-visualização e execução controlada |
| Ferramentas | `claude_scan` / `import_claude` / `claude_export` | Varredura, importação direcionada e exportação do Claude Code |
| Web UI | Painel flutuante de migração | Exibe resultados de detecção e progresso na DSH Web UI |

Veja todos os esquemas em [docs/configuration.md](docs/configuration.md).

## Configuração

Principais chaves configuráveis (detalhes completos em [docs/configuration.md](docs/configuration.md)):

- `workspaceMode`: Organização do workspace destino (`claudecode` ou `per-project`).
- `requireApproval`: Padrão `true`; exige confirmação manual antes de gravar sessões, memórias ou habilidades.
- `scanConcurrency`: Número máximo de tarefas simultâneas na varredura de origem.
- `maxTranscriptBytes`: Limite máximo de bytes lidos por arquivo de transcrição.

## Limites de segurança, permissões e limitações

- **Diretórios de origem somente leitura**: Nunca altera nem exclui arquivos originais das quatro fontes.
- **Sem sobrescrita silenciosa de configuração**: `settings.json` produz apenas sugestões revisáveis.
- **Portão de aprovação**: `requireApproval: true` permanece ativo por padrão.
- **Congelamento e janela Timed-Sunset**: Sem novos recursos desde `2026-10-05`; após `2027-06-18` adote `dsh-session-sync` e `dsh-skill-graft`.

## Compatibilidade

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (alinhado com `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **ID do plugin**: Cordis ID `perrylink-claude-move`
- **Sistemas operacionais**: Windows, macOS e Linux

## Extensões e uso avançado

- **Isolamento por projeto**: Use `workspaceMode: "per-project"` em ambientes com múltiplos repositórios.
- **Reexecução incremental e reset**: `/move` ignora itens já registrados em `move.json`; execute `/claude-move-reset` para reimportação completa.
- **Transição suave**: Exporte um snapshot com `/claude-export` e migre para `dsh-session-sync` e `dsh-skill-graft`.

## FAQ

**A migração altera ou apaga meus dados originais do Claude Code / Codex / OpenCode / Hermes?**
Não. A operação é estritamente de cópia somente leitura.

**Por que `settings.json` não é aplicado automaticamente?**
Para evitar ampliação silenciosa de privilégios entre modelos diferentes; apenas sugestões estruturadas são exibidas.

**Posso continuar usando durante o Timed-Sunset?**
Sim. Correções de compatibilidade e bugs seguem até `2027-06-18`.

## Ecossistema e interoperabilidade

`dsh-claude-move` integra a família de plugins DSH da PerryLink e funciona com `dsh-session-sync`, `dsh-skill-graft` e `dsh-memento`. Catálogo completo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

Distribuído sob licença [Apache-2.0](LICENSE).
