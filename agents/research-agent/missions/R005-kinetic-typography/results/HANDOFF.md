# Handoff R005
Estado submitted | review pending | Issue #19 aberta | branch research/R005-kinetic-typography. Base 8e876d6791eea9902028a0c5bcd59cb30b16c8f0. PR de revisão: https://github.com/nestarasup-sys/EL-BANANA/pull/22. Commit do dossiê: ccf41440ca38587987a8a1feed96bfdd829d9d2d; handoff registra a PR em commit posterior. Não fechar issue nem merge.
## Achados
39 registros (34 documented, 3 inferred, 2 unknown), 38 técnicas. Texto semântico + shaping/layout antes de motion, glyph run íntegro, máscaras e safe groups, leitura conservadora distinta de atenção medida. R002/R003/R004 preservados.
## Fontes e gates
Inter 4.1 OFL1.1 candidato inicial B02/R004; Source Sans 3.052R OFL1.1/RFN Source controle; licenças de tags verificadas via API, português declarado, arquivo/cmap/fvar/hash/shaping desconhecidos. Sem download/distribuição/instalação. B02 e R004 continuam bloqueados até asset/licença/env exatos e autorização; V002 independente.
## Contrato e caso
TypographicLayerSpec v0.3 candidato, v0.2 autoridade; um plano 450f, 5 beats, 9 layers, 9 eventos, 6 ações base, 3 variantes, 90f pausa. V0 clip, V1 static typography, V2 fade, mesmos eventos/duração/texto; V1 mais exposição, V2 contraste durante entrada. Sem áudio. Fonte pendente.
## QA e verificações reais
JS manipulação de dados: IDs, coverage, DAG/offset, intervals/writers, focus lifetime, seams/endpoints, predicates, planned windows reveal/alpha all frames, pause, planned bounds, 9 NFC/NFD roundtrips. Validação remota realizada sobre commit 4ada891b2ea3e8d262c52a34e28d1b36d71972ec: 11 arquivos recuperados, CSVs 39 evidências/38 técnicas, 10/8 colunas, IDs e referências válidas; JSON e STATUS parseados. V0/V1/V2 respectivamente 6/3/6 ações, 210/300/210 frames de janelas planejadas em foco; todos os checks documentais realizados passaram. Não é suíte do schema oficial nem teste de pixels. Não shaping/visual QA. LAB-001 20 variações R002 refinadas + híbrido/B02/R004, sem execução.
## Entregáveis
EXECUTIVE_SUMMARY.md; TECHNICAL_REPORT.md; EVIDENCE.csv; TYPOGRAPHY_GRAMMAR.md; TECHNIQUES.csv; FONTS_AND_SHAPING.md; TYPOGRAPHIC_LAYER_SPEC.md; TYPOGRAPHY_CASE.md/.json; QA_AND_LAB_PROTOCOLS.md; HANDOFF.md.
## Lacunas e contraprovas
Lupton livro não integral, site inacessível; algumas fontes abstracts, normas rolling/draft; estudo de legendas não generaliza títulos PT-BR, RSVP pode prejudicar regressão, legibilidade/percepção/comfort/custo unknown; bbox apenas envelope planejado. Fonte/licença de pacote, renderer, actual glyph runs e pixel hashes pendentes. Não escolher engine, não mudar schema.
## Não executado
Nenhum renderer, benchmark, smoke, estudo humano, instalação, CI manual, artifact de vídeo ou alteração de Visual Lab. R006 não iniciada. Nenhum gate/ADR aprovado.
## Decisões solicitadas
Auditar fontes e fórmulas, manifesto/variações/contrato, aceitar documentalmente ou pedir revisão. Propor Inter/Source Sans para aquisição e teste só por agente autorizado após gates; promover índice separado se aprovado. R008 atenção, R010 gosto; R006 aguarda autorização.

## Concorrência
Durante a pesquisa, main avançou quatro commits até a0eb712e33786fa9343f7b89e683a1c51c30af9d, incluindo aceite V002 e preparação V003. Comparação confirmou nenhum caminho da R005 alterado por esses commits. Branch nasceu da main atualizada no início; não rebasear/mesclar main ou acionar workflows nesta submissão, preservar frente do Lab. PR aberta; API mergeable=false, causa não determinada. Orquestrador pode integrar/reconciliar durante revisão.
