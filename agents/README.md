# Central de agentes — EL-BANANA
Proprietário delegou planejamento, missões e revisão ao orquestrador geral. Agentes executam missões especializadas; não aprovam seu trabalho nem escolhem arquitetura definitiva.
- [Research Agent](research-agent/README.md) — pesquisa e evidências; [fila R001–R012](research-agent/MISSION_QUEUE.md); [auditoria R001](research-agent/missions/R001-rendering-engine/REVIEW.md); R002–R004 aceitas com ressalvas; [R005 liberada](research-agent/missions/R005-kinetic-typography/MISSION.md).
- [Visual Lab Agent](visual-lab-agent/README.md) — experimentação prática; [fila V001–V010](visual-lab-agent/MISSION_QUEUE.md); V001 aceita com ressalvas; V002 aceita parcialmente; [V003 liberada](visual-lab-agent/missions/V003-reproducible-render/MISSION.md).
- [Coordenação e fronteiras](COORDINATION.md)
Fluxo: missão versionada → execução → PR com evidência → revisão → decisão/gate. Uma missão ativa por agente; duas frentes paralelas autorizadas. V003 reproduz B01 em fluxo CLI restrito, não benchmark completo. Nenhuma execução automática de IA configurada.
