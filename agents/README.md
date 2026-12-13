# Central de agentes — EL-BANANA
Proprietário delegou planejamento, missões e revisão ao orquestrador geral. Agentes executam missões especializadas; não aprovam seu trabalho nem escolhem arquitetura definitiva.
- [Orquestrador Geral — manual e sucessão](orchestrator/README.md) · [prompt de ativação](orchestrator/ACTIVATION_PROMPT.md) · [estado e handoff](orchestrator/CURRENT_STATE.md).
- [Research Agent](research-agent/README.md) — pesquisa e evidências; [fila R001–R012](research-agent/MISSION_QUEUE.md); [auditoria R001](research-agent/missions/R001-rendering-engine/REVIEW.md); R002–R005 aceitas com ressalvas; [R006 liberada](research-agent/missions/R006-animation-2d/MISSION.md).
- [Visual Lab Agent](visual-lab-agent/README.md) — experimentação prática; [fila V001–V010](visual-lab-agent/MISSION_QUEUE.md); V001 aceita com ressalvas; V002 aceita parcialmente; V003 aceita parcialmente; [V004 liberada](visual-lab-agent/missions/V004-motion-primitives/MISSION.md).
- [Coordenação e fronteiras](COORDINATION.md)
Fluxo: missão versionada → execução → PR com evidência → revisão → decisão/gate. Uma missão ativa por agente; duas frentes paralelas autorizadas. V004 desenvolve primitivas e PoC Remotion; correção B01 sob orquestrador. Nenhuma execução automática de IA configurada.
