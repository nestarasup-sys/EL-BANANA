# R004 — conhecimento curado: Living Shots e coreografia
Status: pesquisa documental aceita com ressalvas. Contrato v0.3 candidato, não aprovado. [Auditoria](../agents/research-agent/missions/R004-living-shots-choreography/REVIEW.md).
- [Gramática de coreografia](../agents/research-agent/missions/R004-living-shots-choreography/results/CHOREOGRAPHY_GRAMMAR.md): timeline, DAG, writers/blends, identity, focus, cache.
- [Câmera e espaço](../agents/research-agent/missions/R004-living-shots-choreography/results/CAMERA_AND_SPATIAL_MODEL.md): transforms, world/screen, parallax, tracking, HUD.
- [LivingShotSpec candidato](../agents/research-agent/missions/R004-living-shots-choreography/results/LIVING_SHOT_SPEC.md).
- [Caso 20s](../agents/research-agent/missions/R004-living-shots-choreography/results/LIVING_SHOT_CASE.md) e [JSON](../agents/research-agent/missions/R004-living-shots-choreography/results/LIVING_SHOT_CASE.json): 600f, 7 beats, 13 layers, 10 eventos, 18 ações, três variantes.
- [QA e LAB-002/006/007](../agents/research-agent/missions/R004-living-shots-choreography/results/QA_AND_LAB_PROTOCOLS.md); [evidências](../agents/research-agent/missions/R004-living-shots-choreography/results/EVIDENCE.csv).
## Aplicação
Separar DAG temporal, árvore de espaço, grafo de leitura e ordem de pintura. Resolver por frame com entradas congeladas; distinguir lifetime, ação e evento. Não duplicar câmera, não confundir motivo/objeto/dado, rejeitar writers ambíguos e dependências cíclicas. Foco planejado não é gaze; verificar leitura, oclusão, conforto e semântica em preview. Fonte ainda pendente. v0.2 permanece autoridade; promoção de contrato/engine depende de revisão e experimentos autorizados.
