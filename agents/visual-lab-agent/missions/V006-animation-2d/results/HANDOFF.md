# Handoff V006

**Estado:** submetido para avaliação do Orquestrador; não autoaprovado.

**Issue:** [#34](https://github.com/nestarasup-sys/EL-BANANA/issues/34) · **Branch:** `lab/V006-animation-2d` · **PR draft:** [#36](https://github.com/nestarasup-sys/EL-BANANA/pull/36) · **Head submetido:** `f1e83affb29ab76b249a0023a41662ae5c67422d`.

## Rig, geometria e estudos

A biblioteca experimental em `12-visual-lab/infrastructure/V006/src/geometry.ts` implementa transformações hierárquicas, FK e IK planar 2R, limites e diagnóstico de alvo inalcançável, trajetórias cúbicas por arco, troca de parent preservando world-space, contatos circulares, morph com validação de topologia e deformação em pivô. Os testes distinguem a âncora da pinça, centro e borda da plataforma, estados alcançáveis e negativos. Os contatos são proxies geométricos simples, não colisão geral.

`studies.ts` implementa os 20 IDs M01–M20 do LAB-003, com intenção, controle e estado; seis negativos explicitam diagnósticos. `b01-joints.ts` estende B01 sem alterar o fixture de origem. Detalhes e limitações: [RIG_AND_GEOMETRY_LIBRARY.md](RIG_AND_GEOMETRY_LIBRARY.md) e [LAB003_STUDIES.md](LAB003_STUDIES.md).

## PoC e variantes

*A semente encontra seu lugar* tem 540 frames, 30 fps, 640×360 e 18 segundos, em um plano vivo articulado de 18 segundos. A mão permanece separada até o contato validado; fecha e assume a posse em f150; transporta, deposita e solta; segue-se uma reação de morph/halo e repouso estático de 120 frames. V0 usa IK analítica e câmera móvel; V1 é controle FK por poses-chave; V2 altera o waypoint alto em 22 px; V3 fixa a câmera e mantém o alvo IK. Também foi renderizada a galeria de cinco segundos do LAB-003. Ver [POC_AND_STORYBOARD.md](POC_AND_STORYBOARD.md) e [folha de contato](../../../../../12-visual-lab/infrastructure/V006/outputs/contact-sheet.png) (local, ignorada pelo Git).

## Testes, typecheck e render

`npm run typecheck`, 24 testes Node, 2 testes Python, hashes de estado e validação completa de V0 passaram localmente. Os cinco MP4 foram renderizados e decodificados integralmente; `ffprobe` confirmou dimensão, fps, duração e contagem de frames. PNGs de f0, f270 e f539 foram renderizados duas vezes e tiveram SHA-256 idênticos. V0 foi revisado em playback e levou a uma correção real do primeiro beat/contato. Os metadados, hashes, tamanhos e limites de determinismo estão em [RENDER_MANIFEST.json](RENDER_MANIFEST.json). Os vídeos e frames são saídas locais fora do Git; nenhum artifact remoto foi publicado.

## Limitações e decisão pendente

A repetibilidade pixel a pixel foi demonstrada em três stills independentes, não em duas codificações MP4 completas. Só V0 recebeu crítica perceptual em playback; V1–V3 passaram render e verificação técnica. O workflow é uma proposta inativa e fail-closed em `12-visual-lab/infrastructure/V006/ci/`; aguarda revisão e preenchimento do pin Debian exato de FFmpeg. Nenhum workflow ativo foi alterado. O Orquestrador deve avaliar os oito entregáveis e decidir integração/ajustes; V007 não foi iniciada.

## Oito entregáveis

1. [Resumo executivo](EXECUTIVE_SUMMARY.md)
2. [Biblioteca de rig e geometria](RIG_AND_GEOMETRY_LIBRARY.md)
3. [Vinte estudos LAB-003](LAB003_STUDIES.md)
4. [Implementação e relatório de testes](IMPLEMENTATION_AND_TEST_REPORT.md)
5. [PoC e storyboard](POC_AND_STORYBOARD.md)
6. [Manifesto de renders e hashes](RENDER_MANIFEST.json)
7. [QA e proposta CI](QA_AND_CI_PLAN.md)
8. Este handoff.
