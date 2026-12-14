# Handoff atual — 2026-12-14
Main observada antes da atualização: 8bdde8bca71a2b937ff2aea0b1186c9eed64576c. Consultar GitHub vivo antes de agir.
## Estratégia
Uso pessoal ADR-0007; code-only, 2D/tipografia/motion sem quotas; Living Shots e ritmo variável; 60s alvo MVP. Remotion 4.0.549 comprovou render de PoCs remotos; engine definitiva não escolhida. G1/G2 abertos.
## Research
R001–R008 aceitas documentalmente, 316 evidências, 260 técnicas. PR35 integrada, 38 evidências/48 técnicas, 1800 amostras analíticas independentes, proxies ≠ gaze. R009 liberada Issue37, research/R009-visual-metaphors, [missão](../research-agent/missions/R009-visual-metaphors/MISSION.md). R010–R012 futuras.
## Visual Lab
V001 com ressalvas, V002–V006 accepted_partial. PR36 integrada, rig 2D, 20 LAB003, 24 Node+2 Python/typecheck e 5 vídeos locais reportados (não inspecionados); V0 18s/540f, 3 stills repetidos reportados. Ressalvas contorno/apoio, guia fixo vs trajetória, grasp tautológico, confounds V1. V007 liberada Issue38, lab/V007-motion-graphics, [missão](../visual-lab-agent/missions/V007-motion-graphics/MISSION.md): R007/R008, 20 LAB004, PoC 20s/600f. V008–V010 futuras.
## Render remoto
B01 run49150815473 success/artifact16692015191. V004 run49265204844 success/artifact16739614874, 360f. V005 run49265204738 success/artifact16739782129, 450f. Logs/metadata confirmados, conteúdo não inspecionado. [Registro](../../12-visual-lab/REMOTE-RENDER-2026-12-14.md). Fontes oficiais V005 hashes observados fixados, não upstream digest. V006 workflow .github/workflows/lab-v006-preview.yml publicado para V0 + 3 stills repetidos; verificar run, artifact, nenhum sucesso presumido. FFmpeg 6.1.1-3ubuntu5 observado nos dois anteriores; pin no V006. 
## Próximos passos
Enviar prompts R009/V007; conferir V006 remoto e auditar próximas PRs, atualizar snapshot. Sem agentes automáticos. Pendências QA artístico, shaping/eixos, comparação engine/1080p/áudio/benchmark, integração e contratos candidatos.

## Execuções verificadas após publicação
- [V006 remoto](https://github.com/nestarasup-sys/EL-BANANA/actions/runs/49281062971) in_progress, sem resultado final confirmado.
- [R&D validation](https://github.com/nestarasup-sys/EL-BANANA/actions/runs/49281063060) success. Issues 33/34 fechadas e filas R009/V007 ready verificadas.
