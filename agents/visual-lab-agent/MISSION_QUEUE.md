# Fila de missões — Visual Lab Agent
Uma missão ativa por agente. Research Agent R011 segue independente. Não executar missões futuras sem liberação.

| ID | Escopo | Dependência | Estado |
|---|---|---|---|
| V001 | [Preparação do laboratório](missions/V001-lab-setup/MISSION.md) | R001 aceita | accepted com ressalvas |
| V002 | [PoCs mínimos B01: backend independente e Remotion condicional](missions/V002-rendering-poc/MISSION.md) | V001 aceita; gates por componente | accepted_partial |
| V003 | [Render reproduzível B01 em ambiente efêmero](missions/V003-reproducible-render/MISSION.md) | V002 parcial | accepted_partial |
| V004 | [Primitivas de movimento e PoC Remotion](missions/V004-motion-primitives/MISSION.md) | R002 + V003 parcial | accepted_partial |
| V005 | [Tipografia cinética e correções V004](missions/V005-kinetic-typography/MISSION.md) | R005 + V004 parcial; LAB-001 | accepted_partial |
| V006 | [Animação 2D procedural e rigging](missions/V006-animation-2d/MISSION.md) | R006 + V004/V005 parciais; LAB-003 | accepted_partial |
| V007 | [Motion graphics generativo](missions/V007-motion-graphics/MISSION.md) | R007/R008 + V004–V006 experimentais; LAB-004 | accepted_partial |
| V008 | [Living Shots, câmera e coreografia](missions/V008-living-shots/MISSION.md) | R004/R008/R009 + V004–V007; LAB-002/006/007 | accepted_partial |
| V009 | [Montagem de ritmo variável](missions/V009-dynamic-editing/MISSION.md) | R003/R008/R009/R010 + V008; LAB-005/008 | ready |
| V010 | Integração das três famílias | R005/R006/R007/R009/R010 + estudos anteriores; LAB-009/010 | planned |

Sequência proposta, sujeita a revisão de dependências. IDs V são missões operacionais; LAB são estudos; E são experimentos de viabilidade. Não confundir seus estados. V002 parcial; prova independente do orquestrador renderizada. V003 parcial; retry remoto sob responsabilidade do orquestrador; V004 parcial; V005 parcial; V006 parcial com render local reportado; V007 parcial com render local reportado; V008 parcial com render local reportado; V009 liberada. V004/V005/V007 remotos success; V006 retry e V008 remoto sob orquestrador.
