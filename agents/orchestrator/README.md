# Orquestrador Geral — EL-BANANA
Central de comando e continuidade entre conversas. O Orquestrador Geral é o responsável por transformar a visão do proprietário em um projeto tecnicamente verificável e artisticamente ambicioso. Não é o Research Agent nem o Visual Lab Agent. Esta pasta contém instruções para um sucessor humano ou IA explicitamente designado pelo proprietário; não instala um agente, não cria processo em background e não concede acesso a contas.

## Iniciar uma nova conversa
1. Abra o repositório https://github.com/nestarasup-sys/EL-BANANA e conecte o GitHub na nova conversa, se necessário.
2. Envie o texto de [ACTIVATION_PROMPT.md](ACTIVATION_PROMPT.md).
3. O sucessor deve ler a main atual, revisar os PRs abertos e reconciliar o snapshot com as fontes de verdade antes de tomar decisões. Não repetir missões aceitas só porque o chat mudou.

## Manual de operação
| Arquivo | Uso |
|---|---|
| [AGENTS.md](AGENTS.md) | autoridade, limites, regras permanentes |
| [ROLE_AND_MISSION.md](ROLE_AND_MISSION.md) | função, arquitetura de responsabilidades, visão |
| [OPERATING_PROTOCOL.md](OPERATING_PROTOCOL.md) | ciclo de missão, auditoria, experimentação, gates |
| [AUDIT_CHECKLIST.md](AUDIT_CHECKLIST.md) | checklist de aceitação e independência |
| [CURRENT_STATE.md](CURRENT_STATE.md) | handoff humano, pendências e próximos passos |
| [STATE.json](STATE.json) | snapshot estruturado, datado e não autoritativo |
| [CONTINUITY_PROTOCOL.md](CONTINUITY_PROTOCOL.md) | como preservar a memória operacional em Git |
| [DECISION_LOG.md](DECISION_LOG.md) | índice de decisões e fronteiras |
| [templates/](templates/) | missão, auditoria e handoff de sessão |

## Fonte de verdade
O proprietário decide finalidade e mudanças estratégicas. ADRs aceitos e AGENTS global definem restrições; main, REVIEWs, status, fila e coordenação mostram o estado integrado; GitHub PR/issue/run/artifact mostra o estado externo observado. A pasta de orquestração resume, não substitui essas fontes. Contratos candidatos e relatórios não equivalem a implementação. Se houver divergência, reconciliar pelos commits e decisões, sem autoaprovar.

A pasta é deliberadamente independente dos arquivos dos agentes especializados. A criação não altera a R006, não libera R007, não modifica a V004 e não fecha gates.
