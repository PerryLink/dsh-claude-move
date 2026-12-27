# dsh-claude-move

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README.en.md) | [简体中文](README.md)

**Um assistente de migração de quatro fontes e somente cópia para o DeepSeek Harness — importe sessões, memória e habilidades do Claude Code, Codex, OpenCode e Hermes para sessões DSH retomáveis.**

> Aviso de manutenção e desativação programada: `dsh-claude-move` está com recursos congelados desde `2026-10-05` e encontra-se em uma janela de migração de 180 dias de `2026-12-20` a `2027-06-18`, enquanto a sincronização de sessões se consolida no `dsh-session-sync`. Lançamentos de compatibilidade e correções continuam durante a janela; o plugin não foi aposentado.

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · Cordis ID `perrylink-claude-move`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **19,964** (2026-08-16 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-claude-move); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-claude-move` é um plugin de migração do DeepSeek Harness (DSH) que examina espaços de trabalho locais do Claude Code, Codex, OpenCode e Hermes e importa transcrições, entradas de memória, habilidades e instruções de projeto para sessões nativas do DSH que podem ser retomadas imediatamente.

Cada migração segue três garantias de segurança por padrão: leitura somente cópia nos diretórios de origem, aprovação explícita do usuário (`requireApproval: true`) antes da escrita e um registro idempotente (`move.json`) para evitar duplicar sessões ou sobrescrever a configuração do DSH.

## Início rápido

Instale o plugin no seu espaço de trabalho do DeepSeek Harness:

```bash
dsh plugin --profile web add dsh-claude-move
```

Inicie o DSH e abra o assistente interativo de migração:

```text
/move
```

Se quiser inspecionar os itens descobertos antes de importar, abra o painel flutuante de migração na interface web do DSH ou chame `move_detect` seguido de `move_preview`.

## Principais recursos

- **Descoberta e importação de quatro fontes**: Detecta sessões locais, memória e habilidades do Claude Code, Codex, OpenCode e Hermes em um único fluxo.
- **Reconstrução de sessões DSH retomáveis**: Converte transcrições de origem em sessões nativas do DSH retomáveis via `/resume-claude`.
- **Mapeamento de memória e habilidades**: Importa memória persistente para seções ativas do prompt do sistema e registra definições compatíveis como habilidades DSH.
- **Tradução segura de instruções e configuração**: Mapeia `CLAUDE.md` em prompts iniciais do DSH e gera sugestões `settings.json` somente leitura sem aplicar alterações automaticamente ao host.
- **Registro idempotente e exportação**: Rastreia itens importados em `move.json` para reexecuções seguras e suporta exportação via `/claude-export`.

## Como funciona

![dsh-claude-move four-source migration flow](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **Detectar**: Examina diretórios locais do Claude Code, Codex, OpenCode e Hermes com concorrência limitada (`scanConcurrency`) e limite de tamanho por arquivo (`maxTranscriptBytes`).
2. **Pré-visualizar e aprovar**: Gera um plano de migração listando sessões, memória, habilidades e sugestões de configuração; pausa para confirmação explícita quando `requireApproval: true`.
3. **Copiar e registrar**: Grava registros convertidos conforme `workspaceMode` (`claudecode` ou `per-project`) e salva hashes em `move.json` para manter a idempotência.

## Comandos, ferramentas e interface

`dsh-claude-move` expõe comandos slash, ferramentas chamáveis pelo agente e um painel flutuante na UI web:

| Superfície | Nome | Finalidade |
| --- | --- | --- |
| Comando | `/move` | Executa o assistente interativo de migração de quatro fontes |
| Comando | `/claude-import-all` | Importa em lote sessões e ativos descobertos do Claude Code |
| Comando | `/resume-claude` | Lista e retoma sessões DSH importadas |
| Comando | `/claude-move-reset` | Reinicia o registro de idempotência local `move.json` |
| Comando | `/claude-export` | Exporta sessões e registros de migração para backup |
| Ferramenta | `move_detect` / `move_preview` / `move_run` | Detecção de quatro fontes, prévia do plano e execução com aprovação |
| Ferramenta | `claude_scan` / `import_claude` / `claude_export` | Varredura específica do Claude Code, importação direcionada e exportação |
| UI Web | Painel flutuante de migração | Inspeciona resultados e acompanha o progresso na interface web do DSH |

Consulte [docs/configuration.md](docs/configuration.md) para esquemas completos de ferramentas e parâmetros.

## Configuração

As principais opções podem ser ajustadas na configuração do plugin; consulte [docs/configuration.md](docs/configuration.md) para referência completa e exemplos:

- `workspaceMode`: Layout do espaço de trabalho de destino (`claudecode` compartilhado ou `per-project` isolado).
- `requireApproval`: Padrão `true`; exige confirmação explícita antes de gravar sessões, memória ou habilidades.
- `scanConcurrency`: Número máximo de trabalhadores simultâneos de varredura.
- `maxTranscriptBytes`: Limite de bytes por transcrição para evitar esgotamento de memória.

## Limites de segurança, permissões e limitações conhecidas

- **Acesso somente cópia à origem**: Diretórios de origem do Claude Code, Codex, OpenCode e Hermes nunca são modificados ou excluídos.
- **Sem mudanças silenciosas de configuração**: Entradas `settings.json` são emitidas como sugestões não aplicadas automaticamente.
- **Portão de aprovação**: Mantenha `requireApproval: true` a menos que já tenha verificado os caminhos com `move_preview`.
- **Congelamento de recursos e desativação programada**: Congelado desde `2026-10-05`; apenas correções e compatibilidade durante `2026-12-20` a `2027-06-18`. Novas configurações devem planejar adotar `dsh-session-sync`.

## Compatibilidade

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Cordis ID**: `perrylink-claude-move`
- **SO**: Windows, macOS e Linux com diretórios de agentes locais compatíveis

## Extensões e uso avançado

- **Isolamento por projeto**: Defina `workspaceMode: "per-project"` em configurações multi-repositório.
- **Reexecuções incrementais e reinícios**: Executar `/move` novamente ignora itens já registrados em `move.json`; use `/claude-move-reset` para reimportação limpa.
- **Transição para `dsh-session-sync`**: Use `/claude-export` para arquivar um snapshot após a migração inicial e mova a sincronização contínua para `dsh-session-sync`.

## Perguntas frequentes

**O `dsh-claude-move` modifica ou exclui meus arquivos existentes do Claude Code, Codex, OpenCode ou Hermes?**
Não. Todas as leituras de origem são estritamente somente cópia; seus diretórios originais permanecem intactos.

**Por que as regras de `settings.json` não são aplicadas automaticamente?**
Os modelos de permissão e hooks diferem entre agentes. Emitir sugestões evita escalonamento silencioso de privilégios.

**O plugin continua utilizável durante a janela de desativação programada?**
Sim. Lançamentos de compatibilidade e correções continuam entre `2026-12-20` e `2027-06-18`.

## Ecossistema e interoperabilidade

`dsh-claude-move` faz parte da família de plugins DSH da PerryLink e combina com `dsh-session-sync` e `dsh-memento`. Consulte [docs/family.md](docs/family.md) para o catálogo completo.

## Desenvolvimento e licença

```bash
npm install
npm test
```

Licenciado sob [Apache-2.0](LICENSE).

<!-- automd:footer -->
