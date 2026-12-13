# Central de agentes — EL-BANANA

Orquestrador geral: responsável pela distribuição de missões, revisão de evidências, resolução de conflitos e aprovação de gates. O agente de pesquisa é executor especializado; não escolhe sozinho a arquitetura definitiva.

## Agentes
- [Research Agent](research-agent/README.md) — pesquisa técnica e artística, documentação, evidências e recomendações.
- Outros agentes serão cadastrados quando houver missões justificadas. As skills de produção existentes ficam em ../.agents/skills.

## Fluxo de trabalho
Orquestrador emite missão versionada → agente lê a missão e AGENTS.md → executa investigação → entrega via PR com evidências → orquestrador revisa e aceita, devolve ou bloqueia → registra decisão/novo trabalho.

Uma missão por vez é a regra inicial. Estado: ready, in_progress, submitted, changes_requested, accepted, blocked. Somente o orquestrador aprova. Não confundir arquivo de instruções com um agente em execução. Nenhuma execução automática de IA é configurada neste diretório.

Missão ativa: [R001 — Rendering Engine](research-agent/missions/R001-rendering-engine/MISSION.md).
