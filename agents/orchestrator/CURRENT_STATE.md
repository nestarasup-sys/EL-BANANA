# Handoff atual — 2026-12-14
Main observada antes desta atualização: 81f964884bffb505c11c18c6dd2de70200a9c191. Reconciliar GitHub vivo antes de agir.
## Estratégia
Uso pessoal ADR-0007; visual code-only, três famílias sem quotas, Living Shots/ritmo variável, 60s alvo MVP. Remotion 4.0.549 candidato prioritário; engine não definida. G1/G2 abertos.
## Research
R001–R007 aceitas documentalmente com ressalvas; 278 evidências, 212 técnicas. PR31 merged, 39 evidências/52 técnicas R007, 1800 amostras analíticas independentes, sem render. R008 liberada Issue33, research/R008-composition-attention, [missão](../research-agent/missions/R008-composition-attention/MISSION.md). R009–R012 planejadas.
## Visual Lab
V001 aceita com ressalvas; V002–V005 accepted_partial. PR32 merged: 29+3 testes reportados, 450 estados e 2400 LAB001, 17 implementados/2 guarded/1 negativo, sem fonte/render/typecheck do agente. Patch V004 parcial, falhas pré-reação/repouso; font gate corrigido para montar filhos após carga. V006 liberada Issue34, lab/V006-animation-2d, [missão](../visual-lab-agent/missions/V006-animation-2d/MISSION.md), rigging 2D, LAB003, 18s/540f. V007–V010 planejadas.
## Orquestrador
B01 remoto run 49150815473 success/artifact 16692015191; conteúdo não inspecionado. V004 run 49156857767 failure: instalação e 19 Node +7 Python passaram, tsc TS2352 em motion.test.ts:57. Corrigida tuple literal sem remover teste; workflow editado para retry. V005 workflow diagnóstico publicado: Inter4.1 e Source Sans3.052R oficiais, digest upstream ausente, tamanho conferido via API e hashes a medir em execução; lock efêmero, fonte não publicada, provenance JSON e allowlist reforçada. Confirmar novos runs/artifacts; não alegar render antes de success e conteúdo. Nenhuma engine final, benchmark, áudio, 1080p ou QA artístico aprovados.
## Próxima ação
Enviar prompts R008/V006. Conferir runs V004/V005, corrigir causas precisas se falhar. Auditar entregas por PR e atualizar snapshot. Não reiniciar pesquisa aceita. Nenhum agente iniciado automaticamente.
