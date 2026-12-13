# Handoff R004
Estado submitted | review pending | Issue #15 aberta | branch research/R004-living-shots-choreography. Base 97e5cd73a0b068cc7e40ef7d318f305ac2c4fa41. PR de revisão: https://github.com/nestarasup-sys/EL-BANANA/pull/17. Commit do dossiê: f2370ba663837a6fd80145bb36b4112223dee414; este handoff registra a PR em commit posterior. Sem fechamento de issue ou merge.
## Achados e evidências
37 registros, 31 documented, 4 inferred, 2 unknown. Separar timeline, DAG causal, parent tree, read graph e paint order. Stateless time, CTM/TRS, source-over/mask, topological order, indexed random como referências, não engine. Atenção contextual, contraprovas a onsets e object files ≠ software ID. R002/R003 preservadas.
## Gramática, câmera, contrato
CHOREOGRAPHY_GRAMMAR.md, CAMERA_AND_SPATIAL_MODEL.md, LIVING_SHOT_SPEC.md: eventos/offset, channels, replace/hold, typed blends, world/screen, pivô/reparent, inverse camera, parallax, tracking/lead room, safe area, negativos e pseudocódigo. v0.3 candidato, não schema aceito.
## Caso e variantes
LIVING_SHOT_CASE.md/.json: 1 plano 20s/30fps, 7 beats, 13 layers (12 visuais + camera), 10 eventos, 18 ações, 7 objetos, 2 grupos, 3 famílias, 60f repouso final. V0 base, V1 câmera identidade, V2 menor concorrência, mesmas condições/duração. Fonte pendente, áudio ausente. Cálculos e estrutura, nenhum frame renderizado.
## QA e verificações
QA_AND_LAB_PROTOCOLS.md refina LAB-002/006/007 sem alterar outros arquivos. Verificações documentais de IDs, lifetimes, referências, coverage, DAG/offset, writer, from/to/endpoints, predicados/variantes, amostras e pausa; JSON e CSV recuperados do commit, revalidados; cinco predicados amostrados nas três variantes; bbox conservadora da peça conferida analiticamente em 600 frames por variante, sem rasterização. Peaks de canais ativos V0/V1/V2 = 5/3/3, cálculo documental, não medida de qualidade. Sem suíte de negativos executada, sem QA visual.
## Arquivos
EXECUTIVE_SUMMARY.md; TECHNICAL_REPORT.md; EVIDENCE.csv; CHOREOGRAPHY_GRAMMAR.md; CAMERA_AND_SPATIAL_MODEL.md; LIVING_SHOT_SPEC.md; LIVING_SHOT_CASE.md; LIVING_SHOT_CASE.json; QA_AND_LAB_PROTOCOLS.md; HANDOFF.md.
## Lacunas e contraprovas
Fontes parcialmente abstracts/índice; AToCC direto bloqueado; normas rolling/CR não provam suporte; sem direitos presumidos. Visibilidade real, legibilidade, conforto, preferência, performance e determinismo de pixels unknown. V2 muda mais de um efeito, V1 parallax; ablações futuras. Manifesto requer adapter e fonte; não schema oficial validado. 
## Testes não executados
Nenhuma engine, render, smoke, benchmark, estudo humano, CI manual, artifact de vídeo ou instalação; nenhum arquivo V001 alterado; R005 não iniciada; nenhum ADR/gate aprovado.
## Decisões solicitadas
Revisar fórmulas, grafo, manifesto, critérios e evidências; aceitar documentalmente ou pedir correções. Se aprovado, promoção de índice e contrato candidato separada, LABs só após gates, dependências e agente autorizado. R005 shaping/legibilidade; R008 percepção/atenção; R001 G2/licença. Definir versionamento/migração e validação antes de schema ou engine.
