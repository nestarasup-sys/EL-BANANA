# Central de agentes — EL-BANANA
Proprietário delegou planejamento, missões e revisão ao orquestrador geral. Agentes executam missões especializadas; não aprovam seu trabalho nem escolhem arquitetura definitiva.
- [Research Agent](research-agent/README.md) — pesquisa e evidências; [fila R001–R012](research-agent/MISSION_QUEUE.md); [auditoria R001](research-agent/missions/R001-rendering-engine/REVIEW.md); R002–R007 aceitas com ressalvas; [R008 liberada](research-agent/missions/R008-composition-attention/MISSION.md).
- [Visual Lab Agent](visual-lab-agent/README.md) — experimentação prática; [fila V001–V010](visual-lab-agent/MISSION_QUEUE.md); V001 aceita com ressalvas; V002 aceita parcialmente; V003 aceita parcialmente; V004 aceita parcialmente; V005 aceita parcialmente; [V006 liberada](visual-lab-agent/missions/V006-animation-2d/MISSION.md).
- [Coordenação e fronteiras](COORDINATION.md)
Fluxo: missão versionada → execução → PR com evidência → revisão → decisão/gate. Uma missão ativa por agente; duas frentes paralelas autorizadas. V006 rigging 2D; render diagnóstico V004/V005 sob orquestrador. Nenhuma execução automática de IA configurada.

- [Orquestrador Geral — sucessão e continuidade](orchestrator/README.md)
